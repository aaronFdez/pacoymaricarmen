import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUTPUT = path.join(ROOT, 'ARCHITECTURE.md');

const IGNORED_DIRS = new Set([
  '.git',
  '.github',
  '.vscode',
  'node_modules',
  'test-results',
  'playwright-report',
]);

const CODE_EXTS = new Set(['.html', '.css', '.js', '.mjs']);
const ASSET_EXTS = new Set([
  '.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.ico',
  '.mp3', '.wav', '.ogg', '.mp4', '.webm', '.pdf',
  '.woff', '.woff2', '.ttf',
]);

const sortAscii = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

function toPosix(p) {
  return p.split(path.sep).join('/');
}

function isLocalRef(ref) {
  if (!ref) return false;
  const trimmed = ref.trim();
  if (!trimmed) return false;
  return !/^(?:https?:|\/\/|mailto:|tel:|data:|javascript:|#)/i.test(trimmed);
}

function resolveRef(fromFile, ref) {
  const clean = ref.trim().split('#')[0].split('?')[0];
  if (!clean) return null;
  if (clean.startsWith('/')) return path.posix.normalize(clean.slice(1));
  return path.posix.normalize(path.posix.join(path.posix.dirname(fromFile), clean));
}

function getAttr(attrs, name) {
  const re = new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'=<>\`]+))`, 'i');
  const m = attrs.match(re);
  if (!m) return null;
  return m[1] ?? m[2] ?? m[3] ?? '';
}

function stripJsComments(src) {
  return src.replace(
    /\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`/g,
    (m) => (m.startsWith('/*') || m.startsWith('//') ? ' ' : m)
  );
}

function walk(dir, state) {
  const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => sortAscii(a.name, b.name));
  const relDir = toPosix(path.relative(ROOT, dir)) || '.';
  let assetCount = 0;
  let hasSubdir = false;
  let hasAnyFile = false;

  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (IGNORED_DIRS.has(entry.name)) continue;
      hasSubdir = true;
      walk(path.join(dir, entry.name), state);
    } else if (entry.isFile()) {
      hasAnyFile = true;
      const full = path.join(dir, entry.name);
      const rel = toPosix(path.relative(ROOT, full));
      if (rel === 'ARCHITECTURE.md') continue;
      const ext = path.extname(entry.name).toLowerCase();
      if (CODE_EXTS.has(ext)) {
        state.codeFiles.push(rel);
      } else if (ASSET_EXTS.has(ext)) {
        assetCount += 1;
      } else if (relDir === '.') {
        state.rootFiles.push(rel);
      }
    }
  }

  const isEmptyAssetDir = !hasSubdir && !hasAnyFile && /(?:^|\/)assets(?:\/|$)/.test(relDir);
  if (assetCount > 0 || isEmptyAssetDir) {
    state.assetDirs.push({ dir: relDir, count: assetCount });
  }
}

function parseHtml(rel) {
  const raw = fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  const styles = new Set();
  const scripts = new Set();
  const iframes = new Set();
  const assets = new Set();
  const ids = new Set();
  let inlineStyles = 0;
  let inlineScripts = 0;

  for (const m of raw.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    if (m[1].trim()) inlineStyles += 1;
  }

  for (const m of raw.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const src = getAttr(m[1], 'src');
    if (src && isLocalRef(src)) {
      const target = resolveRef(rel, src);
      const type = (getAttr(m[1], 'type') || '').toLowerCase();
      const tag = type === 'module' ? ' (module)' : '';
      if (target) scripts.add(`${target}${tag}`);
    } else if (!src && m[2].trim()) {
      inlineScripts += 1;
    }
  }

  for (const m of raw.matchAll(/<link\b([^>]*)>/gi)) {
    const href = getAttr(m[1], 'href');
    const rels = (getAttr(m[1], 'rel') || '').toLowerCase().split(/\s+/);
    if (!href || !isLocalRef(href)) continue;
    const target = resolveRef(rel, href);
    if (!target) continue;
    if (rels.includes('stylesheet')) styles.add(target);
    else if (rels.includes('icon')) assets.add(target);
  }

  for (const m of raw.matchAll(/<iframe\b([^>]*)>/gi)) {
    const src = getAttr(m[1], 'src');
    if (src && isLocalRef(src)) {
      const target = resolveRef(rel, src);
      if (target) iframes.add(target);
    }
  }

  for (const m of raw.matchAll(/<(?:img|source|audio|video)\b([^>]*)>/gi)) {
    const src = getAttr(m[1], 'src');
    if (src && isLocalRef(src)) {
      const target = resolveRef(rel, src);
      if (target) assets.add(target);
    }
  }

  const domOnly = raw
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');

  for (const m of domOnly.matchAll(/(?:^|\s)id\s*=\s*(?:"([^"]+)"|'([^']+)')/g)) {
    ids.add(m[1] ?? m[2]);
  }

  return {
    styles: [...styles].sort(sortAscii),
    scripts: [...scripts].sort(sortAscii),
    iframes: [...iframes].sort(sortAscii),
    assets: [...assets].sort(sortAscii),
    ids: [...ids].sort(sortAscii),
    inlineStyles,
    inlineScripts,
  };
}

function parseCss(rel) {
  const clean = fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const imports = new Set();
  const assets = new Set();

  for (const m of clean.matchAll(/@import\s+(?:url\(\s*)?["']?([^"')]+)["']?\s*\)?/gi)) {
    if (isLocalRef(m[1])) {
      const target = resolveRef(rel, m[1]);
      if (target) imports.add(target);
    }
  }

  for (const m of clean.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
    if (isLocalRef(m[1])) {
      const target = resolveRef(rel, m[1]);
      if (target) assets.add(target);
    }
  }

  return {
    imports: [...imports].sort(sortAscii),
    assets: [...assets].sort(sortAscii),
  };
}

function parseJs(rel) {
  const clean = stripJsComments(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
  const imports = new Set();
  const exports = new Set();
  const selectors = new Set();
  const assets = new Set();

  for (const m of clean.matchAll(/^\s*import\s+(?:[\s\S]*?\s+from\s+)?["']([^"']+)["']/gm)) {
    const spec = m[1];
    if (spec.startsWith('node:') || (!spec.startsWith('.') && !spec.startsWith('/'))) {
      imports.add(spec);
    } else {
      const target = resolveRef(rel, spec);
      if (target) imports.add(target);
    }
  }

  for (const m of clean.matchAll(/\bimport\s*\(\s*["']([^"']+)["']\s*\)/g)) {
    const target = resolveRef(rel, m[1]);
    if (target) imports.add(target);
  }

  for (const m of clean.matchAll(/^\s*export\s+(?:async\s+)?(?:function|const|let|var|class)\s+([A-Za-z0-9_$]+)/gm)) {
    exports.add(m[1]);
  }
  for (const m of clean.matchAll(/^\s*export\s*\{([^}]+)\}/gm)) {
    for (const part of m[1].split(',')) {
      const name = part.trim().split(/\s+as\s+/i).pop();
      if (name) exports.add(name);
    }
  }
  if (/^\s*export\s+default\b/m.test(clean)) exports.add('default');

  for (const m of clean.matchAll(/getElementById\(\s*["']([^"']+)["']\s*\)/g)) {
    selectors.add(`#${m[1]}`);
  }
  for (const m of clean.matchAll(/querySelector(?:All)?\(\s*["']([^"']+)["']\s*\)/g)) {
    selectors.add(m[1]);
  }

  for (const m of clean.matchAll(/["']([^"'\n]+\.(?:png|jpe?g|webp|gif|svg|ico|mp3|wav|ogg|mp4|webm|pdf)(?:\?[^"']*)?)["']/gi)) {
    if (isLocalRef(m[1]) && !m[1].includes('${')) {
      const target = resolveRef(rel, m[1]);
      if (target) assets.add(target);
    }
  }

  return {
    imports: [...imports].sort(sortAscii),
    exports: [...exports].sort(sortAscii),
    selectors: [...selectors].sort(sortAscii),
    assets: [...assets].sort(sortAscii),
  };
}

const state = { codeFiles: [], assetDirs: [], rootFiles: [] };
walk(ROOT, state);

const htmlFiles = state.codeFiles.filter((f) => f.endsWith('.html')).sort(sortAscii);
const cssFiles = state.codeFiles.filter((f) => f.endsWith('.css')).sort(sortAscii);
const jsFiles = state.codeFiles.filter((f) => f.endsWith('.js') || f.endsWith('.mjs')).sort(sortAscii);
const assetDirs = state.assetDirs.sort((a, b) => sortAscii(a.dir, b.dir));
const rootFiles = state.rootFiles.sort(sortAscii);

const lines = [
  '# ARCHITECTURE — pacoymaricarmen.com',
  '',
  'Archivo autogenerado por scripts/generate-architecture.mjs. No editar a mano.',
  '',
  '## 1. Archivos raiz de configuracion y docs',
  '',
  ...(rootFiles.length ? rootFiles.map((f) => `- ${f}`) : ['- (ninguno)']),
  '',
  '## 2. Paginas HTML y dependencias',
  '',
];

for (const file of htmlFiles) {
  const info = parseHtml(file);
  lines.push(`### ${file}`);
  lines.push(`- CSS: ${info.styles.length ? info.styles.join(', ') : '(ninguno)'}`);
  lines.push(`- JS: ${info.scripts.length ? info.scripts.join(', ') : '(ninguno)'}`);
  if (info.iframes.length) lines.push(`- Iframes: ${info.iframes.join(', ')}`);
  lines.push(`- Assets directos: ${info.assets.length ? info.assets.join(', ') : '(ninguno)'}`);
  lines.push(`- IDs DOM: ${info.ids.length ? info.ids.join(', ') : '(ninguno)'}`);
  if (info.inlineStyles || info.inlineScripts) {
    lines.push(`- Inline detectado: ${info.inlineStyles} <style>, ${info.inlineScripts} <script>`);
  }
  lines.push('');
}

lines.push('## 3. Hojas CSS', '');
for (const file of cssFiles) {
  const info = parseCss(file);
  lines.push(`### ${file}`);
  if (info.imports.length) lines.push(`- Imports: ${info.imports.join(', ')}`);
  lines.push(`- Assets referenciados: ${info.assets.length ? info.assets.join(', ') : '(ninguno)'}`);
  lines.push('');
}

lines.push('## 4. Modulos y scripts JS', '');
for (const file of jsFiles) {
  const info = parseJs(file);
  lines.push(`### ${file}`);
  lines.push(`- Imports: ${info.imports.length ? info.imports.join(', ') : '(ninguno)'}`);
  if (info.exports.length) lines.push(`- Exports: ${info.exports.join(', ')}`);
  if (info.selectors.length) lines.push(`- Selectores DOM: ${info.selectors.join(', ')}`);
  if (info.assets.length) lines.push(`- Assets referenciados: ${info.assets.join(', ')}`);
  lines.push('');
}

lines.push('## 5. Carpetas de assets (solo conteo)', '');
for (const item of assetDirs) {
  lines.push(`- ${item.dir}: ${item.count} ${item.count === 1 ? 'archivo' : 'archivos'}`);
}
lines.push('');

fs.writeFileSync(OUTPUT, lines.join('\n'), 'utf8');
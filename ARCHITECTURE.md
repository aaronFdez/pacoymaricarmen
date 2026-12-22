# ARCHITECTURE — pacoymaricarmen.com

Archivo autogenerado por scripts/generate-architecture.mjs. No editar a mano.

## 1. Archivos raiz de configuracion y docs

- .gitignore
- CNAME
- PROJECT_GUIDE.md

## 2. Paginas HTML y dependencias

### contacto.html
- CSS: assets/css/contacto.css, assets/css/styles.css
- JS: assets/js/contact.js, assets/js/main.js (module)
- Assets directos: (ninguno)
- IDs DOM: contact-form, current-year, email, main-nav, msg, name

### index.html
- CSS: assets/css/styles.css
- JS: assets/js/main.js (module)
- Assets directos: assets/img/favicon.ico, assets/img/index/logo.png, assets/img/index/mariCarmen.jpg, assets/img/index/paco.jpg
- IDs DOM: current-year, especial, imagenes, inicio, libros, main-nav, videos

### libros.html
- CSS: assets/css/styles.css
- JS: assets/js/main.js (module)
- Iframes: visor-libro/visor-libro.html
- Assets directos: assets/img/favicon.ico, assets/img/index/logo.png
- IDs DOM: current-year, libros, main-nav
- Inline detectado: 1 <style>, 0 <script>

### visor-libro/visor-libro.html
- CSS: (ninguno)
- JS: (ninguno)
- Assets directos: (ninguno)
- IDs DOM: autoBtn, book, counter, nextBtn, prevBtn, restartBtn, sectionLabel
- Inline detectado: 1 <style>, 1 <script>

## 3. Hojas CSS

### assets/css/contacto.css
- Assets referenciados: (ninguno)

### assets/css/styles.css
- Assets referenciados: (ninguno)

## 4. Modulos y scripts JS

### assets/js/contact.js
- Imports: (ninguno)
- Selectores DOM: #contact-form, #msg, #name, #official-email

### assets/js/core/footer.js
- Imports: (ninguno)
- Exports: initFooterYear
- Selectores DOM: #current-year

### assets/js/core/nav.js
- Imports: (ninguno)
- Exports: initNav
- Selectores DOM: .main-nav, .menu-toggle, .site-header, a

### assets/js/i18n.js
- Imports: (ninguno)
- Selectores DOM: .lang-switch button, [data-i18n]

### assets/js/main.js
- Imports: assets/js/core/footer.js, assets/js/core/nav.js

### scripts/generate-architecture.mjs
- Imports: node:fs, node:path, node:url

## 5. Carpetas de assets (solo conteo)

- assets/img: 1 archivo
- assets/img/index: 3 archivos
- assets/video: 0 archivos
- visor-libro/assets: 2 archivos
- visor-libro/assets/audio: 1 archivo
- visor-libro/assets/audio/pistas: 0 archivos
- visor-libro/assets/img/juegos: 5 archivos
- visor-libro/assets/img/madrid: 10 archivos
- visor-libro/assets/img/sevilla: 10 archivos

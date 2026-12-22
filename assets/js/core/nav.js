export function initNav() {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');

  if (!header) return;

  function closeMenu() {
    if (!toggle || !header.classList.contains('is-open')) return;
    header.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú');
  }

  if (toggle) {
    toggle.addEventListener('click', () => {
      const open = header.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    });
  }

  if (nav) {
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  document.addEventListener('click', (event) => {
    if (!header.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });

  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    closeMenu();
    const currentY = window.scrollY;
    if (currentY <= 80) {
      header.classList.remove('is-hidden');
    } else if (currentY > lastY + 8) {
      header.classList.add('is-hidden');
    } else if (currentY < lastY - 8) {
      header.classList.remove('is-hidden');
    }
    lastY = currentY;
  }, { passive: true });
}
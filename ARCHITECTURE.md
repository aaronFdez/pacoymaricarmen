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
- Assets directos: assets/img/favicon.ico, assets/img/index/logo.png
- IDs DOM: contact-form, current-year, email, main-nav, msg, name

### index.html
- CSS: assets/css/styles.css
- JS: assets/js/main.js (module)
- Assets directos: assets/img/favicon.ico, assets/img/index/logo.png, assets/img/index/mariCarmen.jpg, assets/img/index/paco.jpg
- IDs DOM: current-year, especial, imagenes, inicio, libros, main-nav, videos

### libros.html
- CSS: assets/css/libros.css, assets/css/styles.css
- JS: assets/js/libros.js (module), assets/js/main.js (module)
- Assets directos: assets/img/favicon.ico, assets/img/index/logo.png, visor-libro/assets/portada.jpeg
- IDs DOM: book-viewer-modal, current-year, libros, main-nav, viewer-auto, viewer-book, viewer-close, viewer-counter, viewer-next, viewer-prev, viewer-restart, viewer-section-label, viewer-title

## 3. Hojas CSS

### assets/css/contacto.css
- Assets referenciados: (ninguno)

### assets/css/libros.css
- Assets referenciados: (ninguno)

### assets/css/styles.css
- Assets referenciados: (ninguno)

## 4. Modulos y scripts JS

### assets/js/book-viewer.js
- Imports: (ninguno)
- Exports: initBookViewer
- Selectores DOM: #viewer-auto, #viewer-book, #viewer-close, #viewer-counter, #viewer-next, #viewer-prev, #viewer-restart, #viewer-section-label, #viewer-title, .book-ctrl-label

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

### assets/js/data/books.js
- Imports: (ninguno)
- Exports: BOOKS
- Assets referenciados: assets/js/data/visor-libro/assets/audio/pasar-pagina.mp3, assets/js/data/visor-libro/assets/contraportada.jpeg, assets/js/data/visor-libro/assets/img/juegos/01_laberinto.jpeg, assets/js/data/visor-libro/assets/img/juegos/02_completa_y_colorea.jpeg, assets/js/data/visor-libro/assets/img/juegos/04_encuentra.jpeg, assets/js/data/visor-libro/assets/img/juegos/05_laberinto_solucion.jpeg, assets/js/data/visor-libro/assets/img/juegos/06_encuentra_solucion.jpeg, assets/js/data/visor-libro/assets/img/madrid/01_puerta_del_sol.jpeg, assets/js/data/visor-libro/assets/img/madrid/02_plaza_mayor.jpeg, assets/js/data/visor-libro/assets/img/madrid/03_puerta_de_alcala.jpeg, assets/js/data/visor-libro/assets/img/madrid/04_fuente_cibeles.jpeg, assets/js/data/visor-libro/assets/img/madrid/05_gran_via.jpeg, assets/js/data/visor-libro/assets/img/madrid/06_palacio_real.jpeg, assets/js/data/visor-libro/assets/img/madrid/07_parque_el_retiro.jpeg, assets/js/data/visor-libro/assets/img/madrid/08_templo_de_debod.jpeg, assets/js/data/visor-libro/assets/img/madrid/09_parque_europa.jpeg, assets/js/data/visor-libro/assets/img/madrid/10_casa_papa_noel.jpeg, assets/js/data/visor-libro/assets/img/sevilla/01_plaza_espana.jpeg, assets/js/data/visor-libro/assets/img/sevilla/02_parque_maria_luisa.jpeg, assets/js/data/visor-libro/assets/img/sevilla/03_real_alcazar.jpeg, assets/js/data/visor-libro/assets/img/sevilla/04_barrio_santa_cruz.jpeg, assets/js/data/visor-libro/assets/img/sevilla/05_setas.jpeg, assets/js/data/visor-libro/assets/img/sevilla/06_giralda.jpeg, assets/js/data/visor-libro/assets/img/sevilla/07_torre_del_oro.jpeg, assets/js/data/visor-libro/assets/img/sevilla/08_puente_triana.jpeg, assets/js/data/visor-libro/assets/img/sevilla/09_torre_sevilla.jpeg, assets/js/data/visor-libro/assets/img/sevilla/10_huevo_de_colon.jpeg, assets/js/data/visor-libro/assets/portada.jpeg

### assets/js/i18n.js
- Imports: (ninguno)
- Selectores DOM: .lang-switch button, [data-i18n]

### assets/js/libros.js
- Imports: assets/js/book-viewer.js, assets/js/data/books.js
- Selectores DOM: #book-viewer-modal, [data-open-viewer]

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

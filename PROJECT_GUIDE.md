# PROJECT_GUIDE — pacoymaricarmen.com

Guia estable del proyecto (repositorio aaronFdez/pacoymaricarmen). Se actualiza solo cuando cambian decisiones de trabajo, arquitectura base, negocio o roadmap. El mapa tecnico vivo reside en ARCHITECTURE.md y se autogenera.

## 1. Forma de trabajo

- Principios SOLID, responsabilidad unica y separacion de capas.
- Cero CSS y cero JS inline nuevo. Cero refactorizacion prematura.
- Colaboracion directa de tu a tu: criterio tecnico critico, sin dar la razon por defecto; la decision final corresponde al propietario.
- Primero se define la logica y el alcance; despues se escribe o modifica codigo.
- Cambios acotados a lo pedido en cada paso, sin mezclar tareas ni arrastrar temas cerrados.
- Antes de editar un archivo concreto se revisa su contenido real (ARCHITECTURE.md orienta, no sustituye la lectura).
- Al iniciar una sesion nueva se leen este archivo y ARCHITECTURE.md antes de proponer cambios.
- Un solo paso tecnico por turno, frenando desvios del roadmap hasta cerrar el paso en curso.
- Respuestas cortas y directas: lo importante y la pregunta al principio, sin abrir frentes paralelos.
- Comandos cortos y auditables, indicando antes su riesgo en una frase.
## 2. Stack y estado tecnico base

- Web estatica en HTML5, CSS3 y Vanilla JS con ES Modules nativos (type="module"), sin bundler.
- Hosting actual: GitHub Pages desde la rama main (seguimiento en https://github.com/aaronFdez/pacoymaricarmen/actions).
- Calidad objetivo: tests E2E y de regresion visual con Playwright ejecutados en GitHub Actions antes de publicar.
- Infraestructura objetivo: Cloudflare en plan gratuito (DNS, proxy, WAF, Worker para formulario con Turnstile, Email Routing y Web Analytics sin cookies).

## 3. Estrategia y negocio

- Doble objetivo: producto real (libros para colorear en Amazon KDP bajo demanda, coste 0) y escaparate tecnico profesional.
- Prioridad de visibilidad sobre sobre-ingenieria: enlace real de compra en cuanto este publicado (sustituir el enlace generico a amazon.es), lamina gratuita imprimible en PDF con referencia a la web y video corto del visor como gancho.
- Descargas futuras para compradores: no restringir por IP (IPs dinamicas y CGNAT bloquean usuarios legitimos); plantear enlaces temporales ligados al correo o limite de descargas.

## 4. Requisitos legales (Espana)

- LSSI-CE y RGPD: antes de activar el formulario definitivo y enlaces comerciales, publicar Aviso Legal, Politica de Privacidad y casilla obligatoria de aceptacion en el formulario de contacto.
- Cookies: usar Cloudflare Web Analytics sin cookies y evitar registro propio de IPs para no requerir banner de cookies salvo que se anadan enlaces de afiliado o terceros que las instalen.
- Fiscalidad y prestaciones: validar obligaciones fiscales y de compatibilidad administrativa antes de percibir ingresos por regalias.

## 5. Roadmap

1. Contexto y control: crear PROJECT_GUIDE.md y el script que autogenera ARCHITECTURE.md en cada commit.
2. Cierre de base modular: separar CSS/JS del visor y estilos inline de libros.html, e igualar cabecera y favicon en contacto.html.
3. Red de seguridad: configurar Playwright (E2E y regresion visual) en GitHub Actions publicando solo archivos estaticos.
4. Infraestructura y contacto: pasar pacoymaricarmen.com a Cloudflare, desplegar Worker con Turnstile y Email Routing para el formulario, activar Web Analytics y reglas WAF.
5. Legal y producto: anadir Aviso Legal, Politica de Privacidad, casilla RGPD, enlace real de compra y lamina gratuita de prueba.
6. Fase futura: zona de descarga controlada para compradores del libro.
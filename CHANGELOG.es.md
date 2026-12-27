# Registro de cambios

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · **Español** · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md)

Formato: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Sin publicar]

## [0.3.1] - 2026-12-27

- Month view: after typing a date, the first press on ‹ › (or on a «Copy» button) was lost, because leaving the field redrew the page between mouse down and up; the page is now redrawn only when the date really changed.
- fff-kit 1.8.1: when the browser blocks or lacks storage (`localStorage`/`sessionStorage` throw or are missing), the page now starts with temporary in-memory storage instead of stopping; data is not kept after the page is closed.
- fff-kit 1.8.1: the guide that enlarges small controls to 44 px now also measures the width of the page body and of the parent, so a row of buttons can no longer run off the screen (the group is left untouched when enlarging would make it too wide).
- fff-kit 1.8.5: la barra de zoom ya no tapa controles; cancelar una importación y sincronizar ya no pierden datos.

## [0.2.1] - 2026-11-20

### Corregido
- Vista mensual: tras escribir una fecha, la primera pulsación en ‹ › (o en un botón «Copiar») se perdía, porque al salir del campo se redibujaba la página entre la pulsación y la liberación; ahora la página solo se redibuja si la fecha ha cambiado de verdad.

### Cambiado
- fff-kit 1.8.1: cuando el navegador bloquea el almacenamiento o carece de él (`localStorage`/`sessionStorage` lanzan un error o no existen), la página arranca con un almacenamiento temporal en memoria en lugar de detenerse; los datos no se conservan al cerrar la página.
- fff-kit 1.8.1: la guía que amplía los controles pequeños a 44 px mide ahora también el ancho del cuerpo de la página y del elemento padre, de modo que una fila de botones ya no puede salirse de la pantalla (el grupo se deja intacto cuando la ampliación lo haría demasiado ancho).

## [0.2.0] - 2026-11-17

### Añadido
- Un conversor funcional entre once calendarios (gregoriano, juliano, juliano revisado, hebreo, hégira tabular, persa, copto, etíope, lunisolar chino, maya, fecha solar marciana), un plugin probado para cada uno.
- Vista mensual con un segundo calendario, notas sobre el estilo antiguo/nuevo en Rumanía, Pascua occidental y ortodoxa, términos solares y Año Nuevo chino, y un atlas construido a partir de `data/calendars/`.
- Interfaz en ocho idiomas (con el orden de fecha de cada idioma), temas oscuro y claro, compatibilidad con teclado y lectores de pantalla, diseño móvil.
- Pruebas: `node --test` para plugins, motor, datos y traducciones; pruebas de navegador en el hub (todos los idiomas, accesibilidad, entradas hostiles, fechas fuera de intervalo).
- `src/`, `plugins/` y `scripts/build.mjs`: el único `index.html` se construye ahora a partir de las fuentes, y `--check` lo verifica.
- ISSUES_GOOD_FIRST y CODE_OF_CONDUCT traducidos a los ocho idiomas.
- README en inglés, rumano, francés, italiano, español, portugués, alemán y húngaro: secciones de estado y de alcance previsto (derivadas de `ISSUES_GOOD_FIRST.md`).
- Instalable (PWA): `manifest.webmanifest`, `sw.js` y los iconos los genera el kit común (`fff-kit/pwa`); la página funciona sin conexión tras la primera visita por HTTPS.

### Cambiado
- `data/calendars/example.json` describe ahora el calendario republicano francés (aún sin plugin) como plantilla para colaboradores.
- El workflow se ejecuta en Ubuntu 26.04 con Node.js 26 y ejecuta también las pruebas y la comprobación de la compilación.

## [0.1.0] - 2026-11-13

### Añadido
- Esqueleto inicial: estructura, esquema de datos o primeros ejemplos, guías de contribución en ocho idiomas.

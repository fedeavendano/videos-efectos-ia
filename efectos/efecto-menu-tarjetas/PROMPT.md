# Prompt — Menú que se despliega en tarjetas

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) con una **barra de navegación que, al abrir el menú, crece hacia abajo y muestra 3 tarjetas de colores**.

**Barra cerrada**
- Ancho `min(900px, 100% − 32px)`, centrada a 28px del borde superior, 64px de alto, esquinas de 18px.
- Fondo [hueso `#fbfaf7`] sobre una página [arena `#ebe8e1`] con una trama de puntos, y sombra suave.
- Tres columnas:
  - izquierda: botón con hamburguesa de 2 líneas y el texto "Menú";
  - centro: logo y [nombre de la marca];
  - derecha: botón oscuro "[Agenda una cita]".

**Al abrir**
- La barra anima su `height` de 64px a 64px + el alto real de las tarjetas (mídelo con `offsetHeight`), en 0.55 s con `cubic-bezier(.7,0,.2,1)`.
- Las 2 líneas de la hamburguesa se cruzan en una X y el texto cambia a "Cerrar".
- Tres tarjetas en `grid` de 3 columnas con 10px de separación y esquinas de 14px, en [salvia `#b9c7a8`], [arcilla `#d9825e`] y [tinta `#1d1f1a`].
- Cada tarjeta tiene un título de 22px, una descripción corta y, abajo, enlaces con una flecha ↗.
- Las tarjetas entran desde 40px más abajo con opacidad de 0 a 1, escalonadas 0.07 s cada una.
- Al pasar el cursor por un enlace, la flecha se mueve en diagonal y aparece un subrayado que crece de izquierda a derecha.

**Accesibilidad**
- `aria-expanded` en el botón, `inert` en las tarjetas cuando están cerradas y `Escape` para cerrar.
- En móvil las tarjetas se apilan en 1 columna.
- Con `prefers-reduced-motion`, sin transiciones.

Contenido: [3 secciones, cada una con título, descripción y 2–3 enlaces].

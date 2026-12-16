# Prompt — Selector desplegable con resaltado deslizante

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) con un **menú desplegable para elegir un formato**, en el que el resaltado **se desliza** de una opción a otra en lugar de saltar.

**Contexto**
- Una barra blanca con esquinas de 14px y sombra suave, sobre fondo [hueso `#f4f3ef`].
- Dentro: el texto "[Exportar como]", el botón del selector con el valor actual en negrita y un chevron, y el botón oscuro "[Descargar]".
- Acento [esmeralda `#0f9d6e`] y tipografía [Figtree].

**Menú** (220px, esquinas de 14px, sombra grande, `role="listbox"`)
- Cerrado: `opacity: 0` y `scale(.94) translateY(−6px)`, con `transform-origin` arriba a la izquierda.
- Al abrir: escala a 1 en 0.28 s con `cubic-bezier(.2,.8,.2,1)`; el chevron rota 180°.
- Las opciones entran escalonadas cada 0.03 s, bajando 4px.
- Cada opción mide 36px de alto: nombre en negrita a la izquierda ("[PNG]") y descripción gris a la derecha ("[Sin pérdida]").
- La opción elegida lleva el nombre en esmeralda y una ✓ que aparece escalando.

**Resaltado deslizante**
- Es un único `li` absoluto con fondo esmeralda al 8% y esquinas de 9px.
- Su `transform: translateY(offsetTop de la opción)` se anima en 0.22 s.
- Sigue al cursor (`pointerenter`) y, al salir, vuelve a la opción elegida.
- Al abrir, se coloca sin transición sobre la opción elegida.

**Teclado y accesibilidad**
- ↓ en el botón abre el menú.
- Dentro del menú: ↑/↓ mueven el resaltado (con `aria-activedescendant`), Enter o Espacio eligen, y Escape o Tab cierran.
- Clic fuera cierra el menú. `aria-expanded` en el botón.
- Al elegir, el menú se cierra a los 140 ms para que se vea la ✓.
- "Descargar" muestra un aviso: "Descargando portada.[formato]".

Contenido: [5 formatos con su descripción].

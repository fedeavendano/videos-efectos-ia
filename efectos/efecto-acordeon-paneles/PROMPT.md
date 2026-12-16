# Prompt — Acordeón de paneles con imagen

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) con un **acordeón horizontal de paneles con foto**. Uno está abierto y muestra su contenido; los demás quedan como tiras verticales con su nombre.

**Escenario**
- Escenario fijo de 1292×568 px con padding 14px 36px 30px, escalado con `transform: scale()` a la ventana.
- Fondo [oscuro `#0c0a14`] con un brillo [violeta] abajo a la izquierda y otro [rosa] arriba a la derecha.

**Paneles** (8, en `display: flex` con 10px de separación)
- Cerrado: `flex: 0 0 84px`, esquinas de 18px, foto de fondo `cover` con un velo oscuro. Arriba, un icono en un cuadrito blanco de 30px. Abajo, el nombre en vertical (`writing-mode: vertical-rl`), en negrita de 16px.
- Abierto: `flex-basis: 570px; flex-grow: 1`, con un borde [violeta] de 1.5px y un brillo suave. El velo pasa a ser un degradado horizontal (oscuro a la izquierda, claro a la derecha). El nombre vertical se desvanece.
- La transición de ancho dura 0.65 s con `cubic-bezier(.7,0,.2,1)`.
- El contenido del panel abierto aparece **después** de que se abre: opacidad 0→1 y sube 14px, 0.45 s con 0.35 s de retraso. Incluye: etiqueta pequeña junto al icono, título de 46px, descripción, 3 mini tarjetas (miniatura de 42px + nombre + precio en [violeta claro]) y 2 botones ([violeta sólido] y otro con borde).

**Interacción**
- Pasar el mouse, hacer foco con el teclado o hacer clic en un panel lo abre.
- Si nadie toca el acordeón, se abre solo el siguiente cada 3.5 s; mientras el mouse está encima, no avanza.
- Los paneles son `div` con `role="tab"` y `tabindex="0"`, y `aria-selected` en el abierto.
- Con `prefers-reduced-motion: reduce`, sin transiciones.

Contenido: [8 nombres, iconos, etiquetas, descripciones y fotos].

---

**Tip**: usa fotos horizontales con el sujeto al centro, porque cerradas solo se ve una franja de 84px del centro de la foto.

# Prompt — Galería en abanico curvo (arrastrable)

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) con una **galería de fotos en abanico**: las tarjetas giran sobre un arco enorme cuyo centro está muy por debajo de la pantalla, y una cúpula tapa la parte de abajo.

**Escenario**
- Escenario fijo de 1908×860 px, escalado con `transform: scale()` a la ventana.
- Fondo [arena `#efe6da`] con un brillo más claro arriba.

**Tarjetas**
- 12 tarjetas de 350×500px con esquinas de 26px, foto `cover` ([TUS IMÁGENES], verticales) y sombra cálida profunda.
- Todas parten del mismo pivote (x = 954px, y = 2290px) con `transform: translate(-50%,-50%) rotate(Ádeg) translateY(-1930px)`. El radio del arco es 1930px y hay 11.5° entre tarjetas.
- El abanico es un anillo: el ángulo de cada tarjeta es `((i*11.5 + offset) mod (12*11.5)) - (12*11.5)/2`. Lo que sale por un lado entra por el otro, lejos de la vista.
- `z-index` mayor para la tarjeta más cercana al centro.

**Cúpula**
- Un óvalo de 2500×1400px centrado, con la parte de arriba en y = 612px, color [oscuro `#141110`] y un poco de brillo arriba. Va **encima** de las tarjetas (z-index alto), así que tapa sus partes de abajo.
- Sobre la cúpula, el texto "[GALERÍA CURVA]" en mayúsculas, 15px, espaciado de .38em, color [crema], con una línea fina a cada lado. Debajo, "arrastra para girar" en pequeño.

**Movimiento** (con `requestAnimationFrame`)
- Si nadie lo toca, gira solo a 1.6°/s.
- Arrastrar con el mouse o el dedo (pointer events, `setPointerCapture`) convierte los píxeles a grados: `dx / escala / R * 180/π`.
- Al soltar, conserva la velocidad del gesto (limitada a ±60°/s) y la frena poco a poco hasta volver al giro lento (inercia).
- Con `prefers-reduced-motion: reduce`, no gira solo (arrastrar sí funciona).

---

**Tip**: las fotos con el sujeto en la parte de arriba se ven mejor, porque la cúpula tapa el borde inferior de las tarjetas de los lados.

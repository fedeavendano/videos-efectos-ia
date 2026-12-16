# Prompt — Carrusel de tarjetas en cilindro 3D

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) con un **carrusel de tarjetas montadas en un cilindro 3D que gira solo**.

**Escenario**
- Escenario fijo de 1306×490 px, escalado con `transform: scale()` para llenar la ventana sin perder nitidez.
- Fondo [azul marino `#050b16` → `#0a1c33`] con un brillo radial [turquesa `rgba(0,214,201,.38)`] arriba al centro y otro [azul] abajo a la derecha.
- Unas 26 partículas pequeñas (4px, [turquesa], opacidad .5) que flotan despacio con `alternate` infinito.

**Cilindro**
- Un contenedor con `perspective: 1100px` (`perspective-origin: 50% 45%`). Dentro, un anillo con `transform-style: preserve-3d`.
- 16 tarjetas de 280×370px, esquinas de 20px y `backface-visibility: hidden`. Cada una lleva `rotateY(i * 22.5deg) translateZ(780px)`. El radio sale de (ancho + separación) / (2·tan(22.5°/2)) con 30px de separación.
- El anillo se anima de `translateZ(-780px) rotateY(0)` a `translateZ(-780px) rotateY(-360deg)` en 24 s, lineal e infinito. Así la tarjeta de enfrente queda a tamaño real, las de los lados se ven más chicas e inclinadas y pasa una tarjeta cada ~1.5 s.
- Al pasar el mouse por encima, el giro se pausa (`animation-play-state: paused`).
- Cada tarjeta: foto de fondo `cover` ([TUS IMÁGENES]; con menos de 16 fotos se repiten), un degradado oscuro en la parte de abajo y una etiqueta abajo a la izquierda en una píldora de vidrio oscuro con el título. Borde fino [turquesa translúcido] y sombra profunda.

**Accesibilidad**
- Con `prefers-reduced-motion: reduce`, sin giro ni partículas.

---

**Tip**: usa fotos verticales (3:4) del mismo estilo de color. Si cambias el ancho de las tarjetas, recalcula el radio con la fórmula de arriba para que no queden huecos ni se encimen.

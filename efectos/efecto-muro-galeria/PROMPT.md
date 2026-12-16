# Prompt — Muro de galería infinito inclinado en 3D

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) con un **muro de fotos inclinado en 3D que se desliza en diagonal sin fin**, con un título en el centro sobre vidrio esmerilado.

**Escena**
- Pantalla completa sin scroll. Fondo [arena `#efe7da`] y tinta [café `#2a1d14`].
- Contenedor con `perspective: 1400px`. Dentro, un muro de `170vmax × 170vmax` centrado con `translate(−50%, −50%) rotateX(38deg) rotateZ(−28deg)`. La inclinación es lo que hace que las columnas verticales se vean correr en diagonal.

**Columnas** (generadas con JS)
- [9] columnas de `clamp(150px, 13vmax, 230px)` de ancho, separadas 18px.
- Cada una lleva [7] fotos de la carpeta `fotos/` ([26] imágenes), elegidas con un desfase por columna para que no se repitan en fila.
- Las fotos tienen proporción 4/5, y cada tercera es cuadrada. Llevan esquinas de 12px, una sombra suave y `sepia(.18)` para unificar el tono.
- **Bucle sin corte**: las fotos de cada columna se ponen dos veces seguidas y la columna se anima con `translateY(0 → −50%)`. En −50% se ve exactamente igual que al inicio.
- Las columnas impares van hacia abajo (`−50% → 0`), y cada una tiene su duración (60–85 s, lineal), para dar profundidad.
- Al pasar el cursor, todo se pausa (`animation-play-state: paused`).

**Encima**
- Viñeta: un `radial-gradient` del color del fondo, transparente en el centro y opaco en los bordes, para que el muro se desvanezca.
- En el centro, una tarjeta con `backdrop-filter: blur(10px)` y fondo arena semitransparente. Dentro, "[Cuaderno de viaje]" en [Fraunces itálica] de `clamp(44px, 8vw, 120px)` y, debajo, "[26 lugares · 2026]" en mayúsculas espaciadas.
- Con `prefers-reduced-motion`, el muro queda quieto.

Contenido: [carpeta de fotos, título y subtítulo].

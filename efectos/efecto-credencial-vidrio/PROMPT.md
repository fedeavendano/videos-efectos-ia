# Prompt — Credencial de vidrio que se inclina en 3D

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) con una **credencial de vidrio que se inclina en 3D siguiendo el cursor**, con un reflejo de luz que recorre la superficie.

**Escena**
- Fondo con degradado radial [verde azulado `#0b3036` → `#04161a`], tarjeta centrada y `perspective: 1100px` en el contenedor.

**Tarjeta** (300×460 px, esquinas de 22px, `transform-style: preserve-3d`)
- Fondo: una [foto de aurora] con `blur(14px)`, saturada y un poco ampliada, más un velo degradado oscuro encima.
- Borde interior de 1px claro, sombra grande abajo y un brillo [menta `#5ef2c0`] muy suave alrededor.
- Contenido elevado con `translateZ(40px)`:
  - Arriba: "✓ Verificada" a la izquierda y "● Activa" a la derecha; el punto menta late.
  - Un chip dorado de tarjeta.
  - Abajo: nombre en negrita de 24px, cargo y ciudad, "N.º de credencial" con el número en monoespaciada y un botón de huella de 42px.
- Debajo de la tarjeta, una sombra difusa en `translateZ(-80px)`.

**Movimiento**
- `pointermove`: la posición del cursor sobre la tarjeta (de −1 a 1) se convierte en `rotateY(x·14°) rotateX(−y·14°)`.
- **Reflejo**: una capa con `linear-gradient(115deg)` que tiene una franja clara, `background-size: 260%` y `mix-blend-mode: screen`. Su `background-position` se mueve con el cursor.
- **Foco**: un `radial-gradient` de 240px que sigue al cursor mediante las variables CSS `--x` y `--y`.
- Al salir, vuelve a 0 con `transition .5s cubic-bezier(.2,.8,.2,1)`.
- En reposo flota sola con un vaivén de seno y coseno.
- Con `prefers-reduced-motion`, la tarjeta queda quieta.

Contenido: [nombre, cargo, ciudad, número, foto de fondo].

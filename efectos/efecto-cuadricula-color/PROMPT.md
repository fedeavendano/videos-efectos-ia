# Prompt — Cuadrícula en gris que revela el color con el cursor

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) con una **cuadrícula de tarjetas con foto que se ve en blanco y negro, salvo en un círculo de color que sigue al cursor**.

**Página**
- Fondo [café muy oscuro `#15110e`], título serif ([DM Serif Display]) y subtítulo centrados.

**Cuadrícula**
- 3 columnas de hasta 300px con 18px de separación: 2 columnas en tablet y 1 en móvil.
- Tarjeta con esquinas de 22px y 10px de padding.
- Cada tarjeta tiene su color de acento en la variable `--c` ([ámbar, azul, coral, verde, naranja, lila]). Su fondo es un degradado de ese color a oscuro.
- Contiene una foto vertical con esquinas de 14px y, debajo, título, lugar y un @usuario en el color de acento.

**Velo gris (la clave)**
- Un único `div` absoluto encima de toda la cuadrícula, con `backdrop-filter: grayscale(1) brightness(.78)` y `pointer-events: none`.
- Su máscara: `radial-gradient(circle var(--r) at var(--x) var(--y), transparent 0%, #0003 35%, #000c 70%, #000 100%)`. Debajo del cursor queda un hueco a todo color que se funde a gris.
- En JS, `--x` y `--y` persiguen al cursor con inercia (lerp 0.12 por cuadro). El radio `--r` crece a 300px al entrar y vuelve a 0 al salir, también suave.

**Detalle por tarjeta**
- Al pasar el cursor, la tarjeta sube 4px.
- Aparece un borde de 1.5px hecho con un `radial-gradient` del color de acento centrado donde está el cursor. Se recorta como borde con `mask-composite: exclude`.
- Con teclado (`tabindex="0"`), el foco centra el círculo de color sobre la tarjeta enfocada.

Contenido: [6 fotos verticales, títulos, lugares, usuarios y colores de acento].

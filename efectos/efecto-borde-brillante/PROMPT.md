# Prompt — Borde de tarjeta que brilla cerca del cursor

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) con **tarjetas oscuras cuyo borde se ilumina solo cuando el cursor se acerca al contorno**. El brillo apunta hacia donde está el cursor.

**Página**
- Fondo [azul noche `#0a0c14`] y [3] tarjetas en fila (en móvil, 1 columna), con 22px de separación.

**Tarjeta**
- Esquinas de 20px, fondo degradado oscuro y borde interior de 1px muy tenue.
- Contiene un ícono blanco de 36px, un título de 19px y un texto gris.
- Dos variables CSS que se actualizan desde JS: `--a`, el ángulo hacia el cursor, y `--o`, la intensidad de 0 a 1.

**Brillo (dos pseudo-elementos)**
- `::before`: el borde de color.
  - Es un `conic-gradient(from calc(var(--a) − 60deg), transparent, [ámbar #ffb547] 40°, [magenta #ff4fa3] 60°, [violeta #8b5cff] 80°, transparent 120°)`.
  - Se recorta a un anillo de 1.5px con `padding` + `mask-composite: exclude`.
- `::after`: el mismo cónico con un 40% de opacidad, `blur(14px)` y `z-index: −1`, como halo.
- Ambos usan `opacity: var(--o)` con una transición de 0.25 s.

**JS** (un solo `pointermove` en la ventana)
- Para cada tarjeta, calcula la distancia del cursor al borde más cercano, tanto si está dentro como fuera.
- La intensidad es `--o = max(0, 1 − distancia / 90px)`: en el centro de la tarjeta se apaga.
- El ángulo es `--a = atan2(cursor − centro) + 90°`, para que 0° sea arriba.
- Al salir el cursor de la ventana, todas vuelven a `--o: 0`.

Contenido: [3 íconos, títulos y textos].

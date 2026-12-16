# Prompt — Tarjetas que se apilan al hacer scroll

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) con una **pila de tarjetas con foto que se van apilando al hacer scroll**, como postales que caen una encima de otra.

**Página**
- Fondo [crema `#f3ede4`], texto [café oscuro `#231a14`] y acento [terracota `#c4582f`].
- Arriba, un encabezado: etiqueta pequeña en mayúsculas, un título serif grande ([Fraunces 700]), una línea de descripción y un indicador animado de "Haz scroll" (un ratón con la rueda bajando).
- Contenedor centrado de máximo 1040px.

**Tarjetas** ([5])
- Cada una es `position: sticky`, con `top` = 70px + índice × 16px, para que se vea un filo de las de atrás.
- Alto `min(56vh, 460px)`, esquinas de 26px, sombra suave y una separación de 22vh entre tarjetas en el flujo.
- La foto ocupa toda la tarjeta (`object-fit: cover`), con un degradado oscuro abajo. Abajo a la izquierda va el lugar en mayúsculas pequeñas y el título serif; abajo a la derecha, una píldora de vidrio con "01 / 05".

**Animación (JS ligado al scroll, con `requestAnimationFrame`)**
- Para cada tarjeta, calcula cuánto ha avanzado la siguiente sobre ella, de 0 a 1.
- La tarjeta de atrás se encoge un 4.5% por cada tarjeta que ya tiene encima (máximo 4), más un 4% según ese avance. Usa `transform-origin: 50% 0`.
- Su foto pasa de `scale(1.12)` a `1.04` y se oscurece y desatura (brillo −17% por nivel).
- Al subir, todo se desapila en sentido inverso.
- Con `prefers-reduced-motion: reduce`, no hay escalas ni filtros; solo el sticky.

Contenido: [5 fotos horizontales, lugares y títulos].

---

**Tip**: usa fotos con el sujeto en la parte de arriba, porque al apilarse solo se ve el filo superior de las de atrás.

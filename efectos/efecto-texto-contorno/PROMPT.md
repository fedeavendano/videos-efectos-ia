# Prompt — Marquesina de texto en contorno que se ilumina

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) con **dos filas de frases enormes en contorno que se desplazan en sentidos opuestos**. La frase bajo el cursor se rellena de color y brilla.

**Escenario**
- Franja fija de 1884×384 px, escalada con `transform: scale()` al ancho de la ventana. Fondo [azul marino `#0a1226`] con dos brillos radiales muy suaves.

**Filas**
- Cada fila repite su lista de frases 4 veces y se anima de `translateX(0)` a `translateX(-50%)`, lineal e infinito (~65 px/s): fila 1 hacia la izquierda en 100 s, fila 2 hacia la derecha (`reverse`) en 115 s.
- Frases en mayúsculas, 112px, tipografía condensada pesada ("Anton", "Bebas Neue", Impact). Texto transparente con `-webkit-text-stroke: 1.6px` del color de la fila: fila 1 [lima `#c6f432`], fila 2 [celeste `#7dd3fc`].
- Entre frases, un ✦ pequeño del mismo color.
- Al pasar el mouse sobre una frase: `color` pasa al color de la fila y aparece un `text-shadow` de brillo de 40px, en 0.35 s.

**Demo automática**
- Mientras nadie mueva el mouse, un cursor dibujado (SVG blanco) recorre las dos filas (tramos de 1.4 s, easing in-out cúbico). Con `document.elementsFromPoint` se encuentra la frase bajo él y se le pone la clase `.lit`, con el mismo estilo que `:hover`.
- Al primer movimiento real del mouse, la demo se apaga.

Frases: fila 1 [tus 3 frases], fila 2 [otras 3].
Con `prefers-reduced-motion: reduce`, las filas quedan quietas (el efecto al pasar el mouse sigue).

---

**Tip**: frases cortas de 2 o 3 palabras se leen mejor en movimiento. Si tu tipografía es más delgada, sube el contorno a 2px.

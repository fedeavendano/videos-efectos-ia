# Prompt — Lista de servicios con imagen que sigue al cursor

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) con una **lista de servicios grande, tipo editorial**: al pasar el cursor por una fila se activa y una foto flota pegada al cursor.

**Escenario**
- Escenario fijo de 1848×756 px, escalado con `transform: scale()` a la ventana. Fondo [crema `#f3efe7`], texto [`#14141a`], acento [azul `#2f5bff`].
- Encabezado: "[Elige tu servicio.]" en 64px y peso 800 a la izquierda, y un párrafo gris a la derecha.

**Filas** (5, de 112px de alto, con líneas finas entre ellas)
- Columnas: número ("01"), título de 62px y peso 800 con una descripción gris a su lado, etiquetas grises a la derecha ("[Producto · Retrato]") y una flecha ↗ al final.
- Fila activa: el título se pone [azul] y se mueve 22px a la derecha; las etiquetas se oscurecen y se mueven 12px a la izquierda; la flecha aparece (opacidad y un pequeño desplazamiento). Todo en 0.45 s con `cubic-bezier(.2,.8,.2,1)`.

**Imagen flotante**
- Una caja de 380×280px con esquinas de 18px y sombra, que sigue al cursor con retraso: cada fotograma se acerca un 14 % a la posición del cursor.
- Se inclina según la velocidad horizontal (hasta ±10°).
- Aparece (opacidad + escala de 0.6 a 1) al entrar en una fila y desaparece al salir de la lista.
- Contiene una foto por fila apilada; al cambiar de fila, la nueva hace fundido y baja de escala 1.12→1.

**Demo automática**
- Mientras el usuario no mueva el mouse, un cursor dibujado (SVG de flecha) recorre la lista hacia abajo y hacia arriba con un vaivén lateral (tramos de 1.2 s con easing in-out cúbico) y activa las filas igual que el mouse real.
- Al primer movimiento real, la demo se apaga y el cursor dibujado se desvanece.

Contenido: [5 servicios con descripción, etiquetas y foto].
Con `prefers-reduced-motion: reduce`, sin transiciones.

---

**Tip**: usa fotos con el mismo tratamiento de color para que el cambio entre filas se vea como una sola pieza.

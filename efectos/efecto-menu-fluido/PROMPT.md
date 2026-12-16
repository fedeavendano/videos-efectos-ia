# Prompt — Menú fluido con banda de marquesina

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) con un **menú de filas a pantalla completa**. Al pasar el cursor por una fila, una banda de color entra **desde el borde por donde llegó el cursor**, con el nombre y fotos en píldora desplazándose como marquesina.

**Página**
- Fondo [café negro `#120c08`] y texto [hueso `#f7ecdf`].
- Una cabecera pequeña en mayúsculas.
- Las [4] filas se reparten el alto restante (`flex: 1`, mínimo 90px), separadas por líneas de 1px muy tenues.
- Cada fila es un enlace con el nombre centrado en serif ([Instrument Serif], `clamp(40px, 6vw, 84px)`).

**Banda** (creada por JS dentro de cada fila)
- Es un `div` absoluto de color [ámbar `#ffb547`], con texto [café oscuro], `overflow: hidden` y `aria-hidden`.
- Dentro lleva dos pistas iguales y seguidas, para que el bucle no se corte. Cada pista repite 4 veces "[nombre en itálica] + píldora": una foto de unos 150×70px con esquinas de 999px.
- Las pistas se animan con `translateX(0 → −100%)` en 14 s lineales e infinitos.

**Entrada y salida**
- Al entrar, se mira si el cursor está en la mitad de arriba o en la de abajo de la fila.
- La banda se coloca sin transición en `translateY(−101%)` (arriba) o `101%` (abajo), y su contenido interior en el valor opuesto. Se fuerza un reflow y se anima todo a 0 en 0.6 s con `cubic-bezier(.19,1,.22,1)`.
- Como banda y contenido se mueven en sentidos contrarios, el texto parece quieto mientras la banda lo descubre.
- Al salir, la banda se va por el borde más cercano al cursor.
- Con teclado, el foco abre la banda desde abajo.
- Con `prefers-reduced-motion`, sin marquesina ni transiciones.

Contenido: [4 nombres de lugares y una foto por cada uno].

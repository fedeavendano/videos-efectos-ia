# Prompt — Logo reveal: el icono se dibuja, encaja y revela el nombre

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + SVG + JavaScript puro, sin librerías) con una **animación de logo reveal de 5 segundos en bucle**: las piezas del icono se dibujan con trazo luminoso, flotan y encajan de golpe, el logo real ocupa su lugar y el nombre aparece con un borde de luz. Al final, un barrido de brillo.

**Material**
- Logo original: [URL O ARCHIVO DE TU LOGO, PNG o WebP con fondo transparente]. Al final se muestra **intacto**, tal cual, sin redibujar.
- Icono en vectores: [SVG DE TU ICONO, o "aproxímalo con formas simples"]. Divídelo en 3–5 piezas: el contorno principal, las piezas internas (cuadritos, puntos, líneas) y un detalle de acento (destello o estrella). Úsalas solo para la animación; luego ceden su lugar al logo original.
- Colores del degradado: [violeta `#6a2ff2` → azul `#3b6cf2` → cian `#1fe0f2`], o los de tu marca.

**Escenario**
- Un `<svg>` cuadrado de 1080×1080 (escala con `min(100vw,100vh)`), centrado sobre fondo [`#0c0a1b`].
- Un brillo radial suave detrás del logo (violeta `#4b2fd6` al 28 %, que se apaga hacia afuera), en una capa con `mix-blend-mode: screen` para que no deje un recuadro.

**Cómo se mueve (la parte importante, con el tiempo `t` de 0 a 5 s)**
1. **Trazo (0.25–1.75 s):** cada pieza se dibuja con `stroke-dasharray` y `stroke-dashoffset` (usa `getTotalLength()`), escalonadas: contorno de 0.25 a 1.7 s; piezas internas desde 0.55 s, separadas 0.13 s; acento de 0.9 a 1.75 s. Trazo fino de 4px con el degradado de la marca y un filtro de brillo (`feGaussianBlur` de 7 + `feMerge`).
2. **Flotan desplazadas:** mientras se dibujan, las piezas están fuera de su lugar: las internas corridas a la izquierda (70px más 25px por pieza), el acento girado −90° y al 55 % de tamaño, el contorno al 108 %. Usa un factor `k` que va de 1 a 0.65 entre 0 y 2.3 s (easing in-out cúbico).
3. **Encaje de golpe (2.3–2.65 s):** `k` cae de 0.65 a 0 con ease-out cúbico. Todas las piezas llegan a su lugar a la vez. Justo ahí, un **destello**: el brillo de fondo sube con una campana `exp(-((t-2.7)/0.18)²)`.
4. **Grosor real (1.6–2.4 s):** el trazo pasa de 4px al grosor final del logo y las piezas sólidas se rellenan. El filtro de brillo se apaga entre 2.2 y 2.65 s.
5. **Cede al original (2.65–3.0 s):** la capa vectorial se desvanece y el icono del logo original aparece debajo, con una máscara de bordes suaves.
6. **Nombre con borde de luz (2.5–3.35 s):** el texto del logo original se revela de izquierda a derecha con una máscara: un `linearGradient` blanco→negro de 140px cuya posición avanza con easing in-out. Sobre el frente del barrido va una barra vertical de 6px color [lavanda `#b9a8ff`] con brillo, con opacidad `sin(π·w)·0.9` (aparece y se apaga). El texto entra además desde 24px a la izquierda.
7. **Barrido de luz (3.35–4.25 s):** una franja blanca inclinada (`skewX(-18deg)`, 320px de ancho, centro al 75 % de opacidad) cruza el logo de izquierda a derecha, recortada con una máscara con la forma del logo para que solo brille sobre él.
8. **Salida (4.4–5 s):** todo se desvanece y crece un 3.5 %, para que t=0 y t=5 sean el mismo cuadro vacío y el bucle no tenga corte.

**Detalles técnicos**
- Toda la animación sale de una función `render(t)` que calcula cada propiedad a partir de `t`. Nada depende del tiempo real, así que cada cuadro se puede reproducir exacto. El bucle llama a `render(((now - t0)/1000) % 5)` con `requestAnimationFrame`.
- Si la URL trae `?t=2.5`, congela ese cuadro (útil para capturas).
- Opción `?fondo=claro`: fondo `#f5f4f7`, versión clara del logo, brillo de fondo con `multiply` y barrido en violeta `#9d8cff`.
- Pon arriba del script, en constantes, la duración del bucle y los tiempos de cada fase.

---

**Tip**: funciona mejor con logos que tengan un icono de piezas separadas (formas, puntos, un destello) más el nombre a un lado. Si tu logo es solo texto, sáltate los pasos 1 a 5 y usa solo el revelado con borde de luz y el barrido.

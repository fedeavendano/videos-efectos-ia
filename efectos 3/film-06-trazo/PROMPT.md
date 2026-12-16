# Prompt — "Trazo": una sola línea que dibuja todo (30 s, horizontal)

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

> Estilo inspirado en un reel abstracto de motion design (bloques de color planos, formas geométricas, tipografía muy grande), pero con mecánica propia: **una línea continua con una punta de lápiz** que nunca se levanta y va dibujando cada escena.

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) que sea un **video animado de 30 segundos en horizontal (1920×1080)** para un estudio de identidad visual llamado **[Trazo]**.

**Técnica (importante):**
- `.stage` de 1920×1080 centrado y escalado con `transform: scale(min(innerWidth/1920, innerHeight/1080))`.
- Una sola función `render(t)` (0–30 s) que calcula TODO a partir del tiempo + `requestAnimationFrame` con `t % 30`. `?t=12` congela un fotograma (sirve para revisar y para exportar video). Respeta `prefers-reduced-motion` (muestra un fotograma final quieto).
- Helpers: `clamp`, `progress(t,a,b)`, `lerp`, easings (out-cubic, out-quint, in-out-cubic, back con rebote) y `rise()` (sube + desenfoque → nítido).
- Arranca el render solo después de `document.fonts.ready` (para medir bien las letras).
- Dibujo con SVG: `stroke-dasharray` = largo total y `stroke-dashoffset` animado; una "punta de lápiz" (círculo de 26 px con halo) se coloca con `getPointAtLength()` en el extremo del trazo.
- Paleta propia: tinta `#0f1115`, hueso `#ece6da`, menta `#3ddc97`, violeta `#7b5cff`, durazno `#ff9a6b`. Tipografías: **Syne 800** (titulares anchos) y **Space Mono** (etiquetas). HUD: arriba "[TRAZO — CARRETE 26]" y un código de tiempo; abajo **una línea de progreso** con un punto que avanza (la línea también es el tema).

**Escenas:**
1. **0–5 s · Tres formas, un trazo.** Fondo tinta. Un solo path (une los tramos y mide el largo de cada uno) entra desde la izquierda, dibuja un círculo, viaja y dibuja un cuadrado, viaja y dibuja un triángulo, y sale por la derecha. Cada forma **se rellena con rebote** al cerrarse (durazno, violeta, menta) y aparece su etiqueta mono "01 · círculo", etc. Titular: "[Todo empieza con una línea.]"
2. **4.3–9 s · Trazo gigante.** Un trazo de 1500 px de grosor barre la pantalla y la deja menta. "[UNA SOLA] / [LÍNEA.]" aparecen como texto SVG con contorno que **se dibuja letra por letra** y luego se rellena. Etiqueta "[sin levantar el lápiz]".
3. **8.6–13.6 s · Une los puntos.** Fondo violeta que entra en círculo. Titular "[Cada punto,] / [una decisión.]". Aparecen 10 puntos numerados (01–10) con rebote; la línea los une en orden formando una estrella, que se rellena en hueso.
4. **13.4–18.8 s · Diseño que se mueve.** Fondo tinta. "[Diseño que] [se mueve.]" (en menta). Una onda senoidal menta cruza la pantalla y ondula viva; encima, con `<textPath>`, corren las palabras "[RITMO · FORMA · COLOR · ESPACIO · CONTRASTE]". Al final la onda se aplana en línea recta.
5. **18.2–23.6 s · Mesa de trabajo.** Fondo hueso. La línea dibuja el rectángulo de una mesa de trabajo; dentro aparecen un isotipo (círculo + triángulo) que gira al entrar, 4 muestras de color que caen con rebote con su nombre y HEX, y un "Aa" con la ficha tipográfica. Etiqueta "[sistema de identidad · v1]".
6. **23.4–30 s · Firma.** Fondo tinta. "[trazo]" en Syne 800 enorme: el contorno se dibuja y luego se rellena; debajo una línea menta con la punta de lápiz subraya el logo. "[estudio de identidad visual]" y en mono "[una línea · mil formas · trazo.studio]".

Transiciones con recortes animados (`clip-path` circle/inset), siempre con easing.

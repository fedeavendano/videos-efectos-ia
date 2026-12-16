# Prompt — Promo de creadores de contenido con IA (30 s, horizontal)

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) que sea un **video promocional animado de 30 segundos en horizontal (1920×1080)** para una plataforma donde creadores virtuales con IA promocionan tu producto en redes. Marca: **[Pulso]**.

**Técnica (importante):**
- `.stage` de 1920×1080 escalado con `transform: scale(min(innerWidth/1920, innerHeight/1080))`.
- Función `render(t)` (0–30 s) + `requestAnimationFrame` con `t % 30`. `?t=12` congela un fotograma. Respeta `prefers-reduced-motion`.
- Helpers: `clamp`, `progress`, `lerp`, easings (outCubic, outQuint, inOutCubic, inOutQuint, outBack) y una función `rise()` que sube y desenfoca→enfoca cualquier elemento.
- Estética: fondo casi blanco `#fbfcfd` con 3 manchas de color muy desenfocadas (menta `#c8f3e4`, celeste `#d3e3ff`, lila `#e6dcff`) que flotan todo el tiempo. Acento azul eléctrico `#2f6bff`. Tipografía Inter Tight 700, letter-spacing -0.03em; texto secundario gris `#a7adba`.

**Escenas:**
1. **0–7.5 s · Titular con avatares.** Una píldora blanca con sombra sube flotando y se expande hasta desaparecer, dando paso al titular centrado en 2 líneas: "[Deja que] (4 avatares circulares superpuestos que saltan uno por uno) [creadores IA]" / "[promocionen tu] **[app → producto → marca]**". La última palabra cambia dos veces en una ranura vertical (el ancho se ajusta midiendo cada palabra) y la final queda en azul.
2. **7.3–11.3 s · Conoce a tu creador.** Izquierda: "[Conoce a tu creador IA.]". Derecha: un marco vertical redondeado (470×860) con un reel de retratos que avanza tipo TikTok con 3 saltos rápidos (con desenfoque durante el salto) y una etiqueta flotante "● [@sofi.ia · 2.1 M seguidores]".
3. **11.1–15.3 s · Abanico de teléfonos.** "[Slideshows y videos de reacción.]" arriba y 5 teléfonos con fotos, etiqueta (slideshow/reacción) y subtítulo que suben desde abajo y se abren en abanico; el del centro, más grande.
4. **15.1–19.1 s · Publica en todas.** Izquierda: "[Publica en Reels, Shorts y Stories.]" con 3 íconos negros redondeados genéricos (play, cámara, estrella) que saltan. Derecha: 3 teléfonos que entran desde la derecha, flotan levemente y reciben una etiqueta verde "✓ publicado".
5. **18.9–23.1 s · Aprende qué funciona.** Izquierda: "[Aprende qué funciona.]". Derecha: tarjeta "Vistas · últimos 30 días" con contador 0→[48.2K], insignia "↑ 38 %", gráfica de línea azul que se dibuja (stroke-dashoffset) con un punto que la recorre y área degradada, y 3 miniaturas: dos reciben ✕ rojo y se apagan; la ganadora recibe ↑ verde y contorno.
6. **22.9–26.9 s · Nunca grabas.** Izquierda: "[Nunca grabas ni editas.]". Derecha: un muro inclinado (-14°) de 3 columnas de fotos que se desplazan verticalmente en sentidos opuestos.
7. **26.7–30 s · Marca + CTA.** Un ícono cuadrado azul (pulso/latido en SVG) cae con rebote, se desliza a la izquierda y aparece "[Pulso]" con máscara. Debajo: "[Tu marketing en] [piloto automático.]" y un botón "[Empieza gratis →]" + "[pulso.ai]"; un cursor entra y da clic con onda azul.

Usa retratos verticales (c01…c12) y fotos de estilo de vida (v01…v12) de stock en `fotos/`. Todo con easing y sombras azuladas suaves.

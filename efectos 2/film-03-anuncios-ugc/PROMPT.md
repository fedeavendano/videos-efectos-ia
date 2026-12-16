# Prompt — Promo de generador de anuncios UGC (30 s, horizontal)

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) que sea un **video promocional animado de 30 segundos en horizontal (1920×1080)** para una herramienta que crea anuncios estilo UGC con IA a partir del link de un producto. Marca: **[clipora]**.

**Técnica (importante):**
- `.stage` de 1920×1080 escalado con `transform: scale(min(innerWidth/1920, innerHeight/1080))`.
- Función `render(t)` (0–30 s) + bucle `requestAnimationFrame` con `t % 30`. `?t=12` congela un fotograma. Respeta `prefers-reduced-motion`.
- Helpers: `clamp`, `progress`, `lerp`, easings (outCubic, outQuint, inOutCubic, inOutQuint, outBack), fundido por escena y cursor SVG que sigue puntos `[t, x, y]` y aprieta al hacer clic.
- Tipografía: Inter Tight 500–800, letter-spacing negativo. Paleta: claro cálido `#f7f3ef` con manchas rosadas → oscuro `#0c0c0e`; acento rosa intenso `#ff3d7f` y degradado rosa→durazno `#ffb36b`.

**Escenas:**
1. **0–3 s · Tipografía cinética (fondo claro).** "tu próximo" + una palabra rosa en una ranura que gira como tragamonedas: [anuncio → hit → viral → anuncio.].
2. **3–7 s · La app.** Sube una ventana blanca con barra lateral ([crear, competencia, hooks, anuncios ugc, resultados]) y el titular "[pega el link de tu producto]". Se escribe "[tienda.com/termo-acero]" en el campo (borde rosa), el cursor da clic en "generar anuncios →" y desde el botón crece una **lente circular** con borde de vidrio que muestra una cuadrícula de retratos verticales; la lente se expande hasta cubrir la pantalla y todo pasa a oscuro.
3. **7–10.6 s · Muro 3D.** Cuadrícula de 8×3 tarjetas 9:16 con retratos, en perspectiva (`rotateY ~-20°`), desplazándose. Las tarjetas se oscurecen salvo 3 que crecen con contorno rosa brillante y una etiqueta blanca "[hook ganador]".
4. **10.5–14.4 s · Hooks.** Etiqueta pequeña "[3 HOOKS QUE YA FUNCIONAN EN TU NICHO]" y tres filas grandes que entran desde la izquierda: "[pov: cambiaste tu café de las 3pm por esto]" 94, "[no pensé que un termo pudiera hacer esto]" 91, "[3 razones por las que ya no compro botellas]" 86. El puntaje cuenta desde 0 y una barra degradada se llena debajo de cada fila.
5. **14.3–19.4 s · Carrusel en cilindro.** "generando **N** / 24 anuncios ugc" con contador. 18 tarjetas verticales en un anillo 3D (`rotateY(i·20°) translateZ(900px)`, `backface-visibility:hidden`) que gira; cada tarjeta enciende un punto verde al estar lista. Brillo rosa difuso en el piso.
6. **19.2–23.5 s · Lanzar campaña.** Teléfono con un anuncio UGC (foto, subtítulo grande, íconos laterales, botón "Comprar ahora") y un panel oscuro "lanzar campaña": 3 interruptores ([Reels, Shorts, Stories]) que el cursor activa uno por uno, un slider de presupuesto que sube de $10 a $50/día y el botón "[lanzar 24 anuncios]", que al clic se pone rosa: "✓ 24 anuncios en marcha".
7. **23.4–27.3 s · Números.** Pantallas de un dato con zoom y desenfoque: "[3.2x]" (el número tiembla mientras sube) "[retorno sobre la inversión]" → "[24]" "[anuncios activos, cero grabaciones]" → "[lanzado.]" en degradado rosa.
8. **27.2–30 s · Logo.** Ícono cuadrado redondeado en degradado rosa que entra girando con rebote, el texto "[clipora]" se desliza al lado y el eslogan "[anuncios que se hacen solos]".

Usa retratos verticales de stock en `fotos/` (p01…p20). Todo con easing, nada lineal.

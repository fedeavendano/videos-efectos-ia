# Prompt — "Pliegue": una web que se despliega como papel (30 s, horizontal)

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

> Estilo inspirado en una landing en 3D que se recorre en perspectiva (tonos claros, aire, profundidad), pero con mecánica propia: **la web nace doblada como un acordeón de papel**, se despliega panel por panel, cambia de tema volteando cada panel y al final se dobla en un **avión de papel** que sale volando.

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) que sea un **video animado de 30 segundos en horizontal (1920×1080)** para un creador de páginas web llamado **[Pliegue]**.

**Técnica (importante):**
- `.stage` de 1920×1080 centrado y escalado con `transform: scale(min(innerWidth/1920, innerHeight/1080))`.
- Una sola función `render(t)` (0–30 s) que calcula TODO a partir del tiempo + `requestAnimationFrame` con `t % 30`. `?t=12` congela un fotograma. Respeta `prefers-reduced-motion`. Arranca después de `document.fonts.ready`.
- Helpers: `clamp`, `progress(t,a,b)`, `lerp`, easings (out-cubic, out-quint, in-out-cubic, back) y `rise()` (sube + desenfoque → nítido).
- **Acordeón 3D:** 4 paneles de 1100×270 **anidados** (cada panel es hijo del anterior y cuelga de su borde inferior, `transform-origin: 50% 0`). Doblado = `rotateX(±179.4°)` alternando el signo; desplegado = 0°. Cada panel tiene una sombra que se oscurece a mitad del pliegue (`sin(π·k)`).
- Cámara: un contenedor con `perspective` y una "cámara" que combina `scale`, `rotateX` y `rotateZ` animados para pasar de vista inclinada a vista frontal.
- Cambio de tema: cada panel tiene frente y reverso (`backface-visibility:hidden`) y gira en Y 180° escalonado; los temas son variables CSS (`--bg`, `--fg`, `--ac`).
- Paleta: arena `#f1e9dc`, tinta café `#2b211b`, terracota `#d4572a`; tema noche `#171c33` + mostaza `#f2c14e`; tema verde `#e2e9dc` + `#3f6b4a`. Tipografías: **Fraunces** (serif, itálica para acentos), **Inter Tight** y **JetBrains Mono** (HUD).

**Escenas:**
1. **0–4.6 s · Prompt.** "¿Qué web *[necesitas?]*". Una barra de prompt escribe "[una web para mi restaurante de cocina de temporada]", el botón se pone terracota y la barra se encoge.
2. **3.9–14 s · Se despliega.** Aparece una tira doblada pequeña en perspectiva que crece; los paneles se despliegan uno tras otro (portada con foto, galería de 3 fotos, menú con precios, horario + mapa con pin). La cámara baja recorriendo la página y aparecen etiquetas negras con punto terracota: "[Portada lista]", "[Galería con tus fotos]", "[Menú con precios]", "[Horario y mapa]".
3. **14–19 s · Temas.** La página queda de frente. "Cambia el estilo con *[una frase.]*" + chips "✦ [modo noche, más moderno]" → la web gira panel por panel al tema noche; "✦ [más natural, tonos verdes]" → gira al tema verde.
4. **19–25.6 s · A volar.** "Y cuando esté lista, *[a volar.]*". La página se vuelve a doblar en acordeón, se encoge y sale un avión de papel que cruza la pantalla dejando una estela punteada.
5. **25.6–30 s · Marca.** "[pliegue]" en serif gigante: cada letra se despliega como papel (`rotateX` 95°→0 con rebote) con un doblez de luz en diagonal; la última letra en terracota. "Tu web, lista *[en un pliegue.]*" + "[pliegue.app]".

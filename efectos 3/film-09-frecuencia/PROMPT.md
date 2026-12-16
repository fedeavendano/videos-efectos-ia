# Prompt — "Frecuencia": un ecualizador LED que se vuelve palabras (30 s, horizontal)

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

> Estilo inspirado en un bumper de tipografía cinética (fondo negro, texto blanco muy pesado, acento neón, ritmo marcado), pero con mecánica propia: **una matriz LED de ecualizador que baila al ritmo y se reorganiza para escribir palabras**, palabras que llegan "cortadas en franjas" al golpe del beat y un editor de audio que borra muletillas.

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) que sea un **video animado de 30 segundos en horizontal (1920×1080)** para una app de podcast llamada **[Frecuencia]**.

**Técnica (importante):**
- `.stage` de 1920×1080 centrado y escalado con `transform: scale(min(innerWidth/1920, innerHeight/1080))`.
- Una sola función `render(t)` (0–30 s) que calcula TODO a partir del tiempo + `requestAnimationFrame` con `t % 30`. `?t=12` congela un fotograma (sirve para revisar y para exportar video). Respeta `prefers-reduced-motion` (muestra un fotograma final quieto).
- Helpers: `clamp`, `progress(t,a,b)`, `lerp`, easings (out-cubic, out-quint, in-out-cubic, back con rebote) y `rise()` (sube + desenfoque → nítido).
- Arranca el render solo después de `document.fonts.ready` (para medir bien las letras).
- **Audio falso pero determinista** a [120 bpm]: `kick(t) = .5 + .5·e^(-7·(t mod .5))` y `level(col, t)` = suma de senos × kick × envolvente central.
- **Matriz LED** en `<canvas>`: 96 columnas × 30 filas de celdas (18 px). Modo ecualizador: columnas simétricas desde el centro, celda pico en naranja. Modo palabra: la palabra se dibuja en un canvas oculto 10× más grande y se muestrea el centro de cada celda. Cambio de estado **columna por columna** de izquierda a derecha, con una franja de "estática" naranja en el frente del barrido. Celdas apagadas en gris muy oscuro (la rejilla siempre se ve).
- Paleta: negro `#0a0a0a`, hueso `#f1efe9`, naranja `#ff4d1a`, celeste `#8ec5ff`. Tipografías: **Bricolage Grotesque 800** e **IBM Plex Mono**. HUD de grabación: "● [FRECUENCIA — REC]" (el punto parpadea), "[120 BPM · 48 KHZ]", contador de tiempo y medidor en dB que sube con cada golpe.

**Escenas:**
1. **0–8.2 s · La matriz.** Línea plana (silencio) → el ecualizador cobra vida → se reorganiza en "[TU VOZ]" → vuelve a ecualizador → "[MERECE]" → "[SONAR]" (en naranja) → se apaga a una línea.
2. **8.2–12.4 s · Golpes.** "[GRABA.]", "[EDITA.]", "[PUBLICA.]" enormes, uno por golpe; cada palabra está hecha de 9 franjas horizontales (`clip-path: inset`) que llegan desplazadas al azar y se alinean con un temblor amortiguado. Etiqueta mono debajo ("01 / [graba desde el teléfono]"…). En "PUBLICA." el fondo se vuelve naranja y el texto negro.
3. **12.4–18.3 s · Editor.** "[Corta los] [«ehh»]." Una pista de onda de 190 barras que crecen; un cabezal celeste la recorre. Dos tramos se marcan en naranja con etiqueta ("[ehh · 0,8 s]", "[silencio · 1,4 s]") y **se colapsan** cerrando el hueco. Contador grande celeste "−0,0 s → −0,8 s → −2,2 s" y "[La IA limpia.] [Tú hablas.]".
4. **18.1–23.8 s · Publicar.** Ecualizador **radial** de 120 barras alrededor de una portada naranja "[EP 42]" que late con el beat. "[Un clic.]" a la izquierda y "[12 plataformas.]" + "[publicado a la vez]" a la derecha.
5. **23.5–30 s · Marca.** La matriz vuelve: línea → ecualizador → "[FRECUENCIA]" en hueso, y el audio sigue pasando **a través de las letras** (las celdas del logo dentro del nivel se pintan de naranja). "[Tu podcast,] [sin estudio.]" y "[graba · edita · publica — frecuencia.fm]".

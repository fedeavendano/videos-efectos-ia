# Prompt — "Andén": pantalla de salidas de paletas (30 s, horizontal)

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

> Estilo inspirado en un promo fintech suizo (fondo claro, retícula, tipografía grotesca, mucho aire), pero con mecánica propia: **un tablero de paletas tipo estación de tren (split-flap)** que voltea letras, más un mapa de metro, un boleto que se imprime y un sello.

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) que sea un **video animado de 30 segundos en horizontal (1920×1080)** para un servicio de envíos entre ciudades llamado **[Andén]**.

**Técnica (importante):**
- `.stage` de 1920×1080 centrado y escalado con `transform: scale(min(innerWidth/1920, innerHeight/1080))`.
- Una sola función `render(t)` (0–30 s) que calcula TODO a partir del tiempo + `requestAnimationFrame` con `t % 30`. `?t=12` congela un fotograma (sirve para revisar y para exportar video). Respeta `prefers-reduced-motion` (muestra un fotograma final quieto).
- Helpers: `clamp`, `progress(t,a,b)`, `lerp`, easings (out-cubic, out-quint, in-out-cubic, back con rebote) y `rise()` (sube + desenfoque → nítido).
- Arranca el render solo después de `document.fonts.ready` (para medir bien las letras).
- **Tablero de paletas:** cada celda tiene 4 mitades (arriba nueva, abajo vieja, hoja superior que cae con `rotateX` 0→-90° y hoja inferior que termina de caer 90°→0°). Programa por tablero: `[[tInicio, ['FILA 1', 'FILA 2']], ...]`. Cada celda pasa por 3–14 letras al azar (pseudoaleatorio con hash, para que sea determinista) antes de asentarse, con retraso escalonado por fila y columna.
- Paleta suiza: papel `#f4f3ef`, tinta `#121212`, gris `#8c8c88`, amarillo señal `#ffd400`. Tipografías: **Archivo** (titulares 500), **Archivo Narrow 700** (paletas) y **JetBrains Mono** (etiquetas). HUD con una línea fina: "[ANDÉN — RED DE ENVÍOS]", la sección actual al centro y un reloj que corre.

**Escenas:**
1. **0–5.3 s · Salidas.** "[Tu paquete también] / [tiene horario.]" (2.ª línea en gris). Tablero de 3×22 con columnas DESTINO / SALE / ESTADO que voltea hasta "[GUADALAJARA 09:40 RUTA]", "[MONTERREY 10:15 SALE]", "[MÉRIDA 11:05 RUTA]"; luego una celda de estado vuelve a voltear.
2. **4.9–10.5 s · En ruta.** Fondo tinta que sube. Paletas gigantes "[CDMX MÉRIDA]". Debajo una ruta de dos estaciones; un paquete amarillo viaja girando y la línea se pinta de amarillo detrás de él. Un tablero pequeño "LLEGA EN" voltea 06:40 → 05:10 → 03:30 → 01:45 → 00:00 y la etiqueta cambia a "entregado".
3. **10.2–15.7 s · La red.** Papel. "[32 ciudades.]" (pasa a gris) + "[Una sola red.]". A la derecha un mapa estilo metro con 3 líneas a 45° (tinta, gris y amarilla) que se dibujan, estaciones que aparecen con rebote y nombres en mono; un punto amarillo recorre la línea principal.
4. **15.4–20.7 s · Rastreo.** "[Rastreo] / [en cada andén.]". De una ranura negra sale un boleto blanco impreso (guía, origen, destino, peso), una línea perforada y un código de barras cuyas barras crecen una a una. Un **sello amarillo "[ENTREGADO]"** cae desde grande con rebote y el boleto tiembla.
5. **20.4–25.7 s · Datos.** Fondo tinta. Paletas gigantes "[98,7%]" + "[entregas a tiempo]"; luego vuelven a voltear a "[24/7]" + "[rutas activas, todo el día]".
6. **25.3–30 s · Marca.** Papel. Paletas "[ANDÉN]", barra amarilla que se dibuja, "[Envíos entre ciudades,] [en horas.]" y "[anden.mx]".

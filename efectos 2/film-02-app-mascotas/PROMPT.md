# Prompt — Promo de app para mascotas (30 s, horizontal)

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) que sea un **video promocional animado de 30 segundos en horizontal (1920×1080)** para una app que arma el kit ideal para tu perro. Marca: **[Huellita]**.

**Técnica (importante):**
- Todo dentro de un `.stage` de 1920×1080 escalado con `transform: scale(min(innerWidth/1920, innerHeight/1080))`.
- Una función `render(t)` (0–30 s) controla todo; un bucle `requestAnimationFrame` la llama con `t % 30` para que se repita. `?t=12` en la URL congela un fotograma. Respeta `prefers-reduced-motion`.
- Helpers: `clamp`, `progress(t,a,b)`, `lerp`, easings (outCubic, outQuint, inOutCubic, outBack) y fundido de escena entre a y b.
- Tipografías (Google Fonts): **Instrument Serif** para titulares (la última palabra en *itálica* de color) e **Inter Tight** para la interfaz.
- Paleta: verde azulado profundo `#123d3a`, crema `#f6f1e7`, coral `#ff7a59`, menta `#9fe0c9`.

**Escenas:**
1. **0–6.3 s · Muro de íconos.** Fondo verde profundo. Una cuadrícula enorme (16×11) de baldosas redondeadas semitransparentes con íconos de línea dibujados en SVG (hueso, huella, plato, pelota, casa, correa, collar, cama, pez, peine, arnés, medicina), inclinada en 3D (`rotateX ~30°, rotateZ ~-12°`) y deslizándose lento. Aparecen desde el centro hacia afuera; una baldosa central se resalta. Titular gigante en serif, palabra por palabra con desenfoque → nítido: "[Mil *marcas.*]" y luego "[Mil *dudas.*]".
2. **6–9.8 s · Transición circular a crema.** Un círculo crema crece desde el centro y cubre todo. Titular "[Solo lo *necesario.*]" y 5 tarjetas blancas con ícono + nombre ([Plato, Correa, Cama, Juguete, Arnés]) que saltan con rebote escalonado.
3. **9.6–15.3 s · A tu medida.** Izquierda: "[A tu *medida.*]". Derecha: sube un teléfono con la app (cabecera verde "Hola, [Toby] 🐾 · Kit de cachorro", barra de progreso que va de 0 a 62 %, lista de artículos que se van marcando con ✓). Tres etiquetas con foto ([Cachorro de 3 meses], [Vive en departamento], [Raza mediana]) entran desde la izquierda y se conectan al teléfono con líneas punteadas curvas que se dibujan.
4. **15.1–21.4 s · Paso a paso.** Foto de un perro ([fotos/perro2.jpg]) con una línea de escaneo menta que la recorre y recuadros punteados que aparecen sobre objetos; texto "◌ Identificando lo que ya tienes…" → "✓ 6 artículos identificados". Al lado, 4 tarjetas por etapa ([Cachorro 0–6 m], [Joven 6–12 m], [Adulto 1–7 años], [Senior 7+]) con casillas que se llenan con miniaturas de fotos y un contador de artículos.
5. **21.2–26.3 s · Con calma.** Tarjeta con anillo de progreso coral que va de 17 % a 100 % ("Kit de [Toby]"), titular "[Con calma *y cariño.*]" y 3 fotos tipo polaroid con pie en itálica que suben y quedan en abanico, meciéndose levemente.
6. **26–30 s · Marca.** Un corazón se dibuja con trazo (stroke-dashoffset) y dentro aparece una huella coral con rebote; debajo "[Huellita]" en serif itálica grande, el eslogan "[Todo lo que tu perro necesita, **paso a paso**.]" y la URL "[HUELLITA.APP]". Al final el círculo crema se cierra y vuelve al verde para repetir.

Usa fotos de stock de perros en `fotos/` (perro1…perro6). Sombras suaves, esquinas grandes y todo con easing.

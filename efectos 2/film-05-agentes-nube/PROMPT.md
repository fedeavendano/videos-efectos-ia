# Prompt — Lanzamiento de agentes de código en la nube (30 s, horizontal)

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) que sea un **video de lanzamiento animado de 30 segundos en horizontal (1920×1080)** para una app de escritorio cuyos agentes de IA siguen trabajando en la nube cuando cierras la laptop. Marca: **[Nimbo]**.

**Técnica (importante):**
- `.stage` de 1920×1080 escalado con `transform: scale(min(innerWidth/1920, innerHeight/1080))`.
- Función `render(t)` (0–30 s) + `requestAnimationFrame` con `t % 30`. `?t=12` congela un fotograma. Respeta `prefers-reduced-motion`.
- Helpers: `clamp`, `progress`, `lerp`, easings y `rise()` (sube + desenfoque → nítido).
- Estética oscura: fondo `#0d0f13`, paneles `#151920` con borde interior de 1 px, acento cian `#3ee6ff`, verde de éxito `#2ee27a`. Tipografías: **Inter Tight** (titulares 600), **Instrument Serif itálica en cian** para la palabra clave de cada titular y **JetBrains Mono** en mayúsculas para etiquetas ("✳ CUANDO TU LAPTOP DUERME").
- Indicadores de carga: círculos con borde cian que giran con `rotate(t·360°)`.

**Escenas:**
1. **0–4.5 s · La app.** Ventana de escritorio oscura en leve perspectiva 3D: barra lateral con la marca y 3 hilos de agente en curso ([Refactor de sesiones], [Test e2e inestable], [Límites de tasa]) con spinners, y un chat con el pedido del usuario, la respuesta del agente y pasos "hecho". La ventana se oscurece y aparece abajo a la izquierda: "[3 agentes.]" / *"[A mitad de tarea.]"*.
2. **4.3–7.6 s · Cierra la laptop.** Titular enorme "[Cierra la] *[laptop.]*" que pasa de muy desenfocado a nítido. Abajo, una laptop hecha con CSS (tapa con `transform-origin` abajo y `rotateX` de -12° a -86°) se cierra y el brillo cian de la pantalla se apaga.
3. **7.4–12.2 s · El traspaso.** Etiqueta mono "[CUANDO TU LAPTOP DUERME]", titular "[Tu trabajo se va] *[contigo.]*" y una píldora "● [Continuando en la nube]". A la derecha, 5 filas con ícono y subtítulo mono que se marcan con ✓ verde una por una: [Checkpoint guardado — 12 archivos · cambios sin commit incluidos], [Rama subida — feat/sesiones → origin], [Conversación transferida], [Hilo en la nube creado — sandbox · entorno y secretos], [El agente retoma — desde donde se quedó].
4. **12–16.2 s · Retoma.** "[HILO EN LA NUBE]" + "[Retoma justo donde] *[lo dejaste.]*". A la derecha, una terminal donde aparecen líneas con hora: checkout, restaurar contexto, ejecutar pruebas, "✓ 214 pruebas pasaron", commit y "abriendo pull request…".
5. **16–22.2 s · De noche al amanecer.** Foto de ciudad de stock ([fotos/ciudad.jpg]) con tinte azul nocturno y zoom lento. Titular "[Tú] *[duermes.]* [Ellos entregan.]" y 3 tarjetas de pull request de vidrio con barra de progreso cian; cada una termina en verde "✓ PR #… · listo para merge". Mientras tanto la ciudad pasa de noche a amanecer (brillo, saturación y tinte que se calientan) y aparece "[✳ 3 PULL REQUESTS LISTOS AL AMANECER]".
6. **22–26.2 s · Local cuando estás.** "[Local cuando] *[estás.]*". Dos nodos (laptop "EN ESTA LAPTOP" y nube "NUBE") unidos por una línea punteada; un punto cian viaja de la nube a la laptop, el brillo cambia de nodo y la tarjeta del hilo cambia su insignia de "☁ nube" a "◻ en esta laptop".
7. **26–30 s · Marca.** El contorno de una nube cian se dibuja con trazo y brillo, debajo "[Nimbo]", *"[Cierra la laptop.]"*, el botón claro "[Descargar para escritorio ↓]" y "[NIMBO.DEV]" en mono.

Todo con easing; nada de movimientos lineales.

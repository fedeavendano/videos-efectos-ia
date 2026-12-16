# Prompt — Bloque de razonamiento con temporizador ("Pensando…")

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) que simule un **asistente de IA pensando**. Muestra un encabezado "Pensando…" con brillo y un temporizador, y debajo los pasos que se van marcando. Al terminar, todo se colapsa en "Pensó durante 4.1s" y aparece la respuesta.

**Escena**
- Fondo [carbón cálido `#161412`] y columna de chat de 560px.
- Arriba a la derecha, la burbuja del usuario con "[pregunta]".
- Acento [ámbar `#ffb547`], tipografía [Geist] y [Geist Mono] para el tiempo.

**Encabezado** (un botón que expande y colapsa, con `aria-expanded`)
- Contiene un ícono de chispa ámbar, que gira mientras piensa, la etiqueta, el tiempo en monoespaciada con `tabular-nums` y un chevron.
- El chevron apunta arriba cuando está abierto y abajo cuando está cerrado.
- **Brillo** mientras piensa: la etiqueta usa `background: linear-gradient(90deg, gris, claro, ámbar, claro, gris)` con `background-size: 250%`, `background-clip: text` y `color: transparent`. Se anima `background-position` de 120% a −120% en 1.8 s, sin fin.

**Pasos** (una lista con una línea vertical tenue a la izquierda)
- Son [4]: "[Leyendo la pregunta] · [Revisando tus métricas] · [Comparando dos estrategias] · [Redactando la respuesta]", con duraciones de [0.9, 1.2, 1.1, 0.9] s.
- Un bucle con `requestAnimationFrame` actualiza el tiempo con un decimal y, según el tiempo transcurrido, agrega el paso que toca.
  - Cada paso entra deslizándose 4px desde arriba.
  - El paso actual va en blanco y negrita, con un punto ámbar que late.
  - Al pasar al siguiente, el punto se cambia por una ✓ que se dibuja con `stroke-dashoffset`.
- El expandir y colapsar usa `grid-template-rows: 0fr ↔ 1fr`, en 0.4 s.

**Final**
- El brillo se detiene y la etiqueta cambia a "Pensó durante" con el tiempo total.
- A los 0.5 s se colapsa, la respuesta aparece desde 6px más abajo con fundido y se muestra un botón "↻ Repetir".
- Con `prefers-reduced-motion`, sin animaciones.

Contenido: [pregunta, pasos, duraciones y respuesta].

# Prompt — "Fichero": un cajón de fichas que lo encuentra todo (30 s, horizontal)

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

> Estilo inspirado en un reel de una app de productividad (capturas flotantes, pestañas, notas adhesivas, sans + serif), pero con mecánica propia: **el desorden digital se archiva en un cajón de fichas de biblioteca**: las fichas se hojean para buscar, una salta al frente y al final se ordenan solas.

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) que sea un **video animado de 30 segundos en horizontal (1920×1080)** para una app para guardar enlaces y notas llamada **[Fichero]**.

**Técnica (importante):**
- `.stage` de 1920×1080 escalado, `render(t)` determinista 0–30 s, `?t=12` congela, `prefers-reduced-motion`, `document.fonts.ready`.
- Helpers: `clamp`, `progress`, `lerp`, easings, `rise()` y `hash()` (posiciones pseudoaleatorias deterministas).
- **Cajón:** un frente de madera con portaetiquetas de latón y jalador; detrás, fichas manila apiladas en profundidad (cada una un poco más arriba, más pequeña y más oscura). Separadores con pestañas de color: [LEER], [IDEAS], [RECETAS], [TRABAJO].
- **Hojeo de búsqueda:** las fichas de adelante se inclinan hacia el espectador (`perspective() rotateX(-62°)`, origen abajo) una tras otra hasta llegar a la buscada, que sube del cajón.
- **Orden automático:** 12 fichas en una retícula de 4×3 con una permutación desordenada; cada una viaja a su lugar alfabético en un arco (`y - sin(π·k)·120`) con giro leve, escalonadas.
- Paleta: madera `#2a1f17`, manila `#ecd9a8`, tinta `#241d17`, pistache `#b7d36b`, lila `#b9a7ff`, tomate `#ff7a4d`. Tipografías: **Schibsted Grotesk 800**, **Young Serif** (acentos y logo) y **Courier Prime** (fichas de máquina de escribir, HUD).

**Escenas:**
1. **0–5.9 s · Desorden.** Caen sobre la mesa pestañas, capturas y notas adhesivas ("[lo guardé en algún lado…]", "[link del video??]"). Se oscurecen y aparece "¿Dónde lo *[guardé?]*" + "[37 pestañas · 148 capturas · 22 notas sueltas]".
2. **5.4–12.4 s · Archivar.** El cajón sube desde abajo. Cada objeto vuela al cajón encogiéndose mientras las fichas caen en su lugar de atrás hacia adelante. "Todo, *[en su ficha.]*" El HUD cuenta fichas.
3. **12.4–19.6 s · Buscar.** Barra de búsqueda que escribe "[pan de masa madre]". Las fichas se hojean hacia adelante, la buscada salta y se agranda al frente con título serif, etiqueta [RECETAS] y una lista de 3 pasos. "Encuéntralo *[en un segundo.]*"
4. **19.2–25 s · Se ordena solo.** "Se ordena *[solo.]*" 12 fichas con inicial grande (A–L) desordenadas viajan en arco hasta quedar en orden alfabético. "[1.284 fichas · todas en orden]".
5. **24.8–30 s · Marca.** El cajón vuelve y se acerca; el portaetiquetas "[fichero]" brilla. "Guarda todo. *[Encuéntralo siempre.]*" + "[fichero.app — tu archivo personal]".

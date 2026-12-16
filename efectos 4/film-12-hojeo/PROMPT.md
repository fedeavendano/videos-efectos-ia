# Prompt — "Hojeo": un flipbook que cobra vida (30 s, horizontal)

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

> Estilo inspirado en un showreel de motion design (cuenta, rebotes, principios de animación, colores planos y vivos), pero con mecánica propia: **un cuaderno flipbook real en 3D** cuyas páginas se hojean cada vez más rápido hasta que el dibujo se anima solo.

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) que sea un **video animado de 30 segundos en horizontal (1920×1080)** para una app que anima bocetos llamada **[Hojeo]**.

**Técnica (importante):**
- `.stage` de 1920×1080 escalado, `render(t)` determinista 0–30 s, `?t=12` congela, `prefers-reduced-motion`, `document.fonts.ready`.
- Helpers: `clamp`, `progress`, `lerp`, easings y `rise()`.
- **Velocidad de hojeo:** una función `rate(t)` en páginas por segundo (0 → 1.8 → 12 → 0). Precalcula su integral en una tabla cada 10 ms para obtener `páginas(t)`; la parte entera es la página actual y la fracción es cuánto ha girado la hoja.
- **Cuaderno 3D:** página izquierda, página derecha y una hoja que gira con `rotateY(0 → -180°)` desde el lomo, con frente (dibujo de la página k) y reverso; sombra en gradiente que crece a mitad del giro. La página derecha muestra el dibujo de la página k+1.
- **Cada página es un SVG generado por función:** páginas 1–9 un círculo que se va trazando ("[¿una pelota?]"), 10–80 una pelota con *squash & stretch* que rebota sobre una línea, 81+ un pájaro que aletea, luego se colorea coral y aparece un sol amarillo. Renglones azules de cuaderno y número de página manuscrito.
- Paleta: fondo verde pizarra `#12332e`, papel `#fbf6ea`, grafito `#2b2b2b`, coral `#ff6b5b`, sol `#ffc531`. Tipografías: **Space Grotesk 700** (titulares), **Patrick Hand** (manuscrita), **DM Mono** (HUD con página actual y fps).

**Escenas:**
1. **0–6.4 s · Papel.** El cuaderno entra inclinado en 3D. "[Todo empieza] [en papel.]" Las páginas pasan despacio: el círculo se dibuja.
2. **6.6–13 s · Hojea.** "[Hojea.]" + "[la app anima tus páginas a 12 fps]". El ritmo acelera hasta 12 páginas por segundo: la pelota rebota con aplastamiento.
3. **13.2–20.2 s · Vida.** "[Cobra vida.]" + "[color, cielo y sol… con una frase]". El pájaro vuela, se pinta de coral y aparece el sol. El hojeo frena hasta detenerse.
4. **20.2–25 s · Fotogramas.** El cuaderno se aleja y de él salen 9 miniaturas que forman una tira de fotogramas ondulada: "Cada página, *[un fotograma.]*"; vuelven al cuaderno.
5. **25–30 s · Marca.** La tapa coral se cierra sobre el cuaderno y queda al frente con "[hojeo]" y "[dibuja · hojea · anima]". "Tus bocetos, *[animados en segundos.]*" + "[hojeo.app]".

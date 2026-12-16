# Prompt — "Cifra": candado de tambores giratorios (30 s, horizontal)

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

> Estilo inspirado en un showreel geométrico (fondo negro, formas sólidas, cromados y acentos de color), pero con mecánica propia: **las palabras son tambores de un candado de combinación en 3D** que giran letra por letra hasta "abrir" el mensaje.

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) que sea un **video animado de 30 segundos en horizontal (1920×1080)** para un gestor de contraseñas llamado **[Cifra]**.

**Técnica (importante):**
- `.stage` de 1920×1080 escalado, `render(t)` determinista 0–30 s, `?t=12` congela, `prefers-reduced-motion`, `document.fonts.ready`.
- Helpers: `clamp`, `progress`, `lerp`, easings (back con rebote fuerte) y `rise()`; `hash()` pseudoaleatorio para letras de relleno.
- **Tambor 3D:** prisma de 12 caras (`rotateX(j·30°) translateZ(r)`, con `r = h / (2·tan(π/12))`). Las primeras caras llevan las letras de las palabras objetivo y el resto letras/símbolos al azar. Cada cara lleva una capa negra cuya opacidad depende del coseno del ángulo (sombreado). Debajo, un LED que se enciende verde al fijarse.
- `drumRow(id, palabras, programa, tamaño)`: el programa es `[[tInicio, índiceDePalabra, vueltas]]`; cada tambor gira con retraso escalonado y frena con *ease back* (pasa de largo y regresa).
- La fila tiene una **ventana con máscara** (`mask-image` en degradado vertical) para que solo se vea la cara frontal y un poco de las vecinas.
- Paleta: negro `#0b0b0c`, crema `#efe8da`, oro `#d9a441` (tambores en degradado dorado), esmeralda `#13a06f` (palabra final). Tipografías: **Unbounded 800** y **Space Mono**.

**Escenas:**
1. **0–11.2 s · Candado.** Fila de tambores que gira a "[TU CLAVE]", luego a "[SEGURA.]" y por último a "[SIEMPRE.]" (caras esmeralda). Texto pequeño "[una bóveda que solo tú abres]".
2. **11–16.4 s · Bóveda.** Transición circular. "[Siete anillos.] [Una sola llave:] [la tuya.]" Una bóveda de 7 anillos con marcas; cada anillo gira hasta alinear su muesca (se vuelve verde). El candado del centro se abre, la bóveda crece y se desvanece, y entran 4 tarjetas de contraseñas ocultas con ••••.
3. **16–21.4 s · Generador.** "Claves *[imposibles]* de adivinar." Una fila de 16 tambores pequeños gira hasta "[K7#QM2!VX9$PL4&Z]"; una barra de fuerza se llena de oro a verde ("débil → buena → imposible de adivinar"). HUD: "intentos de adivinar: 10^31".
4. **21.2–25 s · Golpes.** Cortinas de color que suben: "[TUYA.]" (esmeralda), "[SOLO]" (crema), "[TUYA.]" (oro).
5. **24.8–30 s · Marca.** Tambores grandes giran a "[CIFRA]" en esmeralda. "Tus contraseñas, *[bajo siete llaves.]*" + "[cifra.app — cifrado de extremo a extremo]".

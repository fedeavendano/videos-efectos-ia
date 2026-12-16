# Prompt — "Revela": cuarto oscuro fotográfico (30 s, horizontal)

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

> Estilo inspirado en un showreel de generación de imágenes (fotos dentro de tipografía gigante, contadores, interfaces de prompt), pero con mecánica propia: **todo ocurre en un cuarto oscuro**: las fotos se revelan en la cubeta, un negativo pasa a color bajo la luz, las copias se secan en un tendedero y se eligen con lupa.

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) que sea un **video animado de 30 segundos en horizontal (1920×1080)** para una app de edición de fotos analógica llamada **[Revela]**. Usa 6 fotos propias o de stock en `fotos/foto1.jpg … foto6.jpg`.

**Técnica (importante):**
- `.stage` de 1920×1080 escalado, `render(t)` determinista 0–30 s, `?t=12` congela, `prefers-reduced-motion`, `document.fonts.ready`.
- Helpers: `clamp`, `progress`, `lerp`, easings y `rise()`.
- **Revelado:** una función `dev(k)` que devuelve un `filter` CSS: de papel en blanco (`brightness 2.6, contrast .15, saturate 0, sepia .5, blur 3px`) a imagen final (`brightness 1, contrast 1.05, saturate 1.1`).
- **Luz de seguridad:** una capa roja `#ff3b22` con `mix-blend-mode: multiply` encima de todo, que se apaga cuando "se prende la luz".
- **Negativo:** cada fotograma lleva `invert(1) hue-rotate(180deg)`; una barra de luz cálida recorre la tira y lo que queda detrás pasa a positivo.
- **Lupa:** un círculo con `overflow:hidden` que contiene una copia de la hoja de contactos escalada ×1.8 y desplazada para que el punto bajo la lupa quede en el centro.
- Paleta: cuarto oscuro `#120909`, rojo `#d8321f`, papel `#f3ece0`, ámbar `#f0a23b`. Tipografías: **Big Shoulders Display 900** (mayúsculas), **Instrument Serif** itálica (acentos) y **Fragment Mono** (HUD: rollo, toma, ISO).

**Escenas:**
1. **0–6.4 s · Cubeta.** "[TODA FOTO TIENE SU] *[momento.]*" Una cubeta se mece con ondas en el líquido; cae una hoja blanca y la foto aparece poco a poco. Un temporizador corre de 00:00 a 01:30.
2. **6–12.4 s · Negativo.** "[NEGATIVOS,] *[a color]* [EN UN PASE.]" Tira de película inclinada con perforaciones; la barra de luz la cruza y cada cuadro pasa de negativo a color.
3. **12–18.2 s · Tendedero.** Una cuerda con curva; 5 fotos entran deslizándose, quedan colgadas con pinzas, se balancean con amortiguación y se revelan una tras otra. "[CUELGA. ESPERA.] *[Revela.]*"
4. **17.8–24.6 s · Luz encendida.** Fondo papel que baja como persiana. "[ELIGE TUS] *[mejores tomas.]*" Hoja de contactos de 18 cuadros numerados; la lupa visita 3 tomas y un lápiz rojo las encierra en círculo. Contador "[18 tomas · 3 elegidas]".
5. **24.4–30 s · Marca.** Una hoja cae a la mesa y el logo "[revela]" aparece desde desenfocado con un halo rojo, como una copia que se revela. "[TUS FOTOS,] *[con alma de laboratorio.]*" + "[revela.app]".

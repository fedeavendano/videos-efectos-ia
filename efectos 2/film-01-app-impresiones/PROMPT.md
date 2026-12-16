# Prompt — Film de lanzamiento: app de impresiones (30 s, horizontal)

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) que sea un **video promocional animado de 30 segundos en horizontal (1920×1080)** para una app que convierte tus fotos en impresiones enmarcadas. Marca: **[lumen.]**.

**Técnica (importante):**
- Todo vive dentro de un `.stage` de 1920×1080 que se escala con `transform: scale(min(innerWidth/1920, innerHeight/1080))`, centrado y sobre fondo negro.
- Una sola función `render(t)` (t en segundos, 0–30) calcula opacidad y transformaciones de cada elemento. Un bucle `requestAnimationFrame` llama `render((ahora - inicio) % 30)`, así el video se repite solo.
- Utilidades: `clamp`, `progress(t, a, b)`, `lerp`, easings (`easeOutCubic`, `easeOutQuint`, `easeInOutCubic`, `easeOutBack`) y una función que muestra una escena entre a y b con fundido.
- Soporta `?t=12` en la URL para congelar un fotograma (útil para revisar). Con `prefers-reduced-motion` muestra un fotograma fijo.
- Un cursor (flecha SVG) que se mueve entre puntos clave `[tiempo, x, y]` con easing y "aprieta" al hacer clic, más un anillo de onda.
- Tipografía: Inter Tight (Google Fonts), pesos 500–800, letter-spacing negativo en títulos.

**Escenas:**
1. **0–3 s · Píldora → ventana.** Fondo gris cálido `#eeeeea`. Una píldora negra pequeña aparece con rebote en el centro, el cursor entra y le da clic; la píldora se estira hasta una ventana redondeada de 560×560 con una foto oscura y dramática ([fotos/abre.jpg]).
2. **3–7 s · Entrar a la foto.** La ventana crece a pantalla completa; la foto oscura hace zoom ×3 y se desvanece como si atravesáramos una puerta, revelando un paisaje luminoso ([fotos/paisaje.jpg]) con Ken Burns lento. Desde abajo sube una barra de búsqueda de vidrio esmerilado oscuro y se escribe letra por letra: "[atardecer sobre la montaña]".
3. **7–9.5 s · Orbe.** El paisaje se desenfoca y oscurece; aparece un orbe de vidrio circular (520 px) con otra foto adentro ([fotos/orbe.jpg]), brillo cálido, reflejo radial arriba a la izquierda. Texto debajo: "[Elige la foto que quieres conservar.]". El orbe se encoge y se va.
4. **9.5–14 s · Teléfono + navegador.** Fondo lavanda `#ebebfa` con 9 trazos SVG azules gruesos en degradado que ondulan como una ola. Sube un teléfono (bordes redondeados, isla dinámica) con pantalla de bloqueo: la foto de impresión, fecha, hora "9:41" grande y un widget de música de vidrio. El teléfono se va a la izquierda, entra un navegador por la derecha con una zona "Suelta tu foto aquí", y una miniatura de la foto vuela en arco del teléfono a la zona, que se ilumina en azul.
5. **14–21.5 s · Página de producto.** El navegador crece y muestra: a la izquierda la foto enmarcada (marco + paspartú) y a la derecha "[la impresión]", descripción, selector de **marco** (roble, negro, blanco), selector de **tamaño** segmentado (30×40 / 50×70 / 70×100) con resaltado deslizante, precio y botón "[Ordenar impresión]". El cursor elige marco negro (el marco cambia), elige 70×100 (el resaltado se desliza, el cuadro crece y el precio cuenta de $89 a $129) y da clic en el botón, que se vuelve una barra de progreso "Imprimiendo 0→100 %" y termina en "✓ ¡Lista! Va en camino".
6. **21.5–26 s · En la pared.** Pared gris clara con sombras de hojas difusas que se mecen. El cuadro negro cae con rebote y sombra realista; push-in lento. Texto pequeño abajo: "[Enmarcada a mano · en tu puerta en 48 h]".
7. **26–30 s · Marca.** Fondo `#eeeeea`, el logotipo "[lumen.]" en 250 px peso 800 sube letra por letra desde una máscara, y debajo "[Tus fotos, en tu pared.]".

Las fotos son de stock (pon las tuyas en `fotos/`). Que todo se vea nítido, con sombras suaves y movimientos con easing (nada lineal).

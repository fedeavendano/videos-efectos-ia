# Prompt — Efecto "chat de IA en vidrio sobre collage 3D"

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) con una demo animada de un **asistente de código que lee documentación**. Una ventana de vidrio esmerilado flota sobre un collage de tarjetas en 3D que se mueve sin parar.

**Escenario**
- Página con fondo `#f4f3f1`. En el centro, un escenario fijo de 1193×674 px con esquinas de 16px y `overflow: hidden`. Escálalo con `transform: scale()` para que ocupe ~92 % del ancho o ~94 % del alto de la ventana (lo que sea menor). Así todo se ve nítido a cualquier tamaño.

**Fondo (que se vea bien)**
- Un plano más grande que el escenario (170 % × 220 %) con 9 columnas de tarjetas de 230×300px, separación de 22px, esquinas de 18px, borde blanco de 6px y sombra suave.
- El plano está inclinado en 3D: `perspective: 1500px` en el padre y `rotateX(24deg) rotateY(-8deg) rotateZ(-14deg)` en el plano.
- Cada columna baja sin parar a unos 25 px/s: la pista tiene las tarjetas duplicadas y se anima de `translateY(-50%)` a `0`, lineal e infinito. Cada columna tiene una duración y un retraso distintos para que no vayan sincronizadas.
- Tarjetas: [URLs DE TUS IMÁGENES, o "arte por código": 3 `radial-gradient` de colores vivos sobre un `linear-gradient` oscuro; algunas con un "sol" circular brillante y una franja de horizonte, otras con rayas horizontales finas].
- Encima, un velo blanco MUY suave (radial, 28 % en el centro y 6 % en los bordes) para que el fondo se vea vivo y no lavado.

**Ventana de vidrio** (843×531, a 175px de la izquierda y 41px de arriba del escenario)
- Fondo `rgba(255,255,255,.74)` con `backdrop-filter: blur(26px) saturate(1.3)`, borde blanco translúcido, esquinas de 14px y sombra grande y suave.
- Barra superior de 50px: 3 puntos grises, un selector de pestañas ([Claude Code, Codex, Cursor, Gemini CLI, Windsurf] con un icono simple de color cada una; la activa en blanco con sombra) y, a la derecha, una píldora de estado con un punto ("llms.txt sin leer" en gris → "llms.txt leído" en verde).
- Abajo, un campo "Pregunta a [pestaña]…" blanco con un botón negro cuadrado con ↑.
- Debajo de la ventana, una barra de sugerencias en vidrio: "Prueba a preguntar:" + 3 chips. El chip activo va en negro.

**Animación del chat** (ciclo de 10 s que se repite; cada ciclo pasa a la siguiente pestaña y a la siguiente sugerencia)
1. 0 s: el contenido anterior se desvanece en 0.15 s y se limpia. Cambian la pestaña activa, el chip activo y el texto del campo. El estado vuelve a "sin leer".
2. 0.2 s: entra la burbuja oscura del usuario (sube 8px y aparece en 0.4 s, ease-out): "Lee el índice de documentación de [TU PRODUCTO] y responde mis preguntas basándote en él:", una píldora monoespaciada con [docs.tuproducto.com/llms.txt] y en negrita "Mi pregunta: …".
3. 1.0 s: aparece el paso 1 "Leer [docs…/llms.txt]" con un spinner y un dato gris a la derecha.
4. 2.2 s: el paso 1 cambia a ✓ verde y el estado pasa a "leído". 0.1 s después aparece el paso 2 ("Abrir la documentación de …" + el endpoint a la derecha) con spinner.
5. 2.9 s: el paso 2 cambia a ✓.
6. 3.1 s: un párrafo se escribe solo a ~55 caracteres/s con un cursor de bloque negro. El texto entre `comillas invertidas` se muestra como código en línea.
7. Al terminar: aparece un bloque de código gris claro y se agrega una línea cada 0.1 s, con los strings en verde. El cuerpo del chat hace scroll suave hasta abajo con cada línea.
8. Pausa hasta completar los 10 s y empieza el siguiente ciclo.

Contenido de los 3 ciclos: [tus 3 preguntas, con su paso 2, su párrafo y su bloque de código].

**Detalles**
- Usa `async/await` con `setTimeout` para la secuencia y `requestAnimationFrame` solo si hace falta.
- Con `prefers-reduced-motion: reduce`: fondo quieto, sin spinner y texto completo sin efecto de escritura (pero los ciclos siguen cambiando cada 10 s).
- Fuente: Inter o la del sistema. Código en `ui-monospace`.
- Contraste: el texto debe leerse perfecto sobre el vidrio. Si el fondo es muy oscuro o muy vivo, sube la opacidad blanca del vidrio a 0.8.

---

**Tip para grabarlo nítido**: abre la página en pantalla completa a 1920×1080 o más y graba a 30 o 60 fps. Como todo es HTML y CSS, se ve definido a cualquier resolución.

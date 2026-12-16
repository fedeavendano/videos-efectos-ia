# Prompt — Efecto "mosaico de fotos que se arma"

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) con un efecto de **mosaico de fotos que se arma solo** y forma una imagen grande.

**Cómo se ve**
- Fondo de página `#f4f3f1`. En el centro, un panel de 1590×675 px (máximo 94vw de ancho, mantiene la proporción), esquinas redondeadas de 16px, fondo `#ecebe9` y una sombra muy suave.
- Dentro del panel hay un `<canvas>` con una cuadrícula de **30 columnas × 12 filas** de cuadritos, con 3px de separación y esquinas de 3px.
- Cada cuadrito muestra una **miniatura distinta** (usa unas 12–14 miniaturas que se repiten al azar) y encima, con 65 % de opacidad, **el trozo de la imagen final que le corresponde a esa posición**. Así, cuando todos están en su lugar, se ve la imagen completa formada por fotos pequeñas.
- Imagen final: [URL DE TU IMAGEN — por ejemplo tu logo, tu producto o una foto tuya]. Ajústala tipo "cover" al tamaño del panel. Como el panel es panorámico, la imagen se va a recortar arriba y abajo: agrega una constante `FOCUS_Y` (de 0 a 1) que elija qué parte se conserva (0 = arriba, 0.5 = centro, 1 = abajo). Déjala en [0.5, o el valor que mejor encuadre tu imagen]. Al dibujar, la posición vertical es `(altoPanel - altoImagenEscalada) * FOCUS_Y`. Si no hay imagen, dibuja por código un paisaje nocturno: cielo degradado de azul marino a violeta y naranja en el horizonte, estrellas, una luna grande con brillo, montañas en capas, un lago con el reflejo de la luna y pinos oscuros a los lados.
- Miniaturas: [URLs DE TUS MINIATURAS, o "dibújalas por código": degradados de colores variados con iconos simples como montaña con sol, botella, audífonos, puerta en arco, persona, tarjeta con texto y plato].

**Cómo se mueve (la parte importante)**
1. El panel empieza vacío. La animación arranca cuando el panel entra en pantalla (IntersectionObserver, 50 % visible).
2. Cada cuadrito tiene un retraso aleatorio entre 0.1 s y 2.8 s (usa `0.1 + 2.7 * Math.pow(random, 0.85)` para que lleguen más hacia el final). Los que llegan después se dibujan encima.
3. Cada cuadrito tarda 1.4 s en encajar. Empieza desplazado hasta ±40px en X e Y, girado hasta ±14° y escalado al 115 %. Llega a su lugar con easing ease-out cúbico. Su opacidad sube de forma lineal de 0 a 1 en el primer 80 % de ese tiempo. El trozo de imagen se mueve y gira junto con el cuadrito.
4. A los 3.4 s, la imagen final completa aparece por encima de todo, pasando de opacidad 0 a 0.55 en 1.2 s, y tapa casi del todo las líneas de la cuadrícula. Luego se queda quieta.
5. Al hacer clic en el panel, la animación se repite.

**Detalles técnicos**
- Usa un generador aleatorio con semilla (mulberry32) para que el mosaico sea igual en cada carga.
- Respeta `devicePixelRatio` (máximo 2) para que se vea nítido. Recalcula todo al cambiar el tamaño de la ventana.
- Si el usuario tiene `prefers-reduced-motion: reduce`, muestra directamente el resultado final, sin animación.
- Pon en constantes, arriba del script, todo lo que se pueda ajustar: columnas, filas, separación, duración por cuadrito, tiempo de dispersión, momento y opacidad de la imagen final, opacidad del tinte y `FOCUS_Y`.

---

**Tip**: para que el efecto luzca, usa una imagen final con mucho contraste (un sol, una luna, un logo claro sobre fondo oscuro). Las imágenes planas o de un solo color casi no se notan en el mosaico. Si tu imagen es vertical o cuadrada y se pierde lo importante, sube o baja `FOCUS_Y`: por ejemplo, 0.8 si lo que quieres mostrar está en la parte de abajo.

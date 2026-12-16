# Prompt — "Rebote": un punto que escribe la frase rebotando (30 s, horizontal)

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

> Estilo inspirado en un reel de principios de animación (pelota que rebota + notas a mano), pero con mecánica propia: la pelota **escribe** la frase, un péndulo golpea palabras colgadas, una rampa enseña el easing y la pelota termina siendo el punto del logo.

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) que sea un **video animado de 30 segundos en horizontal (1920×1080)** para una escuela de animación llamada **[Rebote]**.

**Técnica (importante):**
- `.stage` de 1920×1080 centrado y escalado con `transform: scale(min(innerWidth/1920, innerHeight/1080))`.
- Una sola función `render(t)` (0–30 s) que calcula TODO a partir del tiempo + `requestAnimationFrame` con `t % 30`. `?t=12` congela un fotograma (sirve para revisar y para exportar video). Respeta `prefers-reduced-motion` (muestra un fotograma final quieto).
- Helpers: `clamp`, `progress(t,a,b)`, `lerp`, easings (out-cubic, out-quint, in-out-cubic, back con rebote) y `rise()` (sube + desenfoque → nítido).
- Arranca el render solo después de `document.fonts.ready` (para medir bien las letras).
- Estética: papel `#f2efe8`, tinta `#161616`, pelota coral `#ff5a36`, notas a mano en verde azulado `#0f8a7c`. Tipografías: **Anton** (titulares), **Caveat** (notas a mano), **JetBrains Mono** (HUD). HUD: arriba "[REBOTE — LECCIÓN 01]" y un contador "FOTOGRAMA 000"; abajo "[PRINCIPIOS DE ANIMACIÓN]".
- Pelota con física falsa: función `hop(t, inicio, saltos, base)` con arcos parabólicos entre aterrizajes; se **aplasta** (scaleX 1.38 / scaleY .62) en cada contacto y se **estira** en el aire según la velocidad vertical.

**Escenas:**
1. **0–7 s · La pelota escribe.** Una línea de base se dibuja de izquierda a derecha. La pelota cae desde arriba a la izquierda y rebota sobre la línea: **en cada caída nace una letra** de "[TODO REBOTA]" (Anton 300 px) que sale *desde dentro de la línea* con rebote (máscara con overflow hidden). En el espacio entre palabras da un salto más alto. Al final aterriza a la derecha de la última letra, hace 3 rebotes cada vez más pequeños y **se queda como el punto final**. Notas a mano: "¡aplasta!" con flecha en el primer contacto, "…y estira" en el aire, "el punto final también rebota" al final. Transición: la pelota crece hasta cubrir la pantalla.
2. **7–11.6 s · Palabras colgadas.** Fondo coral. Tres palabras cuelgan de hilos desde arriba ([ANTICIPA], [EXAGERA], [SUAVIZA]) a distintas alturas siguiendo un arco, y caen con rebote. Un péndulo (hilo + bola de tinta) toma impulso hacia atrás (anticipación) y barre de lado a lado; cada vez que pasa por una palabra, la palabra **se balancea** (oscilación amortiguada) y parpadea en crema.
3. **11–17.9 s · La rampa es una curva de easing.** Barrido a papel. Titular "[EL RITMO]" + nota a mano "[está en el espacio, no en la velocidad]". Una curva en S (ease-in-out) se dibuja como rampa; la pelota baja por ella lento-rápido-lento dejando **19 fantasmas** (círculos con contorno) que muestran el espaciado; notas "lento", "¡rápido!", "lento". Abajo, 3 pistas comparativas en bucle: lineal, suave y rebote. Sale empujando todo hacia arriba.
4. **17.2–22.9 s · Lecciones.** Fondo tinta. "[8 LECCIONES]" + nota coral "[cero teoría aburrida]". Rejilla de 8 tarjetas (4×2) que entran con rebote escalonado, cada una con una mini-animación en bucle: rebote, aplasta, péndulo, ola de puntos, giro por pasos, órbita, barras escalonadas, cuadrado↔círculo.
5. **22.3–26.4 s · Contador.** Papel. "+[3.200]" con dígitos tipo odómetro que ruedan y se asientan escalonados con rebote; **la pelota cae como el punto de miles**. Subrayado coral y nota "[alumnos ya hacen que las cosas se muevan]".
6. **26–30 s · Logo.** "[rebote]" en Anton minúsculas, letras que suben con rebote; la pelota entra desde arriba, rebota 4 veces y **se queda como el punto del logo**. Nota a mano "[escuela de animación]" y en mono "[aprende a mover cosas · rebote.escuela]".

Todo con easing; nada lineal salvo la pista "lineal" de la comparación.

# Prompt — "Chispa": reacción en cadena en una sola toma (30 s, horizontal)

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

> Estilo inspirado en un showreel de tipografía cinética (letras gordas, bloques de color, un punto que rebota como puntuación), pero con mecánica propia: **una máquina de Rube Goldberg en un solo plano**. La cámara sigue una canica y cada impacto dispara una palabra; al final la cámara se aleja y muestra toda la máquina.

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) que sea un **video animado de 30 segundos en horizontal (1920×1080)** para una app de lluvia de ideas para equipos llamada **[Chispa]**.

**Técnica (importante):**
- `.stage` de 1920×1080 centrado y escalado con `transform: scale(min(innerWidth/1920, innerHeight/1080))`.
- Una sola función `render(t)` (0–30 s) que calcula TODO a partir del tiempo + `requestAnimationFrame` con `t % 30`. `?t=12` congela un fotograma (sirve para revisar y para exportar video). Respeta `prefers-reduced-motion` (muestra un fotograma final quieto).
- Helpers: `clamp`, `progress(t,a,b)`, `lerp`, easings (out-cubic, out-quint, in-out-cubic, back con rebote) y `rise()` (sube + desenfoque → nítido).
- Arranca el render solo después de `document.fonts.ready` (para medir bien las letras).
- **Mundo grande** (11000×1700 px) dentro del stage, con fondo de puntitos. Las rampas, balancín, campana, poleas y cubeta son SVG; las fichas de dominó, tarjetas y palabras son divs.
- **Trayectorias por tramos** `[t0, t1, tipo, params]` con tipos: `fall` (caída con u²), `line` (rueda acelerando), `lin` (constante), `arc` (salto parabólico) y `loop` (rizo completo). Las canicas giran según la distancia recorrida.
- **Cámara**: sigue el punto de interés (canica, fichas o muro) promediando 6 muestras del pasado reciente para que sea suave; al final hace zoom de 1 a 0,17 para revelar la máquina completa.
- Paleta: crema `#f5efe2`, ciruela `#3a1442`, rosa `#ff3d8b`, mantequilla `#ffd84d`. Tipografías: **Bowlby One** y **DM Mono**. HUD: "[CHISPA — REACCIÓN EN CADENA]" y "TOMA ÚNICA · 000".

**La máquina (todo en un solo plano, 0–20.8 s):**
1. "[UNA IDEA]". Una canica rosa cae sobre una rampa, rueda y empuja 7 fichas de dominó que caen en cadena; sobre cada ficha aparece una letra de "[EMPUJA]".
2. La última ficha cae sobre un **balancín**, que lanza una canica amarilla por el aire: "[A OTRA,]".
3. Rueda por una rampa y golpea una **campana** que se balancea con anillos rosas: "¡DING!".
4. Baja por 3 rampas escalonadas; en cada caída aparece "[Y OTRA,]", cada vez más grande.
5. Cae en una **cubeta** colgada de una cuerda con dos poleas: la cubeta baja y sube una puerta ciruela ("[ideas guardadas ↑]") que revela un **muro de 28 tarjetas** que se voltean en ola diagonal (crema → rosa con un foquito). Contador "[1 IDEA] → [1.000 IDEAS]" y "[Y DE PRONTO]".
6. De la última tarjeta sale una canica rosa que baja una rampa larga: "[SIN]", "[JUNTAS]", "[ETERNAS.]"; hace un **rizo completo**: "[TODO EN UN TABLERO.]"; sale por un trampolín volando.
7. **Zoom out** que revela toda la máquina pequeña mientras la canica vuela fuera de cuadro.

**Cierre:**
- **20.4–24.4 s:** fondo ciruela en círculo, golpes de texto que caen desde grande: "[DE UNA]", "[IDEA]", "[A MIL.]" (en amarillo).
- **24–30 s:** logo "[chıspa]" (con **i sin punto**, U+0131); la canica rosa cae, rebota 3 veces y **se queda como el punto de la i**. "[lluvia de ideas] [para equipos.]" y "[una chispa enciende otra — chispa.team]".

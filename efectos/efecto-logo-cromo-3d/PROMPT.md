# Prompt — Logo 3D en cromo con luz de contorno

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único con **Three.js** (versión 0.170, cargado desde jsDelivr con un `importmap`) que convierta mi logo en una **pieza 3D de cromo espejo** sobre fondo negro, con luces de contorno de color, bloom, grano de película y un vaivén lento que reacciona al mouse.

**Material**
- Logo en vectores: [TU LOGO EN SVG, con rellenos, sin trazos]. Si alguna parte debe ir en otro color (un punto, un acento), dale un `id` en el SVG, por ejemplo `id="dot"`.

**Cómo se construye**
- Lee el SVG con `SVGLoader` y extruye cada forma con `ExtrudeGeometry`: profundidad 34, bisel de 7 de grosor y 3.2 de tamaño, 10 segmentos de bisel y 18 de curva, para que los bordes atrapen la luz.
- El SVG tiene la Y hacia abajo: voltea el grupo (`scale.y = -1`) y céntralo con `Box3`. Mételo en un grupo pivote para rotarlo desde el centro.
- Material principal: `MeshPhysicalMaterial` blanco, `metalness 1`, `roughness 0.06`, `clearcoat 1`, `clearcoatRoughness 0.03`, `envMapIntensity 1.25`.
- Material de acento (las piezas con `id="dot"`): igual pero de color [lavanda `#b9a6ff`] y `roughness 0.09`.

**Luz (lo que lo hace espectacular)**
- Reflejos: carga un HDRI de estudio (Poly Haven `studio_small_09_1k.hdr`, CC0) con `RGBELoader` y `PMREMGenerator`. Si no hay red, usa `RoomEnvironment` como respaldo.
- **Dos luces de contorno detrás del logo:** un `SpotLight` [violeta `#7a4dff`] arriba a la izquierda y otro [cian `#18d6ff`] abajo a la derecha, ambos atrás (z negativo) y muy intensos, para dibujar un borde de color alrededor del cromo.
- Una luz direccional blanca suave de frente.
- Una `PointLight` blanca que **barre** de lado a lado (`x = sin(t·0.4)·1400`) para que el brillo recorra el cromo.

**Post-procesado**
- `EffectComposer` con `RenderPass`, `UnrealBloomPass` (fuerza 0.28, radio 0.4, umbral 0.92: solo brillan los reflejos fuertes), un `ShaderPass` propio con **viñeta** (oscurece los bordes al 35 %) y **grano de película** (ruido de ±1.5 %), y `OutputPass`.
- Tone mapping `ACESFilmic`, exposición 1.1, `pixelRatio` máximo 2.

**Cómo se mueve**
- Vaivén lento y siempre legible: rotación en Y de `sin(t·0.25)·0.4` y una oscilación mínima en X. Flota arriba y abajo 8px.
- **Reacción al mouse con inercia:** guarda la posición del puntero de −1 a 1 y suavízala con `lerp(0.05)` cada cuadro. Suma `0.6·x` a la rotación en Y y `0.35·y` a la de X. Las luces de contorno se corren un poco con el mouse. Al salir el puntero, vuelve al centro.
- Cursor `grab`/`grabbing` sobre el canvas.

**Encuadre**
- Cámara en perspectiva de 30°. Calcula la distancia para que el logo ocupe ~70 % del ancho de la pantalla, o ~45 % del alto en pantallas verticales. Recalcula al cambiar el tamaño de la ventana.

**Detalles técnicos**
- Con `prefers-reduced-motion: reduce`, sin vaivén ni flotación (el mouse sigue funcionando).
- Expón `window.renderAt = frame` para poder renderizar un cuadro concreto (útil para capturas o video).

---

**Tip**: el cromo solo se ve bien si tiene algo que reflejar. Si el logo se ve gris o plano, sube `envMapIntensity` o la intensidad de las luces de contorno, no la de la luz de frente. Los logos con formas gruesas lucen más que los de líneas finas.

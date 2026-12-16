# Prompt — Menú lateral con capas de color escalonadas

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) con un **menú que entra desde la derecha precedido por capas de color**, y cuyos enlaces gigantes suben escalonados.

**Página**
- Foto de fondo a pantalla completa ([nave industrial con una silueta]) con un velo oscuro degradado.
- Abajo a la izquierda, un titular enorme en mayúsculas ([Archivo 900], `clamp(56px, 11vw, 170px)`) y una línea de texto.
- Cabecera fija: marca "[ONDA.]" a la izquierda, con el punto en [lima `#d6ff3f`], y a la derecha el botón "Menú +".

**Botón**
- La etiqueta es una ventana de 18px de alto con "Menú" y "Cerrar" apilados. Al abrir, se desplaza 18px hacia arriba.
- El "+" rota 225° y queda como "×".

**Capas y panel** (los tres con `position: fixed`, ancho `min(480px, 100%)`, pegados a la derecha)
- Capa 1 [lima], capa 2 [rosa `#ff6fb5`] y el panel [azul eléctrico `#2735ff`].
- Cerradas tienen `translateX(102%)`. Al abrir entran a 0 en 0.7 s con `cubic-bezier(.77,0,.18,1)`, escalonadas 0 / 0.07 / 0.14 s. Así se ven dos franjas de color pasar antes del panel.
- Al cerrar, el orden de los retrasos se invierte.
- Detrás hay un velo oscuro que cierra el menú al hacer clic.

**Enlaces**
- 4 enlaces en mayúsculas de `clamp(38px, 4.6vw, 58px)`, peso 900.
- Cada uno va dentro de un `li` con `overflow: hidden` y sale de `translateY(105%) rotate(6deg)` a 0, con retrasos de 0.38 a 0.59 s.
- Un contador CSS pone "01…04" en superíndice lima.
- Al pasar el cursor, el enlace se pinta de lima.
- Abajo, "Redes" con 3 enlaces que aparecen al final; su subrayado lima crece al pasar el cursor.

**Accesibilidad**
- `aria-expanded` en el botón, `inert` en el panel cerrado y `Escape` para cerrar.
- Al abrir, el foco pasa al primer enlace.
- Con `prefers-reduced-motion`, las transiciones son casi instantáneas.

Contenido: [marca, titular, 4 enlaces, 3 redes, foto de fondo].

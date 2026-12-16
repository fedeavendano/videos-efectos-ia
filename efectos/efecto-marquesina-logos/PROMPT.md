# Prompt — Franja de logos en dos filas infinitas

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) con una **franja horizontal: un número grande a la izquierda y dos filas de logos que se desplazan sin fin en sentidos opuestos**.

**Escenario**
- Franja fija de 1894×186 px, escalada con `transform: scale()` al ancho de la ventana.
- Fondo [oscuro `#0b0d1f`] con 3 brillos radiales suaves: [celeste] a la izquierda, [índigo] al centro y [rosa] a la derecha.

**Bloque izquierdo** (410px de ancho, 42px de margen)
- Número grande de 64px "[120+]" con texto en degradado ([celeste → lila]) y, a su lado, dos líneas pequeñas: "[integraciones / con tus herramientas]".
- Debajo, un enlace pequeño "[Ver todas las integraciones →]".

**Filas de logos**
- Contenedor con `overflow: hidden` y una máscara `linear-gradient(90deg, transparent, #000 110px, #000 calc(100% - 90px), transparent)` para que los logos se desvanezcan en los bordes.
- Cada fila repite su lista 4 veces y se anima de `translateX(0)` a `translateX(-50%)`, lineal e infinito. Así el bucle no salta.
- Fila 1 hacia la izquierda a ~17 px/s (120 s por vuelta). Fila 2 hacia la derecha (`animation-direction: reverse`) a ~13 px/s (150 s).
- Al pasar el mouse, ambas filas se pausan.
- Cada logo es una píldora: icono de color + nombre en negrita de 14px + un número gris pequeño. Fondo `rgba(255,255,255,.06)`, borde `rgba(255,255,255,.1)`, `backdrop-filter: blur(6px)`, padding 12px 18px y 12px de separación. Al pasar el mouse se aclara y el borde se pone [lila].

Logos: [tus marcas con su icono (SVG o imagen) y su número].

**Accesibilidad**
- Con `prefers-reduced-motion: reduce`, las filas quedan quietas.

---

**Tip**: si usas logos reales, pásalos como SVG monocromo del mismo alto (18px) para que la franja se vea uniforme.

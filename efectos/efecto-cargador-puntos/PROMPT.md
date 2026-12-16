# Prompt — Cargador de matriz de puntos 3×3

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) con **indicadores de carga hechos con una matriz de 3×3 puntos**. Cada uno tiene su propio patrón animado, su color, una etiqueta y un temporizador.

**Escena**
- Fondo [casi negro `#0e0f13`] y tipografías [Inter] + [JetBrains Mono] para el tiempo.
- Arriba, uno grande: "[Pensando]" a 26px, con una matriz de puntos de 12px en [lima `#c8ff5a`].
- Debajo, [3] píldoras oscuras de 360px de ancho con esquinas de 14px y una matriz de puntos de 5px:
  - "[Buscando en la web]" en [coral `#ff7a6b`];
  - "[Generando imagen]" en [celeste `#7cc8ff`];
  - "[Subiendo archivos]" en [lavanda `#b48cff`].

**Matriz**
- Una cuadrícula de 9 `<i>` redondos. Cada píldora define su color en `--c`.
- Apagado: `opacity: .14`. Encendido (`.on`): opacidad 1 y `box-shadow: 0 0 6px var(--c)`. Medio (`.half`): opacidad 0.45.
- La transición es de 0.12 s, para que los cuadros se fundan entre sí.

**Patrones** (listas de cuadros; los índices van 0 1 2 / 3 4 5 / 6 7 8)
- **snake** (110 ms por cuadro): dos puntos seguidos recorren el borde.
- **rain** (130 ms): una diagonal que cae; el cuadro anterior queda a media luz como estela.
- **spiral** (90 ms): la matriz se va llenando en espiral hasta el centro y vuelve a empezar.
- **pulse** (170 ms): late desde el centro, luego en cruz, luego todo, luego las esquinas y luego nada.

**Temporizador**
- Un solo bucle con `requestAnimationFrame` calcula el cuadro de cada patrón con `floor(tiempo / velocidad) % largo`, y solo toca las clases cuando el cuadro cambia.
- Cada temporizador arranca desde [52.3s, 3.1s, 18.6s, 0s] y usa `tabular-nums`.
- Formato: menos de 60 s → "54.0s"; más → "1m 2.5s".
- Ojo: el primer cuadro de rAF puede traer una marca anterior a `t0`; usa `max(now, t0)` para que el índice no sea negativo.
- Con `prefers-reduced-motion`, la matriz queda fija y solo corre el tiempo.

Contenido: [etiquetas, colores, patrón y tiempo inicial de cada uno].

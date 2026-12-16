# Prompt — Asistente por pasos (onboarding)

Copia y pega esto en Claude (o en tu IA de código favorita). Cambia solo lo que está entre [corchetes].

---

Crea un archivo `index.html` único (HTML + CSS + JavaScript puro, sin librerías) con un **asistente de 4 pasos dentro de una tarjeta**. Cada paso se desliza de lado y, al completarse, su número se convierte en una ✓ que se dibuja.

**Estilo**
- Página [hueso `#f1efe9`] y tarjeta blanca de `min(560px, 100%)` con esquinas de 22px y sombra suave.
- Acento [índigo `#4b3cf0`] y tipografía [Onest].

**Barra de pasos** (arriba, con una línea divisoria debajo)
- 4 elementos `li`: "[Bienvenida] · [Plan] · [Perfil] · [Revisión]", cada uno con un círculo de 24px y su número.
- Paso actual: fondo índigo muy tenue, `aria-current="step"` y círculo con borde índigo.
- Paso completado: círculo índigo relleno. Una ✓ en SVG se dibuja con `stroke-dashoffset 20 → 0` y el número desaparece.
- Solo se puede volver con clic a pasos ya visitados.

**Contenido**
- Los paneles están apilados en absoluto. Los anteriores quedan con `translateX(−40px)` y opacidad 0; los siguientes, con `+40px`.
- El contenedor anima su `height` al alto real del panel activo, en 0.45 s con `cubic-bezier(.65,0,.25,1)`.
- Los paneles inactivos tienen `inert`.
- Los pasos:
  1. Título y texto de bienvenida.
  2. Dos planes seleccionables como `role="radio"`: "[Inicial · Gratis]" y "[Pro · $12 al mes]". El elegido lleva un borde índigo de 2px.
  3. Un campo "Tu nombre"; "Continuar" queda deshabilitado mientras esté vacío y Enter avanza.
  4. Un resumen con el plan y el nombre.

**Pie**
- "Atrás" con borde (invisible en el paso 1) y "Continuar ›" oscuro, que se vuelve índigo al pasar el cursor.
- En el último paso dice "Completar ✓". Al pulsarlo, todo se marca como hecho y aparece una pantalla de éxito: círculo índigo con ✓ que entra con un rebote, "¡Listo, [nombre]!" y el plan elegido.

**Detalles**
- En móvil se ocultan las etiquetas de los pasos y quedan solo los círculos.
- Con `prefers-reduced-motion`, sin animaciones.
- Ojo: el `onkeydown` del campo no debe devolver `false`, o bloqueará la escritura.

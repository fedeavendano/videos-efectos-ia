// Prompt Maestro: asistente de 5 pasos que arma un prompt para que una IA construya el video.
// Todo es local: no usa servidor ni tokens. El estado se guarda en localStorage.
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];

const TIPOS = [
  { id: "promo", ic: "PROMO", nombre: "Promo épico de producto", desc: "Presentación cinematográfica, estilo keynote.", guia: "1. Apertura oscura y cinematográfica que plantee el gran cambio.\n2. Aparece el producto a contraluz.\n3. Muestra sus 3–4 funciones principales, una por escena.\n4. Montaje rápido con la música en su punto más alto.\n5. Logo y CTA en silencio." },
  { id: "saas", ic: "LAUNCH", nombre: "Lanzamiento de app o SaaS", desc: "Pantallas reales, flujo y beneficios.", guia: "1. El problema en una frase.\n2. La app resolviéndolo: pantallas reales en un dispositivo.\n3. Las 3 funciones clave con texto corto.\n4. Prueba social o cifra.\n5. Logo y CTA." },
  { id: "explica", ic: "EXPLAIN", nombre: "Explicativo", desc: "Cómo funciona algo, paso a paso.", guia: "1. Pregunta gancho.\n2. Contexto en una escena.\n3. Explicación en 3 pasos con gráficos.\n4. Resumen.\n5. CTA." },
  { id: "tutorial", ic: "HOW-TO", nombre: "Tutorial", desc: "Cómo se hace, con pasos numerados.", guia: "1. Qué vas a lograr.\n2. Lo que necesitas.\n3. Paso 1, paso 2, paso 3 (con capturas).\n4. Resultado final.\n5. CTA." },
  { id: "reel", ic: "9:16", nombre: "Reel para redes", desc: "Vertical, rápido, gancho en 2 s.", guia: "1. Gancho visual en los primeros 2 segundos.\n2. 3–5 cortes rápidos al ritmo de la música.\n3. Un texto grande por corte.\n4. CTA final." },
  { id: "anuncio", ic: "AD", nombre: "Anuncio con CTA", desc: "Corto y directo a la acción.", guia: "1. Gancho: el dolor del cliente.\n2. La solución: el producto.\n3. Beneficio principal y oferta.\n4. CTA claro con urgencia." },
  { id: "testimonio", ic: "QUOTE", nombre: "Testimonio", desc: "La voz del cliente con citas animadas.", guia: "1. Presenta al cliente.\n2. Su problema antes.\n3. Su cita principal, animada.\n4. El resultado en cifras.\n5. CTA." },
  { id: "logo", ic: "INTRO", nombre: "Intro o logo reveal", desc: "Entrada de marca de pocos segundos.", guia: "1. Fondo oscuro con luz.\n2. El logo se arma o se revela.\n3. Eslogan.\n4. Brillo final." },
  { id: "otro", ic: "+", nombre: "Otro", desc: "Descríbelo abajo con tus palabras.", guia: "" },
];
const ESCENAS = ["Que decida la IA", "Inicio", "Desarrollo", "Demostración", "Montaje rápido", "Final / logo"];
const MUSICA = [
  { id: "epico", nombre: "Épico / tráiler", desc: "Tambores, cuerdas y un golpe final. 35 s.", file: "assets/musica/epico-trailer.mp3" },
  { id: "tech", nombre: "Tecnológico tranquilo", desc: "Sintetizadores suaves y piano, ideal bajo una voz. 35 s.", file: "assets/musica/tecnologico-tranquilo.mp3" },
  { id: "corp", nombre: "Corporativo optimista", soon: true }, { id: "electro", nombre: "Electrónico enérgico", soon: true },
  { id: "emotivo", nombre: "Cinematográfico emotivo", soon: true }, { id: "lofi", nombre: "Lo-fi relajado", soon: true },
];

const KEY = "prompt-maestro-v1";
const S = Object.assign({ paso: 0, tipo: "", formato: "Horizontal 16:9", duracion: "1 minuto", nombre: "", eslogan: "", colores: "", contenido: "", cta: "", guion: "", iaNarra: false, fx: {}, musica: "" }, JSON.parse(localStorage.getItem(KEY) || "{}"));
const save = () => { localStorage.setItem(KEY, JSON.stringify(S)); side(); };
const toast = (m) => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("on"), 1800); };
const tipo = () => TIPOS.find((t) => t.id === S.tipo);
const elegidos = () => EFECTOS.filter((e) => S.fx[e.id]);

// ---------- paso 1 ----------
$("#types").innerHTML = TIPOS.map((t) => `<button class="type" data-id="${t.id}"><span class="ic">${t.ic}</span><b>${t.nombre}</b><small>${t.desc}</small></button>`).join("");
$("#types").addEventListener("click", (e) => {
  const b = e.target.closest(".type"); if (!b) return;
  S.tipo = b.dataset.id; const g = tipo().guia;
  if (!S.contenido.trim() || TIPOS.some((t) => t.guia === S.contenido)) { S.contenido = g; $("#contenido").value = g; }
  paint1(); save();
});
const paint1 = () => {
  $$(".type").forEach((b) => b.classList.toggle("on", b.dataset.id === S.tipo));
  $$(".chips").forEach((c) => $$("button", c).forEach((b) => b.classList.toggle("on", S[c.dataset.key] === b.dataset.v)));
  $("#contenido").placeholder = S.tipo === "otro" ? "Describe el tipo de video y lo que debe tener, paso a paso." : "Elige un tipo arriba para cargar una guía, o escribe aquí paso a paso.";
};
$$(".chips").forEach((c) => c.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; S[c.dataset.key] = b.dataset.v; paint1(); save(); }));
$$("[data-key]").forEach((el) => {
  if (el.matches(".chips")) return;
  if (el.type === "checkbox") { el.checked = !!S[el.dataset.key]; el.addEventListener("change", () => { S[el.dataset.key] = el.checked; save(); }); }
  else { el.value = S[el.dataset.key] || ""; el.addEventListener("input", () => { S[el.dataset.key] = el.value; save(); }); }
});

// ---------- paso 2 ----------
$("#fxgrid").innerHTML = EFECTOS.map((e) => `
  <article class="fx" data-id="${e.id}">
    <video src="${e.video}" muted loop playsinline preload="metadata" title="Marcar o desmarcar"></video>
    <span class="num">FX ${e.n}</span><button class="pick" aria-label="Elegir ${e.nombre}">✓</button>
    <div class="box"><b>${e.nombre}</b><small>${e.desc}</small>
      <div class="acts"><select aria-label="Escena de ${e.nombre}">${ESCENAS.map((s) => `<option>${s}</option>`).join("")}</select><button class="link">Ver prompt</button></div>
    </div>
  </article>`).join("");
const paint2 = () => {
  $$(".fx").forEach((c) => { const v = S.fx[c.dataset.id]; c.classList.toggle("on", !!v); $("select", c).value = v || ESCENAS[0]; });
  const n = elegidos().length; $("#fxcount").textContent = `${n} ${n === 1 ? "efecto elegido" : "efectos elegidos"}`; $("#fxwarn").classList.toggle("over", n > 8);
};
$("#fxgrid").addEventListener("click", (e) => {
  const c = e.target.closest(".fx"); if (!c) return; const id = c.dataset.id;
  if (e.target.closest(".link")) { const fx = EFECTOS.find((x) => x.id === id); $("#dtitle").textContent = `FX ${fx.n} · ${fx.nombre}`; $("#dbody").textContent = fx.prompt + (fx.tip ? "\n\n" + fx.tip : ""); $("#dlg").showModal(); return; }
  if (e.target.closest("select")) return;
  if (S.fx[id]) delete S.fx[id]; else S.fx[id] = ESCENAS[0];
  paint2(); save();
});
$("#fxgrid").addEventListener("change", (e) => { const c = e.target.closest(".fx"); if (c && S.fx[c.dataset.id]) { S.fx[c.dataset.id] = e.target.value; save(); } });
$("#dclose").onclick = () => $("#dlg").close();
// los videos solo corren cuando se ven
const io = new IntersectionObserver((es) => es.forEach((x) => (x.isIntersecting ? x.target.play().catch(() => {}) : x.target.pause())), { threshold: 0.2 });
$$(".fx video").forEach((v) => io.observe(v));

// ---------- paso 3 ----------
$("#tpl").onclick = () => {
  if (S.guion.trim() && !confirm("¿Reemplazar el guion actual por la plantilla?")) return;
  const pasos = (S.contenido || "").split("\n").map((l) => l.replace(/^\s*\d+[.)]\s*/, "").trim()).filter(Boolean);
  const fx = elegidos(), lineas = [];
  (pasos.length ? pasos : ["Apertura", "Desarrollo", "Cierre"]).forEach((p, i) => {
    lineas.push(`Escena ${i + 1} (0:00–0:00) · ${p}`);
    lineas.push(`  Visual: `);
    lineas.push(S.iaNarra ? `  Voz: (la escribe la IA)` : `  Voz: "…"`);
    lineas.push(`  Texto en pantalla: `);
    fx.filter((e, k) => (S.fx[e.id] === ESCENAS[0] ? k % Math.max(pasos.length, 1) === i : false)).forEach((e) => lineas.push(`  Efecto: ${e.nombre}`));
    lineas.push("");
  });
  const asignados = fx.filter((e) => S.fx[e.id] !== ESCENAS[0]);
  if (asignados.length) { lineas.push("Efectos con escena fija:"); asignados.forEach((e) => lineas.push(`  · ${e.nombre} → ${S.fx[e.id]}`)); lineas.push(""); }
  lineas.push(`Cierre · ${S.cta || "CTA"}${S.nombre ? " — " + S.nombre : ""}`);
  S.guion = lineas.join("\n"); $("#guion").value = S.guion; save(); toast("Plantilla cargada");
};

// ---------- paso 4 ----------
const audio = new Audio();
$("#tracks").innerHTML = [{ id: "", nombre: "Sin música", desc: "El video va sin pista musical." }, ...MUSICA].map((m) => `
  <div class="trk ${m.soon ? "soon" : ""}" data-id="${m.id}">
    ${m.file ? `<button class="play" aria-label="Escuchar ${m.nombre}">▶</button>` : `<span></span>`}
    <div><b>${m.nombre}</b><small>${m.soon ? "Próximamente" : m.desc}</small>${m.file ? `<div class="wave">${Array.from({ length: 64 }, (_, i) => `<i style="height:${20 + 70 * Math.abs(Math.sin(i * 0.7 + m.id.length) * Math.cos(i * 0.23))}%"></i>`).join("")}</div>` : ""}</div>
    ${m.soon ? "" : `<button class="ghost elegir">Elegir</button>`}
  </div>`).join("");
const paint4 = () => $$(".trk").forEach((t) => { const on = t.dataset.id === S.musica && !t.classList.contains("soon"); t.classList.toggle("on", on); const b = $(".elegir", t); if (b) b.textContent = on ? "✓ Elegida" : "Elegir"; });
$("#tracks").addEventListener("click", (e) => {
  const t = e.target.closest(".trk"); if (!t || t.classList.contains("soon")) return;
  if (e.target.closest(".play")) {
    const m = MUSICA.find((x) => x.id === t.dataset.id), b = $(".play", t);
    if (!audio.paused && audio.dataset.id === m.id) { audio.pause(); return; }
    audio.src = m.file; audio.dataset.id = m.id; audio.play(); return;
  }
  if (e.target.closest(".elegir")) { S.musica = t.dataset.id; paint4(); save(); }
});
audio.addEventListener("timeupdate", () => $$(".trk").forEach((t) => { const on = t.dataset.id === audio.dataset.id; const p = on ? audio.currentTime / (audio.duration || 1) : 0; $$(".wave i", t).forEach((i, k, a) => i.classList.toggle("p", k / a.length < p)); }));
["play", "pause", "ended"].forEach((ev) => audio.addEventListener(ev, () => $$(".play").forEach((b) => { const on = !audio.paused && b.closest(".trk").dataset.id === audio.dataset.id; b.classList.toggle("on", on); b.textContent = on ? "❚❚" : "▶"; })));

// ---------- paso 5: el prompt maestro ----------
function prompt() {
  const t = tipo(), fx = elegidos(), m = MUSICA.find((x) => x.id === S.musica), L = [];
  L.push(`# PROMPT MAESTRO — ${t ? t.nombre : "Video"}${S.nombre ? " · " + S.nombre : ""}`, "");
  L.push("Actúa como director creativo y motion designer. Construye este video con HyperFrames (HTML + CSS + GSAP, renderizado a MP4). Sigue la estructura de este documento al pie de la letra.", "");
  L.push("## 1. Datos del video");
  L.push(`- Tipo: ${t ? t.nombre : "(sin definir)"}`, `- Formato: ${S.formato}`, `- Duración aproximada: ${S.duracion}`);
  if (S.nombre) L.push(`- Producto o marca: ${S.nombre}`); if (S.eslogan) L.push(`- Eslogan: ${S.eslogan}`); if (S.colores) L.push(`- Colores de marca: ${S.colores}`);
  L.push(`- CTA final: ${S.cta || "(sin CTA)"}`, "");
  L.push("## 2. Lo que debe contener", S.contenido.trim() || "(sin especificar)", "");
  L.push("## 3. Guion", S.guion.trim() || "(Sin guion: propón uno por actos, con escena, tiempo, visual y voz.)");
  if (S.iaNarra) L.push("", "La narración la escribes tú: tono claro, frases cortas, en español latino.");
  L.push("");
  L.push(`## 4. Efectos (${fx.length})`);
  if (!fx.length) L.push("No hay efectos obligatorios: elige tú los recursos visuales.");
  else {
    L.push("Estos efectos son de mi biblioteca propia. Recrea cada uno con su prompt y ADÁPTALO A VIDEO: todo debe moverse por el tiempo de la línea de tiempo, no por mouse, scroll o clic. Usa mi contenido y mis colores en lugar de los de ejemplo.", "");
    fx.forEach((e, i) => { L.push(`### Efecto ${i + 1} · ${e.nombre}`, `Escena: ${S.fx[e.id]}`, "", e.prompt, ""); });
  }
  L.push("## 5. Música");
  L.push(m ? `Te adjunto el archivo "${m.file.split("/").pop()}" (${m.nombre}). Úsalo como pista: sincroniza los cortes con los golpes y deja que el CTA caiga en un acento. Si el video dura más, extiéndela con un fundido limpio.` : "Sin música.", "");
  L.push("## 6. Forma de trabajo");
  L.push("1. Antes de construir, devuélveme el guion por actos (escena, tiempo, visual y voz) y hazme las preguntas que necesites.", "2. Primero entrega una demo muda para aprobar lo visual.", "3. Cuando la apruebe, agrega voz y música.", "4. Revisa fotogramas clave antes de entregarme el video.", "5. Entrega final en MP4 1080p, calidad alta.");
  return L.join("\n");
}
const paint5 = () => {
  const p = prompt(); $("#out").textContent = p;
  $("#stats").textContent = `${p.length.toLocaleString("es")} caracteres · ${elegidos().length} efectos`;
  const m = MUSICA.find((x) => x.id === S.musica), a = $("#dlmus");
  if (m) { a.href = m.file; a.removeAttribute("aria-disabled"); a.textContent = "Descargar música"; } else { a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); a.textContent = "Sin música"; }
};
$("#copy").onclick = async () => { try { await navigator.clipboard.writeText(prompt()); toast("Prompt copiado"); } catch { const r = document.createRange(); r.selectNodeContents($("#out")); getSelection().removeAllRanges(); getSelection().addRange(r); toast("Selecciónalo y copia con Ctrl+C"); } };
$("#dl").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([prompt()], { type: "text/markdown" })); a.download = `prompt-maestro-${(S.nombre || "video").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.md`; a.click(); URL.revokeObjectURL(a.href); };

// ---------- navegación y lateral ----------
const LISTO = [() => !!S.tipo, () => elegidos().length > 0, () => !!S.guion.trim(), () => true, () => true];
function ir(p) {
  if (p === S.paso + 1 && p === 1 && !S.tipo) { toast("Elige un tipo de video"); return; }
  S.paso = Math.max(0, Math.min(4, p)); save();
  $$(".step").forEach((s) => s.classList.toggle("on", +s.dataset.step === S.paso));
  $$("#steps button").forEach((b, i) => { b.classList.toggle("on", i === S.paso); b.classList.toggle("done", i !== S.paso && LISTO[i]()); });
  $("#playhead").style.width = `${(S.paso + 1) * 20}%`;
  $("#tcode").textContent = `00:00:0${S.paso + 1}:00`;
  $("#prev").style.visibility = S.paso ? "visible" : "hidden";
  $("#next").textContent = S.paso === 4 ? "Copiar prompt" : "Siguiente →";
  if (S.paso === 4) paint5();
  scrollTo({ top: 0, behavior: "smooth" });
}
$("#steps").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) ir(+b.dataset.step); });
$("#prev").onclick = () => ir(S.paso - 1);
$("#next").onclick = () => (S.paso === 4 ? $("#copy").click() : ir(S.paso + 1));
function side() {
  const t = tipo(); $("#sTipo").textContent = t ? `${t.nombre} · ${S.formato} · ${S.duracion}` : "";
  $("#sFx").innerHTML = elegidos().map((e) => `<span class="tag">${e.nombre}</span>`).join("");
  $("#sGuion").textContent = S.guion.trim() ? `${S.guion.trim().split("\n").length} líneas` : "";
  const m = MUSICA.find((x) => x.id === S.musica); $("#sMus").textContent = m ? m.nombre : S.paso >= 3 ? "Sin música" : "";
  $("#sCta").textContent = S.cta;
}
paint1(); paint2(); paint4(); ir(S.paso);

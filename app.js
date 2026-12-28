(function () {
  const M = window.Motor;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const img = (id) => "senales/" + id + ".webp";

  const idx = { preg: M.banco(window.PREGUNTAS), senal: {} };
  window.SENALES.s.forEach((s) => (idx.senal[s.id] = s));
  const nombreTema = { simbolos: { nombre: "Símbolos y señales", icono: "🚸" } };
  window.TEMAS.forEach((t) => (nombreTema[t.id] = t));

  // ---- Estado local, separado por cuenta ----
  let usuario = null;
  let datos = cargar("anon");
  let syncEstado = "", syncMsg = "";
  let filtroRevision = "mal";
  let busqueda = "";
  let otpEmail = "";

  function clave(uid) { return "bonamoto:" + uid; }
  function cargar(uid) {
    try { return M.fusionar(M.vacio(), JSON.parse(localStorage.getItem(clave(uid)))); } catch (e) { return M.vacio(); }
  }
  function persistir() {
    try { localStorage.setItem(clave(usuario ? usuario.id : "anon"), JSON.stringify(datos)); }
    catch (e) { alert("No se pudo guardar en este dispositivo (almacenamiento lleno o bloqueado)."); }
  }
  function guardar() { persistir(); window.Sync.programar(); }
  function setEnCurso(ex) { datos.enCurso = { ts: Math.max(Date.now(), datos.enCurso.ts + 1), ex }; guardar(); }

  const leerNivel = () => (M.NIVELES[localStorage.getItem("bonamoto-nivel")] ? localStorage.getItem("bonamoto-nivel") : "medio");
  const fecha = (ts) => new Date(ts).toLocaleString("es-AR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const color = (p) => (p >= 80 ? "var(--ok)" : p >= 60 ? "var(--warn)" : "var(--bad)");
  const barra = (nombre, bien, total, extra) => {
    const p = total ? Math.round((bien * 100) / total) : 0;
    return `<div class="barra"><div class="barra-top"><span>${nombre}</span><b>${p}% <small>${bien}/${total}</small></b></div>
      <div class="pista"><i style="width:${p}%;background:${color(p)}"></i></div>${extra || ""}</div>`;
  };

  // ---- Pantallas ----
  function inicio() {
    const nivel = leerNivel();
    const ex = datos.enCurso.ex;
    const inf = M.informe(datos.intentos, idx);
    const ult = inf.lista.slice(-3).reverse();
    let h = "";
    if (ex) {
      const resp = ex.items.filter((i) => i.r !== null).length;
      h += `<section class="card destacada"><h2>Examen en curso</h2>
        <p>${M.nombreNivel(ex.nivel)} · ${resp} de ${ex.items.length} respondidas · empezado ${fecha(ex.inicio)}</p>
        <button class="btn" data-a="continuar">Continuar</button>
        <button class="btn link" data-a="descartar">Descartar</button></section>`;
    }
    h += `<section class="card"><h2>Examen de práctica</h2>
      <p class="dim">${M.TOTAL} preguntas al azar, distintas cada vez.</p>
      <div class="seg">${Object.entries(M.NIVELES).map(([k, n]) => `<button data-a="nivel" data-v="${k}" class="${k === nivel ? "on" : ""}">${n.nombre}</button>`).join("")}</div>
      <p class="dim">${M.NIVELES[nivel].desc}</p>
      <button class="btn" data-a="empezar">Empezar examen</button></section>`;
    if (inf.total) {
      h += `<section class="card"><h2>Tu avance</h2>${barra("Aciertos en " + inf.lista.length + (inf.lista.length === 1 ? " examen" : " exámenes"), inf.bien, inf.total)}
        ${ult.map(filaIntento).join("")}<a class="btn sec" href="#informe">Ver informe completo</a></section>`;
    }
    if (!usuario) h += `<a class="card aviso" href="#cuenta">Ingresá con tu email para seguir tus exámenes desde otros dispositivos →</a>`;
    return h;
  }

  function filaIntento(it) {
    const r = M.corregir(it, idx);
    return `<a class="fila" href="#informe/${esc(it.id)}"><span>${fecha(it.fin)}<small>${M.nombreNivel(it.nivel)} · ${r.bien} bien, ${r.mal} mal</small></span>
      <b style="color:${color(r.pct)}">${r.pct}%</b></a>`;
  }

  function examen() {
    const ex = datos.enCurso.ex;
    if (!ex) { location.replace("#inicio"); return ""; }
    ex.pos = Math.max(0, Math.min(ex.pos, ex.items.length - 1));
    const item = ex.items[ex.pos];
    const d = M.detalle(item, idx) || { texto: "Pregunta no disponible en esta versión.", opciones: [] };
    const resp = ex.items.filter((i) => i.r !== null).length;
    const ultima = ex.pos === ex.items.length - 1;
    return `<div class="progreso"><span>Pregunta ${ex.pos + 1} de ${ex.items.length}</span><span>${M.nombreNivel(ex.nivel)}</span></div>
      <div class="pista"><i style="width:${(resp * 100) / ex.items.length}%"></i></div>
      <h2 class="preg">${esc(d.texto)}</h2>
      ${d.img ? `<img class="senal-grande" src="${img(d.img)}" alt="Señal a identificar">` : ""}
      <div class="opciones ${d.imagenes ? "con-img" : ""}">${d.opciones.map((o, i) => `<button data-a="responder" data-v="${i}" class="${item.r === i ? "on" : ""}" ${d.imagenes ? `aria-label="Opción ${i + 1}"` : ""}>${d.imagenes ? `<img src="${img(d.imagenes[i])}" alt="">` : esc(o)}</button>`).join("")}</div>
      <div class="nav-ex"><button class="btn sec" data-a="ir" data-v="${ex.pos - 1}" ${ex.pos ? "" : "disabled"}>Anterior</button>
        ${ultima ? `<button class="btn" data-a="terminar">Terminar</button>` : `<button class="btn" data-a="ir" data-v="${ex.pos + 1}">Siguiente</button>`}</div>
      <div class="grilla">${ex.items.map((it, i) => `<button data-a="ir" data-v="${i}" class="${it.r !== null ? "resp" : ""} ${i === ex.pos ? "act" : ""}">${i + 1}</button>`).join("")}</div>
      <button class="btn sec" data-a="terminar">Terminar y corregir (${resp}/${ex.items.length})</button>
      <a class="btn link" href="#inicio">Seguir más tarde</a>`;
  }

  function resultado(id) {
    const it = datos.intentos[id];
    if (!it) return `<p class="dim">Ese examen no está en este dispositivo.</p><a class="btn sec" href="#informe">Volver</a>`;
    const r = M.corregir(it, idx);
    const frase = r.pct >= 90 ? "¡Excelente!" : r.pct >= 75 ? "Muy bien, pulí los detalles." : r.pct >= 60 ? "Vas encaminado, repasá los temas flojos." : "Conviene volver a estudiar antes de rendir.";
    const rev = it.items.map((item, i) => ({ item, i, d: M.detalle(item, idx) })).filter((x) => x.d)
      .filter((x) => filtroRevision === "todas" || (filtroRevision === "bien") === (x.item.r === x.d.correcta));
    return `<section class="card centro"><div class="anillo" style="--p:${r.pct};--c:${color(r.pct)}"><b>${r.pct}%</b></div>
        <h2>${frase}</h2><p><span class="ok">✔ ${r.bien} correctas</span> · <span class="bad">✘ ${r.mal} incorrectas</span></p>
        <p class="dim">${M.nombreNivel(it.nivel)} · ${fecha(it.fin)} · ${Math.max(1, Math.round((it.fin - it.inicio) / 60000))} min</p></section>
      <section class="card"><h2>Por tema</h2>${Object.entries(r.temas).sort((a, b) => a[1].bien / a[1].total - b[1].bien / b[1].total)
        .map(([t, v]) => barra(enlaceTema(t), v.bien, v.total)).join("")}</section>
      <div class="seg">${[["mal", "Incorrectas"], ["bien", "Correctas"], ["todas", "Todas"]].map(([k, n]) => `<button data-a="filtro" data-v="${k}" class="${filtroRevision === k ? "on" : ""}">${n}</button>`).join("")}</div>
      ${rev.map((x) => tarjetaRevision(x.d, x.item.r, x.i + 1)).join("") || `<p class="dim centro">No hay preguntas en este filtro.</p>`}
      <a class="btn" href="#inicio">Volver al inicio</a>`;
  }

  function enlaceTema(t) {
    const n = nombreTema[t];
    if (!n) return esc(t);
    return `<a href="${t === "simbolos" ? "#senales" : "#estudiar/" + t}">${n.icono} ${n.nombre}</a>`;
  }

  function tarjetaRevision(d, r, num, pie) {
    const ok = r === d.correcta;
    return `<article class="card rev ${ok ? "es-ok" : "es-mal"}">
      <h3>${num ? num + ". " : ""}${esc(d.texto)}</h3>
      ${d.img ? `<img class="senal-media" src="${img(d.img)}" alt="">` : ""}
      ${ok ? "" : `<p class="bad">✘ ${r === null ? "Sin responder" : "Respondiste: " + esc(d.opciones[r])}</p>${d.imagenes && r !== null ? `<img class="senal-media" src="${img(d.imagenes[r])}" alt="">` : ""}`}
      <p class="ok">✔ ${esc(d.opciones[d.correcta])}</p>
      ${d.imagenes ? `<img class="senal-media" src="${img(d.imagenes[d.correcta])}" alt="">` : ""}
      <p class="dim">${esc(d.expl)}</p>${pie || ""}</article>`;
  }

  function verInforme() {
    const inf = M.informe(datos.intentos, idx);
    if (!inf.total) return `<section class="card"><h2>Informe</h2><p class="dim">Todavía no terminaste ningún examen.</p><a class="btn" href="#inicio">Hacer el primero</a></section>`;
    const temas = Object.entries(inf.temas).sort((a, b) => a[1].bien / a[1].total - b[1].bien / b[1].total);
    const falladas = Object.values(inf.preguntas).filter((p) => p.mal).sort((a, b) => a.ultimaOk - b.ultimaOk || b.mal - a.mal).slice(0, 20);
    const sabidas = Object.values(inf.preguntas).filter((p) => !p.mal).length;
    return `<section class="card"><h2>Dónde te cuesta más</h2>
        <p class="dim">De peor a mejor, sobre ${inf.total} respuestas. Tocá un tema para repasarlo.</p>
        ${temas.map(([t, v]) => barra(enlaceTema(t), v.bien, v.total)).join("")}</section>
      <section class="card"><h2>Preguntas</h2><p>Viste ${Object.keys(inf.preguntas).length} distintas: <span class="ok">${sabidas} sin errores</span> y <span class="bad">${Object.keys(inf.preguntas).length - sabidas} con algún error</span>.</p></section>
      ${falladas.length ? `<h2 class="sep">Las que más fallás</h2>` + falladas.map((p) => {
        const d = M.detalle(p.item, idx);
        return tarjetaRevision(d, p.item.r, 0, `<p class="chip">${p.mal} mal · ${p.bien} bien${p.ultimaOk ? " · la última la acertaste" : ""}</p>`);
      }).join("") : ""}
      <section class="card"><h2>Historial</h2>${inf.lista.slice().reverse().map(filaIntento).join("")}</section>`;
  }

  function estudiar(id) {
    const i = window.TEMAS.findIndex((t) => t.id === id);
    if (i < 0) {
      return `<section class="card"><h2>Guía de estudio</h2><p class="dim">Todo el contenido de la guía 2024 de Vicente López, explicado por temas.</p>
        ${window.TEMAS.map((t) => `<a class="fila" href="#estudiar/${t.id}"><span>${t.icono} ${t.nombre}</span><b>›</b></a>`).join("")}
        <a class="fila" href="#senales"><span>🚸 Todas las señales y símbolos</span><b>›</b></a></section>`;
    }
    const t = window.TEMAS[i], sig = window.TEMAS[i + 1];
    return `<a class="btn link izq" href="#estudiar">‹ Temas</a><article class="card tema"><h2>${t.icono} ${t.nombre}</h2>${t.html}</article>
      ${sig ? `<a class="btn" href="#estudiar/${sig.id}">Siguiente: ${sig.nombre}</a>` : `<a class="btn" href="#inicio">Ir al examen</a>`}`;
  }

  const sinTildes = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  function listaSenales() {
    const q = sinTildes(busqueda.trim());
    return window.SENALES.cats.map((c) => {
      const l = window.SENALES.s.filter((s) => s.c === c.id && (!q || sinTildes(s.n + " " + s.d + " " + s.k).includes(q)));
      if (!l.length) return "";
      return `<section class="card"><h2>${c.n}</h2><p class="dim">${c.d}</p><div class="senales">${l.map((s) =>
        `<button data-a="senal" data-v="${s.id}"><img loading="lazy" src="${img(s.id)}" alt=""><span>${esc(s.n)}</span></button>`).join("")}</div></section>`;
    }).join("") || `<p class="dim centro">Ninguna señal coincide.</p>`;
  }
  function senales() {
    return `<input id="buscar" type="search" placeholder="Buscar señal…" value="${esc(busqueda)}" aria-label="Buscar señal">
      <div id="lista-senales">${listaSenales()}</div>
      <p class="dim centro">Fuente: folleto de señales de tránsito de la Municipalidad de Vicente López.</p>`;
  }

  function cuenta() {
    const estado = syncEstado === "sincronizando" ? "Sincronizando…" : syncEstado === "ok" ? "✔ Sincronizado" : syncEstado === "error" ? "⚠ " + syncMsg : "";
    const bloque = usuario
      ? `<p>Ingresaste como <b>${esc(usuario.email)}</b></p><p class="dim">Tus exámenes, incluido el que tengas a medias, se ven en todos tus dispositivos.</p>
         <p>${esc(estado)}</p><button class="btn" data-a="sync">Sincronizar ahora</button><button class="btn sec" data-a="salir">Cerrar sesión</button>`
      : `<p class="dim">Entrá con tu email: te mandamos un código, sin contraseñas.</p>
         <form id="f-email"><input id="email" type="email" required autocomplete="email" placeholder="tu@email.com" value="${esc(otpEmail)}">
           <button class="btn">${otpEmail ? "Reenviar código" : "Enviar código"}</button></form>
         ${otpEmail ? `<form id="f-otp"><input id="otp" inputmode="numeric" autocomplete="one-time-code" maxlength="12" required placeholder="Código del email">
           <button class="btn">Confirmar código</button></form>` : ""}
         <p id="msg" class="dim"></p>`;
    const T = window.Tema;
    return `<section class="card"><h2>Apariencia</h2>
        <div class="seg">${[["auto", "Automático"], ["dia", "☀️ Día"], ["noche", "🌙 Noche"]].map(([k, n]) => `<button data-a="modo" data-v="${k}" class="${T.modo() === k ? "on" : ""}">${n}</button>`).join("")}</div>
        <p class="dim">Color</p>
        <div class="colores">${T.colores.map((c) => `<button data-a="color" data-v="${c.id}" class="${T.color() === c.id ? "on" : ""}" style="--c:${T.oscuro() ? c.noche : c.dia}" aria-label="${c.nombre}" title="${c.nombre}"></button>`).join("")}</div></section>
      <section class="card"><h2>Cuenta</h2>${bloque}</section>
      <section class="card"><h2>Novedades</h2><p class="dim">Versión ${window.APP_VERSION}</p>
        <button class="btn sec" data-a="actualizar">🔄 Forzar actualización</button>
        ${window.CHANGELOG.map(([v, f, items]) => `<h3>v${v} · ${f}</h3><ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`).join("")}</section>`;
  }

  // ---- Router ----
  let rutaAnterior = "";
  function render() {
    const [ruta, arg] = (location.hash.slice(1) || "inicio").split("/");
    const vistas = { inicio, examen, estudiar, senales, cuenta, informe: () => (arg ? resultado(arg) : verInforme()) };
    const vista = vistas[ruta] || inicio;
    const main = $("#main");
    const completa = location.hash;
    const scroll = main.scrollTop;
    main.innerHTML = vista(arg);
    main.scrollTop = completa === rutaAnterior ? scroll : 0;
    rutaAnterior = completa;
    document.body.classList.toggle("en-examen", ruta === "examen");
    document.querySelectorAll("nav a").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + (vistas[ruta] ? ruta : "inicio")));
  }

  function botonModo() {
    const b = $("#modo"), osc = window.Tema.oscuro();
    b.textContent = osc ? "☀️" : "🌙";
    b.setAttribute("aria-label", osc ? "Cambiar a modo día" : "Cambiar a modo noche");
  }

  function verSenal(id) {
    const s = idx.senal[id];
    const c = window.SENALES.cats.find((x) => x.id === s.c);
    const dlg = $("#dlg");
    dlg.innerHTML = `<img src="${img(s.id)}" alt="${esc(s.n)}"><h2>${esc(s.n)}</h2><p class="chip">${s.k ? esc(s.k) + " · " : ""}${c.n}</p>
      <p>${esc(s.d)}</p><form method="dialog"><button class="btn">Cerrar</button></form>`;
    dlg.showModal();
  }

  function terminar() {
    const ex = datos.enCurso.ex;
    const faltan = ex.items.filter((i) => i.r === null).length;
    if (faltan && !confirm(`Te quedan ${faltan} sin responder, cuentan como incorrectas. ¿Terminar igual?`)) return;
    datos.intentos[ex.id] = { id: ex.id, nivel: ex.nivel, inicio: ex.inicio, fin: Date.now(), items: ex.items };
    setEnCurso(null);
    filtroRevision = faltan === ex.items.length || M.corregir(datos.intentos[ex.id], idx).mal ? "mal" : "todas";
    location.replace("#informe/" + ex.id);
  }

  // Borra sólo la caché y el service worker propios (el origen se comparte con las otras apps BONA).
  // Los exámenes viven en localStorage, no se tocan.
  async function actualizar() {
    try {
      // Sin conexión no se borra nada: la app dejaría de abrir.
      const r = await fetch("./sw.js?" + Date.now(), { cache: "no-store" });
      if (!r.ok) throw new Error(r.status);
    } catch (e) { alert("No hay conexión. Probá de nuevo cuando tengas internet."); return; }
    try {
      if ("caches" in window) await Promise.all((await caches.keys()).filter((k) => k.startsWith("bonamoto-")).map((k) => caches.delete(k)));
      if ("serviceWorker" in navigator) {
        const reg = await navigator.serviceWorker.getRegistration("./");
        if (reg && reg.scope === new URL("./", location.href).href) await reg.unregister();
      }
    } finally { location.reload(); }
  }

  const acciones = {
    alternar() { window.Tema.ponerModo(window.Tema.oscuro() ? "dia" : "noche"); },
    modo(v) { window.Tema.ponerModo(v); },
    color(v) { window.Tema.ponerColor(v); },
    actualizar,
    nivel(v) { localStorage.setItem("bonamoto-nivel", v); render(); },
    empezar() {
      if (datos.enCurso.ex && !confirm("Ya tenés un examen en curso. ¿Descartarlo y empezar otro?")) return;
      setEnCurso(M.armarExamen(leerNivel(), window.PREGUNTAS, window.SENALES, datos.intentos));
      location.hash = "#examen";
    },
    continuar() { location.hash = "#examen"; },
    descartar() { if (confirm("¿Descartar el examen en curso?")) { setEnCurso(null); render(); } },
    responder(v) { const ex = datos.enCurso.ex; ex.items[ex.pos].r = Number(v); setEnCurso(ex); render(); },
    ir(v) { const ex = datos.enCurso.ex; ex.pos = Number(v); setEnCurso(ex); render(); $("#main").scrollTop = 0; },
    terminar,
    filtro(v) { filtroRevision = v; render(); },
    senal: verSenal,
    sync() { window.Sync.ahora(); },
    async salir() { await window.Sync.signOut(); },
  };

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-a]");
    if (b && !b.disabled) acciones[b.dataset.a](b.dataset.v);
  });
  document.addEventListener("input", (e) => {
    if (e.target.id === "buscar") { busqueda = e.target.value; $("#lista-senales").innerHTML = listaSenales(); }
  });
  document.addEventListener("submit", async (e) => {
    if (e.target.id !== "f-email" && e.target.id !== "f-otp") return;
    e.preventDefault();
    const boton = e.target.querySelector("button");
    const msg = (t) => { if ($("#msg")) $("#msg").textContent = t; };
    boton.disabled = true;
    try {
      if (e.target.id === "f-email") {
        const email = $("#email").value.trim();
        await window.Sync.sendOtp(email);
        otpEmail = email;
        render();
        msg("Te mandamos un código a " + email + ". Revisá también el spam.");
        $("#otp").focus();
      } else {
        await window.Sync.verifyOtp(otpEmail, $("#otp").value.replace(/\s+/g, ""));
        otpEmail = "";
      }
    } catch (err) {
      boton.disabled = false;
      msg("Error: " + (err.message || err));
    }
  });

  // Re-render por datos remotos, sin pisar lo que se está escribiendo.
  function refrescar() {
    const a = document.activeElement;
    if (a && a.tagName === "INPUT") return;
    render();
  }

  window.addEventListener("hashchange", render);
  window.addEventListener("tema", () => { botonModo(); if (location.hash === "#cuenta") refrescar(); });
  botonModo();
  render();

  window.Sync.init({
    leer: () => datos,
    aplicar(nuevos) {
      if (M.canon(nuevos) === M.canon(datos)) return;
      datos = nuevos;
      persistir();
      refrescar();
    },
    usuario(u) {
      usuario = u;
      datos = cargar(u ? u.id : "anon");
      if (u) {
        // Lo hecho sin sesión pasa a la cuenta.
        const anon = cargar("anon");
        if (Object.keys(anon.intentos).length || anon.enCurso.ex) {
          datos = M.fusionar(datos, anon);
          persistir();
          localStorage.removeItem(clave("anon"));
        }
      }
      syncEstado = "";
      render();
    },
    estado(e, m) {
      syncEstado = e; syncMsg = m || "";
      if (location.hash === "#cuenta") refrescar();
    },
  });

  if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js");
})();

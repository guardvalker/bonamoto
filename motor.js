// Lógica pura (sin DOM): armado de exámenes, corrección, informe y fusión
// entre dispositivos. La consumen app.js y los tests (node).
(function (root) {
  const TOTAL = 40;
  const SENALES_POR_EXAMEN = 15; // como el examen real: 15 de 40

  // teoria: cuántas preguntas de cada nivel.
  const NIVELES = {
    facil:   { nombre: "Fácil",   teoria: { 1: 19, 2: 6,  3: 0 },  opciones: 3, desc: "Conceptos básicos, 3 opciones por pregunta y señales más comunes." },
    medio:   { nombre: "Medio",   teoria: { 1: 7,  2: 13, 3: 5 },  opciones: 4, desc: "Parecido al examen real: preguntas directas y muchas señales." },
    dificil: { nombre: "Difícil", teoria: { 1: 2,  2: 8,  3: 15 }, opciones: 4, desc: "Números finos y señales parecidas entre sí." },
  };
  // Exámenes viejos pueden tener un nivel que ya no existe.
  const nombreNivel = (n) => (NIVELES[n] ? NIVELES[n].nombre : "Muy difícil");
  const SENALES_COMUNES = ["prohibicion", "restriccion", "prioridad", "via", "riesgo", "peligro"];

  const azar = (n) => Math.floor(Math.random() * n);
  function mezclar(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = azar(i + 1); [r[i], r[j]] = [r[j], r[i]]; }
    return r;
  }

  // Suma a las preguntas originales sus variantes (variantes*.js). Una variante
  // hereda el grupo de su original: nunca salen dos versiones en el mismo examen.
  function banco(preguntas) {
    const out = {};
    for (const tema in preguntas) {
      preguntas[tema].forEach((p, i) => {
        const [nivel, texto, ok, mal, expl, grupo] = p;
        const id = tema + ":" + i;
        out[id] = { id, tema, nivel, texto, ops: [ok, ...mal], expl, grupo: grupo || id };
        (((root.VARIANTES || {})[tema] || [])[i] || []).forEach(([n, t, resp, e], k) => {
          out[id + "." + k] = { id: id + "." + k, tema, nivel: n, texto: t, ops: resp.split("|"), expl: e, grupo: grupo || id };
        });
      });
    }
    return out;
  }

  function vecesVista(intentos) {
    const v = {};
    for (const it of Object.values(intentos)) for (const x of it.items) v[x.q] = (v[x.q] || 0) + 1;
    return v;
  }

  // Primero las menos vistas, con desempate al azar: así los exámenes van
  // recorriendo todo el banco en vez de repetir siempre las mismas.
  const porNovedad = (lista, vistas, idDe) =>
    lista.map((x) => [(vistas[idDe(x)] || 0) + Math.random(), x]).sort((a, b) => a[0] - b[0]).map((p) => p[1]);

  function armarExamen(nivel, preguntas, senales, intentos) {
    const cfg = NIVELES[nivel];
    const vistas = vecesVista(intentos || {});
    const todas = Object.values(banco(preguntas));
    const elegidas = [];
    const grupos = new Set();
    const porTema = {};
    const tomar = (lista, cuantas, topeTema) => {
      for (const p of lista) {
        if (cuantas <= 0) break;
        if (grupos.has(p.grupo) || (porTema[p.tema] || 0) >= topeTema) continue;
        grupos.add(p.grupo);
        porTema[p.tema] = (porTema[p.tema] || 0) + 1;
        elegidas.push(p);
        cuantas--;
      }
    };
    const teoricas = TOTAL - SENALES_POR_EXAMEN;
    const de = (n) => porNovedad(todas.filter((p) => p.nivel === n), vistas, (p) => p.id);
    for (const n of [3, 2, 1]) tomar(de(n), cfg.teoria[n], 5);
    // Si algo quedó sin llenar, se completa con los niveles propios de la dificultad.
    const propias = todas.filter((p) => cfg.teoria[p.nivel]);
    tomar(porNovedad(propias, vistas, (p) => p.id), teoricas - elegidas.length, 40);

    const items = elegidas.map((p) => {
      const malas = mezclar(p.ops.map((_, i) => i).slice(1)).slice(0, cfg.opciones - 1);
      const o = mezclar([0, ...malas]);
      return { q: p.id, o, r: null };
    });

    const aptas = senales.s.filter((s) => s.q !== 0);
    const pool = nivel === "facil" ? aptas.filter((s) => SENALES_COMUNES.includes(s.c)) : aptas;
    const usadas = porNovedad(pool, vistas, (s) => "s:" + s.id).slice(0, TOTAL - items.length);
    for (const s of usadas) {
      // Fácil: distractores de otras familias. El resto: de la misma.
      const distintas = aptas.filter((x) => x.n !== s.n);
      const misma = mezclar(distintas.filter((x) => x.c === s.c));
      const otras = mezclar(distintas.filter((x) => x.c !== s.c));
      const orden = nivel === "facil" ? otras : nivel === "medio" ? [...misma.slice(0, 2), ...otras] : [...misma, ...otras];
      const malas = [];
      for (const x of orden) {
        if (malas.length === cfg.opciones - 1) break;
        if (!malas.some((m) => m.n === x.n)) malas.push(x);
      }
      const item = { q: "s:" + s.id, op: mezclar([s.id, ...malas.map((m) => m.id)]), r: null };
      // La mitad, como en el examen, pide marcar el dibujo (opciones en imagen).
      if (azar(2)) item.m = "img";
      items.push(item);
    }
    return {
      id: Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8),
      nivel, inicio: Date.now(), pos: 0, items: mezclar(items),
    };
  }

  const TEXTOS_SENAL = ["Significado de la señal:", "Nombre de la señal:", "¿Cuál es el significado de la señal?"];
  const pedirSenal = (s) =>
    s.c === "servicios" ? "Marque la señal informativa de " + s.n.toLowerCase() :
    s.c === "prohibicion" || s.c === "restriccion" ? "¿Qué señal indica «" + s.n + "»?" :
    "Indique la señal de «" + s.n + "»";

  // Convierte un item guardado en algo mostrable: texto, opciones, índice correcto.
  function detalle(item, idx) {
    if (item.q.startsWith("s:")) {
      const s = idx.senal[item.q.slice(2)];
      if (!s) return null;
      const porImagen = item.m === "img";
      return {
        tema: "simbolos", img: porImagen ? null : s.id,
        texto: porImagen ? pedirSenal(s) : TEXTOS_SENAL[Number(s.id.slice(1)) % TEXTOS_SENAL.length],
        opciones: item.op.map((id) => (idx.senal[id] ? idx.senal[id].n : "—")),
        imagenes: porImagen ? item.op : null,
        correcta: item.op.indexOf(s.id), expl: s.n + (s.k ? " (" + s.k + ")" : "") + ": " + s.d,
      };
    }
    const p = idx.preg[item.q];
    if (!p) return null;
    // La pregunta cambió desde que se rindió y ya no tiene esa opción.
    if (item.o.some((i) => p.ops[i] === undefined)) return null;
    return { tema: p.tema, texto: p.texto, opciones: item.o.map((i) => p.ops[i]), correcta: item.o.indexOf(0), expl: p.expl };
  }

  function corregir(intento, idx) {
    let total = 0, bien = 0;
    const temas = {};
    for (const item of intento.items) {
      const d = detalle(item, idx);
      if (!d) continue;
      const ok = item.r === d.correcta;
      total++; if (ok) bien++;
      const t = temas[d.tema] || (temas[d.tema] = { bien: 0, total: 0 });
      t.total++; if (ok) t.bien++;
    }
    return { total, bien, mal: total - bien, pct: total ? Math.round((bien * 100) / total) : 0, temas };
  }

  function informe(intentos, idx) {
    const temas = {}, preguntas = {};
    let total = 0, bien = 0;
    const lista = Object.values(intentos).sort((a, b) => a.fin - b.fin);
    for (const it of lista) {
      for (const item of it.items) {
        const d = detalle(item, idx);
        if (!d) continue;
        const ok = item.r === d.correcta;
        total++; if (ok) bien++;
        const t = temas[d.tema] || (temas[d.tema] = { bien: 0, total: 0 });
        t.total++; if (ok) t.bien++;
        const p = preguntas[item.q] || (preguntas[item.q] = { item, bien: 0, mal: 0, ultimaOk: false });
        p.item = item; p.ultimaOk = ok;
        if (ok) p.bien++; else p.mal++;
      }
    }
    return { lista, temas, preguntas, total, bien };
  }

  // ---- Fusión entre dispositivos ----
  const vacio = () => ({ v: 1, intentos: {}, enCurso: { ts: 0, ex: null } });

  function fusionar(a, b) {
    a = a || vacio(); b = b || vacio();
    const intentos = Object.assign({}, a.intentos, b.intentos);
    const ca = a.enCurso || vacio().enCurso, cb = b.enCurso || vacio().enCurso;
    let enCurso = cb.ts > ca.ts ? cb : ca;
    if (enCurso.ex && intentos[enCurso.ex.id]) enCurso = { ts: enCurso.ts, ex: null };
    return { v: 1, intentos, enCurso };
  }

  // Comparación insensible al orden de claves (jsonb de Postgres las reordena).
  function canon(x) {
    if (Array.isArray(x)) return "[" + x.map(canon).join(",") + "]";
    if (x && typeof x === "object") return "{" + Object.keys(x).sort().map((k) => k + ":" + canon(x[k])).join(",") + "}";
    return JSON.stringify(x);
  }

  root.Motor = { TOTAL, NIVELES, nombreNivel, banco, armarExamen, detalle, corregir, informe, fusionar, vacio, canon };
})(typeof window !== "undefined" ? window : globalThis);

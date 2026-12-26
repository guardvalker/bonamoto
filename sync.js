// Cuenta (OTP por email) y sincronización con Supabase. Sin DOM: app.js la
// consume vía window.Sync. Un solo registro por usuario en la tabla bm_data.
//
// Cada sincronización es leer remoto → fusionar con lo local → escribir, así
// dos dispositivos nunca se pisan el historial.
window.Sync = (function () {
  let sb = null, cb = {}, user = null;
  let cola = Promise.resolve();
  let timer = null;

  async function sendOtp(email) {
    if (!sb) throw new Error("Sin conexión con el servidor");
    const { error } = await sb.auth.signInWithOtp({ email });
    if (error) throw error;
  }

  async function verifyOtp(email, token) {
    const { error } = await sb.auth.verifyOtp({ email, token, type: "email" });
    if (error) throw error;
  }

  async function signOut() {
    clearTimeout(timer);
    await ahora();
    await sb.auth.signOut({ scope: "local" });
  }

  async function sincronizar() {
    if (!sb || !user) return;
    const uid = user.id;
    cb.estado("sincronizando");
    try {
      const { data, error } = await sb.from("bm_data").select("payload").eq("usuario_id", uid).maybeSingle();
      if (error) throw error;
      if (!user || user.id !== uid) return;
      const remoto = data ? data.payload : null;
      const fusion = window.Motor.fusionar(cb.leer(), remoto);
      cb.aplicar(fusion);
      if (!remoto || window.Motor.canon(fusion) !== window.Motor.canon(remoto)) {
        const r = await sb.from("bm_data").upsert({ usuario_id: uid, payload: fusion, updated_at: new Date().toISOString() });
        if (r.error) throw r.error;
      }
      cb.estado("ok");
    } catch (err) {
      console.error("[Sync]", err);
      const sinTabla = err && (err.code === "PGRST205" || err.code === "42P01");
      cb.estado("error", sinTabla ? "La sincronización todavía no está activada en el servidor." : "No se pudo sincronizar. Se reintenta solo.");
    }
  }

  // En serie: dos sincronizaciones nunca se ejecutan a la vez.
  function ahora() { clearTimeout(timer); cola = cola.then(sincronizar); return cola; }
  function programar() { clearTimeout(timer); timer = setTimeout(ahora, 1500); }

  function init(callbacks) {
    cb = callbacks;
    const c = window.SUPABASE_CONFIG;
    if (!c || !window.supabase) return;
    // storageKey propio: las apps de guardvalker.github.io comparten origen.
    sb = window.supabase.createClient(c.url, c.anonKey, { auth: { storageKey: "bonamoto-auth", persistSession: true, autoRefreshToken: true } });
    const sesion = (s) => {
      const nuevo = s ? s.user : null;
      if ((nuevo && nuevo.id) === (user && user.id)) return;
      user = nuevo;
      cb.usuario(user);
      // Fuera del callback de auth: llamar a supabase adentro lo traba.
      if (user) setTimeout(ahora, 0);
    };
    sb.auth.onAuthStateChange((_e, s) => sesion(s));
    sb.auth.getSession().then(({ data }) => sesion(data.session));
    window.addEventListener("online", ahora);
    document.addEventListener("visibilitychange", ahora);
  }

  return { init, sendOtp, verifyOtp, signOut, ahora, programar };
})();

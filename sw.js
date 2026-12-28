const CACHE = "bonamoto-v6";
// La lista de señales tiene huecos en la numeración: se toma de senales.js.
self.window = self;
importScripts("./senales.js");
const ASSETS = ["./", "./index.html", "./manifest.json", "./tema.js", "./config.js", "./preguntas.js", "./variantes1.js", "./variantes2.js", "./variantes3.js", "./variantes4.js", "./variantes5.js", "./estudio.js",
  "./senales.js", "./motor.js", "./sync.js", "./app.js", "./vendor/supabase.js", "./icons/icon-192.png"]
  .concat(self.SENALES.s.map((s) => `./senales/${s.id}.webp`));

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: "reload" })))));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  // Sólo las cachés propias: el origen se comparte con las otras apps BONA.
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("bonamoto-") && k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  // Lo de Supabase nunca se cachea.
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  if (url.pathname.includes("/senales/")) {
    e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
    return;
  }
  e.respondWith(
    fetch(e.request, { cache: "no-cache" })
      .then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});

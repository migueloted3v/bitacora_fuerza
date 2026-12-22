/* Bitácora de Fuerza — service worker
   Sube el número de VERSION cada vez que cambies index.html,
   así el celular descarta el caché viejo y trae la versión nueva. */
const VERSION = "v3";
const CACHE = "fuerza-" + VERSION;

const ARCHIVOS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ARCHIVOS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  const esFuente = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";

  // Tipografías: se sirven del caché y se refrescan en segundo plano.
  if (esFuente) {
    e.respondWith(
      caches.open(CACHE).then(c =>
        c.match(req).then(hit => {
          const red = fetch(req).then(res => { c.put(req, res.clone()); return res; }).catch(() => hit);
          return hit || red;
        })
      )
    );
    return;
  }

  // Archivos propios: red primero para traer actualizaciones, caché si no hay señal.
  e.respondWith(
    fetch(req)
      .then(res => {
        const copia = res.clone();
        caches.open(CACHE).then(c => c.put(req, copia));
        return res;
      })
      .catch(() => caches.match(req).then(hit => hit || caches.match("./index.html")))
  );
});

// Sin conexión: al instalarse guarda todos los archivos de la app (archivos.json, que arma la construcción)
// y después los sirve desde el celular.
// Las páginas se piden primero a la red para recibir versiones nuevas; si no hay red, sale la guardada.
const CACHE = "photosim-v1";

self.addEventListener("install", (evento) => {
  evento.waitUntil(
    fetch("./archivos.json")
      .then((r) => r.json())
      .then((archivos) => caches.open(CACHE).then((cache) =>
        cache.addAll(["./", "./manifest.webmanifest", "./icono-192.png", "./icono-512.png", ...archivos]))),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches.keys()
      .then((nombres) => Promise.all(nombres.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (evento) => {
  const pedido = evento.request;
  if (pedido.method !== "GET" || new URL(pedido.url).origin !== self.location.origin) return;
  if (pedido.mode === "navigate") {
    evento.respondWith(
      fetch(pedido)
        .then((respuesta) => {
          const copia = respuesta.clone();
          caches.open(CACHE).then((cache) => cache.put(pedido, copia));
          return respuesta;
        })
        .catch(() => caches.match(pedido, { ignoreVary: true }).then((r) => r ?? caches.match("./", { ignoreVary: true }))),
    );
    return;
  }
  evento.respondWith(
    caches.match(pedido, { ignoreVary: true }).then((guardada) =>
      guardada ?? fetch(pedido).then((respuesta) => {
        if (respuesta.ok) {
          const copia = respuesta.clone();
          caches.open(CACHE).then((cache) => cache.put(pedido, copia));
        }
        return respuesta;
      }),
    ),
  );
});

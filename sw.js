// Service worker mínimo para que la app se pueda instalar.
// Red primero: siempre trae la versión nueva; la copia guardada solo se usa sin conexión.
// No toca los pedidos a n8n (otro origen): los datos nunca salen de una copia vieja.
const CACHE = 'pf-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});

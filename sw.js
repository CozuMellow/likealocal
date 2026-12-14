// Service worker de CozuMellow: permite instalar la guía desde Chrome y abrirla sin internet.
// Siempre intenta la red primero (así cada guía publicada llega de inmediato);
// si no hay red, usa la última copia guardada.
// Las fotos HD y los datos de cruceros, ferris, sargazo y cambio (raw.githubusercontent.com)
// también se guardan al verlos, para tenerlos sin señal.
const CACHE = 'cozumellow-v2';
const BASE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './cartel-qr.webp'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const propio = u.origin === location.origin;
  const datos = u.hostname === 'raw.githubusercontent.com' && u.pathname.startsWith('/CozuMellow/');
  if (!propio && !datos) return; // mapas, fuentes, etc. van directo
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
    return res;
  }).catch(() => caches.match(r, {ignoreSearch: true}).then(m => m || (r.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});

// Una sola copia de la guía por instalación. El borrador usa otro ámbito.
const root = self.registration.scope;
const cacheName = 'likealocal-v5:' + root;
const local = name => new URL(name, root).href;
const extras = ['manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','cartel-qr.webp'];
const dataPaths = new Set(['Cozumel-cruceros/main/cruceros.json','cozumel-ferris/main/ferris.json',
  'cozumel-cambio/main/cambio.json','cozumel-sargazo/main/sargazo.json'].map(p => '/CozuMellow/' + p));

self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(cacheName);
  // Si falla el HTML, el navegador conserva la instalación anterior.
  const page = await fetch(root, {cache:'no-cache'});
  if (!page.ok || page.redirected || !page.headers.get('content-type')?.includes('text/html'))
    throw Error('Guía no disponible');
  await cache.put(root, page);
  await Promise.allSettled(extras.map(name => cache.add(local(name))));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const url = new URL(request.url);
  const path = url.origin + url.pathname;
  const home = path === root || path === local('index.html');
  const thumbnail = path.startsWith(local('fotos/')) && /^\d{3}\.webp$/.test(path.slice(local('fotos/').length));
  if (thumbnail) {
    event.respondWith((async () => {
      const images = await caches.open('guide-images-1:' + root).catch(() => null);
      const hit = images && await images.match(path).catch(() => null);
      if (hit) return hit;
      const response = await fetch(request);
      if (images && response.ok && !response.redirected && response.headers.get('content-type')?.startsWith('image/'))
        await images.put(path, response.clone()).catch(() => {});
      return response;
    })());
    return;
  }
  const own = home || extras.some(name => local(name) === path);
  const raw = url.hostname === 'raw.githubusercontent.com' && url.protocol === 'https:';
  const photo = raw && url.pathname.startsWith('/CozuMellow/cozumel-guia-info/main/fotos/');
  if (!own && !(raw && dataPaths.has(url.pathname)) && !photo) return;
  const key = home ? root : path;
  const job = (async () => {
    const cache = await caches.open(cacheName).catch(() => null);
    const saved = async () => cache && cache.match(key).catch(() => null);
    let response;
    try {
      response = await fetch(request, own ? {cache:'no-cache'} : {});
    } catch (err) {
      const copy = await saved();
      if (copy) return {response:copy};
      throw err;
    }
    if (response.status >= 500) return {response:await saved() || response};
    if (!cache || response.redirected || (!response.ok && !(photo && response.type === 'opaque')))
      return {response};
    if (home && !response.headers.get('content-type')?.includes('text/html')) return {response};
    return {response, write:cache.put(key,response.clone()).catch(() => {})};
  })();
  event.respondWith(job.then(result => result.response));
  event.waitUntil(job.then(result => result.write, () => {}));
});

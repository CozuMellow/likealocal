// Una sola copia de la guía por instalación. El borrador usa otro ámbito.
const root = self.registration.scope;
// La caché de datos y fotos se conserva entre versiones del programa.
const cacheName = 'likealocal-v5:' + root;
const prefijo = 'guia-programa:' + root + ':';
const version = '9';
const revisionGraficos = '595e1c1b2666f5b3';
const programa = prefijo + version + ':' + revisionGraficos;
const local = name => new URL(name, root).href;
const extras = ['manifest.webmanifest','beta-192.png','beta-512.png','beta-180.png','cartel-qr.webp'];
const dataPaths = new Set(['Cozumel-cruceros/main/cruceros.json','cozumel-ferris/main/ferris.json',
  'cozumel-cambio/main/cambio.json','cozumel-sargazo/main/sargazo.json'].map(p => '/CozuMellow/' + p));

const archivos = new Set([
  "js/datos/graficos.js",
  "fotos/125.webp",
  "fotos/153.webp",
  "fotos/113.webp",
  "fotos/108.webp",
  "fotos/112.webp",
  "fotos/152.webp",
  "fotos/155.webp",
  "fotos/115.webp",
  "fotos/101.webp",
  "fotos/114.webp",
  "css/escenas.css",
  "css/guia.css",
  "css/herramientas.css",
  "css/informacion.css",
  "css/novedades.css",
  "css/pantallas.css",
  "css/portada.css",
  "css/tipografia.css",
  "css/trivia.css",
  "css/ventanas.css",
  "css/voz.css",
  "img/actividad-cm.webp",
  "img/actividad-co.webp",
  "img/actividad-th.webp",
  "img/actividad-tq.webp",
  "img/anfitrion.webp",
  "img/buggy.webp",
  "img/contacto.webp",
  "img/idioma.webp",
  "img/jeep.webp",
  "img/palmera.png",
  "img/trivia.jpg",
  "js/app/ajuste-cruceros.js",
  "js/app/compartir.js",
  "js/app/indicador-version.js",
  "js/app/informacion.js",
  "js/app/instalacion.js",
  "js/app/legibilidad.js",
  "js/app/novedades.js",
  "js/app/portada.js",
  "js/app/reloj.js",
  "js/app/ventanas.js",
  "js/app/version.js",
  "js/audio/musica.js",
  "js/audio/voz.js",
  "js/datos/cartografia.js",
  "js/datos/fichas.js",
  "js/datos/fotografias.js",
  "js/datos/informacion.js",
  "js/datos/titulos.js",
  "js/escenas/agradecimiento.js",
  "js/escenas/cangrejos.js",
  "js/escenas/cielo.js",
  "js/escenas/desplazamiento.js",
  "js/escenas/estrellas.js",
  "js/escenas/ovnis.js",
  "js/escenas/palmeras.js",
  "js/escenas/visibilidad.js",
  "js/guia/contacto.js",
  "js/guia/idiomas.js",
  "js/guia/mi-lista.js",
  "js/guia/navegacion.js",
  "js/guia/tarjetas.js",
  "js/guia/utilidades.js",
  "js/guia/visor.js",
  "js/herramientas/clima.js",
  "js/herramientas/cruceros.js",
  "js/herramientas/emergencias.js",
  "js/herramientas/ferris.js",
  "js/herramientas/mapas.js",
  "js/herramientas/menu.js",
  "js/herramientas/moneda.js",
  "js/herramientas/planificador.js",
  "js/herramientas/tours.js",
  "js/herramientas/trivia.js"
].map(local));

async function descargar(url, tipo) {
  const r = await fetch(url, {cache:'no-cache', credentials:'same-origin', redirect:'error'});
  const mime = r.headers.get('content-type') || '';
  if (!r.ok || r.redirected || !mime.includes(tipo)) throw Error('Recurso no disponible: '+url);
  return r;
}

self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(programa);
  const page = await descargar(root, 'text/html');
  if (!(await page.clone().text()).includes('js/app/version.js?v='+version+'"')) throw Error('Versión incompleta');
  const pendientes = [...archivos];
  while (pendientes.length) {
    await Promise.all(pendientes.splice(0,6).map(async ruta => {
      const js=ruta.endsWith('.js'), css=ruta.endsWith('.css');
      const recurso = await descargar(ruta+(js||css?'?v='+version:''), js?'javascript':css?'text/css':'image/');
      await cache.put(ruta,recurso);
    }));
  }
  await cache.put(root, page);
  await Promise.allSettled(extras.map(async name=>{
    const r=await descargar(local(name),name.endsWith('.webmanifest')?'json':'image/');
    await cache.put(local(name),r);
  }));
  await self.skipWaiting();
})()));

self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const keys=await caches.keys();
  for (const k of keys) if(k.startsWith(prefijo)&&k!==programa) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const url = new URL(request.url);
  const path = url.origin + url.pathname;
  const home = path === root || path === local('index.html');
  if (archivos.has(path)) {
    const versionSolicitada=url.searchParams.get('v');
    if(versionSolicitada && versionSolicitada!==version) return;
    event.respondWith((async()=>{
      const cache=await caches.open(programa).catch(()=>null);
      return (cache && await cache.match(path)) || fetch(request);
    })());
    return;
  }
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
    const cache = await caches.open(own ? programa : cacheName).catch(() => null);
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
    if (home && (!response.headers.get('content-type')?.includes('text/html') ||
        !(await response.clone().text()).includes('js/app/version.js?v='+version+'"'))) return {response};
    return {response, write:cache.put(key,response.clone()).catch(() => {})};
  })();
  event.respondWith(job.then(result => result.response));
  event.waitUntil(job.then(result => result.write, () => {}));
});

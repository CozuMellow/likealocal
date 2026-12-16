// Ejecutar desde la raíz de la guía con Node 20 o posterior.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const raiz = 'https://ejemplo.invalid/guia/';
const eventos = {}, almacenes = new Map();
const anterior = 'guia-programa:'+raiz+':anterior';
almacenes.set(anterior,new Map());
almacenes.set('otra-aplicacion',new Map());
const caches = {
  async open(nombre) {
    if (!almacenes.has(nombre)) almacenes.set(nombre,new Map());
    const respuestas = almacenes.get(nombre);
    return {
      put: async (url,r) => respuestas.set(url,r),
      match: async url => respuestas.get(url)?.clone()
    };
  },
  keys: async () => [...almacenes.keys()],
  delete: async nombre => almacenes.delete(nombre)
};
let modo = 'incompleto';
async function fetch(solicitud) {
  const url = new URL(solicitud.url || solicitud);
  assert(url.href.startsWith(raiz));
  const ruta = url.pathname.slice('/guia/'.length) || 'index.html';
  if (modo==='sin-red' || (modo==='incompleto' && ruta==='js/audio/voz.js')) throw Error('Sin conexión');
  if (modo==='denegado') return new Response('',{status:403});
  const tipo = {js:'text/javascript',css:'text/css',html:'text/html',webmanifest:'application/manifest+json'};
  return new Response(fs.readFileSync(ruta),{headers:{'content-type':tipo[ruta.split('.').pop()]||'image/webp'}});
}
const self = {registration:{scope:raiz},addEventListener:(k,f)=>eventos[k]=f,skipWaiting(){},clients:{claim(){}}};
vm.runInNewContext(fs.readFileSync('sw.js','utf8'),{URL,Response,self,caches,fetch});
async function ciclo(k) {
  let pendiente;
  eventos[k]({waitUntil:p=>pendiente=p});
  await pendiente;
}
async function leer(ruta) {
  let res,fin;
  eventos.fetch({request:new Request(raiz+ruta),respondWith:p=>res=p,waitUntil:p=>fin=p});
  await fin;
  return res;
}
(async()=>{
  await assert.rejects(ciclo('install'),/Sin conexión/);
  assert(almacenes.has(anterior));
  modo='en-red';
  await ciclo('install');
  await ciclo('activate');
  assert(!almacenes.has(anterior));
  assert(almacenes.has('otra-aplicacion'));
  await leer('fotos/001.webp');
  modo='sin-red';
  const html = await (await leer('')).text();
  assert.equal(html,fs.readFileSync('index.html','utf8'));
  const archivos = [...html.matchAll(/(?:src|href)="((?:js|css)\/[^"]+)"/g)].map(m=>m[1]);
  assert(archivos.length && new Set(archivos).size===archivos.length);
  for(const ruta of [...archivos,...fs.readdirSync('img').map(n=>'img/'+n),'fotos/001.webp','manifest.webmanifest']) {
    const r=await leer(ruta);
    assert(r?.ok,ruta);
    assert(Buffer.from(await r.arrayBuffer()).equals(fs.readFileSync(ruta.split('?')[0])),ruta);
  }
  modo='denegado';
  assert.equal((await leer('')).status,403);
  console.log(archivos.length,'módulos y estilos verificados sin conexión. Instalación incompleta y caché ajena verificadas.');
})().catch(e=>{console.error(e);process.exitCode=1});

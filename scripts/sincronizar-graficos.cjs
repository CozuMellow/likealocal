// Uso desde la guía: node scripts/sincronizar-graficos.cjs . ../cozumel-route [--aplicar]
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const [dirGuia, dirTours, opcion] = process.argv.slice(2);
assert(dirGuia && dirTours && (!opcion || opcion==='--aplicar'), 'Indica los directorios de la guía y de Tours');
const catalogo = require('../recursos/catalogo.json');
const hash = datos => crypto.createHash('sha256').update(datos).digest('hex');
const maestros = new Set(), destinos = new Set(), rutas = {guia:{},tours:{}};
const cambios = [], sumas = {};
const guia=path.resolve(dirGuia), tours=path.resolve(dirTours);
assert(guia!==tours && fs.existsSync(path.join(guia,'js/datos/fichas.js')) && fs.existsSync(path.join(tours,'panel.js')));
function preparar(f,datos){
  const previo = fs.existsSync(f) ? fs.readFileSync(f) : null;
  const nuevo = Buffer.from(datos);
  if(!previo?.equals(nuevo)) cambios.push([f,nuevo]);
}
for (const [id,item] of Object.entries(catalogo)) {
  assert(/^(fotos|img)\/[\w-]+\.webp$/.test(item.guia));
  assert(/^img\/[\w-]+\.webp$/.test(item.tours));
  assert(!maestros.has(item.guia) && !destinos.has(item.tours));
  maestros.add(item.guia); destinos.add(item.tours);
  const original = fs.readFileSync(path.join(guia,item.guia));
  assert(original.toString('ascii',0,4)==='RIFF' && original.toString('ascii',8,12)==='WEBP',item.guia);
  sumas[id]=hash(original);
  for(const clave of [id,...(item.alias||[])]){
    assert(/^[a-z0-9]+$/.test(clave) && !Object.hasOwn(rutas.guia,clave));
    for(const app of ['guia','tours']) rutas[app][clave]=item[app];
  }
  preparar(path.join(tours,item.tours),original);
}
const revision = hash(JSON.stringify([catalogo,sumas])).slice(0,16);
for(const [app,dir] of Object.entries({guia,tours})){
  const js = '// Generado desde likealocal/recursos/catalogo.json. Revisión '+revision+'\n'+
    'const graficosCM = Object.freeze('+JSON.stringify(rutas[app],null,2)+');\n';
  preparar(path.join(dir,'js/datos/graficos.js'),js);
  const worker=path.join(dir,fs.existsSync(path.join(dir,'sw-ensayo.js'))?'sw-ensayo.js':'sw.js');
  const s=fs.readFileSync(worker,'utf8');
  const urls=[...new Set(Object.values(rutas[app]))];
  for(const url of [...urls,'js/datos/graficos.js'])assert(s.includes('"'+url+'"')||s.includes("'./"+url+"'"),'Falta en caché: '+url);
  assert(s.includes('const revisionGraficos = '));
  preparar(worker,s.replace(/const revisionGraficos = '[a-f0-9]+';/,"const revisionGraficos = '"+revision+"';"));
}
if(cambios.length && !opcion)throw Error('Recursos desactualizados: '+cambios.map(([f])=>path.basename(f)).join(', '));
for(const [f,datos] of cambios)fs.writeFileSync(f,datos);
console.log(maestros.size+' originales, '+Object.keys(rutas.tours).length+' usos, revisión '+revision+', '+cambios.length+' cambios.');

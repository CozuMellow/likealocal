const assert = require('node:assert/strict');
const vm = require('node:vm');
const source = require('node:fs').readFileSync(__dirname+'/../sw.js','utf8');
async function run(fail) {
  const root='https://example.org/likealocal/';
  const events={}, db=new Map();
  let online=true;
  const fetch=async req=>{
    if(!online) throw Error('offline');
    const url=req.url || req;
    return new Response(url,{status:url===root+fail?404:200,headers:{'content-type':url.endsWith('.webp')?'image/webp':'text/html'}});
  };
  const cache={
    put:async(k,v)=>db.set(k,v),
    match:async k=>db.get(k)?.clone(),
    add:async k=>{const r=await fetch(k);if(!r.ok)throw Error('missing');db.set(k,r)}
  };
  vm.runInNewContext(source,{self:{registration:{scope:root},clients:{claim(){}},skipWaiting(){},
    addEventListener:(k,fn)=>events[k]=fn},URL,fetch,caches:{open:async()=>cache}});
  let task;
  events.install({waitUntil:p=>task=p});
  if(fail===''){await assert.rejects(task);return}
  await task;
  assert.equal(db.size,fail?5:6);
  async function request(url){
    let p;
    events.fetch({request:new Request(url),respondWith:x=>p=x,waitUntil:x=>task=x});
    await task;
    return p;
  }
  const data='https://raw.githubusercontent.com/CozuMellow/cozumel-ferris/main/ferris.json';
  await request(data+'?t=1');
  await request(data+'?t=2');
  assert.equal(db.size,fail?6:7);
  await request(root+'fotos/001.webp');
  online=false;
  assert.equal(await (await request(root+'fotos/001.webp')).text(),root+'fotos/001.webp');
  for (const path of ['','index.html','?x=1']) assert.equal(await (await request(root+path)).text(),root);
  assert.equal(await (await request(data+'?t=3')).text(),data+'?t=2');
  assert.equal(await request(root+'borrador/'),undefined);
  assert.equal(await request('https://example.org/cozumel-route/'),undefined);
}
(async()=>{for (const fail of [null,'cartel-qr.webp','']) await run(fail);console.log('OK')})();

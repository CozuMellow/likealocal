const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const page=fs.readFileSync(__dirname+'/../index.html','utf8');
for(const [,js] of page.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi))new vm.Script(js);
const files=new Set(page.match(/fotos\/\d{3}\.webp/g));
assert.equal(files.size,162);
for(const file of files)assert.equal(fs.readFileSync(__dirname+'/../'+file).toString('ascii',8,12),'WEBP');
const db=new Map(), button={},status={};
let calls=0,fail=true;
const c={URL,location:{href:'https://example.org/likealocal/'},navigator:{serviceWorker:{controller:{}}},
 document:{getElementById:id=>id==='savePhoto'?button:status},
 caches:{open:async()=>({match:async u=>db.get(u),put:async(u,r)=>db.set(u,r)})},
 fetch:async u=>{calls++;if(fail&&u.endsWith('012.webp'))throw Error();return new Response('ok',{headers:{'content-type':'image/webp'}})}};
c.window=c;
vm.runInNewContext(page.slice(page.indexOf('var photoJob='),page.indexOf('function abre(){pinta()'))+';bindPhotos(true)',c);
(async()=>{
 await button.onclick();assert.equal(db.size,161);assert.match(status.textContent,/Faltan 1\./);
 fail=false;await button.onclick();assert.equal(db.size,162);assert.equal(calls,163);
 await button.onclick();assert.equal(calls,163);assert.match(status.textContent,/162 fotos/);
 const age=vm.runInNewContext('('+page.split('\n').find(l=>l.startsWith('function sgAge('))+')',{Date:class extends Date{static now(){return Date.parse('2026-12-16T04:30:00Z')}}});
 assert.equal(age('2026-12-15'),0);assert.equal(age('2026-12-11'),4);
 console.log('OK');
})();
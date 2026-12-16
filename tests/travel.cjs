const assert=require("node:assert/strict"),vm=require("node:vm");
const html=require("node:fs").readFileSync(__dirname+"/../index.html","utf8");
function extract(start,end){const i=html.indexOf(start);assert(i>=0);const j=html.indexOf(end,i);assert(j>i);return html.slice(i,j)}
const s={K:["2026-12-14","2026-12-16","2026-12-17"],D:{"2026-12-14":[["Test Boat"]],"2026-12-16":[["Tést Boat"]],"2026-12-17":[["Test Boat","","","","","c"]]},cp:()=>({d:"2026-12-16"})};
vm.runInNewContext(extract("function clean(x){return String(x).normalize","function selectShip(hit)"),s);
assert.equal(s.matches("test boat")[0].day,s.K[1]);
assert.equal(s.matches("test boat")[1].cancel,true);
assert.equal(s.matches("zzzz").length,0);
const code=extract("var starts=[];\nD.ops.forEach","var h='<div class=\"fxtop");
const check=(now,cz)=>vm.runInNewContext(code+";summary",{now,cz,L:x=>x,hm2:x=>x,D:{ops:[{n:"A",cz:["10:00"],pdc:["12:00"],ok:1},{n:"B",cz:["09:15"],pdc:["12:00"],ok:1}]}});
assert.match(check(540,true),/09:15 · B · en 15 min/);
assert.match(check(720,false),/A \/ B · ahora/);
assert.match(check(900,true),/Sin más salidas/);
console.log("OK");

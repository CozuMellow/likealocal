const assert=require('node:assert/strict'),vm=require('node:vm');
const page=require('node:fs').readFileSync(__dirname+'/../index.html','utf8');
function section(a,b){
 const i=page.indexOf(a),j=page.indexOf(b,i);
 assert(i>=0&&j>i);
 return page.slice(i,j);
}
assert(!page.includes('open-meteo.com'));
for(const es of [true,false]){
 const events={},block={},navigator={onLine:true};
 const ctx={L:(a,b)=>es?a:b,Intl,navigator,document:{getElementById:()=>block},
  window:{addEventListener:(k,f)=>events[k]=f}};
 vm.runInNewContext(section('var AST=(function','/* ---------- Isla:'),ctx);
 const html=ctx.rWx(),link=es?'https://es.windfinder.com/forecast/cozumel':'https://www.windfinder.com/forecast/cozumel';
 assert(html.includes('wqsun')&&html.includes('wqmo'));
 assert(html.includes('href="'+link+'" target="_blank" rel="noopener noreferrer"'));
 assert(html.includes(es?'Amanecer':'Sunrise'));
 navigator.onLine=false;events.offline();
 assert(!block.innerHTML.includes('href='));
 assert(block.innerHTML.includes(es?'Sin conexión':'Offline'));
 assert(ctx.rWx().includes('wqsun')&&ctx.rWx().includes('wqmo'));
 navigator.onLine=true;events.online();
 assert(block.innerHTML.includes(link));
}
(async()=>{
 const day='2026-12-16',db=new Map(),navigator={onLine:false};
 let now=Date.parse(day),calls=0;
 const info={actualizado:'2026-12-15',fechas:{[day]:[['One']]}};
 const ctx={D:{[day]:[['Embedded']]},K:[day],idx:0,window:{},navigator,
 Date:{parse:Date.parse,now:()=>now},m:{classList:{contains:()=>false}},
 localStorage:{getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)},
 fetch:async()=>{calls++;return {ok:true,json:async()=>info}}};
 vm.runInNewContext(section('var CRU_URL=','// Fecha de la última')+section('var shipRequest=null','setTimeout(refreshShips'),ctx);
 const {guideRefreshShips:refresh,guideShipsOn:ships}=ctx.window;
 await refresh();assert.equal(calls,0);assert.equal(ships(day)[0][0],'Embedded');
 navigator.onLine=true;
 await Promise.all([refresh(),refresh(),refresh()]);assert.equal(calls,1);
 assert.equal(ships(day)[0][0],'One');
 now+=29*60000;await refresh();assert.equal(calls,1);
 now+=60000;info.fechas={[day]:null};assert.equal(await refresh(),false);
 assert.equal(calls,2);assert.equal(ships(day)[0][0],'One');
 now+=61000;info.fechas={[day]:[['Old']]};info.actualizado='2026-12-12';
 assert.equal(await refresh(),false);assert.equal(ships(day)[0][0],'One');
 console.log('OK offline astronomy and shared cruise requests');
})();

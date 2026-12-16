const assert = require('node:assert/strict'), vm = require('node:vm');
const html = require('node:fs').readFileSync(__dirname + '/../index.html','utf8');
function part(from,to){
  const i=html.indexOf(from),j=html.indexOf(to,i);
  assert(i>=0 && j>i);
  return html.slice(i,j);
}
const cards=vm.runInNewContext(part('var D=[','// Titles per language')+'D');
assert(cards.length>=166);
for(const card of cards) assert(card[3].trim() && card[4].trim(),card[2]);
assert(!html.includes('See the restaurant glossary'));
for(const es of [true,false]){
  const nodes={};
  for(const id of ['atr','atw','atm']) nodes[id]={style:{},classList:{toggle(){}},removeAttribute(k){delete this[k]}};
  const ctx={window:{guideShipsOn:()=>[]},L:(a,b)=>es?a:b,$:k=>nodes[k],ls:()=>null};
  vm.runInNewContext(part('var ATK=','// Foto de cada actividad')+part('var ATMAX=','function atPop(')+part('var ATV=','function atRedraw('),ctx);
  ctx.atSave(a=>Object.assign(a,{s:['ct'],p:'hot',ht:'A & B',no:'Café + té'}));
  ctx.atUpd();
  const message=()=>new URL(nodes.atw.href).searchParams.get('text');
  assert.equal(message(),new URL(nodes.atm.href).searchParams.get('body'));
  for(const value of ['A & B','Café + té','1 h 5 min',es?'precio':'price']) assert(message().includes(value));
  assert(nodes.atr.innerHTML.includes('20 min'));
  assert.equal(ctx.atHm('2560'),null);
  ctx.atSave(a=>{a.d='2000-01-01'});
  ctx.atUpd();
  assert(!nodes.atw.href && !nodes.atm.href);
  ctx.atSave(a=>Object.assign(a,{d:'',s:['co','sg']}));
  ctx.atUpd();
  assert(message().includes(es?'5 horas':'5 hours'));
  assert(nodes.atm.href && !nodes.atm.hidden);
  ctx.atShip=()=>['Test','','0800','1300'];
  ctx.atSave(a=>Object.assign(a,{s:['ct'],p:'cru'}));
  ctx.atUpd();
  assert(nodes.atr.innerHTML.includes('3 h 30 min'));
}
console.log('OK',cards.length,'cards, ES/EN');

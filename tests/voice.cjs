const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const source=html.slice(html.indexOf('function voiceButton('),html.indexOf('/* 💱 en una ficha',html.indexOf('function voiceButton(')));
assert(!html.includes('cozuReadOk'));
const log=[],spoken=[];
let click,help;
function button(){
 const b={classList:{toggle(){}},setAttribute(){},hasAttribute:k=>k==='data-rd',
 after(box){help=box},closest:()=>b,querySelector:()=>b,
 querySelectorAll:()=>[{closest:()=>null,querySelector:()=>null,textContent:'Cozumel '.repeat(40)}]};
 return b;
}
const ctx={setTimeout,clearTimeout,addEventListener(){},RDI:'',
 cozuMusDuck:d=>log.push(d),
 document:{documentElement:{lang:'es'},getElementById:()=>null,
 createElement:()=>({setAttribute(){},append(){},remove(){help=null}}),addEventListener:(k,fn)=>{click=fn}}};
ctx.window=ctx;
vm.runInNewContext(source,ctx);
const a=button(),b=button();
function press(target){click({target,stopPropagation(){}})}
assert.match(ctx.voiceButton(1,true),/Escuchar/);
assert.match(ctx.voiceButton(1,false),/Listen/);
press(a);assert(help);
ctx.SpeechSynthesisUtterance=function(text){this.text=text};
ctx.speechSynthesis={cancel(){},getVoices:()=>[],speak(u){spoken.push(u);u.onstart()}};
press(a);assert(!help);assert.equal(spoken[0].lang,'es-MX');
press(b);spoken[0].onend();assert.equal(spoken.length,2);assert.equal(b.textContent,'Detener');
press(b);assert.equal(log.at(-1),false);
ctx.document.documentElement.lang='en';
press(a);assert.equal(spoken.at(-1).lang,'en-US');
for(let i=0;i<6&&log.at(-1);i++)spoken.at(-1).onend();
assert.equal(log.at(-1),false);assert(spoken.every(u=>u.text.length<=155));
press(a);spoken.at(-1).onerror();assert(help);assert.equal(log.at(-1),false);
console.log('OK');

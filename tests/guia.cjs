const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const read=f=>fs.readFileSync(f,'utf8');
// Simula el navegador sin consultar servicios externos.
const html=read('index.html'),src=Array.from(html.matchAll(/<script[^>]*src="([^"?]+)/g),m=>m[1]);
const styles=Array.from(html.matchAll(/<link rel="stylesheet" href="([^"?]+)/g),m=>m[1]);
const sw=read('sw.js');
for(const f of [...src,...styles]) {assert(fs.existsSync(f),f);assert(sw.includes('"'+f+'"'),f)}
for(const f of src)new vm.Script(read(f),{filename:f});
function prueba(lang){
 const noop=()=>{},els={},events={};
 function node(){return {value:'',innerHTML:'',textContent:'',style:{setProperty:noop},classList:{add:noop,remove:noop,toggle:noop,contains:()=>false},hidden:true,dataset:{},addEventListener:noop,setAttribute:noop,closest:()=>null,appendChild:noop,remove:noop,querySelector:k=>k===".cpn"?node():null,querySelectorAll:()=>[],insertBefore:noop,scrollTo:noop,focus:noop}}
 const $=id=>els[id]??=node();
 const document={documentElement:{lang},body:node(),head:node(),getElementById:$,createElement:node,querySelector:k=>k===".cpn"?node():null,querySelectorAll:()=>[],addEventListener:(k,f)=>(events[k]??=[]).push(f)};
 const ctx=vm.createContext({document,Image:class{},console,navigator:{language:lang,onLine:false},localStorage:{getItem:()=>null,setItem:noop},sessionStorage:{getItem:()=>null},addEventListener:noop,matchMedia:()=>({matches:true}),requestAnimationFrame:noop,setTimeout:noop,setInterval:noop,clearInterval:noop,clearTimeout:noop,MutationObserver:class{observe(){}},guideShipsOn:()=>[],Date:class extends Date{constructor(...a){super(...(a.length?a:[1797422400000]))} static now(){return 1797422400000}},location:{href:'https://example.org/',protocol:'https:'},URL,URLSearchParams});
 ctx.window=ctx;
 const run=(s,f)=>vm.runInContext(s,ctx,{filename:f});
 const instrument=s=>s.replace('var TOOLS_BY={}', 'window.pruebaTools=TOOLS;var TOOLS_BY={}');
 for(const f of src)if(/^js\/(guia|datos)\/|^js\/audio\/voz|^js\/herramientas\/(?!cruceros|trivia)/.test(f))run(instrument(read(f)),f);
 const out={};
 out.fichas=$('list').innerHTML;
 assert.equal((out.fichas.match(/data-rd=/g)||[]).length,ctx.D.length);
 assert.equal(ctx.L,lang);
 assert.equal(typeof ctx.cozuReadStop,'function');
 for(const t of ctx.pruebaTools)if(t.render){out[t.id]=t.render();assert(out[t.id].length>50,t.id)}
 for(const q of ['cenote','Cozumel','MÁNGlar','sargazo','reef','zzzzzz']){
   $('q').value=q;ctx.draw();out[q]=$('list').innerHTML
 }
 assert(ctx.cozuAppSearch('ferry').length);

 const speech=[];
 ctx.SpeechSynthesisUtterance=class {constructor(text){this.text=text}};
 ctx.speechSynthesis={speak(u){speech.push(u);u.onstart();u.onend()},cancel:noop,getVoices:()=>[]};
 const btn=node();
 btn.hasAttribute=k=>k==='data-rd';
 btn.querySelector=()=>node();
 btn.closest=k=>k==='.card'?{querySelectorAll:()=>[{textContent:'Cozumel '.repeat(60),closest:()=>null,querySelector:()=>null}]}:null;
 const ev={target:{closest:()=>btn},stopPropagation:noop};
 events.click[0](ev);
 assert(speech.length>1);
 assert(speech.every(u=>u.lang===(lang==='es'?'es-MX':'en-US')&&u.text.length<=155));
 console.log(lang,ctx.D.length,'fichas,',ctx.pruebaTools.length,'herramientas. Buscador y voz simulada correctos.');
}
for(const lang of ['es','en'])prueba(lang);
const fotos=new Set((read('js/datos/fotografias.js')+read('js/datos/graficos.js')).match(/fotos\/\d+\.webp/g));
for (const f of fotos)assert(fs.existsSync(f),f);
console.log(fotos.size,'miniaturas disponibles.');

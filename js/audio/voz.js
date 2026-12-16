/* Leer la ficha en voz alta: botón arriba a la derecha de cada ficha */
var RDI='<svg class="i1" viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10.6"/><path d="M12.9 1.5 9.3 7.9l1.9 1.3h1.7v2.1l1.6 1q.2 1.9-1.6 2.6.5 2.2 2.4 2.2h5.6"/><circle cx="15.6" cy="4.8" r=".8" fill="currentColor" stroke="none"/><path d="M7.1 11.4q.3 2.7 2.4 4.5M5.2 11.3q.3 4.4 3 6.6M3.4 10.9q.2 6 3.4 8.6"/></svg><svg class="i2" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/></svg>';
function voiceButton(index,spanish){
 const name=spanish?"Escuchar":"Listen";
 return '<button type="button" class="rd" data-rd="'+index+'" aria-pressed="false" aria-label="'+(spanish?"Escuchar esta ficha":"Listen to this card")+'">'+RDI+'<span>'+name+'</span></button>';
}
function cardText(card){
 const parts=[];
 card.querySelectorAll(".body h2,.body p,.body li,.when,.guide,.body dt,.body dd").forEach(el=>{
  if(el.closest("figure,figcaption,.figs,button,.tag,.voiceHelp")||el.querySelector("p,li"))return;
  const t=el.textContent.replace(/\s+/g," ").trim();
  if(t&&!parts.includes(t))parts.push(/[.!?…:;]$/.test(t)?t:t+".");
 });
 return parts.join(" ").replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu,"").replace(/\s+/g," ").trim();
}
(function(){
 let active=null,help=null;
 function label(b,on){
  const es=document.documentElement.lang.startsWith("es");
  b.classList.toggle("on",on);
  b.setAttribute("aria-pressed",String(on));
  const text=on?(es?"Detener":"Stop"):(b.hasAttribute("data-say")?(es?"Escuchar pronunciación":"Hear it"):(es?"Escuchar":"Listen"));
  if(b.hasAttribute("data-say"))b.textContent=(on?"■ ":"🔊 ")+text;
  else b.querySelector("span").textContent=text;
  b.setAttribute("aria-label",!on&&b.hasAttribute("data-rd")?(es?"Escuchar esta ficha":"Listen to this card"):text);
 }
 function hide(){if(help){help.remove();help=null}}
 function explain(b,txt){
  hide();
  const es=document.documentElement.lang.startsWith("es");
  const box=document.createElement("div");help=box;box.className="voiceHelp";
  const msg=document.createElement("div");msg.setAttribute("role","status");
  msg.textContent=es?"No se pudo iniciar la voz. Abre la guía en Chrome o Safari y revisa las voces del dispositivo.":"Speech could not start. Open this guide in Chrome or Safari and check your device voices.";
  const copy=document.createElement("button"),close=document.createElement("button");
  copy.type=close.type="button";copy.textContent=es?"Copiar texto":"Copy text";close.textContent=es?"Cerrar":"Close";
  close.onclick=()=>{hide();b.focus({preventScroll:true})};
  copy.onclick=async()=>{
   try{await navigator.clipboard.writeText(txt);msg.textContent=es?"Texto copiado.":"Text copied."}
   catch(e){
    let area=box.querySelector("textarea");
    if(!area){area=document.createElement("textarea");area.readOnly=true;area.value=txt;area.setAttribute("aria-label",es?"Texto de la ficha":"Card text");box.appendChild(area)}
    area.focus();area.select();msg.textContent=es?"Mantén pulsado el texto para copiarlo.":"Touch and hold the text to copy it.";
   }
  };
  box.append(msg,copy,close);
  (b.closest(".voiceRow")||b).after(box);
 }
 function finish(job,cancel){
  if(job!==active||!job)return;
  active=null;clearTimeout(job.timer);
  if(cancel)try{job.engine.cancel()}catch(e){}
  label(job.button,false);if(window.cozuMusDuck)window.cozuMusDuck(false);
 }
 function stop(){finish(active,true);hide()}
 window.cozuReadStop=stop;
 function speak(b,txt,lang,word){
  const wasPlaying=active&&active.button===b;
  stop();if(wasPlaying)return;
  const job={button:b};active=job;
  function fail(){if(active!==job)return;finish(job,true);explain(b,txt)}
  try{
   const engine=job.engine=window.speechSynthesis;
   if(!engine||typeof window.SpeechSynthesisUtterance!=="function"||!txt)return fail();
   const tag=lang==="es"?"es-MX":"en-US";
   const voices=(engine.getVoices?engine.getVoices():[]).filter(v=>v.lang.toLowerCase().split(/[-_]/)[0]===lang);
   const score=v=>(v.localService?2:0)+(v.lang.replace("_","-").toLowerCase()===tag.toLowerCase()?1:0);
   const voice=voices.sort((a,b)=>score(b)-score(a))[0];
   const chunks=[];
   let rest=txt.trim();
   while(rest.length>155){
    const head=rest.slice(0,155);
    let pos=Math.max(head.lastIndexOf(". "),head.lastIndexOf("? "),head.lastIndexOf("! "));
    if(pos<45)pos=head.lastIndexOf(" ");
    pos=pos<1?155:pos+1;
    chunks.push(rest.slice(0,pos).trim());rest=rest.slice(pos).trim();
   }
   if(rest)chunks.push(rest);
   label(b,true);if(window.cozuMusDuck)window.cozuMusDuck(true);
   function next(){
    if(active!==job)return;
    if(!chunks.length)return finish(job,false);
    try{
     const u=job.utterance=new SpeechSynthesisUtterance(chunks.shift());
     u.lang=voice?voice.lang:tag;if(voice)u.voice=voice;
     u.rate=word ? 0.8 : 1;
     job.timer=setTimeout(fail,9000);
     u.onstart=()=>{if(active!==job||job.utterance!==u)return;clearTimeout(job.timer);job.timer=setTimeout(fail,45000)};
     u.onend=()=>{if(active!==job||job.utterance!==u)return;clearTimeout(job.timer);next()};
     u.onerror=()=>{if(job.utterance===u)fail()};
     if(engine.paused)engine.resume();
     engine.speak(u);
    }catch(e){fail()}
   }
   next();
  }catch(e){fail()}
 }
 document.addEventListener("click",e=>{
  const b=e.target.closest&&e.target.closest("[data-rd],[data-say]");
  if(!b)return;
  e.stopPropagation();
  if(b.hasAttribute("data-say")){
   const d=D[+b.dataset.say],match=d&&/Se dice: ([^,.]+)/.exec(d[4]);
   if(match)speak(b,match[1].replace(/-/g,"").toLowerCase(),"es",true);
  }else speak(b,cardText(b.closest(".card")),document.documentElement.lang.startsWith("es")?"es":"en",false);
 },true);
 addEventListener("pagehide",stop);
 const modal=document.getElementById("mfm");
 if(modal)new MutationObserver(()=>{if(!modal.classList.contains("on")&&active&&modal.contains(active.button))stop()}).observe(modal,{attributes:true,attributeFilter:["class"]});
})();

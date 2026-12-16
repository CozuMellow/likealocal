(function(){var BMC="https://buymeacoffee.com/cozumellow";
var m=document.getElementById("abm"),v=document.getElementById("ver");if(!m||!v)return;
var sky=v.parentNode;if(sky&&sky.getAttribute("aria-hidden")){sky.removeAttribute("aria-hidden");[].forEach.call(sky.children,function(c){if(c!==v)c.setAttribute("aria-hidden","true")})}
v.setAttribute("role","button");v.setAttribute("tabindex","0");
function es(){return (document.documentElement.lang||"en").slice(0,2)==="es"}
function app(){return ""}
function pinta(){var e=es(),a=app(),g=window.GUIA_NOVEDADES&&window.GUIA_NOVEDADES.v,
wa=typeof WA_NUM!=="undefined"?WA_NUM:"529871190311",ml=typeof MAIL!=="undefined"?MAIL:"",
msg=e?"Hola Fernando, te escribo desde la app Cozumel Like a Local.":"Hi Fernando, I'm writing from the Cozumel Like a Local app.";
v.setAttribute("aria-label",e?"Acerca de la app":"About the app");
document.getElementById("abph").src=window.COZU_ME||"";
document.getElementById("abph").alt="Fernando, CozuMellow";
document.getElementById("abs").textContent=e?"Tu guía local de Cozumel, hecha por un cozumeleño":"Your local Cozumel guide, made by a local";
document.getElementById("abx").setAttribute("aria-label",e?"Cerrar":"Close");
var h='<dl><dt>'+(e?"Desarrollado por":"Developed by")+'</dt><dd>CozuMellow</dd>'
+'<dt>'+(e?"Autor":"Author")+'</dt><dd>Fernando</dd>'
+'<dt>'+(e?"Versión de la app":"App version")+'</dt><dd class="abv">'+(a?"v"+a:(function(){var w=false;try{w=matchMedia("(display-mode: standalone)").matches||navigator.standalone===true}catch(x){}return w?(e?"App web (instalada)":"Web app (installed)"):(e?"Navegador web":"Web browser")})())+'</dd>'
+'<dt>'+(e?"Versión de la guía":"Guide version")+'</dt><dd class="abg">'+VERSION_APP.version+'</dd><dt>'+(e?"Compilación":"Build")+'</dt><dd>'+VERSION_APP.compilacion+'</dd>' 
+'<dt>'+(e?"Idiomas":"Languages")+'</dt><dd>Español · English</dd>'
+'<button type="button" class="abbtn abav" id="savePhoto" style="margin-bottom:6px">'+(e?"Guardar fotos sin conexión":"Save photos offline")+'</button><p id="saveStatus" class="abn" role="status"></p>'
+'<dt>'+(e?"Hecho en":"Made in")+'</dt><dd>Cozumel 🇲🇽</dd></dl>'
+'<p style="margin:0 0 4px;text-align:center;color:#f3eeff">'+(e?"¿Te sirvió la guía? Invítame un café ☕ y ayúdame a seguir mejorándola.":"Did the guide help you? Buy me a coffee ☕ and help me keep improving it.")+'</p>'
+'<a class="abbtn abcf" id="abcf" href="'+(BMC||"#")+'"'+(BMC?' target="_blank" rel="noopener"':"")+'><span>☕</span>Buy me a coffee</a>'
+(BMC?"":'<p class="abn" id="abnp">'+(e?"Enlace próximamente.":"Link coming soon.")+'</p>')
+'<div class="abcn"><a class="abbtn" href="https://wa.me/'+wa+'?text='+encodeURIComponent(msg)+'" target="_blank" rel="noopener">WhatsApp</a>'
+(ml?'<a class="abbtn" href="mailto:'+ml+'">'+(e?"Correo":"Email")+'</a>':"")+'</div>'
+(function(){var L=window.COZU_AVISOS||[],n=L.filter(function(a){try{return localStorage.getItem(a.k)==="1"}catch(x){return false}}).length;return '<button type="button" class="abbtn abav" id="abav"'+(n?"":" disabled")+'><span>🔔</span>'+(n?(e?"Volver a mostrar los avisos":"Show tips again"):(e?"Todos los avisos están activos":"All tips are on"))+'</button>'})()
+'<p class="abcr">'+(e?"Datos: ":"Data: ")+'<b>APIQROO</b> · <b>'+(e?"Observatorio Ciudadano del Sargazo":"Citizen Sargassum Observatory")+'</b> · <b>Copernicus Sentinel-2</b><br>© '+new Date().getFullYear()+' CozuMellow · '+(e?"Hecho con 🌴 y ☕":"Made with 🌴 and ☕")+'</p>';
document.getElementById("abb").innerHTML=h;/* Copia del recuadro "Comparte la app" del pie de página (el original se queda en su lugar). */var so=document.getElementById("shr"),ac=document.getElementById("abnp")||document.getElementById("abcf");if(so&&ac){var sc=so.cloneNode(true);sc.id="shr2";[].forEach.call(sc.querySelectorAll("[id]"),function(x){x.id+="2"});sc.innerHTML=sc.innerHTML.replace(/url\(#shg\)/g,"url(#shg2)");ac.after(sc)}if(ac){var lt=document.createElement("a");lt.className="abbtn ablt";lt.href="https://linktr.ee/CozuMellow";lt.target="_blank";lt.rel="noopener";lt.innerHTML="<span>✳</span>"+(e?"Más de CozuMellow · Linktree":"More from CozuMellow · Linktree");(document.getElementById("shr2")||ac).after(lt)}
bindPhotos(e);
var cf=document.getElementById("abcf");if(!BMC)cf.onclick=function(ev){ev.preventDefault()}
var av=document.getElementById("abav");av.onclick=function(){var L=window.COZU_AVISOS||[];L.forEach(function(a){try{localStorage.removeItem(a.k)}catch(x){}});av.disabled=true;av.innerHTML="<span>✓</span>"+(e?"Avisos reactivados":"Tips turned back on");setTimeout(function(){cierra();L.forEach(function(a){a.show&&a.show()})},900)}}
function connection(){
 const spanish=es(),on=navigator.onLine!==false;
 const status=document.getElementById("netstate");
 status.textContent=on?(spanish?"Con red":"Online"):(spanish?"Sin red":"Offline");
 status.classList.toggle("off",!on);
 document.getElementById("getPhotos").textContent=spanish?"Fotos sin conexión":"Offline photos";
}
document.getElementById("getPhotos").onclick=function(){abre();const b=document.getElementById("savePhoto");b.focus();b.scrollIntoView({block:"center"})};
addEventListener("online",connection);addEventListener("offline",connection);
new MutationObserver(connection).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});connection();
var photoJob={busy:false,done:0,failed:0,finished:false};
function bindPhotos(es){
 const button=document.getElementById("savePhoto"), status=document.getElementById("saveStatus");
 const label=(s,t)=>es?s:t;
 function paint(){
  button.disabled=photoJob.busy;
  status.textContent=photoJob.busy?label("Guardando ","Saving ")+photoJob.done+"/162":
    !photoJob.finished?label("162 fotos · hasta 4.4 MB. Mantén la guía abierta.","162 photos · up to 4.4 MB. Keep the guide open."):
    photoJob.failed?label("Faltan ","Remaining: ")+photoJob.failed+label(". Revisa tu conexión o espacio y reintenta.",". Check connection or storage and retry."):
    label("✓ 162 fotos guardadas en este navegador.","✓ 162 photos saved in this browser.");
 }
 photoJob.paint=paint;paint();
 button.onclick=async function(){
  if(photoJob.busy)return;
  if(!window.caches||!navigator.serviceWorker||!navigator.serviceWorker.controller){
   status.textContent=label("Vuelve a abrir la guía en tu navegador con conexión para activar el modo sin red.","Reopen the guide online in your browser to enable offline access.");return;
  }
  Object.assign(photoJob,{busy:true,done:0,failed:0,finished:false});paint();
  let id=0;
  try{
   const base=new URL("./",location.href).href;
   const cache=await caches.open("guide-images-1:"+base);
   async function worker(){
    while(id<162){
     const u=base+"fotos/"+String(++id).padStart(3,"0")+".webp";
     try{
      if(!await cache.match(u)){
       const r=await fetch(u,typeof AbortSignal!=="undefined"&&AbortSignal.timeout?{signal:AbortSignal.timeout(20000)}:{});
       if(!r.ok||r.redirected||!/^image\//.test(r.headers.get("content-type")||""))throw Error();
       if(!await cache.match(u))await cache.put(u,r);
      }
     }catch(_){photoJob.failed++}
     photoJob.done++;photoJob.paint();
    }
   }
   await Promise.all([worker(),worker(),worker()]);
  }catch(_){photoJob.failed=162}
  finally{photoJob.finished=true;photoJob.busy=false;photoJob.paint()}
 };
}
function abre(){pinta();m.classList.add("on")}
function cierra(){m.classList.remove("on")}
v.addEventListener("click",abre);
v.addEventListener("keydown",function(ev){if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();abre()}});
document.getElementById("abx").onclick=cierra;
m.addEventListener("click",function(ev){if(ev.target===m)cierra()});
document.addEventListener("keydown",function(ev){if(ev.key==="Escape"&&m.classList.contains("on"))cierra()});
if(window.MutationObserver)new MutationObserver(function(){if(m.classList.contains("on"))pinta()}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();

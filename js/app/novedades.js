(function(){
var N=window.GUIA_NOVEDADES;if(!N||!N.v||!N.h)return;
var K="cozu-guia-pwa-"+VERSION_APP.canal+"-vista",prev=null,usado=false;
try{usado=localStorage.length>0;prev=localStorage.getItem(K);localStorage.setItem(K,String(N.v))}catch(e){}
// Instalación nueva (sin nada guardado): no hay "novedades" que contar.
if(prev===null)prev=usado?N.v-1:N.v;
var items=N.h.filter(function(x){return x.v>+prev&&x.v<=N.v});
if(N.force)items=N.h.slice(-1);
if(!items.length)return;
window.COZU_NOV="pending";
items.sort(function(a,b){return b.v-a.v});
var m=document.getElementById("nov");
function es(){return (document.documentElement.lang||"en").slice(0,2)==="es"}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function pinta(){var e=es(),h="";
items.forEach(function(x){var l=(e?x.es:x.en)||x.en||x.es||[];
if(items.length>1)h+='<li class="novv">'+(e?"Versión ":"Version ")+x.v+"</li>";
l.forEach(function(t){h+="<li>"+esc(t)+"</li>"})});
document.getElementById("novl").innerHTML=h;
document.getElementById("novt").textContent=e?"✨ Novedades de la guía":"✨ What's new in the guide";
document.getElementById("novok").textContent=e?"¡Genial!":"Got it!";
document.getElementById("novx").setAttribute("aria-label",e?"Cerrar":"Close")}
function cierra(){m.classList.remove("on");window.COZU_NOV="closed"}
document.getElementById("novx").onclick=cierra;
document.getElementById("novok").onclick=cierra;
m.addEventListener("click",function(ev){if(ev.target===m)cierra()});
setTimeout(function(){pinta();m.classList.add("on");
if(window.MutationObserver)new MutationObserver(pinta).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]})},1200);
})();

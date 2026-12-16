(function(){
var m=document.getElementById("tlm"),pn=document.getElementById("tlp"),btn=document.getElementById("crb");if(!m||!pn||!btn)return;
function es(){return (document.documentElement.lang||"en").slice(0,2)==="es"}
function L(a,b){return es()?a:b}
function $(i){return document.getElementById(i)}
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||"null");localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function get(u,ok,bad){if(navigator.onLine===false){if(bad)bad();return}var x=new XMLHttpRequest();x.open("GET",u);x.timeout=12000;x.onload=function(){if(x.status===200){try{ok(JSON.parse(x.responseText));return}catch(e){}}bad&&bad()};x.onerror=x.ontimeout=function(){bad&&bad()};try{x.send()}catch(e){bad&&bad()}}
function fecha(t){try{return new Date(t).toLocaleString(es()?"es-MX":"en-US",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}catch(e){return ""}}
var cur=null;
function tpClk(){var c=$("tpc");if(!c)return;var on=!!(cur&&cur.id==="fer"&&pn.classList.contains("on"));c.classList.toggle("on",on);if(!on)return;try{c.innerHTML="<small>"+L("Hora local","Local time")+"</small>"+new Intl.DateTimeFormat(es()?"es-MX":"en-US",{timeZone:"America/Cancun",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!es()}).format(new Date())}catch(e){}}
setInterval(tpClk,1000);
function panel(t){cur=t;if(window.__fxKeep)window.__fxKeep=false;else window.__fxp=null;etiquetas();desdeMenu=pn;$("tpt").textContent=t.i+" "+L(t.es[0],t.en[0]);$("tpb").classList.toggle("split",t.id==="fer");$("tpb").innerHTML=t.render();$("tpb").scrollTop=0;$("tpb").onclick=null;pn.classList.add("on");tpClk();t.after&&t.after();/* El menú (encima) se quita cuando el panel ya se dibujó: así no se ve un cuadro vacío al cambiar. */requestAnimationFrame(function(){requestAnimationFrame(function(){setTimeout(function(){m.classList.remove("on")},30)})})}
function cierraP(){pn.classList.remove("on")}
// Abre una herramienta desde una ficha (p. ej. el convertidor); al cerrarla se vuelve a la ficha, no al menú.
window.cozuOpenTool=function(id){var t=TOOLS.filter(function(x){return x.id===id})[0];if(t){panel(t);desdeMenu=null;$("tpback").textContent=L("‹ Volver a la ficha","‹ Back to the card")}};
$("tpback").onclick=cierraP;pn.addEventListener("click",function(e){if(e.target===pn)cierraP()});
// Al cerrar una herramienta abierta desde el menú (botón, tocar fuera o «atrás» de Android) se vuelve al menú.
var desdeMenu=null,irFicha=false;
function alCerrar(el,abierto){new MutationObserver(function(){if(abierto(el))return;if(el===pn){gpsStop();cur=null}
if(desdeMenu===el){desdeMenu=null;if(irFicha){irFicha=false;return}abre()}}).observe(el,{attributes:true,attributeFilter:["class","hidden"]})}
var crm=$("crm"),sv=$("sv");
alCerrar(pn,function(e){return e.classList.contains("on")});
if(crm){alCerrar(crm,function(e){return e.classList.contains("on")});
 var cb=document.createElement("button");cb.type="button";cb.className="tback";cb.id="crback";crm.querySelector(".cpn").appendChild(cb);
 cb.onclick=function(){var x=$("crx");x?x.click():crm.classList.remove("on")}}
if(sv)alCerrar(sv,function(e){return !e.hidden});

// Las consultas asíncronas comprueban la herramienta actual antes de pintar.
const servicios = { $, es, L, ls, get, fecha, activa: id => cur?.id === id };
const { rFer,ferAfter } = crearFerris(servicios);
const { rFx,fxAfter } = crearMoneda(servicios);
const { rSos } = crearEmergencias(servicios);
const { rWx } = crearClima(servicios);
const { gpsBind,gpsStop,rMap,mapAfter,rSg,sgAfter } = crearMapas(servicios);
const { rTour } = crearTours(servicios);
const { rArm,armAfter } = crearPlanificador(servicios);

var TOOLS=[
 {id:"cru",i:"🚢",es:["Cruceros","Busca tu barco, muelle y horarios"],en:["Cruise ships","Find your ship, pier and schedule"],go:function(){window.cozuOpenCruise&&window.cozuOpenCruise()}},
 {id:"fer",i:"⛴️",es:["Ferris a Playa del Carmen","Horarios de Ultramar, Xcaret Xailing y Winjet"],en:["Ferries to Playa del Carmen","Ultramar, Xcaret Xailing and Winjet schedules"],render:rFer,after:ferAfter},
 {id:"arm",i:"🧩",es:["Arma tu tour","Elige paradas y mándame tu tour por WhatsApp"],en:["Build your tour","Pick your stops and send me your tour on WhatsApp"],render:rArm,after:armAfter},
 {id:"fx",i:"💱",es:["Convertidor de moneda","Dólares, euros y dólares canadienses a pesos"],en:["Currency converter","US dollars, euros and Canadian dollars to pesos"],render:rFx,after:fxAfter},
 {id:"map",i:"🗺️",oculto:true,es:["Mapa de la isla","Los lugares de la guía en el mapa"],en:["Island map","The guide's places on the map"],render:rMap,after:mapAfter},
 {id:"tour",i:"🚙",oculto:true,es:["Tours en jeep y más","Jeep Riders Cozumel: 10 tours privados"],en:["Jeep tours & more","Jeep Riders Cozumel: 10 private tours"],render:rTour,after:function(){var b=$("jrarm");if(b)b.onclick=function(){panel(TOOLS_BY.arm)}}},
 {id:"wx",i:"🌊",es:["Mar y clima","Sol y luna sin conexión · Pronóstico en Windfinder"],en:["Sea & weather","Sun and moon offline · Forecast on Windfinder"],render:rWx},
 {id:"sg",i:"🌿",es:["Mapa de sargazo","Qué playas tienen sargazo"],en:["Sargassum map","Which beaches have sargassum"],render:rSg,after:sgAfter},
 {id:"triv",i:"🕹️",es:["CozuMellow Trivia","10 preguntas sobre Cozumel: modo fácil y difícil"],en:["CozuMellow Trivia","10 questions about Cozumel: easy and hard mode"],go:function(){window.cozuTrivia&&window.cozuTrivia()}},
{id:"sos",i:"🆘",es:["Números de emergencia","Toca para llamar"],en:["Emergency numbers","Tap to call"],render:rSos}
];
var TOOLS_BY={};TOOLS.forEach(function(t){TOOLS_BY[t.id]=t});
/* Buscador: además de las fichas, busca en el texto de las herramientas y otras partes de la app. */
(function(){function nz(x){return String(x||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"")}
function txt(h){var d=document.createElement("div");d.innerHTML=String(h).replace(/</g," <");d.querySelectorAll("script,style,svg").forEach(function(e){e.remove()});return (d.textContent||"").replace(/\s+/g," ").trim()}
var KW={cru:"crucero cruceros cruise ship ships barco barcos muelle pier terminal punta langosta puerta maya ssa international all aboard abordaje",fer:"ferry ferris ferries barco playa del carmen muelle horarios tarifas boletos",wx:"pronostico forecast windfinder mareas tides clima tiempo weather lluvia rain viento wind olas waves mar sea temperatura norte nortes",sg:"sargazo sargassum algas playas beaches",map:"mapa map ubicacion location gps",tour:"jeep tours tour privado private",arm:"tour paradas stops whatsapp",fx:"dolar dolares dollar pesos euro euros cambio exchange moneda currency banco casa de cambio",triv:"trivia juego game preguntas questions arcade",sos:"emergencia emergency policia police bomberos fire ambulancia ambulance hospital cruz roja red cross 911 telefono phone"};
var cache={},cT=0;
function idx(){var lg=document.documentElement.lang||"en";if(cache.lg===lg&&Date.now()-cT<60000)return cache.it;cT=Date.now();
var it=TOOLS.filter(function(t){return !t.oculto}).map(function(t){var b="";if(t.render){try{b=txt(t.render())}catch(e){}}if(t.id==="cru"){try{b+=" "+txt((localStorage.getItem("cozu-cruceros")||"").replace(/[{}\[\]",:]/g," "))}catch(e){}}
return {i:t.i,t:L(t.es[0],t.en[0]),s0:L(t.es[1],t.en[1]),r:t.id==="cru"?"":b,x:t.es.join(" ")+" "+t.en.join(" ")+" "+(KW[t.id]||"")+" "+b,go:function(){if(t.go){desdeMenu=null;t.go()}else{panel(t);desdeMenu=null}}}});
var pl=$("plan");if(pl)it.unshift({i:"📅",t:L("Planea tu visita a Cozumel","Plan your visit to Cozumel"),s0:L("Planea tu visita conmigo: WhatsApp y correo","Plan your visit with me: WhatsApp and email"),x:"planea programa visita plan visit contacto contact whatsapp correo email fernando itinerario "+(typeof POPT!=="undefined"?POPT.join(" "):"")+" "+(typeof POPI!=="undefined"?POPI.join(" "):""),go:function(){pl.click()}});
var vr=$("ver");if(vr)it.push({i:"ⓘ",t:L("Acerca de la app","About the app"),s0:L("Versión, autor, contacto, invítame un café y avisos","Version, author, contact, buy me a coffee and tips"),x:"info informacion acerca about version autor author contacto contact cafe coffee buy me a coffee apoyo support avisos tips notificaciones notifications whatsapp correo email datos data",go:function(){vr.click()}});
it.push({i:"↓",t:L("Fotos sin conexión","Offline photos"),s0:L("Guarda las fotos antes de salir","Save photos before leaving"),x:"guardar fotos sin conexion descargar fotos sin internet offline download save photos",r:"",go:()=>$("getPhotos").click()});
var pt=$("pt");if(pt)it.push({i:"✅",t:L("Mi lista","My list"),s0:L("Lo que ya viste o probaste en Cozumel","What you've already seen or tried in Cozumel"),x:"mi lista my list checklist vistos seen marcar progreso progress",go:function(){pt.click()}});
cache={lg:lg,it:it};return it}
function snip(x,q){var n=nz(x),k=n.indexOf(q);if(k<0)return "";var a=Math.max(0,k-40),b=Math.min(x.length,k+q.length+60);return (a>0?"…":"")+x.slice(a,b).trim()+(b<x.length?"…":"")}
window.cozuAppSearch=function(q){q=nz(q).trim();if(q.length<2)return [];return (window.guideShips?window.guideShips(q):[]).concat(idx().filter(function(a){return nz(a.t+" "+a.x).indexOf(q)>=0}).map(function(a){var s=nz(a.t+" "+a.s0).indexOf(q)>=0?a.s0:(snip(a.r||"",q)||a.s0);return {i:a.i,t:a.t,s:s,go:a.go}}))};
document.addEventListener("click",function(e){var f=e.target.closest&&e.target.closest(".qfr");if(f){var el=document.getElementById("c"+f.dataset.j);if(el){document.activeElement&&document.activeElement.blur&&document.activeElement.blur();setTimeout(function(){var r=el.getBoundingClientRect();scrollTo(0,r.top+pageYOffset-80);el.classList.remove("flash");void el.offsetWidth;el.classList.add("flash")},250)}return}var s=e.target.closest&&e.target.closest("#qsum:not(.zero)");if(s){var l=document.getElementById("list");if(l){document.activeElement&&document.activeElement.blur&&document.activeElement.blur();scrollTo(0,l.getBoundingClientRect().top+pageYOffset-70)}return}var b=e.target.closest&&e.target.closest(".apr");if(!b||!window.__ar)return;var a=window.__ar[+b.dataset.ar];if(a)a.go()});
})();
function etiquetas(){var b=L("‹ Volver al menú","‹ Back to menu");$("tpback").textContent=b;var c=$("crback");if(c)c.textContent=b}
function pinta(){etiquetas();$("tlt").textContent=L("🧭 Asistente de viaje","🧭 Travel assistant");$("tlx").textContent=L("Cerrar","Close");
$("tlg").innerHTML=TOOLS.map(function(t,k){if(t.oculto&&!window.COZU_VER_OCULTAS)return "";return '<button type="button" class="tli" data-k="'+k+'"'+(t.oculto?' style="opacity:.6;border-style:dashed"':'')+'><span class="ti">'+t.i+'</span><span><b>'+(t.oculto?"🙈 ":"")+L(t.es[0],t.en[0])+'</b><small>'+L(t.es[1],t.en[1])+'</small></span></button>'}).join("")+'<button type="button" class="tli" id="quickSave"><span class="ti">↓</span><b>'+L("Fotos sin conexión","Offline photos")+'</b></button>';$("quickSave").onclick=function(){cierra();$("getPhotos").click()}}
function abre(){pinta();m.classList.add("on")}
window.cozuToolsRepinta=function(){if(m.classList.contains("on"))pinta()};
etiquetas();
function cierra(){m.classList.remove("on")}
btn.addEventListener("click",abre);
$("tlx").onclick=function(){cierra();btn.focus()};
m.addEventListener("click",function(ev){if(ev.target===m){cierra();return}var b=ev.target.closest&&ev.target.closest(".tli[data-k]");if(!b)return;var t=TOOLS[+b.dataset.k];if(t.go){cierra();desdeMenu=t.id==="cru"?crm:t.id==="lst"?sv:null;t.go()}else panel(t)});
document.addEventListener("keydown",function(ev){if(ev.key!=="Escape")return;if(pn.classList.contains("on"))cierraP();else if(m.classList.contains("on"))cierra()});
if(window.MutationObserver)new MutationObserver(function(){if(m.classList.contains("on"))pinta();etiquetas();if(cur&&pn.classList.contains("on")){$("tpt").textContent=cur.i+" "+L(cur.es[0],cur.en[0]);$("tpb").innerHTML=cur.render();if(cur.id==="sg"||cur.id==="map")gpsBind();cur.after&&cur.id!=="wx"&&cur.id!=="sg"&&cur.id!=="map"&&cur.after();if(cur.id==="map")mapAfter()}}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();

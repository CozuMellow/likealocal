(function(){if(!window.isSecureContext||location.protocol==="file:")return;
if("serviceWorker" in navigator)addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})});
var installed=false,NK="cozu-pwa-no",ev=null,box=null,and=/android/i.test(navigator.userAgent),wv=/; wv\)|FBAN|FBAV|Instagram|Line\//i.test(navigator.userAgent),ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
function inst(){try{return installed||matchMedia("(display-mode: standalone)").matches||navigator.standalone===true}catch(x){return false}}
function es(){return (document.documentElement.lang||"en").slice(0,2)==="es"}
function installLabel(e){return e?"Instalar beta":"Install beta"}
window.guideInstallLabel=installLabel;
// "Ahora no": no vuelve a salir en 3 días.
function no(){try{var t=+localStorage.getItem(NK);return t&&Date.now()-t<3*864e5}catch(x){return false}}
function css(){if(document.getElementById("pwa-css"))return;var st=document.createElement("style");st.id="pwa-css";st.textContent=
"#pwam{position:fixed;inset:0;touch-action:pan-y;overscroll-behavior:contain;z-index:2147483100;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(5,2,20,.72);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);animation:pwaf .25s ease-out}"+
"#pwam .pc{position:relative;box-sizing:border-box;max-height:100%;overflow-y:auto;overscroll-behavior:contain;width:min(360px,100%);text-align:center;background:linear-gradient(180deg,#24125a 0%,#150b35 60%);border:2px solid #39ff88;border-radius:24px;padding:26px 22px 18px;box-shadow:0 0 34px rgba(57,255,136,.35),0 12px 40px rgba(0,0,0,.6);animation:pwai .35s cubic-bezier(.2,.9,.3,1.2);color:#f3eeff;font-family:system-ui,-apple-system,sans-serif}"+
"#pwam .pi{display:block;width:92px;height:92px;margin:0 auto 14px;border-radius:22px;border:3px solid #39ff88;box-shadow:0 0 22px rgba(57,255,136,.5);animation:pwab 2.6s ease-in-out infinite}"+
"#pwam .pt{margin:0;font:400 17px/1.3 'Press Start 2P',monospace;color:#39ff88;text-shadow:2px 2px 0 #c04bff}"+
"#pwam .ps{margin:8px 0 14px;font:800 12px/1.2 'Press Start 2P',monospace;color:#ff4fa3;font-size:9px;letter-spacing:.5px}"+
"#pwam .pl{list-style:none;margin:0 0 18px;padding:0;text-align:left;font-size:15.5px;line-height:1.35}#pwam .pl li{display:flex;gap:10px;align-items:center;padding:7px 0;border-top:1px solid rgba(185,174,224,.15)}#pwam .pl li:first-child{border-top:0}#pwam .pl i{flex:none;width:26px;text-align:center;font-style:normal;font-size:19px}"+
"#pwam .pb{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;border:0;border-radius:999px;padding:15px 18px;background:#39ff88;color:#120a2e;font:800 18px system-ui,sans-serif;cursor:pointer;box-shadow:0 0 20px rgba(57,255,136,.55)}#pwam .pb:active{transform:scale(.97)}"+
"#pwam .pf{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:10px;border:2px solid #ffd84a;border-radius:999px;padding:12px 18px;background:rgba(255,216,74,.1);color:#ffd84a;font:800 16px system-ui,sans-serif;cursor:pointer}#pwam .pf:active{transform:scale(.97)}"+
"#pwam .pst{list-style:none;counter-reset:p;margin:4px 0 16px;padding:0;text-align:left;font-size:16px;line-height:1.45}#pwam .pst li{counter-increment:p;display:flex;gap:12px;align-items:flex-start;padding:9px 0;border-top:1px solid rgba(185,174,224,.15)}#pwam .pst li:first-child{border-top:0}#pwam .pst li::before{content:counter(p);flex:none;width:28px;height:28px;border-radius:50%;background:#ffd84a;color:#120a2e;font:800 15px/28px system-ui,sans-serif;text-align:center}#pwam .pst b{color:#ffd84a}#pwam .pfn{margin:0 0 14px;font-size:13.5px;line-height:1.4;color:#b9aee0}"+
"#pwam .pn{display:block;margin:12px auto 0;padding:8px 16px;border:0;background:transparent;color:#b9aee0;font:600 15px system-ui,sans-serif;cursor:pointer}"+
"#pwam .pios{margin:0 0 6px;padding:12px;border-radius:14px;background:rgba(45,226,230,.1);border:1.5px solid #2de2e6;font-size:15px;line-height:1.5}#pwam .pios b{color:#2de2e6}"+
"@keyframes pwaf{from{opacity:0}}@keyframes pwai{from{transform:scale(.85) translateY(20px);opacity:0}}@keyframes pwab{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}"+
"@media (prefers-reduced-motion:reduce){#pwam,#pwam .pc,#pwam .pi{animation:none}}";document.head.appendChild(st)}
function cierra(guarda){if(guarda){try{localStorage.setItem(NK,String(Date.now()))}catch(x){}}if(box){var o=box.__ov||["","",""];document.documentElement.style.overflow=o[0];document.body.style.overflow=o[1];document.body.style.touchAction=o[2];box.remove();box=null}}
function muestra(f){if(box||inst()||(!f&&(no()||(!ev&&!ios&&!and))))return;
 // Espera a que no haya otra ventana abierta (novedades, etc.). Desde un botón se abre de inmediato.
 if(!f&&(window.COZU_NOV==="pending"||document.querySelector(".cmod.on")||document.getElementById("abm")&&document.getElementById("abm").classList.contains("on"))){setTimeout(muestra,1500);return}
 css();var e=es();box=document.createElement("div");box.id="pwam";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-label",installLabel(e));
 box.innerHTML='<div class="pc"><img class="pi" src="beta-192.png" alt="" width="92" height="92"><p class="pt">COZUMELLOW</p><p class="ps">COZUMEL LIKE A LOCAL · BETA</p>'+
 '<ul class="pl"><li><i>📲</i>'+(e?"Tenla en tu pantalla de inicio, como cualquier app":"Keep it on your home screen, like any app")+'</li>'+
 '<li><i>📶</i>'+(e?"Funciona sin internet, ideal en la playa o el mar":"Works offline, perfect at the beach or at sea")+'</li>'+
 '<li><i>✨</i>'+(e?"Gratis, sin anuncios y se actualiza sola":"Free, no ads and updates itself")+'</li></ul>'+
 (ev?'<button type="button" class="pb">📲 '+installLabel(e)+'</button>':'<p class="pios">'+(!ios?(wv?(e?"Toca el menú <b>⋮</b> y elige <b>“Abrir en Chrome”</b> (o en el navegador). Ahí podrás instalarla.":"Tap the <b>⋮</b> menu and choose <b>“Open in Chrome”</b> (or in browser). You can install it from there."):!and?(e?"En Chrome, busca el ícono de instalación en la barra de direcciones o la opción de instalar en el menú ⋮.":"In Chrome, look for the install icon in the address bar or the install option in the ⋮ menu."):(e?"Abre esta página en Chrome. Toca <b>⋮ → Instalar y crear acceso directo → Instalar</b>. En algunos teléfonos aparece como «Agregar a la pantalla principal». Si solo aparece «Crear acceso directo», vuelve a la guía e inténtalo más tarde.":"In Chrome, tap <b>⋮ → Install and create shortcut → Install</b>. On some phones, look for “Add to Home screen”. If you only see “Create shortcut”, return to the guide and try again later.")):"")+(!ios?"":(e?"Toca <b>Compartir</b> <b>⬆︎</b> abajo y luego <b>“Agregar a inicio”</b>.":"Tap <b>Share</b> <b>⬆︎</b> below, then <b>“Add to Home Screen”</b>."))+'</p>')+
 '<button type="button" class="pf">⭐ '+(e?"Guardar en favoritos":"Save to bookmarks")+'</button>'+
 '<button type="button" class="pn">'+(ev?(e?"Ahora no":"Not now"):(e?"Entendido":"Got it"))+'</button></div>';
 box.addEventListener("click",function(x){if(x.target.closest(".pn")){cierra(true);return} // tocar la parte oscura no la cierra: solo los botones
  if(x.target.closest(".pf")){favs();return}
  if(x.target.closest(".pb"))promptInstall()});
 // Mientras está abierta no se puede hacer scroll en la guía.
 var de=document.documentElement,bd=document.body;box.__ov=[de.style.overflow,bd.style.overflow,bd.style.touchAction];de.style.overflow="hidden";bd.style.overflow="hidden";bd.style.touchAction="pan-y";

 document.body.appendChild(box)}
// Favoritos: el navegador no deja que una página se agregue sola, así que se muestran los pasos para cada dispositivo.
function favs(){if(!box)return;var e=es(),ua=navigator.userAgent,and=/android/i.test(ua),mac=/mac/i.test(navigator.platform||ua),st;
 if(ios)st=e?["Toca <b>Compartir ⬆︎</b> en la barra de abajo de Safari.","Elige <b>“Agregar a favoritos”</b> ☆.","Toca <b>Guardar</b>. La encuentras en el ícono 📖 de Safari."]:["Tap <b>Share ⬆︎</b> in Safari's bottom bar.","Choose <b>“Add to Favorites”</b> ☆.","Tap <b>Save</b>. You'll find it under Safari's 📖 icon."];
 else if(and)st=e?["Toca el menú <b>⋮</b> arriba a la derecha de Chrome.","Toca la estrella <b>☆</b> de arriba: se pone azul ★.","Listo. La encuentras en <b>⋮ → Favoritos</b>."]:["Tap the <b>⋮</b> menu at the top right of Chrome.","Tap the <b>☆</b> star at the top: it turns blue ★.","Done. You'll find it in <b>⋮ → Bookmarks</b>."];
 else st=e?["Presiona <b>"+(mac?"⌘ + D":"Ctrl + D")+"</b> en tu teclado.","O haz clic en la estrella <b>☆</b> de la barra de direcciones.","Toca <b>Listo</b> para guardarla."]:["Press <b>"+(mac?"⌘ + D":"Ctrl + D")+"</b> on your keyboard.","Or click the <b>☆</b> star in the address bar.","Click <b>Done</b> to save it."];
 var pc=box.querySelector(".pc");pc.innerHTML='<img class="pi" src="beta-192.png" alt="" width="92" height="92"><p class="pt">'+(e?"FAVORITOS":"BOOKMARKS")+'</p><p class="ps">⭐ '+(e?"GUÁRDALA EN TU NAVEGADOR":"SAVE IT IN YOUR BROWSER")+'</p>'+
 '<ol class="pst">'+st.map(function(t){return "<li><span>"+t+"</span></li>"}).join("")+'</ol>'+
 '<p class="pfn">'+(e?"Tu navegador no deja que la página se guarde sola, pero toma solo unos segundos.":"Your browser doesn't let pages save themselves, but it only takes a few seconds.")+'</p>'+
 '<button type="button" class="pb pok">✓ '+(e?"Entendido":"Got it")+'</button>'+(ev?'<button type="button" class="pn pbk">📲 '+(e?"Mejor instalar la app":"Install the app instead")+'</button>':'');
 pc.querySelector(".pok").onclick=function(z){z.stopPropagation();cierra(true)};
 var bk=pc.querySelector(".pbk");if(bk)bk.onclick=function(z){z.stopPropagation();promptInstall()}}
addEventListener("beforeinstallprompt",function(x){x.preventDefault();ev=x;if(box&&!box.querySelector(".pb")&&!box.querySelector(".pst")){cierra(false);muestra(true);return}setTimeout(muestra,3500)});
// iPhone: siempre con pasos. Android: si Chrome no avisa que se puede instalar (a veces no lo hace), la tarjeta sale igual con los pasos del menú ⋮.
// ?instalar en el link la abre siempre (para probarla o para mandar a alguien directo a instalar).
addEventListener("load",function(){if(/[?&]instalar\b/.test(location.search)){setTimeout(function(){muestra(true)},1200);return}if(ios)setTimeout(muestra,4500);else if(and)setTimeout(function(){if(!ev)muestra()},7000)});
addEventListener("appinstalled",function(){installed=true;ev=null;cierra(false);[].forEach.call(document.querySelectorAll(".pwainst"),function(b){b.remove()})});
function promptInstall(){
 var p=ev;ev=null;cierra(false);try{localStorage.setItem(NK,String(Date.now()))}catch(x){}
 if(!p){muestra(true);return}
 try{Promise.resolve(p.prompt()).catch(function(){muestra(true)})}catch(err){muestra(true)}
}
window.cozuInstalar=function(){if(ev)promptInstall();else muestra(true)};window.cozuInstalada=inst})();

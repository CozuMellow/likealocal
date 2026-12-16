/* 💱 en una ficha: abre el convertidor con los precios de esa ficha (en pesos). Si hay varias secciones de precios, solo la primera (la entrada general). */
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-fx]");if(!b)return;e.stopPropagation();var k=b.getAttribute("data-fx"),inf=window.INFO&&INFO[k],li=(document.documentElement.lang||"en").slice(0,2)==="es"?1:0,ps=[],sec=0;if(inf&&inf[li]&&Array.isArray(inf[li][1]))inf[li][1].forEach(function(x){if(typeof x==="string"){if(x.charAt(0)==="#")sec++;return}if(sec>1)return;var m=String(x[1]).replace(/,/g,"").match(/(\d+(?:\.\d+)?)/);if(m)ps.push({l:x[0],v:+m[1]})});window.__fxp=ps.length?ps:null;window.__fxKeep=true;window.cozuOpenTool&&cozuOpenTool("fx")});















document.addEventListener("click",function(e){
  var t=e.target;if(t.closest)t=t.closest("[data-m],[data-l],[data-c],[data-i],[data-g],[data-cx]")||t;

  if(t.dataset.cx){var cx=t.dataset.cx,ixx=CS.indexOf(cx);if(ixx>=0)CS.splice(ixx,1);delete SGs[cx];draw();return}
  if(t.dataset.g){var gc=t.dataset.gc;var ga=SGs[gc]||[];if(t.dataset.g==="*")delete SGs[gc];else{var gi=ga.indexOf(t.dataset.g);if(gi>=0)ga.splice(gi,1);else ga.push(t.dataset.g);if(ga.length)SGs[gc]=ga;else delete SGs[gc]}draw();return}
  if(t.dataset.l){L=t.dataset.l;try{localStorage.setItem("cozu-lang",L)}catch(e){};draw()}
  if(t.dataset.c){var kc=t.dataset.c,ix=CS.indexOf(kc);if(kc==="all"){CS=[];SGs={}}else if(ix>=0){CS.splice(ix,1);delete SGs[kc]}else CS.push(kc);draw()}
  if(t.dataset.i){var k=D[t.dataset.i][2];if(SEEN[k])delete SEEN[k];else SEEN[k]=1;save();draw()}
});
/* Dejar presionado un botón de sección: brinca a esa sección (un toque normal sigue filtrando) */
(function(){var tm=0,x0=0,y0=0,chip=null,skip=false;
function cancel(){clearTimeout(tm);tm=0;if(chip)chip.classList.remove("lp");chip=null}
document.addEventListener("pointerdown",function(e){var c=e.target.closest&&e.target.closest("#cats .chip[data-c]");if(!c||c.dataset.c==="all")return;cancel();chip=c;x0=e.clientX;y0=e.clientY;c.classList.add("lp");
 tm=setTimeout(function(){var k=chip.dataset.c;cancel();skip=true;setTimeout(function(){skip=false},700);try{navigator.vibrate&&navigator.vibrate(25)}catch(x){}
  if(!document.querySelector('.sep[data-k="'+k+'"]')){CS=[];SGs={};draw()}
  var sp=document.querySelector('.sep[data-k="'+k+'"]');if(!sp)return;var top=64+(parseFloat(getComputedStyle(document.body).paddingTop)||0);
  function ir(){scrollTo(0,sp.getBoundingClientRect().top+pageYOffset-top)}ir();requestAnimationFrame(function(){requestAnimationFrame(ir)});setTimeout(ir,250);sp.classList.remove("lpf");void sp.offsetWidth;sp.classList.add("lpf")},500)},{passive:true});
document.addEventListener("pointermove",function(e){if(tm&&(Math.abs(e.clientX-x0)>10||Math.abs(e.clientY-y0)>10))cancel()},{passive:true});
["pointerup","pointercancel","scroll"].forEach(function(n){document.addEventListener(n,function(){if(tm)cancel()},{passive:true,capture:true})});
window.addEventListener("click",function(e){if(skip&&e.target.closest&&e.target.closest("#cats .chip")){e.stopPropagation();e.preventDefault();skip=false}},true);
document.addEventListener("contextmenu",function(e){if(e.target.closest&&e.target.closest("#cats .chip"))e.preventDefault()});
var st=document.createElement("style");st.textContent="#cats .chip{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}#cats .chip.lp{transform:scale(.96);transition:transform .5s}.sep.lpf span{animation:lpf 1.2s ease-out}@keyframes lpf{0%{filter:brightness(2.2) drop-shadow(0 0 12px var(--c))}100%{filter:none}}";document.head.appendChild(st)})();
window.addEventListener("scroll",function(){$("up").classList.toggle("show",window.scrollY>300);$("svf").classList.toggle("show",window.scrollY>300)},{passive:true});
$("up").addEventListener("click",function(){
  var r=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({top:0,behavior:r?"auto":"smooth"});
});
$("q").addEventListener("input",draw);
$("explore").onclick=function(){
 if($("q").value){$("q").value="";draw()}
 const h=$("topicHead");h.focus({preventScroll:true});
 scrollTo(0,Math.max(0,h.getBoundingClientRect().top+pageYOffset-74));
};
/* Buscador con el teclado abierto: el cuadro sube hasta arriba de la pantalla y los resultados aparecen justo debajo (arriba del teclado). */
(function(){var q=$("q"),qw=q.closest(".qw")||q,t1=0,t2=0,TOP=64;
$("explore").addEventListener("click",function(){clearTimeout(t1);clearTimeout(t2)});
function off(){var st=parseFloat(getComputedStyle(document.body).paddingTop)||0;return TOP+st}
function alTope(){var y=qw.getBoundingClientRect().top+pageYOffset-off();if(Math.abs(pageYOffset-y)>4)scrollTo(0,y)}
function aResultados(){alTope()}
q.addEventListener("focus",function(){clearTimeout(t1);t1=setTimeout(function(){q.value.trim()?aResultados():alTope()},350)});
q.addEventListener("input",function(){clearTimeout(t2);t2=setTimeout(aResultados,250)});
addEventListener("resize",function(){if(document.activeElement===q){clearTimeout(t1);t1=setTimeout(function(){q.value.trim()?aResultados():alTope()},150)}});
})();
draw();

(function(){
var sv=document.getElementById("sv");
var ST={en:{t:"My list",h:"Tap an item to jump to its card.",e:"Nothing here yet. Tap the check button on a card (I saw it, I tried it, I visited it) and it will show up in this list.",x:"Remove",o:"Let’s go! Get out there and explore, fill in your list and enjoy every moment of your visit to Cozumel! 🌴"},es:{t:"Mi lista",h:"Toca un elemento para ir a su ficha.",e:"Aún no hay nada. Toca el botón de marcar en una ficha (Ya lo vi, Ya lo probé, Ya lo visité) y aparecerá en esta lista.",x:"Quitar",o:"¡Vamos! Anímate a explorar, completa tu lista y disfruta cada momento de tu visita a Cozumel. 🌴"}};
function render(){
  var k=L==="en"?0:1,i=k,st=ST[L],h="",got=0,tot=0;
  var order=["h","f","m","b","t","g","y","p","l","c"];
  order.forEach(function(c){
    if(SEENCATS.indexOf(c)<0)return;
    var rows="";
    D.forEach(function(d,j){
      if(d[0]!==c||d[8])return;tot++;
      if(!SEEN[d[2]])return;got++;
      rows+='<div class="svr"><button class="svi" type="button" data-go="'+j+'"><span>'+T(d,i)+'</span><i>›</i></button><button class="svd" type="button" data-rm="'+j+'" aria-label="'+st.x+'">✕</button></div>';
    });
    if(rows)h+='<div style="--c:'+CATS[c][3]+'"><div class="svg">'+CATS[c][2]+" "+CATS[c][k]+"</div>"+rows+"</div>";
  });
  document.getElementById("svt").textContent="✅ "+st.t+": "+got+" / "+tot;
  document.getElementById("svs").textContent=got?st.h:"";
  document.getElementById("svl").innerHTML=(h||'<p class="svempty">'+st.e+"</p>")+'<p class="svgo">'+st.o+"</p>";
}
var ls=0;function open(){render();sv.hidden=false;document.body.style.overflow="hidden";document.getElementById("svl").scrollTop=ls}
function close(){ls=document.getElementById("svl").scrollTop;sv.hidden=true;document.body.style.overflow=""}
var ME="img/anfitrion.webp",POPI=["Fernando, local guide in Cozumel since 2022 — known on social media and online as CozuMellow. Sharing authentic island vibes, culture, and adventures.","Fernando, guía local en Cozumel desde 2022, conocido en redes sociales e internet como CozuMellow. Comparto la auténtica vibra de la isla, su cultura y sus aventuras."];
window.COZU_ME=ME;
var POPT=["Want to visit the island and don’t know where to start? Need any information? Don’t hesitate to contact me, and I’ll gladly make a personalized plan for you, your family and your friends.","¿Quieres visitar la isla y no sabes por dónde empezar? ¿Necesitas alguna información? No dudes en contactarme y con mucho gusto hacemos un plan personalizado para ti, tu familia y tus amistades."];
var pv=$("pv");function pvClose(){pv.hidden=true}
// La foto se decodifica una sola vez y se reusa: así no parpadea al abrir. Tampoco se toca el overflow del body
// (en el WebView de Android eso repinta todo el fondo y se ve un parpadeo); el fondo no se desplaza gracias al CSS de #pv.
var pvImg=new Image();pvImg.alt="Fernando, CozuMellow";pvImg.src=ME;if(pvImg.decode)pvImg.decode().catch(function(){});
$("plan").addEventListener("click",function(){
 const i=L==="en"?0:1;
 $("pvt").textContent=i?"Planea tu visita":"Plan your visit";
 $("pvx").setAttribute("aria-label",i?"Cerrar":"Close");
 $("pvb").innerHTML='<button type="button" id="buildVisit">'+(i?"Arma tu tour →":"Build your tour →")+'<small>'+(i?"Elige paradas y calcula la duración.":"Pick your stops and estimate the duration.")+'</small></button><h3 class="personal">'+(i?"Habla con Fernando":"Talk to Fernando")+'</h3><div class="pvme"><p>'+POPI[i]+'</p></div><p class="pvt">'+POPT[i]+"</p>"+ctHTML(i);
 const me=$("pvb").querySelector(".pvme");me.insertBefore(pvImg,me.firstChild);
 pv.hidden=false;$("pvb").scrollTop=0;
 $("buildVisit").onclick=function(){
   pvClose();window.cozuOpenTool("arm");
   const panel=$("tlp"),back=$("tpback");
   back.textContent=i?"‹ Volver a planear mi visita":"‹ Back to planning";
   const observer=new MutationObserver(function(){
     if(panel.classList.contains("on"))return;
     observer.disconnect();$("plan").click()
   });
   observer.observe(panel,{attributes:true,attributeFilter:["class"]});
 };
 $("buildVisit").focus({preventScroll:true})
});
$("pvx").addEventListener("click",pvClose);pv.addEventListener("click",function(e){if(e.target===pv)pvClose()});document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!pv.hidden)pvClose()});
function go(j){
  close();CS=[D[j][0]];SGs={};document.getElementById("q").value="";draw();
  var el=document.getElementById("c"+j);if(!el)return;
  function center(){
    var t=el.querySelector(".fig .ph")||el.querySelector(".photo")||el;
    var r=t.getBoundingClientRect(),y=r.top+window.pageYOffset-(window.innerHeight-r.height)/2;
    window.scrollTo(0,Math.max(0,y));
  }
  center();
  requestAnimationFrame(center);
  setTimeout(center,120);
  setTimeout(center,450);
  el.classList.add("flash");setTimeout(function(){el.classList.remove("flash")},1700);
}
document.getElementById("prog").addEventListener("click",open);document.getElementById("svf").addEventListener("click",open);
document.getElementById("prog").addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();open()}});
document.getElementById("svx").addEventListener("click",close);
sv.addEventListener("click",function(e){
  if(e.target===sv){close();return}
  var b=e.target.closest&&e.target.closest("[data-go],[data-rm]");if(!b)return;
  if(b.dataset.go!==undefined)go(+b.dataset.go);
  else{delete SEEN[D[+b.dataset.rm][2]];save();draw();render()}
});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!sv.hidden)close()});
})();

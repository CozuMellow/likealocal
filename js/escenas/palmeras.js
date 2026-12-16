(function(){
var palms=[].slice.call(document.querySelectorAll("svg.palm"));if(!palms.length)return;
if(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches)return;
/* Rendimiento: cada palmera pasa de SVG (rebanadas que obligaban a redibujar la escena en cada cuadro) a capas HTML que la GPU mueve sin redibujar. Se ve igual. */
var img=document.getElementById("palmImg"),src=img&&(img.getAttribute("href")||img.getAttribute("xlink:href"));
if(src&&CSS.supports&&CSS.supports("aspect-ratio","1")){palms=palms.map(function(sv){var d=document.createElement("div");d.className=sv.getAttribute("class");d.setAttribute("aria-hidden","true");d.style.aspectRatio="249/320";
 [].slice.call(sv.children).forEach(function(c){var y=+c.getAttribute("y"),h=+c.getAttribute("height"),e=document.createElement("div");if(c.getAttribute("class")==="st"){e.className="st";e.setAttribute("data-y",c.getAttribute("data-y"));e.style.willChange="transform"}
  e.style.cssText+=";position:absolute;left:0;width:100%;top:"+(y/3.2)+"%;height:"+(h/3.2)+"%;background:url(\""+src+"\") no-repeat 0 "+(y/(320-h)*100)+"%/100% "+(32000/h)+"%;image-rendering:pixelated";d.appendChild(e)});
 sv.parentNode.replaceChild(d,sv);return d})}
var P=palms.map(function(sv,n){
 var st=[].slice.call(sv.querySelectorAll(".st")).map(function(g){var y=+g.getAttribute("data-y")+4,h=y<130?1:Math.max(0,(256-y)/126);return{g:g,k:h*h}});
 return{st:st,dv:sv.tagName==="DIV",ph:Math.random()*6.28,t1:4.3+n*.41,t2:7.1+n*.57}
});
var acc=0;P=P.filter(function(o,n){var sv=palms[n];o.v=true;if("IntersectionObserver" in window)new IntersectionObserver(function(e){o.v=e[0].isIntersecting}).observe(sv);return true});
function frame(ts){
 requestAnimationFrame(frame);
 if(document.hidden||window.__czS||ts-acc<33)return;acc=ts;var t=ts/1000;
 P.forEach(function(o){if(!o.v)return;
  var s=Math.sin(6.283*t/o.t1+o.ph)*.6+Math.sin(6.283*t/o.t2+o.ph*1.7)*.4;
  var dv=o.dv;o.st.forEach(function(r){r.g.style.transform=dv?"translateX("+(700*r.k*s/249).toFixed(2)+"%)":"translateX("+(7*r.k*s).toFixed(2)+"px)"})
 });
}
requestAnimationFrame(frame);
})();

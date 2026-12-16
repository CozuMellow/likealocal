/* Texto mínimo en las herramientas: nada por debajo de 14 px (las etiquetas diminutas, 12 px).
   Se aplica a todo lo que aparece en el panel, también a lo que se carga después. No toca los mapas (SVG). */
(function(){var boxes=["tlp","crm"].map(function(i){return document.getElementById(i)}).filter(Boolean);if(!boxes.length)return;var busy=false;
function fix(){if(busy)return;busy=true;try{boxes.forEach(function(box){box.querySelectorAll("*").forEach(function(e){
 if(e.closest("svg")||e.dataset.fmin)return;
 var t=false;for(var n=e.firstChild;n;n=n.nextSibling)if(n.nodeType===3&&n.textContent.trim()){t=true;break}if(!t)return;
 var fs=parseFloat(getComputedStyle(e).fontSize);if(!fs||fs>=14)return;
 e.style.fontSize=(fs<11?12:14)+"px";e.dataset.fmin="1"})})}catch(x){}busy=false}
var q=0;function later(){if(q)return;q=requestAnimationFrame(function(){q=0;fix()})}
if(window.MutationObserver)boxes.forEach(function(box){new MutationObserver(later).observe(box,{childList:true,subtree:true})});later()})();

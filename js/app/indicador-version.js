/* Versión (arriba de la luna): la de la app (si la guía está dentro de la app) y la de la guía */
(function(){var el=document.getElementById("ver");if(!el)return;
function pinta(){var e=(document.documentElement.lang||"en").slice(0,2)==="es",a="",g=window.GUIA_NOVEDADES&&window.GUIA_NOVEDADES.v;

el.textContent=VERSION_APP.version}
el.classList.add("fab");document.body.appendChild(el);
// Brillo suave cada 5 segundos, siempre (para que se note que se puede tocar).
el.classList.add("nudge");
pinta();if(window.MutationObserver)new MutationObserver(pinta).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]})})();

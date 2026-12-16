(function(){var de=document.documentElement,ids=["sv","lb","crm"];/* #pv no bloquea el html: en el WebView de Android eso repinta todo y parpadea; su CSS (touch-action) ya evita que el fondo se mueva */
function open_(){return ids.some(function(i){var e=document.getElementById(i);return e&&(i==="crm"?e.classList.contains("on"):!e.hidden)})}
function sync(){de.classList.toggle("lk",open_())}
var mo=new MutationObserver(sync);
ids.forEach(function(i){var e=document.getElementById(i);if(e)mo.observe(e,{attributes:true,attributeFilter:["hidden","class"]})});
sync()})();

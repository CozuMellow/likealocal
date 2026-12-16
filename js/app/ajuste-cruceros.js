/* Cruceros: naviera · muelle siempre en una línea (achica la letra lo necesario, mínimo 11 px). */
(function(){var ls=document.getElementById("crls");if(!ls)return;var q=0;
function fit(){q=0;ls.querySelectorAll(".cln").forEach(function(e){e.dataset.fmin="1";e.style.fontSize="";var f=15;while(e.scrollWidth>e.clientWidth+1&&f>11){f-=.5;e.style.fontSize=f+"px"}})}
function later(){if(!q)q=requestAnimationFrame(fit)}
if(window.MutationObserver)new MutationObserver(later).observe(ls,{childList:true});addEventListener("resize",later);later()})();

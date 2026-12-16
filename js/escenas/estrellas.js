(function(){var cs=document.querySelectorAll(".stars");if(!cs.length)return;var seed=7;function r(){seed=(seed*16807)%2147483647;return seed/2147483647}
var rm=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches,all=[];
cs.forEach(function(c,ci){seed=7+ci*13;var h="",ft=!!(c.closest&&c.closest("footer"));
// En el pie de página las estrellas bajan hasta el atardecer y se desvanecen poco a poco (sin borde de corte).
for(var n=0;n<(ft?78:110);n++){var y=ft?Math.pow(r(),1.25)*330+2:Math.pow(r(),1.5)*(c.offsetHeight*.72||330)+2,sz=r()<.2?3:r()<.5?2:1.5,o=(ft?Math.max(.06,.9*(1-y/350)):Math.max(.12,.95-y/((c.offsetHeight||460)*.8))).toFixed(2),tw=r()<.5;
h+='<i class="'+(tw?"tw":"")+'" style="left:'+(r()*100).toFixed(1)+'%;top:'+y.toFixed(0)+'px;width:'+sz+'px;height:'+sz+'px;opacity:'+o+';--o:'+o+(tw?';--d:'+(2+r()*3.5).toFixed(1)+'s;--l:-'+(r()*5).toFixed(1)+'s':'')+'"></i>'}
h+='<u></u><u></u>';c.innerHTML=h;c.querySelectorAll("u").forEach(function(u){all.push(u)})});
// Aparta de la luna las estrellas que quedan pegadas a ella (las demás se quedan donde están).
function clear(){cs.forEach(function(c,ci){var sky=c.parentNode,cr=c.getBoundingClientRect();if(!cr.width)return;
var av=[].slice.call(sky.querySelectorAll(".moon")).map(function(e){var q=e.getBoundingClientRect();return q.width?{l:q.left-14,r:q.right+14,t:q.top-14,b:q.bottom+14}:null}).filter(Boolean);
seed=99+ci*31;c.querySelectorAll("i").forEach(function(st){if(st.dataset.x)st.style.left=st.dataset.x;else st.dataset.x=st.style.left;
for(var k=0;k<12;k++){var q=st.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,bad=av.some(function(a){return x>a.l&&x<a.r&&y>a.t&&y<a.b});
if(!bad)break;st.style.left=(6+r()*88).toFixed(1)+"%"}})})}
window.cozuStars=clear;clear();var crt;addEventListener("resize",function(){clearTimeout(crt);crt=setTimeout(clear,200)});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(clear);
var k=0;function shoot(){var vis=all.filter(function(u){var q=u.parentNode.getBoundingClientRect();return q.bottom>0&&q.top<innerHeight});var pool=vis.length?vis:all;var u=pool[k++%pool.length];u.classList.remove("go");u.style.left=(8+Math.random()*72)+"%";u.style.top=(6+Math.random()*120)+"px";void u.offsetWidth;u.classList.add("go");setTimeout(shoot,2000+Math.random()*2000)}
if(!rm)setTimeout(shoot,1500);
var fd=document.getElementById("fd"),DONATE_URL="https://buymeacoffee.com/cozumellow";
if(fd){if(DONATE_URL){fd.href=DONATE_URL;fd.target="_blank";fd.rel="noopener"}else fd.addEventListener("click",function(e){e.preventDefault();var t=fd.textContent;fd.textContent=window.__fs||"Coming soon";setTimeout(function(){fd.textContent=t},1800)})}
})();

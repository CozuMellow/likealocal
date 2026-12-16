(function(){var lb=document.getElementById("lb"),li=document.getElementById("lbi"),lc=document.getElementById("lbc"),lh=document.getElementById("lbh"),lz=document.getElementById("lbzt");
var sc=1,tx=0,ty=0,moved=false,d0=0,s0=1,x0=0,y0=0,tx0=0,ty0=0;
function es(){return typeof L!=="undefined"&&L==="es"}
function ap(){li.style.transform="translate("+tx+"px,"+ty+"px) scale("+sc+")"}
function lim(){var r=li.getBoundingClientRect(),cx=r.left+r.width/2-tx,cy=r.top+r.height/2-ty,W=innerWidth,H=innerHeight,a,b;function ax(c,w,V){var lo,hi;if(w>V){lo=V-c-w/2;hi=w/2-c}else{lo=w/2-c;hi=V-c-w/2;if(lo>hi)lo=hi=V/2-c}return[lo,hi]}a=ax(cx,r.width,W);b=ax(cy,r.height,H);return{x:a,y:b}}
function cl(v,m){return Math.min(m[1],Math.max(m[0],v))}
function rb(v,m){return v<m[0]?m[0]+(v-m[0])*.35:v>m[1]?m[1]+(v-m[1])*.35:v}
function snap(anim){if(sc<=1){sc=1;tx=ty=0}else{var m=lim();tx=cl(tx,m.x);ty=cl(ty,m.y)}li.style.transition=anim?"transform .22s ease-out":"";ap();if(anim)setTimeout(function(){li.style.transition=""},240)}
function closeLb(){lb.hidden=true;document.body.style.overflow="";sc=1;tx=ty=0;ap()}
function dist(t){return Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)}
document.addEventListener("click",function(e){var t=e.target;
 if(t.classList&&(t.classList.contains("photo")||t.classList.contains("flag"))){li.src=t.src;li.alt=t.alt;var hf=t.dataset&&t.dataset.hd,tok=li._tok=(li._tok||0)+1;if(hf){var pi=new Image();pi.onload=function(){if(li._tok===tok&&!lb.hidden)li.src=pi.src};pi.src=window.HDB+hf}lc.textContent=t.alt;lh.textContent=es()?"Toca de nuevo para cerrar":"Tap again to close";lz.textContent=es()?"Pellizca para hacer zoom":"Pinch to zoom";sc=1;tx=ty=0;ap();moved=false;lb.hidden=false;document.body.style.overflow="hidden";return}
 if(!lb.hidden&&lb.contains(t)){if(moved){moved=false;return}closeLb()}});
lb.addEventListener("touchstart",function(e){var t=e.touches;li.style.transition="";if(t.length===1&&e.changedTouches.length===1)moved=false;if(t.length===2){d0=dist(t);s0=sc;moved=true}else if(t.length===1){x0=t[0].clientX;y0=t[0].clientY;tx0=tx;ty0=ty}},{passive:true});
lb.addEventListener("touchmove",function(e){var t=e.touches;e.preventDefault();
 if(t.length===2){sc=Math.min(5,Math.max(1,s0*dist(t)/d0));moved=true;ap();if(sc>1){var m=lim();tx=cl(tx,m.x);ty=cl(ty,m.y)}else{tx=ty=0}ap()}
 else if(t.length===1&&sc>1){var dx=t[0].clientX-x0,dy=t[0].clientY-y0;if(Math.abs(dx)+Math.abs(dy)>8)moved=true;tx=tx0+dx;ty=ty0+dy;ap();var m=lim();tx=rb(tx,m.x);ty=rb(ty,m.y);ap()}},{passive:false});
lb.addEventListener("touchend",function(e){if(e.touches.length===0){if(sc<1.05)sc=1;snap(true);setTimeout(function(){moved=false},350)}else if(e.touches.length===1){x0=e.touches[0].clientX;y0=e.touches[0].clientY;tx0=tx;ty0=ty}});
lb.addEventListener("wheel",function(e){if(lb.hidden)return;e.preventDefault();sc=Math.min(5,Math.max(1,sc*(e.deltaY<0?1.15:1/1.15)));snap(false);moved=false},{passive:false});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!lb.hidden)closeLb()});})();

(function(){if(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches)return;
// Ovnis: uno en el cielo de arriba y otro en el cielo del pie de página.
function ufos(sky,first){if(!sky)return;
var T=[
'<svg viewBox="0 0 60 30" width="54" height="27"><ellipse cx="30" cy="12" rx="11" ry="9" fill="#9fe8ff" opacity=".85"/><ellipse cx="30" cy="19" rx="27" ry="7" fill="#b9b4d6"/><ellipse cx="30" cy="17" rx="27" ry="5" fill="#dcd8f0"/><circle cx="12" cy="20" r="2" fill="#ffd84a"/><circle cx="30" cy="22" r="2" fill="#ffd84a"/><circle cx="48" cy="20" r="2" fill="#ffd84a"/></svg>',
'<svg viewBox="0 0 60 30" width="50" height="25"><ellipse cx="30" cy="10" rx="9" ry="8" fill="#39ff88" opacity=".8"/><ellipse cx="30" cy="19" rx="24" ry="6" fill="#2a8f5c"/><ellipse cx="30" cy="17" rx="24" ry="4" fill="#5fe0a0"/><rect x="14" y="19" width="5" height="2" fill="#fff"/><rect x="27" y="21" width="5" height="2" fill="#fff"/><rect x="41" y="19" width="5" height="2" fill="#fff"/></svg>',
'<svg viewBox="0 0 50 44" width="40" height="35"><polygon points="25,3 47,39 3,39" fill="#4a2a8a" stroke="#c79bff" stroke-width="2"/><circle cx="25" cy="22" r="5" fill="#ff5fc8"/><circle cx="9" cy="36" r="2.200" fill="#ffd84a"/><circle cx="41" cy="36" r="2.200" fill="#ffd84a"/><circle cx="25" cy="36" r="2.200" fill="#ffd84a"/></svg>'];
var glow=['rgba(130,230,255,.8)','rgba(57,255,136,.85)','rgba(255,95,200,.8)'];
var u=document.createElement("div");u.setAttribute("aria-hidden","true");u.style.cssText="position:absolute;left:0;top:0;opacity:0;pointer-events:none;will-change:transform,opacity;z-index:1";sky.appendChild(u);
var fx=document.createElement("div");fx.setAttribute("aria-hidden","true");fx.style.cssText="position:absolute;left:0;top:0;width:0;height:0;opacity:0;pointer-events:none;z-index:2";
fx.innerHTML='<svg viewBox="-50 -50 100 100" width="100" height="100" style="position:absolute;left:-50px;top:-50px;overflow:visible"><circle r="12" fill="#fff" opacity=".9"/><path d="M0-48 5-5 48 0 5 5 0 48-5 5-48 0-5-5Z" fill="#fff"/><path d="M-30-30 0-3 30-30 3 0 30 30 0 3-30 30-3 0Z" fill="#fff" opacity=".7"/></svg>';sky.appendChild(fx);
var ty=0,busy=false;
function R(a,b){return a+Math.random()*(b-a)}
function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
function sparkle(x,y,col){fx.style.left=x+"px";fx.style.top=y+"px";fx.style.filter="drop-shadow(0 0 10px "+col+") drop-shadow(0 0 22px #fff)";var t0=performance.now(),D=800;(function f(n){var p=(n-t0)/D;if(p>=1){fx.style.opacity=0;return}var sc=p<.25?p/.25*1.5:1.5*(1-(p-.25)/.75);fx.style.opacity=p<.25?1:1-(p-.25)/.75*.4;fx.style.transform="scale("+Math.max(sc,.01).toFixed(3)+") rotate("+(p*40).toFixed(1)+"deg)";requestAnimationFrame(f)})(t0)}
function run(){if(busy)return;var q=sky.getBoundingClientRect();if(document.hidden||q.bottom<0||q.top>innerHeight){return later()}
busy=true;ty=(ty+1+Math.floor(Math.random()*2))%3;var kind=ty;u.innerHTML=T[kind];u.style.filter="drop-shadow(0 0 8px "+glow[kind]+")";
var W=sky.clientWidth,H=Math.min(sky.clientHeight*.7,150),ow=u.firstChild.getAttribute("width")*1,oh=u.firstChild.getAttribute("height")*1;
var TOT=R(8,12)*1000,left=Math.random()<.5,dir=left?1:-1;
function cl(x){return Math.max(8,Math.min(W-ow-8,x))}
var x0=left?-ow-10:W+10,y0=R(18,H*.55);
var x1=cl(W*R(.3,.7)),y1=R(20,H*.7);
var S=[];
S.push({k:"mv",x:x0,y:y0,tx:x1,ty:y1,d:TOT*.30,amp:R(8,16),tl:.05,e:"o"});
S.push({k:"wait",d:TOT*.06});
var cx=x1,cy=y1,zz=5,zd=TOT*.22/zz;
for(var i=0;i<zz;i++){var nx=cl(cx+(i%2?-1:1)*R(18,34)+dir*R(4,10)),ny=Math.max(8,Math.min(H,cy+(i%2?1:-1)*R(26,46)));S.push({k:"mv",x:cx,y:cy,tx:nx,ty:ny,d:zd,amp:0,tl:.35,e:"o"});cx=nx;cy=ny}
S.push({k:"vanish",x:cx,y:cy});
var x2=cl(left?W*R(.1,.35):W*R(.55,.8)),y2=R(14,H*.6);
S.push({k:"appear",x:x2,y:y2});
S.push({k:"wait",d:TOT*.08});
var x3=cl(x2+dir*W*R(.25,.4)),y3=R(18,H*.7);
S.push({k:"mv",x:x2,y:y2,tx:x3,ty:y3,d:TOT*.30,amp:R(8,16),tl:.05,e:"io"});
var ex=cl(x3+R(-W*.12,W*.12));
S.push({k:"exit",x:x3,y:y3,tx:ex,ty:4});
var i=0;u.style.opacity=1;u.style.transform="translate("+x0+"px,"+y0+"px)";
function next(){var c=S[i++];if(!c)return;
if(c.k==="wait"){setTimeout(next,c.d);return}
if(c.k==="vanish"){u.style.opacity=0;sparkleSmall(c.x+ow/2,c.y+oh/2);setTimeout(next,380);return}
if(c.k==="appear"){u.style.transform="translate("+c.x+"px,"+c.y+"px)";u.style.opacity=1;sparkleSmall(c.x+ow/2,c.y+oh/2);next();return}
var t0=performance.now(),D=c.k==="exit"?1100:c.d;
(function f(n){var p=Math.min((n-t0)/D,1),xx,yy,sc=1,tilt=0;
if(c.k==="exit"){var e=p*p*p;xx=c.x+(c.tx-c.x)*e;yy=c.y+(c.ty-c.y)*e;sc=1-.92*e}
else{var e=c.e==="o"?1-Math.pow(1-p,3):ease(p);xx=c.x+(c.tx-c.x)*e;yy=c.y+(c.ty-c.y)*e+c.amp*Math.sin(p*Math.PI*2);var v=(c.tx-c.x)*(c.e==="o"?Math.pow(1-p,2):Math.sin(p*Math.PI))*(c.tl);tilt=Math.max(-26,Math.min(26,v*.35))}
u.style.transform="translate("+xx.toFixed(1)+"px,"+yy.toFixed(1)+"px) rotate("+tilt.toFixed(1)+"deg) scale("+sc.toFixed(3)+")";
if(p<1)requestAnimationFrame(f);else if(c.k==="exit"){u.style.opacity=0;sparkle(xx+ow*sc/2,yy+oh*sc/2,glow[kind]);setTimeout(function(){busy=false;later()},900)}else next()})(t0)}
next()}
function sparkleSmall(x,y){var c=document.createElement("i");c.style.cssText="position:absolute;left:"+(x)+"px;top:"+(y)+"px;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff;box-shadow:0 0 14px 8px rgba(255,255,255,.8);pointer-events:none;opacity:1;transition:opacity .35s,transform .35s;z-index:2";sky.appendChild(c);requestAnimationFrame(function(){c.style.opacity=0;c.style.transform="scale(2.5)"});setTimeout(function(){c.remove()},450)}
function later(){setTimeout(run,R(8000,10000))}
setTimeout(run,first)}
ufos(document.querySelector(".hero>.sky"),3000);ufos(document.querySelector("footer.ft .sky"),4000)})();

/* Cangrejitos en la arena: forman "THANK YOU" o "GRACIAS" según el idioma (cada punto de la letra es un cangrejo).
   Al tocarlos salen corriendo hacia los lados y a los 3 segundos regresan. */
(function(){var box=document.getElementById("crabs");if(!box)return;
var F={T:["XXX",".X.",".X.",".X.",".X."],H:["X.X","X.X","XXX","X.X","X.X"],A:["XXX","X.X","XXX","X.X","X.X"],
N:["X..X","XX.X","X.XX","X..X","X..X"],K:["X.X","X.X","XX.","X.X","X.X"],Y:["X.X","X.X",".X.",".X.",".X."],
O:["XXX","X.X","X.X","X.X","XXX"],U:["X.X","X.X","X.X","X.X","XXX"],G:["XXX","X..","X.X","X.X","XXX"],
R:["XXX.","X..X","XXX.","X.X.","X..X"],C:["XXX","X..","X..","X..","XXX"],I:["XXX",".X.",".X.",".X.","XXX"],
S:["XXX","X..","XXX","..X","XXX"]};
var CW=8,RH=6,GAP=.6,VW=320,VH=126,busy=false,lang="";
var NS="http://www.w3.org/2000/svg";
box.innerHTML='<svg viewBox="0 0 '+VW+' '+VH+'" aria-hidden="true"><defs><symbol id="tkcrab" viewBox="-7 -8 14 8"><g class="lgA"><rect x="-5" y="-2" width="1" height="2" fill="#b3261c"/><rect x="-3" y="-2" width="1" height="2" fill="#b3261c"/><rect x="2" y="-2" width="1" height="2" fill="#b3261c"/><rect x="4" y="-2" width="1" height="2" fill="#b3261c"/></g><g class="lgB"><rect x="-4" y="-2" width="1" height="2" fill="#b3261c"/><rect x="-2" y="-2" width="1" height="2" fill="#b3261c"/><rect x="3" y="-2" width="1" height="2" fill="#b3261c"/><rect x="5" y="-2" width="1" height="2" fill="#b3261c"/></g><rect x="-4" y="-5" width="8" height="4" fill="#e63b2e"/><rect x="-4" y="-5" width="8" height="1" fill="#ff7a6b"/><rect x="-3" y="-2" width="6" height="1" fill="#b3261c"/><rect x="-7" y="-7" width="3" height="3" fill="#e63b2e"/><rect x="-7" y="-7" width="3" height="1" fill="#ff7a6b"/><rect x="-5" y="-4" width="1" height="1" fill="#b3261c"/><rect x="4" y="-7" width="3" height="3" fill="#e63b2e"/><rect x="4" y="-7" width="3" height="1" fill="#ff7a6b"/><rect x="4" y="-4" width="1" height="1" fill="#b3261c"/><rect x="-3" y="-7" width="1" height="2" fill="#b3261c"/><rect x="2" y="-7" width="1" height="2" fill="#b3261c"/><rect x="-3" y="-8" width="1" height="1" fill="#111"/><rect x="2" y="-8" width="1" height="1" fill="#111"/></symbol></defs><g class="hls"></g><g class="crs"></g></svg>';
var svg=box.firstChild,HL=svg.querySelector(".hls"),CR=svg.querySelector(".crs");
function es(){return (document.documentElement.lang||"en").slice(0,2)==="es"}
// Posiciones (centro de cada cangrejo, en unidades del dibujo) para la palabra del idioma actual.
function layout(){var lines=es()?["GRACIAS"]:["THANK","YOU"],pts=[],W=0;
function wid(t){var w=0;t.split("").forEach(function(ch,i){w+=F[ch][0].length+(i?GAP:0)});return w}
lines.forEach(function(t){W=Math.max(W,wid(t))});
var rows=lines.length*5+(lines.length-1)*1.5,s=Math.min(VW/(W*CW),VH/(rows*RH),2.2),ox=(VW-W*CW*s)/2,oy=(VH-rows*RH*s)/2;
lines.forEach(function(t,li){var x=(W-wid(t))/2,y0=li*6.5;t.split("").forEach(function(ch){var g=F[ch];
g.forEach(function(row,ry){row.split("").forEach(function(c,rx){if(c==="X")pts.push([ox+((x+rx)*CW+CW/2)*s,oy+((y0+ry)*RH+RH/2)*s])})});x+=g[0].length+GAP})});
return {pts:pts,s:s}}
function mk(p,s){var g=document.createElementNS(NS,"g"),b=document.createElementNS(NS,"g"),u=document.createElementNS(NS,"use");
g.setAttribute("class","cr");b.setAttribute("class","cb");u.setAttribute("href","#tkcrab");
var cw=8.4*s,chh=cw*8/14;u.setAttribute("x",-cw/2);u.setAttribute("y",-chh/2);u.setAttribute("width",cw);u.setAttribute("height",chh);
u.style.animationDelay="-"+(Math.random()*1.6).toFixed(2)+"s";b.appendChild(u);g.appendChild(b);g._p=p;pos(g,p[0],p[1]);CR.appendChild(g);return g}
function pos(g,x,y){g.style.transform="translate("+x.toFixed(1)+"px,"+y.toFixed(1)+"px)"}
// Cuántas unidades del dibujo hay del centro al borde de la pantalla (para salir de la vista).
function edge(){var m=svg.getScreenCTM(),k=m&&m.a?m.a:1,r=svg.getBoundingClientRect();
return {l:-(r.left+30)/k,r:VW+(window.innerWidth-r.right+30)/k}}
function label(){box.setAttribute("aria-label",es()?"Gracias":"Thank you")}
function build(){lang=es()?"es":"en";CR.textContent="";var L=layout();L.pts.forEach(function(p){mk(p,L.s)});label()}
function scatter(){if(busy)return;busy=true;svg.classList.add("run");var E=edge(),cs=[].slice.call(CR.children);
cs.forEach(function(g){var x=g._p[0],y=g._p[1],t;
{var right=x>VW/2?Math.random()<.85:Math.random()<.15,tx=right?E.r:E.l;t=.6+Math.abs(tx-x)/420+Math.random()*.35;
g.style.transition="transform "+t.toFixed(2)+"s cubic-bezier(.4,0,.8,.6) "+(Math.random()*.15).toFixed(2)+"s";pos(g,tx,y+(Math.random()-.5)*16)}});
setTimeout(back,3000)}
// Regresan desde los dos lados y vuelven a formar la palabra (en el idioma actual).
function back(){HL.textContent="";CR.textContent="";lang=es()?"es":"en";label();var L=layout(),E=edge(),last=0;
L.pts.forEach(function(p){var g=mk(p,L.s),left=p[0]<VW/2,sx=left?E.l:E.r,d=Math.random()*.5,t=.9+Math.abs(p[0]-sx)/380+Math.random()*.3;
g.style.transition="none";pos(g,sx,p[1]+(Math.random()-.5)*20);last=Math.max(last,d+t);g._t=t;g._d=d});
CR.getBoundingClientRect();getComputedStyle(CR.lastChild||CR).transform;
[].forEach.call(CR.children,function(g){g.style.transition="transform "+g._t.toFixed(2)+"s cubic-bezier(.2,.6,.4,1) "+g._d.toFixed(2)+"s";pos(g,g._p[0],g._p[1])});
setTimeout(function(){svg.classList.remove("run");busy=false},last*1000+150)}
box.addEventListener("click",scatter);
if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)box.removeEventListener("click",scatter);
build();
if(window.MutationObserver)new MutationObserver(function(){if((es()?"es":"en")!==lang&&!busy)build()}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();

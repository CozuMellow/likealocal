/* Cangrejitos azules en la arena del pie de página: llegan caminando por arriba o por abajo de la palabra
   (sin pisar a los cangrejos rojos), cavan un hoyo, se meten, se asoman y el hoyo se borra. Como los del título. */
(function(){
if(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches)return;
var fs=document.querySelector(".fsand");if(!fs)return;
var NS="http://www.w3.org/2000/svg";
function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function rnd(a,b){return a+Math.random()*(b-a)}
var svg=el("svg",{"aria-hidden":"true",class:"fcrab"});svg.style.cssText="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:2;overflow:visible";
fs.insertBefore(svg,fs.firstChild);
var holes=el("g",{},svg),cr=el("g",{},svg),fx=el("g",{},svg);
function size(){var r=fs.getBoundingClientRect();svg.setAttribute("viewBox","0 0 "+r.width.toFixed(0)+" "+r.height.toFixed(0));return r}
// Franjas (pies del cangrejo) arriba y abajo de la palabra, sin tocar los cangrejos rojos ni el texto.
function lanes(){var f=size(),u=[1e9,-1e9],n=0;
 [].forEach.call(document.querySelectorAll("#crabs .cr"),function(c){var r=c.getBoundingClientRect();if(r.bottom<f.top||r.top>f.bottom)return;n++;u[0]=Math.min(u[0],r.top-f.top);u[1]=Math.max(u[1],r.bottom-f.top)});
 if(!n)return[];var p=document.getElementById("fyr"),pr=p?p.getBoundingClientRect():null,pt=pr?pr.top-f.top:f.height,L=[];
 if(u[0]-4>=14)L.push([Math.max(14,u[0]-16),u[0]-4]);
 if(pt-4>=u[1]+14)L.push([u[1]+14,Math.min(pt-4,u[1]+30)]);
 return L.length?{L:L,w:f.width}:[]}
function makeCrab(){
 var c1="#3d8bff",c2="#1f56b8",hl="#9cc8ff",g=el("g",{});
 var A=el("g",{},g),B=el("g",{display:"none"},g);
 [-5,-3,2,4].forEach(function(x){el("rect",{x:x,y:-2,width:1,height:2,fill:c2},A)});
 [-4,-2,3,5].forEach(function(x){el("rect",{x:x,y:-2,width:1,height:2,fill:c2},B)});
 el("rect",{x:-4,y:-5,width:8,height:4,fill:c1},g);el("rect",{x:-4,y:-5,width:8,height:1,fill:hl},g);el("rect",{x:-3,y:-2,width:6,height:1,fill:c2},g);
 el("rect",{x:-7,y:-7,width:3,height:3,fill:c1},g);el("rect",{x:-7,y:-7,width:3,height:1,fill:hl},g);el("rect",{x:-5,y:-4,width:1,height:1,fill:c2},g);
 el("rect",{x:4,y:-7,width:3,height:3,fill:c1},g);el("rect",{x:4,y:-7,width:3,height:1,fill:hl},g);el("rect",{x:4,y:-4,width:1,height:1,fill:c2},g);
 el("rect",{x:-3,y:-7,width:1,height:2,fill:c2},g);el("rect",{x:2,y:-7,width:1,height:2,fill:c2},g);
 el("rect",{x:-3,y:-8,width:1,height:1,fill:"#111"},g);el("rect",{x:2,y:-8,width:1,height:1,fill:"#111"},g);
 cr.appendChild(g);return{g:g,A:A,B:B}}
var active=[],parts=[],timers=[],pending=0,sched=false,clock=0;
function later(s,fn){timers.push({t:clock+s,fn:fn})}
function spawn(){var Z=lanes();if(!Z.L)return;
 var ln=Z.L[Math.floor(Math.random()*Z.L.length)],ty=rnd(ln[0],ln[1]),left=Math.random()<.5,tx,tries=0;
 do{tx=rnd(40,Z.w-40);tries++}while(tries<10&&active.some(function(c){return Math.abs(c.tx-tx)<40&&Math.abs(c.ty-ty)<14}));
 var sx=left?-18:Z.w+18,cb=makeCrab();
 var hg=el("g",{opacity:1},holes),rim=el("ellipse",{cx:tx,cy:ty,rx:0,ry:0,fill:"#d69c58"},hg),dk=el("ellipse",{cx:tx,cy:ty+.4,rx:0,ry:0,fill:"#4a2a10"},hg);
 active.push({cb:cb,tx:tx,ty:ty,x:sx,dir:tx>sx?1:-1,speed:rnd(46,60),ph:"walk",t:0,hg:hg,rim:rim,dk:dk,puff:0})}
function wave(){var n=Math.random()<.45?2:1;pending=n-1;spawn();if(n===2)later(rnd(1.4,2.4),function(){pending=0;if(active.length<2)spawn()})}
function puff(x,y){for(var i=0;i<3;i++)parts.push({e:el("rect",{x:x,y:y,width:1.6,height:1.6,fill:Math.random()<.5?"#e0ad66":"#8a5326"},fx),x:x,y:y,vx:rnd(-22,22),vy:rnd(-32,-14),l:0})}
function tr(c,x,y,k){c.cb.g.setAttribute("transform","translate("+x.toFixed(2)+" "+y.toFixed(2)+") scale(1.25 "+(1.25*k).toFixed(3)+")")}
function legs(c,t,f){var on=Math.floor(t*f)%2===0;c.cb.A.setAttribute("display",on?"inline":"none");c.cb.B.setAttribute("display",on?"none":"inline")}
function step(dt){clock+=dt;
 for(var i=timers.length-1;i>=0;i--){if(clock>=timers[i].t){var f=timers[i].fn;timers.splice(i,1);f()}}
 for(var j=active.length-1;j>=0;j--){var c=active[j];c.t+=dt;
  if(c.ph==="walk"){c.x+=c.dir*c.speed*dt;legs(c,c.t,9);tr(c,c.x,c.ty-Math.abs(Math.sin(c.t*13))*.9,1);if((c.dir>0&&c.x>=c.tx)||(c.dir<0&&c.x<=c.tx)){c.x=c.tx;c.ph="dig";c.t=0}}
  else if(c.ph==="dig"){var p=Math.min(c.t/1.8,1);legs(c,c.t,14);tr(c,c.tx+Math.sin(c.t*32)*1.2,c.ty-Math.abs(Math.sin(c.t*16))*.8,1);
   c.rim.setAttribute("rx",(9*p).toFixed(2));c.rim.setAttribute("ry",(3*p).toFixed(2));c.dk.setAttribute("rx",(6.5*p).toFixed(2));c.dk.setAttribute("ry",(2.2*p).toFixed(2));
   c.puff-=dt;if(c.puff<=0){c.puff=.13;puff(c.tx+rnd(-5,5),c.ty-1)}
   if(c.t>=1.8){c.ph="enter";c.t=0}}
  else if(c.ph==="enter"){var q=Math.min(c.t/.7,1);tr(c,c.tx,c.ty+2*q,1-q);if(q>=1){cr.removeChild(c.cb.g);c.ph="hole";c.t=0;c.att=false;var rr=Math.random(),n=rr<.35?0:rr<.75?1:2;c.pk=[];var tp=rnd(.6,1.4);for(var z=0;z<n;z++){c.pk.push(tp);tp+=1.1+rnd(.5,1.0)}c.hd=Math.max(3.5,(n?c.pk[n-1]+2:0))}}
  else if(c.ph==="hole"){var showing=false;for(var z=0;z<c.pk.length;z++){var u=(c.t-c.pk[z])/1.1;if(u>=0&&u<=1){showing=true;var k=.62*Math.sin(Math.PI*u);if(!c.att){cr.appendChild(c.cb.g);c.att=true}legs(c,c.t,6);tr(c,c.tx+Math.sin(c.t*9)*.5,c.ty+2*(1-k/.62*.7),Math.max(k,.05))}}
   if(!showing&&c.att){cr.removeChild(c.cb.g);c.att=false}
   if(c.t>=c.hd){if(c.att){cr.removeChild(c.cb.g);c.att=false}c.ph="fade";c.t=0}}
  else if(c.ph==="fade"){var z=Math.min(c.t/1.8,1);c.hg.setAttribute("opacity",(1-z).toFixed(3));if(z>=1){holes.removeChild(c.hg);active.splice(j,1)}}}
 for(var m=parts.length-1;m>=0;m--){var a=parts[m];a.l+=dt;a.vy+=95*dt;a.x+=a.vx*dt;a.y+=a.vy*dt;a.e.setAttribute("x",a.x.toFixed(2));a.e.setAttribute("y",a.y.toFixed(2));a.e.setAttribute("opacity",(1-a.l/.55).toFixed(2));if(a.l>=.55){fx.removeChild(a.e);parts.splice(m,1)}}
 if(active.length===0&&pending===0&&!sched){sched=true;later(rnd(4,7),function(){sched=false;wave()})}}
// Solo se mueven cuando el pie de página está a la vista.
var vis=!("IntersectionObserver" in window),last=0,raf=0;
function loop(ts){raf=0;if(!vis){last=0;return}if(window.__czS||document.hidden){last=0;raf=requestAnimationFrame(loop);return}if(!last)last=ts;var dt=Math.min((ts-last)/1000,.05);last=ts;step(dt);raf=requestAnimationFrame(loop)}
function go(){if(!raf)raf=requestAnimationFrame(loop)}
if(!vis)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)go()}).observe(fs);
sched=true;later(1.5,function(){sched=false;wave()});go();
window.__fcrabs=function(){return active.map(function(c){return [c.ph,Math.round(c.tx),Math.round(c.ty)]})};
})();

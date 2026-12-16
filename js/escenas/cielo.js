(function(){
if(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches)return;
var scene=document.querySelector(".hero .scene");if(!scene)return;
var svg=scene.querySelector('svg[viewBox="0 0 400 212"]');if(!svg)return;
var NS="http://www.w3.org/2000/svg";
function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function rnd(a,b){return a+Math.random()*(b-a)}
var holes=el("g",{id:"crHoles"},svg),cr=el("g",{id:"crCrabs"},svg),fx=el("g",{id:"crFx"},svg);
function range(){var W=scene.getBoundingClientRect().width||400,s=Math.min(W/400,1),h=W/2/s;return[200-h,200+h]}
function makeCrab(blue){
 var c1=blue?"#3d8bff":"#e63b2e",c2=blue?"#1f56b8":"#b3261c",hl=blue?"#9cc8ff":"#ff7a6b";
 var g=el("g",{});
 var A=el("g",{},g),B=el("g",{display:"none"},g);
 [-5,-3,2,4].forEach(function(x){el("rect",{x:x,y:-2,width:1,height:2,fill:c2},A)});
 [-4,-2,3,5].forEach(function(x){el("rect",{x:x,y:-2,width:1,height:2,fill:c2},B)});
 el("rect",{x:-4,y:-5,width:8,height:4,fill:c1},g);el("rect",{x:-4,y:-5,width:8,height:1,fill:hl},g);el("rect",{x:-3,y:-2,width:6,height:1,fill:c2},g);
 el("rect",{x:-7,y:-7,width:3,height:3,fill:c1},g);el("rect",{x:-7,y:-7,width:3,height:1,fill:hl},g);el("rect",{x:-5,y:-4,width:1,height:1,fill:c2},g);
 el("rect",{x:4,y:-7,width:3,height:3,fill:c1},g);el("rect",{x:4,y:-7,width:3,height:1,fill:hl},g);el("rect",{x:4,y:-4,width:1,height:1,fill:c2},g);
 el("rect",{x:-3,y:-7,width:1,height:2,fill:c2},g);el("rect",{x:2,y:-7,width:1,height:2,fill:c2},g);
 el("rect",{x:-3,y:-8,width:1,height:1,fill:"#111"},g);el("rect",{x:2,y:-8,width:1,height:1,fill:"#111"},g);
 cr.appendChild(g);return{g:g,A:A,B:B};
}
var active=[],parts=[],timers=[],pending=0,sched=false,clock=0;
function later(s,fn){timers.push({t:clock+s,fn:fn})}
function spawn(){
 var r=range(),left=Math.random()<.5,blue=Math.random()<.12,tx,ty=rnd(142,176),tries=0;
 do{tx=rnd(r[0]+40,r[1]-40);tries++}while(tries<10&&active.some(function(c){return Math.abs(c.tx-tx)<30}));
 var sx=left?r[0]-18:r[1]+18,cb=makeCrab(blue);
 var hg=el("g",{opacity:1},holes),rim=el("ellipse",{cx:tx,cy:ty,rx:0,ry:0,fill:"#e9c47c"},hg),dk=el("ellipse",{cx:tx,cy:ty+.4,rx:0,ry:0,fill:"#5a3716"},hg);
 active.push({cb:cb,tx:tx,ty:ty,x:sx,dir:tx>sx?1:-1,speed:rnd(46,60),ph:"walk",t:0,hg:hg,rim:rim,dk:dk,k:1,puff:0});
}
function wave(){var n=Math.random()<.3?2:1;pending=n-1;spawn();if(n===2)later(rnd(1.4,2.4),function(){pending=0;if(active.length<2)spawn()})}
function puff(x,y){for(var i=0;i<3;i++){parts.push({e:el("rect",{x:x,y:y,width:1.4,height:1.4,fill:Math.random()<.5?"#f3d18a":"#c58e48"},fx),x:x,y:y,vx:rnd(-22,22),vy:rnd(-32,-14),l:0})}}
function tr(c,x,y,k){c.cb.g.setAttribute("transform","translate("+x.toFixed(2)+" "+y.toFixed(2)+") scale(1.25 "+(1.25*k).toFixed(3)+")")}
function legs(c,t,f){var on=Math.floor(t*f)%2===0;c.cb.A.setAttribute("display",on?"inline":"none");c.cb.B.setAttribute("display",on?"none":"inline")}
function step(dt){
 clock+=dt;
 for(var i=timers.length-1;i>=0;i--){if(clock>=timers[i].t){var f=timers[i].fn;timers.splice(i,1);f()}}
 for(var j=active.length-1;j>=0;j--){var c=active[j];c.t+=dt;
  if(c.ph==="walk"){c.x+=c.dir*c.speed*dt;legs(c,c.t,9);tr(c,c.x,c.ty-Math.abs(Math.sin(c.t*13))*.9,1);if((c.dir>0&&c.x>=c.tx)||(c.dir<0&&c.x<=c.tx)){c.x=c.tx;c.ph="dig";c.t=0}}
  else if(c.ph==="dig"){var p=Math.min(c.t/1.8,1);legs(c,c.t,14);tr(c,c.tx+Math.sin(c.t*32)*1.2,c.ty-Math.abs(Math.sin(c.t*16))*.8,1);
   c.rim.setAttribute("rx",(9*p).toFixed(2));c.rim.setAttribute("ry",(3*p).toFixed(2));c.dk.setAttribute("rx",(6.5*p).toFixed(2));c.dk.setAttribute("ry",(2.2*p).toFixed(2));
   c.puff-=dt;if(c.puff<=0){c.puff=.13;puff(c.tx+rnd(-5,5),c.ty-1)}
   if(c.t>=1.8){c.ph="enter";c.t=0}}
  else if(c.ph==="enter"){var q=Math.min(c.t/.7,1);tr(c,c.tx,c.ty+2*q,1-q);if(q>=1){cr.removeChild(c.cb.g);c.ph="hole";c.t=0;c.att=false;var rr=Math.random(),n=rr<.35?0:rr<.75?1:2;c.pk=[];var tp=rnd(.6,1.4);for(var z=0;z<n;z++){c.pk.push(tp);tp+=1.1+rnd(.5,1.0)}c.hd=Math.max(3.5,(n?c.pk[n-1]+1.1+.9:0))}}
  else if(c.ph==="hole"){var showing=false;for(var z=0;z<c.pk.length;z++){var u=(c.t-c.pk[z])/1.1;if(u>=0&&u<=1){showing=true;var k=.62*Math.sin(Math.PI*u);if(!c.att){cr.appendChild(c.cb.g);c.att=true}legs(c,c.t,6);tr(c,c.tx+Math.sin(c.t*9)*.5,c.ty+2*(1-k/.62*.7),Math.max(k,.05))}}
   if(!showing&&c.att){cr.removeChild(c.cb.g);c.att=false}
   if(c.t>=c.hd){if(c.att){cr.removeChild(c.cb.g);c.att=false}c.ph="fade";c.t=0}}
  else if(c.ph==="fade"){var z=Math.min(c.t/1.8,1);c.hg.setAttribute("opacity",(1-z).toFixed(3));if(z>=1){holes.removeChild(c.hg);active.splice(j,1)}}
 }
 for(var m=parts.length-1;m>=0;m--){var a=parts[m];a.l+=dt;a.vy+=95*dt;a.x+=a.vx*dt;a.y+=a.vy*dt;a.e.setAttribute("x",a.x.toFixed(2));a.e.setAttribute("y",a.y.toFixed(2));a.e.setAttribute("opacity",(1-a.l/.55).toFixed(2));if(a.l>=.55){fx.removeChild(a.e);parts.splice(m,1)}}
 if(active.length===0&&pending===0&&!sched){sched=true;later(rnd(3,5),function(){sched=false;wave()})}
}
var last=0,hv=true;if("IntersectionObserver" in window)new IntersectionObserver(function(e){hv=e[0].isIntersecting}).observe(scene);
function loop(ts){requestAnimationFrame(loop);if(!hv||document.hidden||window.__czS){last=0;return}if(!last)last=ts;var dt=Math.min((ts-last)/1000,.05);last=ts;step(dt)}
sched=true;later(2.5,function(){sched=false;wave()});
requestAnimationFrame(loop);
window.__crabs=function(){return active.length};
})();

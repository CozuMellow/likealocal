(function(){
"use strict";
var KEYS=["title","h","p","g","f","m","b","t","y","l","c"];
var FADE_START=1,FADE_END=0; /* divider position (share of screen height) where the cross-fade starts and ends */
var SCL={pent:[0,2,4,7,9],minp:[0,3,5,7,10],dor:[0,2,3,5,7,9,10],lyd:[0,2,4,6,7,9,11],phr:[0,1,3,5,7,8,10],maj:[0,2,4,5,7,9,11]};
var TR={
 title:{root:50,sc:"dor",bpm:58,len:16,ch:[[0,3,7],[-2,2,5],[-4,0,3],[0,3,7]],pad:{v:.3,cut:800,slow:1},waves:true,wavev:1},
 h:{root:50,sc:"dor",bpm:58,len:16,ch:[[0,3,7],[-2,2,5],[-4,0,3],[0,3,7]],mal:{p:.22,oct:0,v:.16}},
 p:{root:48,sc:"pent",bpm:250,len:16,ch:[[0,4,7,11],[-3,1,4,7],[2,5,9,12],[-5,-1,2,5],[4,7,11,14],[-3,1,4,7],[2,5,9,12],[-5,-1,2,5]],bossa:{inst:"epiano",v:.05,b:.2,steps:[]},tune:{len:128,notes:[[0,4,3],[3,7,3],[6,11,4],[10,9,3],[13,7,3],[16,4,3],[19,1,3],[22,4,2],[24,9,4],[28,7,4],[32,5,3],[35,9,3],[38,12,4],[42,9,3],[45,5,3],[48,7,3],[51,11,3],[54,14,4],[58,11,3],[61,7,3],[64,4,3],[67,7,3],[70,11,4],[74,9,3],[77,7,3],[80,4,3],[83,1,3],[86,4,2],[88,9,4],[92,7,4],[96,5,3],[99,9,3],[102,12,4],[106,14,3],[109,12,3],[112,11,4],[116,7,3],[119,5,3],[122,2,3],[125,-1,3]],voice:"vibes",v:.2},perc:[{k:"shk",all:1,v:.022},{k:"tick",st:[0,3,6,10,13],v:.03,fc:3500}]},
 g:{root:55,sc:"maj",bpm:150,len:12,ch:[[0,4,7],[5,9,12],[7,11,14],[0,4,7]],pad:{v:.07,cut:1400},jar:true},
 f:{root:60,sc:"pent",bpm:68,len:16,ch:[[0,4,7],[-5,-1,2]],pad:{v:.2,cut:1500,slow:1},birds:.16},
 m:{root:53,sc:"lyd",bpm:62,len:16,ch:[[0,4,7],[2,6,9]],pad:{v:.26,cut:800,slow:1},bubbles:.06,burb:.14,waves:true},
 b:{root:57,sc:"dor",bpm:92,len:12,ch:[[0,3,7],[3,7,10],[-2,2,5],[-5,-1,2]],rstick:{v:.07,dur:6.5,p:.5},tune:{len:48,notes:[[0,0,2],[2,3,4],[6,5,2],[8,7,3],[11,8,1],[12,7,2],[14,5,4],[18,2,2],[20,-2,3],[23,0,1],[24,2,2],[26,3,4],[30,0,3],[33,-1,1],[34,0,2],[36,2,4],[40,-1,2],[42,-5,6]],voice:"harp",v:.252}},
 t:{root:55,sc:"pent",bpm:200,len:16,ch:[[0,4,7],[5,9,12],[7,11,14],[0,4,7]],pad:{v:.09,cut:1300},mal:{p:.4,oct:0,v:.11},bass:{v:.2,steps:[0,3,6,8,10,14]},perc:[{k:"tom",st:[4,12],v:.2,f:78},{k:"tom",st:[0,8],v:.08,f:78},{k:"tick",st:[0,3,6,8,10,13],v:.05,fc:2600},{k:"agogo",st:[0,3,6,10,12],v:.04},{k:"shk",all:1,v:.028}]},
 y:{root:52,sc:"phr",bpm:52,len:16,ch:[[0,7],[1,8],[0,7],[-2,5]],pad:{v:.26,cut:700,slow:1},bell:{gap:[5,10],v:.08},drip:.15,howl:true},
 l:{root:57,sc:"pent",bpm:84,len:16,ch:[[0,3,7],[3,7,10],[-2,2,5],[0,3,7]],pad:{v:.12,cut:1400},tom:{v:.26,every:4,f:100},shk:{v:.045}},
 c:{root:48,sc:"pent",bpm:200,len:16,ch:[[0,4,7,11],[5,9,12,16],[4,7,11,14],[-3,0,4,7],[2,5,9,12],[-5,-1,2,5],[0,4,7,11],[-5,-1,2,5]],bossa:{inst:"epiano",v:.05,b:.18,steps:[0,6,10]},tune:{len:128,notes:[[0,7,4],[4,4,2],[6,7,2],[8,12,6],[14,11,2],[16,9,4],[20,12,2],[22,9,2],[24,5,6],[30,4,2],[32,7,4],[36,11,2],[38,14,2],[40,11,6],[46,7,2],[48,9,4],[52,12,4],[56,9,4],[60,4,4],[64,5,4],[68,9,2],[70,12,2],[72,14,6],[78,12,2],[80,11,4],[84,7,2],[86,5,2],[88,2,6],[94,5,2],[96,4,4],[100,7,2],[102,12,2],[104,16,6],[110,12,2],[112,14,4],[116,11,4],[120,7,4],[124,2,4]],voice:"mallet",v:.2},perc:[{k:"tick",st:[4,12],v:.03,fc:2400}]}
};
var JAR=[[[0,7,2],[2,4,1],[3,2,3],[6,0,2],[8,2,1],[9,4,3]],[[0,5,2],[2,4,1],[3,0,3],[6,4,2],[8,5,1],[9,7,3]],[[0,9,2],[2,7,1],[3,6,3],[6,2,2],[8,6,1],[9,7,3]],[[0,7,3],[3,4,3],[6,2,2],[8,0,1],[9,0,3]]];
function mtof(m){return 440*Math.pow(2,(m-69)/12)}
function rng(seed){var s=seed>>>0||1;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function Engine(ctx,dest){
 var me=this,TG={},wanted={},act={},rnd=rng(7);
 var inn=ctx.createGain(),comp=ctx.createDynamicsCompressor(),conv=ctx.createConvolver(),wet=ctx.createGain();
 me.master=ctx.createGain();me.master.gain.value=0;
 var len=Math.floor(ctx.sampleRate*2.4),ir=ctx.createBuffer(2,len,ctx.sampleRate);
 for(var c=0;c<2;c++){var d=ir.getChannelData(c);for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
 conv.buffer=ir;wet.gain.value=.3;
 inn.connect(comp);inn.connect(conv);conv.connect(wet);wet.connect(comp);comp.connect(me.master);/* Limitador final: evita que el volumen alto sature (estática) */var lim=ctx.createDynamicsCompressor();lim.threshold.value=-3;lim.knee.value=0;lim.ratio.value=20;lim.attack.value=.001;lim.release.value=.12;me.master.connect(lim);lim.connect(dest);
 var nb=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),nd=nb.getChannelData(0);for(var j=0;j<nd.length;j++)nd[j]=Math.random()*2-1;
 KEYS.forEach(function(k){var g=ctx.createGain();g.gain.value=0;g.connect(inn);TG[k]=g;wanted[k]=0});var TW=ctx.createGain();TW.gain.value=0;TW.connect(inn);
 var esend=ctx.createGain(),ed=ctx.createDelay(1),efb=ctx.createGain(),elp=ctx.createBiquadFilter();ed.delayTime.value=.38;efb.gain.value=.5;elp.type="lowpass";elp.frequency.value=2600;esend.connect(ed);ed.connect(elp);elp.connect(efb);efb.connect(ed);elp.connect(TG.y);
 function env(out,t,a,dur,v){var g=ctx.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(v,.0002),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+dur);g.connect(out);return g}
 function osc(type,f,t,dur,out,det){var o=ctx.createOscillator();o.type=type;o.frequency.value=f;if(det)o.detune.value=det;o.connect(out);o.start(t);o.stop(t+dur+.05);return o}
 var OLD=false;
 function pad_o(out,t,dur,notes,v,cut,slow){notes.forEach(function(m){var lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.value=cut;var g=env(out,t,dur*(slow?.45:.3),dur,v/notes.length);lp.connect(g);var f=mtof(m);osc("triangle",f,t,dur,lp,-7);osc("sine",f,t,dur,lp,7)})}
 function pluck_o(out,t,f,dur,v,type){var g=env(out,t,.012,dur,v);osc(type||"triangle",f,t,dur,g)}
 function mallet_o(out,t,f,v){var g=env(out,t,.006,.7,v);osc("sine",f,t,.7,g);var g2=env(out,t,.004,.18,v*.35);osc("sine",f*4,t,.18,g2)}
 function guitar_o(out,t,f,v){var lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.setValueAtTime(2600,t);lp.frequency.exponentialRampToValueAtTime(500,t+.35);var g=env(out,t,.008,.45,v);lp.connect(g);osc("sawtooth",f,t,.45,lp)}
 function flute_o(out,t,f,dur,v){var g=env(out,t,dur*.3,dur,v),o=ctx.createOscillator(),l=ctx.createOscillator(),lg=ctx.createGain();o.type="sine";o.frequency.value=f;l.frequency.value=5;lg.gain.value=f*.012;l.connect(lg);lg.connect(o.frequency);o.connect(g);o.start(t);o.stop(t+dur+.05);l.start(t);l.stop(t+dur+.05)}
 var ksC={};function ksBuf(f,damp){var sr=ctx.sampleRate,N=Math.max(2,Math.round(sr/f)),key=N+"_"+damp;if(ksC[key])return ksC[key];var len=Math.floor(sr*2.6),a=new Float32Array(len),lp=0,i;for(i=0;i<N;i++){lp=lp*.55+(Math.random()*2-1)*.45;a[i]=lp}for(i=N;i<len;i++)a[i]=damp*.5*(a[i-N]+a[i-N+1]);var pk=0;for(i=0;i<len;i++)pk=Math.max(pk,Math.abs(a[i]));var b=ctx.createBuffer(1,len,sr),d=b.getChannelData(0);for(i=0;i<len;i++)d[i]=a[i]/pk;ksC[key]={b:b,fa:sr/N};return ksC[key]}
 function ks(out,t,f,dur,v,damp,bright){var e=ksBuf(f,damp),s=ctx.createBufferSource();s.buffer=e.b;s.playbackRate.value=f/e.fa;var lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.value=bright||4000;var g=env(out,t,.002,Math.min(dur+.5,2.4),v*1.3);s.connect(lp);lp.connect(g);s.start(t);s.stop(t+2.5)}
 function pad_n(out,t,dur,notes,v,cut,slow){notes.forEach(function(m){var lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.value=Math.min(cut*1.5,2400);lp.Q.value=.5;var g=env(out,t,dur*(slow?.45:.3),dur,v/notes.length*.5);lp.connect(g);var f=mtof(m);[-10,0,10].forEach(function(dt){var o=osc("sawtooth",f,t,dur,lp,dt);var l=ctx.createOscillator(),lg=ctx.createGain();l.frequency.value=4.6+Math.random()*.8;lg.gain.value=5;l.connect(lg);lg.connect(o.detune);l.start(t+.3);l.stop(t+dur+.05)});osc("sine",f/2,t,dur,lp,0)})}
 function pad(out,t,dur,notes,v,cut,slow){return (OLD?pad_o:pad_n)(out,t,dur,notes,v,cut,slow)}
 function pluck_n(out,t,f,dur,v,type){if(dur<.2){var g=env(out,t,.012,dur,v);osc(type||"triangle",f,t,dur,g);return}ks(out,t,f,dur,v,f<200?.998:.996,f<200?1200:3500)}
 function pluck(out,t,f,dur,v,type){return (OLD?pluck_o:pluck_n)(out,t,f,dur,v,type)}
 function mallet_n(out,t,f,v){[[1,1,1.1],[3.93,.32,.35],[9.9,.1,.1]].forEach(function(p){var g=env(out,t,.003,p[2],v*p[1]);osc("sine",f*p[0],t,p[2],g)});noise(out,t,.02,v*.5,2200,1,"bandpass",.002)}
 function mallet(out,t,f,v){return (OLD?mallet_o:mallet_n)(out,t,f,v)}
 function brass(out,t,f,dur,v){var lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.setValueAtTime(700,t);lp.frequency.exponentialRampToValueAtTime(2800,t+.07);lp.frequency.exponentialRampToValueAtTime(1700,t+dur);var g=env(out,t,.035,dur,v);lp.connect(g);osc("sawtooth",f,t,dur,lp,0);osc("sawtooth",f,t,dur,lp,9)}
 function burb(out,t,v){var n=3+Math.floor(rnd()*4);for(var i=0;i<n;i++){var tt=t+i*(.05+rnd()*.06),f=300+rnd()*350,o=ctx.createOscillator(),g=env(out,tt,.012,.08,v);o.type="sine";o.frequency.setValueAtTime(f,tt);o.frequency.exponentialRampToValueAtTime(f*1.6,tt+.07);o.connect(g);o.start(tt);o.stop(tt+.1)}}
 function drip(out,t,v){var f=900+rnd()*900,o=ctx.createOscillator(),g=env(out,t,.003,.25,v);g.connect(esend);o.type="sine";o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.82,t+.18);o.connect(g);o.start(t);o.stop(t+.3)}
 function howl(out,t,dur,v,f0,f1){var s=ctx.createBufferSource();s.buffer=nb;s.loop=true;var f=ctx.createBiquadFilter();f.type="bandpass";f.Q.value=14;f.frequency.setValueAtTime(f0,t);f.frequency.linearRampToValueAtTime(f1,t+dur*.5);f.frequency.linearRampToValueAtTime(f0*1.1,t+dur);var g=env(out,t,dur*.4,dur,v);s.connect(f);f.connect(g);s.start(t,rnd()*1.5);s.stop(t+dur+.1)}
 function agogo(out,t,f,v){var g=env(out,t,.004,.14,v);osc("sine",f,t,.14,g);var g2=env(out,t,.004,.06,v*.4);osc("sine",f*2.4,t,.06,g2)}
 function guitar_n(out,t,f,v){ks(out,t,f,.5,v*3.2,.993,3000)}
 function guitar(out,t,f,v){return (OLD?guitar_o:guitar_n)(out,t,f,v)}
 function wave(out,t,k){var rise=3+rnd()*1,tot=rise+3+rnd()*1.2;
  function layer(type,f0,f1,f2,q,v,pk,fr){var src=ctx.createBufferSource();src.buffer=nb;src.loop=true;var f=ctx.createBiquadFilter();f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.linearRampToValueAtTime(f1,t+rise);f.frequency.linearRampToValueAtTime(f2,t+tot);var g=ctx.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v*k,t+rise*pk);g.gain.exponentialRampToValueAtTime(v*k*.7,t+rise);g.gain.exponentialRampToValueAtTime(.0001,t+tot);src.connect(f);f.connect(g);g.connect(out);src.start(t,rnd()*1.5);src.stop(t+tot+.1)}
  layer("lowpass",130,520,160,.4,.24,.8);
  layer("bandpass",320,800,300,.5,.07,.85);
  layer("bandpass",2200,1600,1000,.6,.04,1.0);
  var bk=t+rise+.3;var s2=ctx.createBufferSource();s2.buffer=nb;s2.loop=true;var f2=ctx.createBiquadFilter();f2.type="lowpass";f2.frequency.setValueAtTime(550,bk);f2.frequency.linearRampToValueAtTime(150,bk+3);var g2=ctx.createGain();g2.gain.setValueAtTime(.0001,bk);g2.gain.exponentialRampToValueAtTime(.08*k,bk+.9);g2.gain.exponentialRampToValueAtTime(.0001,bk+3.2);s2.connect(f2);f2.connect(g2);g2.connect(out);s2.start(bk,rnd()*1.5);s2.stop(bk+3.3)}
 /* Palo de lluvia: se genera una sola vez un sonido de ~6 s con miles de piedritas (arranca rápido y se apaga despacio) */var RSB=null;
function rsBuf(){if(RSB)return RSB;var sr=ctx.sampleRate,D=6.5,N=Math.floor(sr*D),b=ctx.createBuffer(2,N,sr);
 for(var c=0;c<2;c++){var d=b.getChannelData(c),G=2600;
  for(var g=0;g<G;g++){var u=rnd();var e=Math.min(1,u/.05)*Math.pow(1-u,1.6);if(rnd()>e)continue;
   var st=Math.floor(u*(N-sr*.02)),f=1800+rnd()*4200,dc=.0015+rnd()*.004,a=(.25+.75*rnd())*(.4+.6*e),w=2*Math.PI*f/sr,L=Math.floor(dc*sr*5),ph=rnd()*6.28;
   for(var k=0;k<L;k++)d[st+k]+=a*Math.sin(w*k+ph)*Math.exp(-k/(dc*sr))}
  /* suavizar: pasa-bajas y pasa-altas de un polo, más un "shhh" muy tenue */
  var lp=0,hp=0,px=0,al=1-Math.exp(-2*Math.PI*5200/sr),ah=Math.exp(-2*Math.PI*350/sr),mx=0;
  for(var k=0;k<N;k++){var u2=k/N,x=d[k]+(rnd()*2-1)*.05*Math.min(1,u2/.05)*Math.pow(1-u2,1.6);lp+=al*(x-lp);hp=ah*(hp+lp-px);px=lp;d[k]=hp;if(Math.abs(hp)>mx)mx=Math.abs(hp)}
  for(var k=0;k<N;k++)d[k]/=mx||1;
  var fo=Math.floor(sr*.4);for(var k=0;k<fo;k++)d[N-1-k]*=k/fo}
 return RSB=b}
function rstick(out,t,dur,v){var s=ctx.createBufferSource();s.buffer=rsBuf();s.playbackRate.value=.9+rnd()*.2;var g=ctx.createGain();g.gain.value=v;s.connect(g);g.connect(out);s.start(t)}
function noise(out,t,dur,v,fc,q,type,a){var s=ctx.createBufferSource();s.buffer=nb;var f=ctx.createBiquadFilter();f.type=type||"bandpass";f.frequency.value=fc;f.Q.value=q||1;var g=env(out,t,a||.004,dur,v);s.loop=true;s.connect(f);f.connect(g);s.start(t,rnd()*1.5);s.stop(t+dur+.1)}
 function tom(out,t,v,f0){var g=ctx.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.4);var o=ctx.createOscillator();o.type="sine";o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f0*.5,t+.28);o.connect(g);g.connect(out);o.start(t);o.stop(t+.45)}
 function bird(out,t,v){var f=2200+rnd()*1800,n=2+Math.floor(rnd()*3);for(var i=0;i<n;i++){var tt=t+i*.09,o=ctx.createOscillator(),g=env(out,tt,.01,.08,v);o.type="sine";o.frequency.setValueAtTime(f,tt);o.frequency.exponentialRampToValueAtTime(f*(rnd()<.5?1.35:.78),tt+.08);o.connect(g);o.start(tt);o.stop(tt+.1)}}
 function bubble(out,t,v,f){var o=ctx.createOscillator(),g=env(out,t,.01,.16,v);o.type="sine";o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.5,t+.14);o.connect(g);o.start(t);o.stop(t+.2)}
 function epiano(out,t,f,dur,v){var g=env(out,t,.004,dur,v);var tr=ctx.createGain();tr.gain.value=.8;var l=ctx.createOscillator(),lg=ctx.createGain();l.frequency.value=4.5;lg.gain.value=.2;l.connect(lg);lg.connect(tr.gain);l.start(t);l.stop(t+dur+.1);tr.connect(g);osc("sine",f,t,dur,tr);var g2=env(tr,t,.003,.5,.5);osc("sine",f*2,t,.5,g2);var g3=env(tr,t,.002,.08,.35);osc("sine",f*7,t,.08,g3)}
 function vibes(out,t,f,dur,v){var g=env(out,t,.004,1.8,v);var tr=ctx.createGain();tr.gain.value=.75;var l=ctx.createOscillator(),lg=ctx.createGain();l.frequency.value=5;lg.gain.value=.25;l.connect(lg);lg.connect(tr.gain);l.start(t);l.stop(t+2);tr.connect(g);osc("sine",f,t,1.8,tr);var g2=env(tr,t,.003,.6,.12);osc("sine",f*4,t,.6,g2)}
 function rainBed(out,t,dur,v,hp,lp,sw){var src=ctx.createBufferSource();src.buffer=nb;src.loop=true;var h=ctx.createBiquadFilter();h.type="highpass";h.frequency.value=hp;var l=ctx.createBiquadFilter();l.type="lowpass";l.frequency.value=lp;var g=ctx.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+2);g.gain.setValueAtTime(v,t+dur-2);g.gain.exponentialRampToValueAtTime(.0001,t+dur);src.connect(h);h.connect(l);if(sw){var m=ctx.createGain();m.gain.value=1;var o=ctx.createOscillator(),og=ctx.createGain();o.frequency.value=.13+rnd()*.05;og.gain.value=sw;o.connect(og);og.connect(m.gain);o.start(t);o.stop(t+dur+.1);l.connect(m);m.connect(g)}else l.connect(g);g.connect(out);src.start(t,rnd()*1.2);src.stop(t+dur+.1)}
 function violin(out,t,f,dur,v){var lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.value=2300;lp.Q.value=.8;var g=env(out,t,Math.min(.1,dur*.3),dur*1.05,v*.55);lp.connect(g);[-5,5].forEach(function(dt){var o=osc("sawtooth",f,t,dur*1.05,lp,dt);var l=ctx.createOscillator(),lg=ctx.createGain();l.frequency.value=5.4;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(9,t+.4);l.connect(lg);lg.connect(o.detune);l.start(t);l.stop(t+dur+.1)})}
 function bell(out,t,f,v){[[1,1],[2.76,.4],[5.4,.15]].forEach(function(p){var g=env(out,t,.005,2.6/p[0]+.4,v*p[1]);osc("sine",f*p[0],t,2.6/p[0]+.4,g)})}
 function flute_n(out,t,f,dur,v){var at=Math.min(.12,dur*.35),g=env(out,t,at,dur,v*1.1);[[1,1],[2,.22],[3,.07]].forEach(function(h){var o=ctx.createOscillator(),gg=ctx.createGain();gg.gain.value=h[1];o.type="sine";o.frequency.value=f*h[0];var l=ctx.createOscillator(),lg=ctx.createGain();l.frequency.value=5.2;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*h[0]*.01,t+.35);l.connect(lg);lg.connect(o.frequency);o.connect(gg);gg.connect(g);o.start(t);o.stop(t+dur+.05);l.start(t);l.stop(t+dur+.05)});var s=ctx.createBufferSource();s.buffer=nb;s.loop=true;var bp=ctx.createBiquadFilter();bp.type="bandpass";bp.frequency.value=Math.min(f*2,5000);bp.Q.value=1.5;var ng=env(out,t,at,dur,v*.22);s.connect(bp);bp.connect(ng);s.start(t,rnd()*1.5);s.stop(t+dur+.05)}
 function flute(out,t,f,dur,v){return (OLD?flute_o:flute_n)(out,t,f,dur,v)}
 function step(k,tr,n,t,sd){OLD=(k==="m");
  var out=TG[k],sc=SCL[tr.sc],ci=Math.floor(n/tr.len)%tr.ch.length,s=n%tr.len,ch=tr.ch[ci];
  var base=tr.root;
  if(s===0&&tr.pad)pad(out,t,tr.len*sd*1.08,ch.map(function(x){return base+x}),tr.pad.v,tr.pad.cut,tr.pad.slow);
  if(tr.jar){
   var root=base+ch[0],fifth=root+7;
   if(s===0||s===6)pluck(out,t,mtof(root-12),sd*2.4,.26,"sine");
   if(s===3||s===8||s===10)pluck(out,t,mtof(fifth-12),sd*1.6,.2,"sine");
   if([1,2,4,5,7,9,11].indexOf(s)>=0)ch.forEach(function(x,q){guitar(out,t+q*.016,mtof(base+12+x),.06)});
   var ph=JAR[ci%JAR.length];ph.forEach(function(nt){if(nt[0]===s&&rnd()>.06)brass(out,t,mtof(base+12+nt[1]),nt[2]*sd*.92,.11)});
   if(s===0||s===6)tom(out,t,.22,68);
   if([0,3,6,8,10].indexOf(s)>=0){tom(out,t,.08,190);noise(out,t,.07,.05,2200,.8,"bandpass")}
   noise(out,t,.06,s%3===0?.06:.035,6200,1.4,"bandpass");
  }
  if(tr.bass&&tr.bass.steps.indexOf(s)>=0)pluck(out,t,mtof(base+ch[0]-12),sd*3,tr.bass.v,"sine");
  if(tr.mal&&rnd()<tr.mal.p)mallet(out,t,mtof(base+12*tr.mal.oct+12+sc[Math.floor(rnd()*sc.length)]),tr.mal.v);
  if(tr.flute&&rnd()<tr.flute.p&&s%2===0)flute(out,t,mtof(base+12+sc[Math.floor(rnd()*sc.length)]),sd*3,tr.flute.v);
  if(tr.bell&&(tr.bell.gap?t>=(tr._nb||0):rnd()<tr.bell.p)){if(tr.bell.gap)tr._nb=t+tr.bell.gap[0]+rnd()*(tr.bell.gap[1]-tr.bell.gap[0]);bell(out,t,mtof(base+12+(rnd()<.5?12:0)+sc[Math.floor(rnd()*sc.length)]),tr.bell.v)}
  if(tr.birds&&rnd()<tr.birds)bird(out,t,.05);
  if(tr.bubbles&&rnd()<tr.bubbles)bubble(out,t,.09,200+rnd()*260);
  if(tr.waves&&t>=(tr._nw||0)){wave(k==="title"?TW:out,t,(.8+rnd()*.4)*(tr.wavev||1));tr._nw=t+9+rnd()*3}
  if(tr.burb&&rnd()<tr.burb)burb(out,t,.03);
  if(tr.drip&&rnd()<tr.drip)drip(out,t,.0525);
  if(tr.howl&&s===0)howl(out,t,sd*14,.08,250,520);
  if(tr.howl&&s===8)howl(out,t,sd*10,.05,180,350);
  if(tr.tune){var tp=n%tr.tune.len;tr.tune.notes.forEach(function(nt){if(nt[0]!==tp)return;var ff=mtof(base+12+nt[1]),dd=nt[2]*sd;if(tr.tune.voice==="flute")flute(out,t,ff,dd*.95,tr.tune.v);else if(tr.tune.voice==="vibes")vibes(out,t,ff,dd,tr.tune.v);else if(tr.tune.voice==="mallet")mallet(out,t,ff,tr.tune.v);else if(tr.tune.voice==="glock")mallet(out,t,ff*2,tr.tune.v*.7);else if(tr.tune.voice==="violin")violin(out,t,ff,dd*.95,tr.tune.v);else ks(out,t,ff,dd*1.4,tr.tune.v,.997,3800)})}
  if(tr.bossa){var bs=tr.bossa,rt=ch[0],fif=ch[0]+7,cn=ch.map(function(x){return base+(x<0?x+12:x)});
   if((bs.steps||[0,3,6,10,13]).indexOf(s)>=0)cn.forEach(function(m,q){if(bs.inst==="epiano")epiano(out,t+q*.012,mtof(m),sd*3.2,bs.v);else guitar(out,t+q*.018,mtof(m),bs.v)});
   if(s===0||s===8)ks(out,t,mtof(base-12+rt),sd*5,bs.b,.998,900);
   if(s===6||s===14)ks(out,t,mtof(base-12+fif),sd*4,bs.b*.8,.998,900)}
  if(tr.rstick&&s===0&&t-(me.rsT||-99)>tr.rstick.dur+2&&rnd()<tr.rstick.p){me.rsT=t;rstick(out,t,tr.rstick.dur,tr.rstick.v)}
  if(tr.rain){var rn=tr.rain;if(s===0){rainBed(out,t,tr.len*sd+3.2,rn.v,rn.hp,rn.lp,rn.sw);if(rn.low)rainBed(out,t,tr.len*sd+3.2,rn.low,60,rn.lowlp||500,0)}if(rn.drops&&rnd()<rn.drops)noise(out,t+rnd()*sd,.02+rnd()*.03,rn.dv||.03,2200+rnd()*3200,1.6,"bandpass",.002)}
  if(tr.perc)tr.perc.forEach(function(pr){var hit=pr.all||pr.st.indexOf(s)>=0;if(!hit)return;if(pr.k==="tom")tom(out,t,pr.v,pr.f);else if(pr.k==="tick")noise(out,t,.04,pr.v,pr.fc,1,"bandpass");else if(pr.k==="agogo")agogo(out,t,pr.st.indexOf(s)%2?650:520,pr.v);else if(pr.k==="shk")noise(out,t,.04,pr.v*(s%4===0?1.6:1),4200,.9,"bandpass")});
  if(tr.tom&&n%tr.tom.every===0)tom(out,t,tr.tom.v,tr.tom.f);
  if(tr.shk)noise(out,t,.05,tr.shk.v*(s%2?1:.6),5500,1.2,"bandpass");
 }
 me.act=act;me.setGains=function(g,tw){wanted.tw=tw==null?0:tw;TW.gain.setTargetAtTime(tw==null?0:tw,ctx.currentTime,.3);KEYS.forEach(function(k){wanted[k]=g[k]||0;TG[k].gain.setTargetAtTime(wanted[k],ctx.currentTime,.3)})};
 me.pump=function(limit){
  KEYS.forEach(function(k){
   var tr=TR[k];
   if(wanted[k]<=.01&&!(k==="title"&&wanted.tw>.01)){delete act[k];return}
   if(!act[k]){var pk=k==="title"?act.h:k==="h"?act.title:null;act[k]=pk?{n:pk.n,t:pk.t}:{n:0,t:Math.max(ctx.currentTime,0)+.05}}
   var a2=act[k],sd=60/tr.bpm/2;
   while(a2.t<limit){step(k,tr,a2.n,a2.t,sd);a2.t+=sd;a2.n++}
  });
 };
 me.fadeIn=function(v){me.master.gain.cancelScheduledValues(ctx.currentTime);me.master.gain.setTargetAtTime(v||1.3,ctx.currentTime,.4)};
 me.fadeOut=function(){me.master.gain.cancelScheduledValues(ctx.currentTime);me.master.gain.setTargetAtTime(0,ctx.currentTime,.25)};
}
window.__musEngine=Engine;window.__musTracks=TR;
/* ---- page wiring ---- */
var mus=document.getElementById("mus"),hero=document.querySelector(".hero");
if(!mus)return;
var ICONS=['<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6"/></svg>','<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/><path d="M14.5 9a4 4 0 0 1 0 6"/></svg>','<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg>','<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/><path d="M19.5 4a11 11 0 0 1 0 16"/></svg>'];
var VOL=[0,.1,.36,1.3];
var NAMES=['Music off · Música apagada','Music: low · Música: baja','Music: medium · Música: media','Music: high · Música: alta'];
var lv=3,on=true,ctx=null,eng=null,timer=null,lastMix={title:1};
/* Bajar la música mientras suena la pronunciación maya */window.cozuMusDuck=function(d){if(!on||!eng||!ctx||lv===0)return;var g=eng.master.gain,n=ctx.currentTime;g.cancelScheduledValues(n);g.setValueAtTime(g.value,n);g.setTargetAtTime(d?VOL[lv]*.15:VOL[lv],n,d?.12:.5)};
function clamp(x,a,b){return x<a?a:x>b?b:x}
var TWM=1,TPAD=0,THM=0,MYC=null,PIC=null;
function computeMix(){
 var seps=[].slice.call(document.querySelectorAll(".sep[data-k]")),vh=window.innerHeight,a=FADE_START*vh,b=FADE_END*vh;
 var w=seps.map(function(s){/* Todas las secciones menos Historia: la música empieza a subir con el separador a la mitad de la pantalla */var aa=s.getAttribute("data-k")!=="h"?.5*vh:a;return clamp((aa-s.getBoundingClientRect().top)/(aa-b),0,1)}),g={};
 g.title=1-(w.length?w[0]:0);var my=MYC;if(!my||!my.isConnected){my=document.querySelector('.grp[data-g="HMaya"]');MYC=my}
 if(seps.length&&my){var sy=window.pageYOffset||0,Y1=my.getBoundingClientRect().top+sy-.5*vh,Y0=seps[0].getBoundingClientRect().top+sy-.5*vh,pp=clamp(sy/Math.max(Y1,1),0,1),lv2=1-(w[1]||0);/* Marimba maya: 0% con "Época maya" al centro, 100% con el título de "Una isla de peregrinación" al centro */var pi=PIC;if(!pi||!pi.isConnected){pi=null;[].some.call(document.querySelectorAll(".card h2"),function(h){if(/pilgrimage island|isla de peregrinaci/i.test(h.textContent)){pi=h;return true}});PIC=pi}var Y2=pi?pi.getBoundingClientRect().top+sy-.5*vh:Y1+vh,mm=clamp((sy-Y1)/Math.max(Y2-Y1,1),0,1);TWM=1-pp;TPAD=pp*lv2;THM=mm*lv2}else{TWM=1-(w[0]||0);TPAD=.15;THM=0}
 seps.forEach(function(s,i){g[s.getAttribute("data-k")]=w[i]-(i+1<w.length?w[i+1]:0)});
 var o={};KEYS.forEach(function(k){o[k]=Math.max(0,g[k]||0)});
 return o;
}
var pend=false;
function update(){pend=false;
 if(!on||!eng)return;
 lastMix=computeMix();var gm={};for(var kk in lastMix)gm[kk]=lastMix[kk];gm.title=TPAD;gm.h=THM;eng.setGains(gm,TWM);if(typeof flashTrack==="function")flashTrack(lastMix);
}
function req(){if(!pend){pend=true;requestAnimationFrame(update)}}
function pump(){if(on&&eng&&ctx.state==="running")eng.pump(ctx.currentTime+1.3)}
var st=document.createElement("style");st.textContent=".musb.play svg path:not(:first-child){animation:musw 1.5s ease-in-out infinite}.musb.play svg path:nth-child(3){animation-delay:.2s}.musb.play svg path:nth-child(4){animation-delay:.4s}@keyframes musw{0%,100%{opacity:1}50%{opacity:.2}}@media (prefers-reduced-motion:reduce){.musb.play svg path{animation:none!important}}#musTag{position:fixed;right:66px;top:calc(19px + env(safe-area-inset-top,0px));z-index:799;background:#0b0620;border:1px solid var(--g);color:var(--g);font:600 12px/1.3 system-ui,sans-serif;padding:6px 11px;border-radius:999px;pointer-events:none;opacity:0;transform:translateX(8px);transition:opacity .45s,transform .45s;max-width:calc(100vw - 90px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-shadow:0 0 10px rgba(57,255,136,.3)}#musTag.show{opacity:1;transform:none}#musNote{position:fixed;left:50%;top:0;z-index:799;width:min(460px,calc(100vw - 16px));box-sizing:border-box;display:flex;align-items:flex-start;gap:10px;background:#0b0620;border:1.5px solid var(--g);border-top:0;color:#fff;font:600 13px/1.4 system-ui,sans-serif;padding:calc(12px + env(safe-area-inset-top,0px)) 14px 14px;border-radius:0 0 16px 16px;box-shadow:0 6px 24px rgba(0,0,0,.55),0 0 14px rgba(57,255,136,.3);transform:translate(-50%,-115%);transition:transform .45s cubic-bezier(.55,0,.8,.3),visibility 0s linear .45s;cursor:pointer;overflow:hidden;visibility:hidden}#musNote.show{transform:translate(-50%,0);visibility:visible;transition:transform .5s cubic-bezier(.2,.9,.3,1.2),visibility 0s}#musNote .mi{flex:none;width:30px;height:30px;border-radius:50%;background:var(--g);color:#120a2e;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:800}#musNote .mt{flex:1;min-width:0}#musNote .mt b{display:block;color:var(--g);font-size:14px;margin-bottom:2px}#musNote .mno{display:block;width:fit-content;margin-top:9px;padding:7px 14px;border-radius:999px;background:transparent;border:1.5px solid var(--g);color:var(--g);font:700 12px system-ui,sans-serif;cursor:pointer}#musNote .mb{position:absolute;left:0;bottom:0;height:3px;background:var(--g);width:100%;transform-origin:left}#musNote.show .mb{animation:musbar 10s linear forwards}@keyframes musbar{to{transform:scaleX(0)}}@media (max-width:520px){#musNote{padding-right:66px}}@media (prefers-reduced-motion:reduce){#musNote{transition:none}}";document.head.appendChild(st);
var tag=document.createElement("div");tag.id="musTag";document.body.appendChild(tag);var note=document.createElement("div");note.id="musNote";document.body.appendChild(note);var noteT=null;var tagT=null,noticeUp=false;
function isEs(){return (document.documentElement.lang||"en").slice(0,2)==="es"}
function showTag(txt,ms){tag.textContent=txt;tag.classList.add("show");clearTimeout(tagT);tagT=setTimeout(function(){tag.classList.remove("show");noticeUp=false},ms)}
function hideTag(){clearTimeout(tagT);tag.classList.remove("show");clearTimeout(noteT);note.classList.remove("show")}
function playUI(){mus.classList.toggle("play",lv>0&&!!ctx&&ctx.state==="running")}
var NOTE_K="cozu-nota-musica-no";/* Avisos que se pueden desactivar: el botón de la ventana de info los reactiva todos. Para uno nuevo, agrégalo a esta lista. */(window.COZU_AVISOS=window.COZU_AVISOS||[]).push({k:NOTE_K,show:function(){setTimeout(showNote,400)}});function noteOff(){try{return localStorage.getItem(NOTE_K)==="1"}catch(x){return false}}
function showNote(){clearTimeout(noteT);if(noteOff())return;if(window.COZU_NOV==="pending"||document.querySelector(".cmod.on")){noteT=setTimeout(showNote,500);return}var e=isEs();note.innerHTML='<div class="mh"><span class="mi">♪</span><b>'+(e?"Cada sección tiene su música":"Each section has its own music")+'</b></div><p class="mt">'+(e?"Te recomiendo dejarla encendida para una mejor experiencia. Hay 3 niveles de volumen (bajo, medio y alto) y empieza en alto. Cada toque al botón 🔊 cambia: apagado → bajo → medio → alto.":"Keeping it on is recommended for a better experience. There are 3 volume levels (low, medium and high) and it starts on high. Each tap on the 🔊 button switches: off → low → medium → high.")+'</p><div class="ma"><button type="button" class="mno">'+(e?"No volver a mostrar":"Don't show again")+'</button></div><span class="mb"></span>';
note.classList.remove("show");void note.offsetWidth;note.classList.add("show");noteT=setTimeout(function(){note.classList.remove("show")},10000);
// If a window (e.g. "What's new") opens over it, hide it and slide it in again once that window closes.
clearInterval(noteW);noteW=setInterval(function(){if(!note.classList.contains("show")){clearInterval(noteW);return}if(document.querySelector(".cmod.on")){clearInterval(noteW);note.classList.remove("show");showNote()}},400)}
var noteW=null;
note.setAttribute("role","status");note.addEventListener("click",function(ev){if(ev.target.closest&&ev.target.closest(".mno")){try{localStorage.setItem(NOTE_K,"1")}catch(x){}}clearTimeout(noteT);note.classList.remove("show")});
// Al iniciar: espera a que el script de novedades decida si abre su ventana (y a que se cierre) antes de mostrar la nota.
// El aviso ya no sale al abrir la guía: sale la primera vez que se toca 🔊 en cada visita (empieza en alto, así que ese toque la apaga).
var noteShown=false;
var lastLang=document.documentElement.lang;
if(window.MutationObserver)new MutationObserver(function(){var l=document.documentElement.lang;if(l!==lastLang){lastLang=l;if(note.classList.contains("show"))showNote()}}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
var lastDom="title";
function flashTrack(mix){
 var best="title",bv=-1;for(var k in mix){if(mix[k]>bv){bv=mix[k];best=k}}
 if(best==="h")best="title";if(bv<.6||best===lastDom)return;lastDom=best;
 var nm=best==="title"?"Intro CozuMellow":(CATS[best]?(isEs()?CATS[best][1]:CATS[best][0]):"");
 if(nm)showTag("♪ "+nm,5000)
}
function setUI(){playUI();mus.innerHTML=ICONS[lv];mus.classList.toggle("on",lv>0);mus.setAttribute("aria-pressed",lv>0?"true":"false");mus.title=NAMES[lv]}
function startAudio(){
 var A=window.AudioContext||window.webkitAudioContext;if(!A)return false;
 if(!ctx){/* "playback": búferes más grandes, sin cortes en Android */try{ctx=new A({latencyHint:"playback"})}catch(e){ctx=new A()}eng=new Engine(ctx,ctx.destination);ctx.onstatechange=function(){playUI()}}
 on=true;update();eng.fadeIn(VOL[lv]);pump();if(!timer)timer=setInterval(pump,110);
 try{var pr=ctx.resume();if(pr&&pr.then)pr.then(unhook,function(){});else unhook()}catch(e){}
 return true;
}
var GEV=["pointerdown","pointerup","mousedown","mouseup","touchstart","touchend","keydown","click","wheel","touchmove","scroll"];
function unhook(){if(ctx&&ctx.state==="running")GEV.forEach(function(n){window.removeEventListener(n,firstGesture,true)})}
function firstGesture(e){
 if(lv===0||(ctx&&ctx.state==="running"))return;
 if(e&&e.target&&e.target.nodeType===1&&mus.contains(e.target))return;
 startAudio();
}
GEV.forEach(function(n){window.addEventListener(n,firstGesture,{capture:true,passive:true})});
mus.addEventListener("click",function(){
 mus.classList.remove("hint");hideTag();
 if(lv>0&&(!ctx||ctx.state!=="running")){startAudio();setUI();if(!noteShown){noteShown=true;setTimeout(showNote,250)}return}
 lv=(lv+1)%4;
 if(lv===0){
  on=false;eng.fadeOut();clearInterval(timer);timer=null;
  setTimeout(function(){if(!on&&ctx)ctx.suspend()},900);
 }else if(!on){
  if(!startAudio()){lv=0}
 }else{eng.fadeIn(VOL[lv])}
 setUI();
 if(!noteShown){noteShown=true;setTimeout(showNote,250)}
});
var musHold=false;document.addEventListener("visibilitychange",function(){if(!ctx||!on||musHold)return;if(document.hidden)ctx.suspend();else{ctx.resume();update()}});
// La trivia (u otra pantalla con su propio sonido) pausa la música de la guía mientras está abierta.
window.cozuMusHold=function(h){musHold=!!h;if(!ctx||!on)return;if(h)ctx.suspend();else{ctx.resume();update()}};
window.addEventListener("scroll",req,{passive:true});window.addEventListener("resize",req);
var lst=document.getElementById("list");if(lst&&window.MutationObserver)new MutationObserver(req).observe(lst,{childList:true});
setUI();try{startAudio()}catch(e){}
})();

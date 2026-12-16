function crearClima({ L }) {
/* ---------- 🌊 Mar y clima ---------- */
/* Sol y luna calculados en el teléfono (fórmulas astronómicas tipo SunCalc), sin internet */
var AST=(function(){var PI=Math.PI,sin=Math.sin,cos=Math.cos,tan=Math.tan,asin=Math.asin,atan=Math.atan2,acos=Math.acos,rad=PI/180,dayMs=864e5,J1970=2440588,J2000=2451545,e=rad*23.4397,J0=.0009;
function toDays(d){return d.valueOf()/dayMs-.5+J1970-J2000}function fromJ(j){return new Date((j+.5-J1970)*dayMs)}
function ra(l,b){return atan(sin(l)*cos(e)-tan(b)*sin(e),cos(l))}function dec(l,b){return asin(sin(b)*cos(e)+cos(b)*sin(e)*sin(l))}
function alt(H,phi,d){return asin(sin(phi)*sin(d)+cos(phi)*cos(d)*cos(H))}function sid(d,lw){return rad*(280.16+360.9856235*d)-lw}
function refr(h){if(h<0)h=0;return .0002967/tan(h+.00312536/(h+.08901179))}
function sM(d){return rad*(357.5291+.98560028*d)}function eL(M){return M+rad*(1.9148*sin(M)+.02*sin(2*M)+.0003*sin(3*M))+rad*102.9372+PI}
function sunC(d){var L=eL(sM(d));return{dec:dec(L,0),ra:ra(L,0)}}
function sunTimes(date,lat,lng){var lw=rad*-lng,phi=rad*lat,d=toDays(date),n=Math.round(d-J0-lw/(2*PI)),ds=J0+lw/(2*PI)+n,M=sM(ds),L=eL(M),de=dec(L,0),Jn=J2000+ds+.0053*sin(M)-.0069*sin(2*L),w=acos((sin(-.833*rad)-sin(phi)*sin(de))/(cos(phi)*cos(de))),a=J0+(w+lw)/(2*PI)+n,Js=J2000+a+.0053*sin(M)-.0069*sin(2*L);return{rise:fromJ(Jn-(Js-Jn)),set:fromJ(Js),noon:fromJ(Jn)}}
function moonC(d){var L=rad*(218.316+13.176396*d),M=rad*(134.963+13.064993*d),F=rad*(93.272+13.22935*d),l=L+rad*6.289*sin(M),b=rad*5.128*sin(F);return{ra:ra(l,b),dec:dec(l,b),dist:385001-20905*cos(M)}}
function moonAlt(date,lat,lng){var lw=rad*-lng,phi=rad*lat,d=toDays(date),c=moonC(d),h=alt(sid(d,lw)-c.ra,phi,c.dec);return h+refr(h)}
function moonIll(date){var d=toDays(date),s=sunC(d),m=moonC(d),sd=149598000,ph=acos(sin(s.dec)*sin(m.dec)+cos(s.dec)*cos(m.dec)*cos(s.ra-m.ra)),inc=atan(sd*sin(ph),m.dist-sd*cos(ph)),an=atan(cos(s.dec)*sin(s.ra-m.ra),sin(s.dec)*cos(m.dec)-cos(s.dec)*sin(m.dec)*cos(s.ra-m.ra));return{f:(1+cos(inc))/2,p:.5+.5*inc*(an<0?-1:1)/PI}}
function moonTimes(t,lat,lng){var hc=.133*rad,H=function(h){return moonAlt(new Date(t.valueOf()+h*36e5),lat,lng)-hc},h0=H(0),rise,set;
 for(var i=1;i<=24;i+=2){var h1=H(i),h2=H(i+1),a=(h0+h2)/2-h1,b=(h2-h0)/2,xe=-b/(2*a),ye=(a*xe+b)*xe+h1,d=b*b-4*a*h1,roots=0,x1,x2;
  if(d>=0){var dx=Math.sqrt(d)/(Math.abs(a)*2);x1=xe-dx;x2=xe+dx;if(Math.abs(x1)<=1)roots++;if(Math.abs(x2)<=1)roots++;if(x1<-1)x1=x2}
  if(roots===1){if(h0<0)rise=i+x1;else set=i+x1}else if(roots===2){rise=i+(ye<0?x2:x1);set=i+(ye<0?x1:x2)}
  if(rise&&set)break;h0=h2}
 var f=function(h){return h!=null?new Date(t.valueOf()+h*36e5):null};return{rise:f(rise),set:f(set)}}
return{sun:sunTimes,moon:moonTimes,ill:moonIll}})();
function rWx(){
var h='<p class="nt">'+L("Horas aproximadas de hoy en Cozumel, calculadas en tu dispositivo.","Approximate times for today in Cozumel, calculated on your device.")+'</p><div class="wqg">';
/* Sol y luna */
try{var LAT=20.42,LNG=-86.92,now=new Date(),cz=new Date(now.valueOf()-5*36e5),day0=new Date(Date.UTC(cz.getUTCFullYear(),cz.getUTCMonth(),cz.getUTCDate(),5)),st=AST.sun(new Date(day0.valueOf()+12*36e5),LAT,LNG),
 hm=function(d){return d?new Intl.DateTimeFormat(L("es-MX","en-US"),{timeZone:"America/Cancun",hour:"2-digit",minute:"2-digit",hour12:L(false,true)}).format(d):"—"},
 hr=function(d){return (d.valueOf()-day0.valueOf())/36e5},sr=hr(st.rise),ss=hr(st.set),no=(sr+ss)/2,tn=hr(now),c0=Math.cos(2*Math.PI*(sr-no)/24),W=300,HY=62,A=46,
 yy=function(t){return HY-A*(Math.cos(2*Math.PI*(t-no)/24)-c0)/(1+Math.abs(c0))},pts=[];for(var q=0;q<=48;q++){var tq=q/2;pts.push((tq/24*W).toFixed(1)+","+yy(tq).toFixed(1))}
 var up=tn>sr&&tn<ss,dl=Math.round((ss-sr)*60),sx=(tn/24*W).toFixed(1),sy=yy(tn).toFixed(1);
 var sic=function(d){var c=d?"#39ff88":"#ffb31a";return '<svg viewBox="0 0 34 28" width="34" height="28" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 22a9 9 0 0 1 18 0z" fill="#ffd84a" stroke="none"/><path d="M1 24h22" stroke="#fff" stroke-width="2"/><path d="'+(d?'M29 22V7M24.5 11.5 29 7l4.5 4.5':'M29 6v15M24.5 16.5 29 21l4.5-4.5')+'" stroke="'+c+'" stroke-width="3"/></svg>'};
 h+='<div class="wqt full wqsun"><div class="wql">🌅 '+L("Sol","Sun")+'</div><svg class="wqarc" viewBox="0 0 300 124" preserveAspectRatio="none" aria-hidden="true"><rect x="0" y="0" width="300" height="'+HY+'" fill="rgba(255,255,255,.07)"/><line x1="0" y1="'+HY+'" x2="300" y2="'+HY+'" stroke="rgba(255,255,255,.25)"/><polyline points="'+pts.join(" ")+'" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="3"/>'+
  '<circle cx="'+sx+'" cy="'+sy+'" r="'+(up?9:6)+'" fill="'+(up?"#ffd84a":"#9aa6d6")+'"'+(up?' style="filter:drop-shadow(0 0 8px #ffd84a)"':"")+'/></svg>'+
  '<div class="wqst"><div>'+sic(1)+'<b>'+hm(st.rise)+'</b><small>'+L("Amanecer","Sunrise")+'</small></div><div>'+sic(0)+'<b>'+hm(st.set)+'</b><small>'+L("Atardecer","Sunset")+'</small></div></div><small class="wqs" style="text-align:center">'+L("Duración del día: ","Daylight: ")+Math.floor(dl/60)+" h "+(dl%60)+" min</small></div>";
 var il=AST.ill(now),pp=il.p,ff=il.f,mt=AST.moon(day0,LAT,LNG),
  nm=pp<.03||pp>.97?["Luna nueva","New moon"]:pp<.22?["Luna creciente","Waxing crescent"]:pp<.28?["Cuarto creciente","First quarter"]:pp<.47?["Gibosa creciente","Waxing gibbous"]:pp<.53?["Luna llena","Full moon"]:pp<.72?["Gibosa menguante","Waning gibbous"]:pp<.78?["Cuarto menguante","Last quarter"]:["Luna menguante","Waning crescent"];
 var r=40,cx=50,cy=50,right=pp<.5,rx=Math.abs(1-2*ff)*r,cres=ff<.5,s1=right?1:0,s2=right?(cres?0:1):(cres?1:0),
  lit=ff<.01?"":ff>.99?'<circle cx="50" cy="50" r="40" fill="url(#mlit)"/>':'<path d="M50 10 A40 40 0 0 '+s1+' 50 90 A'+rx.toFixed(2)+' 40 0 0 '+s2+' 50 10Z" fill="url(#mlit)"/>',
  moon='<svg class="wqmoon" viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="mlit" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#eef1f7"/><stop offset="1" stop-color="#9aa3b5"/></radialGradient><clipPath id="mclip"><circle cx="50" cy="50" r="40"/></clipPath></defs><circle cx="50" cy="50" r="40" fill="#34437a"/>'+lit+
   '<g clip-path="url(#mclip)" fill="#000" opacity=".12"><circle cx="38" cy="34" r="7"/><circle cx="62" cy="58" r="9"/><circle cx="44" cy="66" r="5"/><circle cx="66" cy="30" r="4"/><circle cx="30" cy="54" r="4"/></g></svg>',
  mic=function(d){var c=d?"#39ff88":"#ffb31a";return '<svg viewBox="0 0 34 28" width="34" height="28" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 5a7 7 0 1 0 7 10 6 6 0 0 1-7-10z" fill="#e6e9f2" stroke="none"/><path d="M1 24h22" stroke="#fff" stroke-width="2"/><path d="'+(d?'M29 22V7M24.5 11.5 29 7l4.5 4.5':'M29 6v15M24.5 16.5 29 21l4.5-4.5')+'" stroke="'+c+'" stroke-width="3"/></svg>'};
 h+='<div class="wqt full wqmo">'+moon+'<div><div class="wql">'+L(nm[0],nm[1])+' · '+Math.round(ff*100)+'%</div><div class="wqmt"><span>'+mic(1)+'<b>'+hm(mt.rise)+'</b><small>'+L("Sale","Rises")+'</small></span><span>'+mic(0)+'<b>'+hm(mt.set)+'</b><small>'+L("Se oculta","Sets")+'</small></span></div></div></div>'}catch(x){}
h+="</div>";
return h+'<div id="wxForecast" aria-live="polite">'+forecastLink()+'</div>'}
function forecastLink(){
 if(navigator.onLine===false)return '<p class="nt">'+L("Sin conexión. Cuando vuelvas a tener internet podrás consultar el pronóstico en Windfinder.","Offline. You can check the Windfinder forecast when you reconnect.")+'</p>';
 var url=L("https://es.windfinder.com/forecast/cozumel","https://www.windfinder.com/forecast/cozumel");
 return '<a class="jrb" href="'+url+'" target="_blank" rel="noopener noreferrer">'+L("Ver pronóstico en Windfinder ↗","View forecast on Windfinder ↗")+'</a>'+
 '<p class="nt">'+L("Consulta opcional en otra pestaña. El pronóstico de viento, olas y tiempo corresponde al aeropuerto de Cozumel. Las condiciones varían según la playa.","Optional forecast in a new tab. Wind, waves and weather are forecast for Cozumel airport. Conditions vary by beach.")+'</p>'
}
function updateForecastLink(){
 var block=document.getElementById("wxForecast");
 if(block)block.innerHTML=forecastLink()
}
window.addEventListener("online",updateForecastLink);
window.addEventListener("offline",updateForecastLink);

return { rWx };
}

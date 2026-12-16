function crearMoneda({ $, es, L, ls, get, fecha, activa }) {
/* ---------- 💱 Moneda ---------- */
var FXK="cozu-fx",fxc="USD",CJK="cozu-cambio",CJU="https://raw.githubusercontent.com/CozuMellow/cozumel-cambio/main/cambio.json";
function fxRates(){return ls(FXK)}
// Casa de cambio (Divisas San Jorge, sucursal de Cozumel): "compra" = pesos que te dan por cada dólar.
function fxCasa(c){var j=ls(CJK),d=j&&j.divisas&&j.divisas[c];if(!d||!(d.compra>0))return 0;
// Si el dato de la casa de cambio tiene más de 4 días, ya no se usa (queda el bancario).
var f=Date.parse(String(j.actualizado||"").replace(" ","T").replace(/^(\d{4}-\d\d-\d\dT\d\d:\d\d)$/, "$1:00-05:00"));return f&&Date.now()-f<4*864e5?d.compra:0}
function fxCasaLoad(cb){var j=ls(CJK);if(j&&j.t&&Date.now()-j.t<3600e3)return;
get(CJU+"?t="+Math.floor(Date.now()/36e5),function(n){if(n&&n.divisas&&n.divisas.USD){n.t=Date.now();ls(CJK,n);cb()}})}
function fxCasaFecha(){var j=ls(CJK),f=j&&j.actualizado;if(!f)return "";var m=f.match(/^(\d{4})-(\d\d)-(\d\d)\s+(\d\d:\d\d)/);if(!m)return f;
try{return new Date(+m[1],m[2]-1,+m[3]).toLocaleDateString(es()?"es-MX":"en-US",{day:"numeric",month:"short"})+" "+m[4]}catch(e){return f}}
function fxLoad(cb){get("https://api.frankfurter.app/latest?from=MXN&to=USD,EUR,CAD",function(j){if(j&&j.rates&&j.rates.USD){var r={};for(var k in j.rates)r[k]=1/j.rates[k];ls(FXK,{t:Date.now(),r:r,d:j.date});cb(true)}else alt()},alt);
function alt(){get("https://open.er-api.com/v6/latest/MXN",function(j){if(j&&j.rates&&j.rates.USD){ls(FXK,{alt:true,t:Date.now(),r:{USD:1/j.rates.USD,EUR:1/j.rates.EUR,CAD:1/j.rates.CAD}});cb(true)}else cb(false)},function(){cb(false)})}}
function rFx(){var h='<h4 class="fxh">'+L("Convertidor","Converter")+'<span id="fxhr"></span></h4>'+
'<div class="fx"><input id="fxa" type="number" inputmode="decimal" value="20" aria-label="amount"><select id="fxc"><option>USD</option><option>EUR</option><option>CAD</option></select></div>'+
'<div class="fx"><input id="fxm" type="number" inputmode="decimal" aria-label="MXN"><b style="padding:0 10px">MXN</b></div>'+
'<div class="chips" id="fxch"></div>'+
"<h4>"+L("Calculadora de propinas","Tip calculator")+'</h4><div class="fx"><input id="tpa" type="number" inputmode="decimal" placeholder="'+L("Total de la cuenta","Bill total")+'" aria-label="bill"><select id="tpcur"><option>USD</option><option>EUR</option><option>CAD</option><option>MXN</option></select></div>'+
'<div class="tpg" id="tpg">'+[[10,"Buen servicio ☺️","Good service ☺️"],[15,"¡Excelente servicio! 😍","Excellent service! 😍"],[20,"¡Espectacular servicio! 🤩","Spectacular service! 🤩"]].map(function(x){return '<button type="button" data-p="'+x[0]+'"'+(x[0]===15?' class="on"':'')+'><b>'+x[0]+'%</b><small>'+L(x[1],x[2])+"</small></button>"}).join("")+'</div><div class="tpr" id="tpr"></div>'+
'<div class="fxr" id="fxs"></div>'+
'<p class="wr">💡 '+L("Tiendas, taxis y restaurantes usan su propio tipo de cambio (parecido al de casa de cambio o más bajo). Pagar en pesos casi siempre sale mejor. Retira de cajeros de bancos y elige «sin conversión».","Shops, taxis and restaurants use their own exchange rate (similar to the exchange-house rate or lower). Paying in pesos almost always works out better. Use bank ATMs and choose «without conversion».")+"</p>";h+='<p class="wr">🪙 '+L("En la calle se redondean los centavos del tipo de cambio: hasta 50 centavos baja (18.50 → 18) y desde 60 sube (18.60 → 19). El convertidor ya lo hace así.","On the street, the cents in the exchange rate are rounded: up to 50 cents goes down (18.50 → 18), and 60 cents or more goes up (18.60 → 19). The converter already does this.")+"</p>";
return h}
// Tipo de cambio de respaldo (casa de cambio, compra) por si no hay internet ni datos guardados. Actualízalo de vez en cuando.
var FX_RESPALDO={USD:18.2,EUR:21.7,CAD:13.4,f:["3 dic 2026","Dec 3, 2026"]};
// Redondeo de la calle: hasta .50 baja, desde .60 sube (entre .51 y .59 también baja).
function fxRedondea(r){var e=Math.floor(r),f=Math.round((r-e)*100);return f>=60?e+1:e}
function fxAfter(){var a=$("fxa"),mx=$("fxm"),sel=$("fxc");sel.value=fxc;
function bank(){var r=fxRates();return r&&r.r&&r.r[sel.value]}
function raw(){return fxCasa(sel.value)||bank()||FX_RESPALDO[sel.value]}
function rate(){var r=raw();return r?fxRedondea(r):0}
function st(){var r=fxRates(),c=fxCasa(sel.value),b=bank(),h="";
var rr=rate();if(rr)h+='<div class="fxt">'+L("Tipos de cambio","Exchange rates")+'</div><div class="on"><span>💵 '+L("En la calle (redondeado)","On the street (rounded)")+'</span><b>1 '+sel.value+" = "+rr+" MXN</b></div>";
if(c)h+='<div><span>🏪 '+L("Casa de cambio","Exchange house")+' <small>(San Jorge Cozumel · '+fxCasaFecha()+')</small></span><b>1 '+sel.value+" = "+c.toFixed(2)+" MXN</b></div>";
if(b&&Date.now()-r.t>864e5)h+='<p class="wr">'+L("Tipo bancario guardado hace más de 24 horas. Confirma la tasa antes de cambiar dinero.","Bank rate saved over 24 hours ago. Check the rate before exchanging money.")+'</p>';
if(b)h+='<div><span>🏦 '+L("Bancario / de mercado","Bank / market rate")+' <small>('+fecha(r.t)+')</small></span><b>1 '+sel.value+" = "+b.toFixed(2)+" MXN</b></div>";
if(b&&r.alt)h+='<p class="nt"><a style="color:inherit" href="https://www.exchangerate-api.com/" target="_blank" rel="noopener">Rates by ExchangeRate-API</a></p>';
if(!c&&!b&&FX_RESPALDO[sel.value])h+='<div><span>🗂️ '+L("Último dato guardado","Last saved rate")+' <small>(San Jorge Cozumel · '+FX_RESPALDO.f[es()?0:1]+')</small></span><b>1 '+sel.value+" = "+FX_RESPALDO[sel.value].toFixed(2)+" MXN</b></div>";
var hr=$("fxhr");if(hr)hr.textContent=rr?"💵 1 "+sel.value+" = "+rr+" MXN":"";
$("fxs").innerHTML=h||'<p class="nt">'+L("Conéctate a internet para obtener el tipo de cambio.","Connect to the internet to get the exchange rate.")+"</p>"}
function fwd(){var r=rate();mx.value=r&&a.value!==""?(a.value*r).toFixed(2):""}
function back(){var r=rate();a.value=r&&mx.value!==""?(mx.value/r).toFixed(2):""}
a.oninput=function(){fwd();chipOn()};mx.oninput=function(){back();chipOn()};sel.onchange=function(){fxc=sel.value;FP?back():fwd();st();chips();tip()};
var tpp=15,ta=$("tpa"),tc=$("tpcur");tc.value=window.__tpc||"USD";function mxn(v){return "$"+v.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}
function rateOf(c){var r=fxCasa(c);if(!r){var x=fxRates();r=x&&x.r&&x.r[c]}r=r||FX_RESPALDO[c];return r?fxRedondea(r):0}
function tip(){var v=parseFloat(ta.value),o=$("tpr"),c=tc.value;if(!(v>0)){o.innerHTML='<span class="nt">'+L("Escribe el total de la cuenta.","Type the bill total.")+"</span>";return}
var t=v*tpp/100,h="<div><span>"+L("Propina","Tip")+" ("+tpp+"%)</span><b>"+mxn(t)+" "+c+"</b></div><div class=\"on\"><span>"+L("Total a pagar","Total to pay")+"</span><b>"+mxn(v+t)+" "+c+"</b></div>";
var oc=c==="MXN"?"USD":"MXN",r=c==="MXN"?1/rateOf("USD"):rateOf(c);if(r&&isFinite(r))h+='<div><span>≈ '+L("Total en ","Total in ")+oc+'<small style="display:block;opacity:.7">'+L("propina ","tip ")+mxn(t*r)+'</small></span><b>'+mxn((v+t)*r)+" "+oc+"</b></div>";o.innerHTML=h}
ta.oninput=tip;tc.onchange=function(){window.__tpc=tc.value;tip()};$("tpg").onclick=function(e){var b=e.target.closest&&e.target.closest("button");if(!b)return;tpp=+b.dataset.p;[].forEach.call(this.children,function(x){x.classList.toggle("on",x===b)});tip()};tip();
var FP=window.__fxp;
function chips(){$("fxch").classList.toggle("fxp",!!FP);if(FP){$("fxch").innerHTML='<div class="fxpt">'+L("Precios de la ficha (en pesos)","Prices on the card (in pesos)")+"</div>"+FP.map(function(x){return '<button type="button" data-m="'+x.v+'">'+x.l+" · $"+x.v+" MXN</button>"}).join("");chipOn();return}
$("fxch").innerHTML=[5,10,20,50,100].map(function(v){return '<button type="button" data-v="'+v+'">'+v+" "+sel.value+"</button>"}).join("");chipOn()}
function chipOn(){[].forEach.call($("fxch").querySelectorAll("button"),function(b){b.classList.toggle("on",b.dataset.m?mx.value!==""&&+b.dataset.m===+mx.value:a.value!==""&&+b.dataset.v===+a.value)})}
$("fxch").onclick=function(e){var t=e.target.closest&&e.target.closest("button");if(!t)return;if(t.dataset.m){mx.value=t.dataset.m;back();chipOn()}else if(t.dataset.v){a.value=t.dataset.v;fwd();chipOn()}};
if(FP){var f0=FP.filter(function(x){return /extranjer|foreign/i.test(x.l)})[0]||FP[0];mx.value=f0.v;back()}
chips();if(!FP)fwd();st();var r=fxRates();if(!r||Date.now()-r.t>3*3600e3)fxLoad(function(ok){if(ok&&activa("fx")){FP?back():fwd();st();tip()}});
fxCasaLoad(function(){if(activa("fx")){FP?back():fwd();st();tip()}})}

return { rFx,fxAfter };
}

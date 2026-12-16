function crearPlanificador({ $, L, ls, activa }) {
/* ---------- 🧩 Arma tu tour ---------- */
var ATK="cozu-armatour";
var ATS=[["ct","🛍️","Centro y artesanías","Downtown and crafts",45],["sg","🗿","Ruinas mayas de San Gervasio","San Gervasio Mayan ruins",90],["jd","💎","Cenote Jade","Jade Cenote",60],["pm","🌽","Pueblo del Maíz","Pueblo del Maíz",90],["rb","🦇","Cuevas y ruinas mayas","Caves and Mayan ruins",60],["ps","🐢","Faro Punta Sur","Punta Sur Lighthouse",90],["cm","🌮","Comida mexicana frente al mar","Mexican lunch by the sea",60],["tq","🥃","Cata de tequila en granja familiar","Tequila tasting at a family farm",45],["th","🥃","Cata de tequila en hacienda mexicana","Tequila tasting at a Mexican hacienda",45],["co","👩‍🍳","Clase de cocina (Mercado Municipal)","Cooking class (Municipal Market)",240],["sn","🤿","Esnórquel en playa","Beach snorkeling",60],["bp","🏖️","Tiempo libre en club de playa","Free time at a beach club",60]];
// Foto de cada actividad, tomada de las fichas de la guía: id → [clave de PHOTOS, número de foto]. Sin foto, se usa el emoji.
var ATF={pm:["Pueblo del Maíz",0],rb:["Rancho Buenavista",0],ps:["Punta Sur",0],jd:["Jade Cenote (Chempita)",0],sn:["Money Bar Beach Club",0],sg:["San Gervasio",0],bp:["Money Bar Beach Club",1],ct:["Benito Juárez Park",0]};
// Fotos propias de Arma tu tour (no están en las fichas).
var ATI={"th":"img/actividad-th.webp","cm":"img/actividad-cm.webp","co":"img/actividad-co.webp","tq":"img/actividad-tq.webp",};
function atPh(id){if(ATI[id])return ATI[id];var f=ATF[id],a=f&&typeof PHOTOS!=="undefined"&&PHOTOS[f[0]];if(!a)return "";a=typeof a[0]==="string"?[a]:a;return (a[f[1]]||a[0])[0]}
function atIc(x,cl){var u=atPh(x[0]);return u?'<span class="'+cl+' aph"><img src="'+u+'" alt="" loading="lazy" decoding="async"></span>':'<span class="'+cl+'">'+x[1]+"</span>"}
// Ventana de cada actividad: descripción [es, en].
var ATD={ps:["Parque ecológico en la punta sur de la isla. Sube al faro Celarain para ver el mar desde arriba, busca cocodrilos y aves en la laguna Colombia y relájate en playas casi vírgenes. También verás El Caracol, una pequeña construcción maya.","An ecological park at the island's southern tip. Climb the Celarain lighthouse for a view of the sea, look for crocodiles and birds in the Colombia lagoon and relax on almost untouched beaches. You'll also see El Caracol, a small Mayan structure."],
jd:["Un cenote dentro de una caverna, en medio de la selva. Nadas en agua dulce, fresca y cristalina entre formaciones de roca: una experiencia muy distinta al mar.","A cenote inside a cavern, in the middle of the jungle. You swim in cool, crystal-clear fresh water among rock formations: a very different experience from the sea."],
sn:["Esnórquel desde la playa en la costa oeste, donde el mar suele estar tranquilo y claro. A pocos metros de la orilla ya hay arrecife y peces de colores.","Snorkeling from the beach on the west coast, where the sea is usually calm and clear. Just a few meters from shore there's reef and colorful fish."],
sg:["El sitio maya más importante de Cozumel, en el centro de la isla. Fue un centro de peregrinación dedicado a Ixchel, diosa de la luna y la fertilidad. Caminas entre templos y antiguos caminos mayas (sacbés), rodeado de selva e iguanas.","Cozumel's most important Mayan site, in the middle of the island. It was a pilgrimage center dedicated to Ixchel, goddess of the moon and fertility. You walk among temples and ancient Mayan roads (sacbés), surrounded by jungle and iguanas."],
tq:["Visita a una granja familiar para probar distintos tequilas y aprender cómo se hace y la diferencia entre blanco, reposado y añejo. Un rato tranquilo y divertido.","A visit to a family farm to taste different tequilas and learn how it's made and the difference between blanco, reposado and añejo. A relaxed, fun stop."],
cm:["Comida en un restaurante frente al mar: pescado fresco, ceviche, tacos y otros platillos mexicanos, con los pies casi en la arena.","Lunch at a restaurant by the sea: fresh fish, ceviche, tacos and other Mexican dishes, with your feet almost in the sand."],
bp:["Tiempo libre en un club de playa para nadar, tomar el sol o descansar en un camastro con una bebida.","Free time at a beach club to swim, sunbathe or relax on a lounge chair with a drink."],
th:["Cata en una hacienda de estilo mexicano: pruebas distintos tequilas, desde el blanco hasta el añejo, y licores de sabores, mientras aprendes cómo se hace el tequila y qué los distingue.","A tasting at a Mexican-style hacienda: you try different tequilas, from blanco to añejo, plus flavored liqueurs, while you learn how tequila is made and what sets each one apart."],
pm:["Parque que recrea un pueblo maya: mueles maíz en metate, haces tortillas, ves cómo se sacaba el chicle, pruebas cacao y miel, y terminas con música, danza y una ceremonia frente a un templo de Ixchel.","A park that recreates a Maya village: you grind corn on a metate, make tortillas, see how chicle was tapped, taste cacao and honey, and finish with music, dance and a ceremony at a temple to Ix Chel."],
rb:["Recorrido por un rancho familiar en el lado este de la isla, con ruinas mayas y una cueva de roca caliza que los mayas usaban para rituales a la diosa Ixchel. En el camino verás estatuas encontradas en el mismo rancho.","A visit to a family ranch on the east side of the island, with Maya ruins and a limestone cave that the Maya used for rituals to the goddess Ix Chel. Along the path you'll see statues found on the ranch itself."],
ct:["Paseo por el centro de San Miguel: la plaza principal, el malecón y tiendas de artesanías mexicanas para llevarte un recuerdo.","A stroll through downtown San Miguel: the main square, the seafront and Mexican craft shops to take home a souvenir."],
co:["Clase de cocina tradicional mexicana que empieza en el Mercado Municipal, donde conoces los ingredientes locales. Después cocinas y disfrutas lo que preparaste.","A traditional Mexican cooking class that starts at the Municipal Market, where you get to know local ingredients. Then you cook and enjoy what you made."]};
var ATMAX=300; // duración máxima del tour: 5 h, con el manejo incluido
function atDur(x){return x[5]||(x[4]>=60?atH(x[4]):x[4]+" min")}
function atAct(a){var t=0;a.s.forEach(function(id){ATS.forEach(function(x){if(x[0]===id)t+=x[4]})});return t}
// Barra de tiempo: actividades + 20 min de manejo por parada. extra = minutos de una actividad que aún no eliges (vista previa).
function atBar(a,extra){var m=atMin(a),x=extra?extra+20:0,tot=m+x,pc=function(v){return Math.min(100,v/ATMAX*100)},cl=tot>ATMAX?"over":tot>ATMAX-60?"near":"";
var h='<div class="atbr '+cl+'"><div class="atbt"><b>⏱️ '+(tot?"≈ "+atH(tot):"0 h")+" "+L("de","of")+" 5 h</b><small>"+(a.s.length||x?L("incluye ≈ ","includes ≈ ")+atH(tot-atAct(a)-(extra||0))+L(" de manejo"," of driving"):L("Elige tus paradas","Pick your stops"))+"</small></div>";
h+='<div class="atbg"><i style="width:'+pc(m)+'%"></i>'+(x?'<i class="pv" style="width:'+Math.max(0,pc(tot)-pc(m))+'%"></i>':"")+"</div>";
if(tot>ATMAX)h+='<small class="atbw">⚠️ '+L("Te pasas de las 5 h. Quita alguna parada o pregúntame.","That's over 5 h. Remove a stop or ask me.")+"</small>";
return h+"</div>"}
function atBarUpd(){var e=$("atbar");if(e)e.innerHTML=atBar(atSt())}
function atPop(id){var x=null;ATS.forEach(function(y){if(y[0]===id)x=y});if(!x)return;var a=atSt(),on=a.s.indexOf(id)>=0;
var d=document.getElementById("atpop");if(!d){d=document.createElement("div");d.id="atpop";document.body.appendChild(d)}
d.innerHTML='<div class="apb" role="dialog" aria-modal="true">'+atIc(x,"api").replace(/^<span/,"<div").replace(/<\/span>$/,"</div>")+'<h3>'+L(x[2],x[3])+'</h3><div class="apd">⏱️ ≈ '+atDur(x)+'</div><p>'+L((ATD[id]||["",""])[0],(ATD[id]||["",""])[1])+'</p>'+atBar(a,on?0:x[4])+
'<button type="button" class="apy'+(on?" off":"")+'">'+(on?"✕ "+L("Quitar del tour","Remove from tour"):"✓ "+L("Agregar a mi tour","Add to my tour"))+'</button><button type="button" class="apn">‹ '+L("Volver a las actividades","Back to activities")+"</button></div>";
d.classList.add("on");
function cierra(){d.classList.remove("on")}
d.onclick=function(ev){if(ev.target===d||ev.target.closest(".apn")){cierra();return}if(ev.target.closest(".apy")){atSave(function(b){var i=b.s.indexOf(id);if(i>=0)b.s.splice(i,1);else b.s.push(id)});
var t=document.querySelector('.ats[data-s="'+id+'"]');if(t)t.classList.toggle("on",!on);atUpd();cierra()}}}
// Mínimo 2 personas: para una sola, que me escriban directo.
function atSolo(){var d=document.getElementById("atpop");if(!d){d=document.createElement("div");d.id="atpop";document.body.appendChild(d)}
var wn=typeof WA_NUM!=="undefined"?WA_NUM:"529871190311",ml=typeof MAIL!=="undefined"?MAIL:"cozumellowtours@gmail.com",wo=typeof WA_ON==="undefined"||WA_ON,
msg=L("Hola Fernando, quisiera un tour en Cozumel para una sola persona.","Hi Fernando, I'd like a Cozumel tour for just one person.");
var iw=typeof CIC_WA!=="undefined"?CIC_WA:"💬",im=typeof CIC_ML!=="undefined"?CIC_ML:"✉️";
d.innerHTML='<div class="apb" role="dialog" aria-modal="true"><div class="api">👥</div><h3>'+L("El mínimo es de 2 personas","The minimum is 2 people")+'</h3><p style="text-align:center">'+L("Si quieres un tour para una sola persona, escríbeme directamente y con gusto te atendemos.","If you'd like a tour for just one person, contact me directly and we'll gladly help you.")+'</p>'+
'<div class="vid ct" style="margin-top:4px">'+(wo?'<a href="https://wa.me/'+wn+'?text='+encodeURIComponent(msg)+'" target="_blank" rel="noopener"><span class="ic">'+iw+'</span><span>WhatsApp</span></a><span class="ctm">+52 987 119 0311</span>':"")+
'<a href="mailto:'+ml+'?subject='+encodeURIComponent(L("Tour para una persona","Tour for one person"))+'&body='+encodeURIComponent(msg)+'"><span class="ic">'+im+'</span><span>'+L("Escríbeme por correo","Email me")+'</span></a><span class="ctm">'+ml+'</span></div>'+
'<button type="button" class="apn apc" style="margin-top:14px">‹ '+L("Volver","Back")+"</button></div>";
d.classList.add("on");d.onclick=function(ev){if(ev.target===d||ev.target.closest(".apc"))d.classList.remove("on")}}
var ATV=[["jeep","🚙","Jeep","Jeep","img/jeep.webp"],["buggy","🏎️","Buggy","Buggy","img/buggy.webp"]];
var ATP=[["cru","🚢","Crucero","Cruise ship"],["fer","⛴️","Ferry","Ferry"],["hot","🏨","Hotel o dirección","Hotel or address"]];
var atDraft;
function atSt(){var a=atDraft||ls(ATK)||{},ad=a.a>0?a.a:2,ni=a.n>0?a.n:0;if(ad+ni<2)ad=2;return {s:a.s||[],d:a.d||"",a:ad,n:ni,v:a.v==="buggy"?"buggy":"jeep",p:a.p||"cru",sh:a.sh||"",ht:a.ht||"",no:a.no||""}}
function atHoy(){return new Date(Date.now()-5*3600e3).toISOString().slice(0,10)}
function atShips(d){return window.guideShipsOn(d).filter(function(x){return x[5]!=="c"})}
function atHm(t){return /^(?:[01]\d|2[0-3])[0-5]\d$/.test(t||"")?+t.slice(0,2)*60+ +t.slice(2):null}
function atHs(m){return ("0"+Math.floor(m/60)).slice(-2)+":"+("0"+m%60).slice(-2)}
function atMin(a){var t=0;a.s.forEach(function(id){ATS.forEach(function(x){if(x[0]===id)t+=x[4]})});return a.s.length?t+20*a.s.length:0}
function atH(m){var h=Math.floor(m/60),r=m%60;return (h?h+" h":"")+(h&&r?" ":"")+(r||!h?r+" min":"")}
function atShip(a){var l=atShips(a.d);for(var i=0;i<l.length;i++)if(l[i][0]===a.sh)return l[i];return null}
function atSeg(list,cur,cl){return '<div class="atsg">'+list.map(function(x){return '<button type="button" class="'+cl+(x[0]===cur?" on":"")+'" data-v="'+x[0]+'">'+(x[4]?'<img class="atvi" src="'+x[4]+'" alt="">':x[1]+" ")+L(x[2],x[3])+"</button>"}).join("")+"</div>"}
function atNum(id,lab,v,min){return '<div class="atn"><span>'+lab+'</span><button type="button" data-n="'+id+'" data-d="-1" aria-label="−"'+(v<=min?" disabled":"")+'>−</button><b>'+v+'</b><button type="button" data-n="'+id+'" data-d="1" aria-label="+">+</button></div>'}
function rArm(){var a=atSt(),h='<p class="nt" style="margin:0 0 4px;opacity:.85">'+L("Elige lo que quieras ver y mándame tu tour por WhatsApp. Te respondo con el precio y la disponibilidad.","Pick what you'd like to see and send me your tour on WhatsApp. I'll reply with the price and availability.")+"</p>";
h+="<h4>1 · "+L("¿Cuándo y cuántos?","When and how many?")+'</h4><label class="atl">📅 '+L("Fecha","Date")+'<input id="atd" type="date" min="'+atHoy()+'" value="'+a.d+'"></label>'+atNum("a",L("Adultos","Adults"),a.a,1)+atNum("n",L("Niños","Children"),a.n,0);
h+="<h4>2 · "+L("Elige tus paradas","Pick your stops")+'</h4><div class="atin">🚗 '+L("Calculamos unos 20 minutos de traslado por parada.","We estimate about 20 minutes of driving per stop.")+'<br>🗣️ '+L("Los tours en jeep y en buggy incluyen guía que habla inglés y español.","Jeep and buggy tours include a guide who speaks English and Spanish.")+'<br>⏱️ '+L("La duración total del tour es de 5 horas, con el manejo incluido.","The whole tour lasts 5 hours, driving included.")+'</div><div class="atsk" id="atbar">'+atBar(a)+'</div><div class="atg">'+ATS.map(function(x){return '<button type="button" class="ats'+(a.s.indexOf(x[0])>=0?" on":"")+'" data-s="'+x[0]+'">'+atIc(x,"ati")+"<span>"+L(x[2],x[3])+"<small>≈ "+atDur(x)+"</small></span></button>"}).join("")+"</div>";
h+="<h4>3 · "+L("Vehículo","Vehicle")+"</h4>"+atSeg(ATV,a.v,"atv");
h+="<h4>4 · "+L("¿Dónde te recojo?","Where do I pick you up?")+"</h4>"+atSeg(ATP,a.p,"atp");
if(a.p==="cru"){var l=a.d?atShips(a.d):[];if(l.length){h+='<select id="atsh" class="atx"><option value="">'+L("Elige tu barco","Choose your ship")+"</option>"+l.map(function(x){return '<option'+(x[0]===a.sh?" selected":"")+">"+x[0]+"</option>"}).join("")+"</select>"}
else h+='<p class="nt">'+(a.d?L("No tengo cruceros registrados para esa fecha. Escribe el nombre de tu barco en las notas.","I have no cruise ships listed for that date. Write your ship's name in the notes."):L("Elige la fecha para ver los barcos de ese día.","Choose the date to see that day's ships."))+"</p>"}
else if(a.p==="hot")h+='<input id="atht" maxlength="120" class="atx" type="text" placeholder="'+L("Nombre del hotel o dirección","Hotel name or address")+'" value="'+a.ht.replace(/&/g,"&amp;").replace(/"/g,"&quot;")+'">';
else h+='<p class="nt">'+L("Te espero a la salida del muelle de los ferris, en el centro.","I'll meet you as you leave the downtown ferry pier.")+"</p>";
h+="<h4>"+L("Notas (opcional)","Notes (optional)")+'</h4><textarea id="atno" maxlength="500" class="atx" rows="2" placeholder="'+L("Edades de los niños, algo especial que quieras ver…","Children's ages, anything special you'd like to see…")+'">'+a.no.replace(/&/g,"&amp;").replace(/</g,"&lt;")+"</textarea>";
h+='<div class="atr" id="atr" aria-live="polite"></div><p class="nt">'+L("Revisa el mensaje antes de enviarlo. La reserva queda pendiente de confirmación.","Review the message before sending. Your booking still needs confirmation.")+'</p><a class="jrb" id="atw" target="_blank" rel="noopener">💬 '+L("Cotizar por WhatsApp","Get a quote via WhatsApp")+'</a><a class="jrb jr2" id="atm">✉️ '+L("Cotizar por correo","Get a quote by email")+"</a>";
h+='<p class="nt">'+L("Los tiempos son aproximados e incluyen los traslados. Los niños siempre van con un adulto; quien maneje debe ser mayor de edad y traer su licencia.","Times are approximate and include driving. Children always ride with an adult; drivers must be adults with a valid license.")+"</p>";return h}
function atMsg(a){var t=function(l,id){for(var i=0;i<l.length;i++)if(l[i][0]===id)return L(l[i][2],l[i][3]);return ""},m=atMin(a),sh=atShip(a),r=[];
r.push(L("Hola Fernando, ¿me puedes confirmar precio y disponibilidad para este tour en Cozumel?","Hi Fernando, could you check the price and availability for this Cozumel tour?"));
r.push("📅 "+L("Fecha: ","Date: ")+(a.d||L("por definir","to be decided")));
r.push("👥 "+L("Personas: ","People: ")+a.a+" "+L(a.a>1?"adultos":"adulto",a.a>1?"adults":"adult")+(a.n?", "+a.n+" "+L(a.n>1?"niños":"niño",a.n>1?"children":"child"):""));
r.push("🚗 "+L("Vehículo: ","Vehicle: ")+t(ATV,a.v));
r.push("📍 "+L("Recogida: ","Pickup: ")+t(ATP,a.p)+(a.p==="cru"&&sh?" · "+sh[0]+(sh[4]?" ("+sh[4]+")":"")+(atHm(sh[2])!=null&&atHm(sh[3])!=null?" "+atHs(atHm(sh[2]))+"–"+atHs(atHm(sh[3])):""):"")+(a.p==="hot"&&a.ht?" · "+a.ht:""));
r.push("🗺️ "+L("Paradas:","Stops:"));
if(a.s.length)ATS.forEach(function(x){if(a.s.indexOf(x[0])>=0)r.push("   • "+L(x[2],x[3]))});else r.push("   • "+L("Quiero que me recomiendes","I'd like your recommendation"));
if(m)r.push("⏱️ "+L("Tiempo estimado: ≈ ","Estimated time: ≈ ")+atH(m));
if(a.no)r.push("📝 "+L("Notas: ","Notes: ")+a.no);
if(m>ATMAX)r.push(L("¿Qué paradas sugieres para ajustarlo a 5 horas?","Which stops do you suggest to fit into 5 hours?"));return r.join("\n")}
function atUpd(){var a=atSt(),past=a.d&&a.d<atHoy(),m=atMin(a),sh=a.p==="cru"?atShip(a):null,h="",ok=true;
h+="<b>"+(a.s.length?a.s.length+" "+L(a.s.length>1?"paradas":"parada",a.s.length>1?"stops":"stop")+" · ≈ "+atH(m):L("Aún no eliges paradas","No stops chosen yet"))+"</b>";
if(a.s.length){h+='<ul class="atds">';ATS.forEach(function(x){if(a.s.indexOf(x[0])>=0)h+="<li><span>"+x[1]+" "+L(x[2],x[3])+"</span><em>≈ "+atDur(x)+"</em></li>"});
h+='<li class="drv"><span>🚗 '+L("Manejo entre paradas","Driving between stops")+"</span><em>≈ "+atH(20*a.s.length)+"</em></li>";
h+='<li class="tot"><span>⏱️ '+L("Total","Total")+"</span><em>≈ "+atH(m)+" "+L("de","of")+" 5 h</em></li></ul>"}
if(past){ok=false;h+="<small>⚠️ "+L("La fecha ya pasó. Cámbiala o bórrala para cotizar.","That date has passed. Change or clear it to request a quote.")+"</small>"}
if(m>ATMAX){ok=false;h+="<small>⚠️ "+L("El plan supera las 5 horas. Quita una parada o pide sugerencias al cotizar.","This plan exceeds 5 hours. Remove a stop or ask for suggestions with your quote.")+"</small>"}
if(!past&&sh){var ar=atHm(sh[2]),dp=atHm(sh[3]);if(ar!=null&&dp!=null&&dp>ar){var av=dp-60-(ar+30);
if(Math.max(m,ATMAX)>av){ok=false;h+="<small>⚠️ "+L("Tu barco sale a las ","Your ship leaves at ")+atHs(dp)+L(": tienes ≈ ",": you have ≈ ")+atH(Math.max(av,0))+L(" para el tour. Consulta si podemos adaptar el recorrido."," for the tour. Ask if we can adjust the itinerary.")+"</small>"}
else h+="<small>"+L("Salida prevista del barco a las ","Scheduled ship departure at ")+atHs(dp)+L(". Confirma el horario de regreso antes de reservar.",". Confirm your return time before booking.")+"</small>"}}
var r=$("atr");if(r){r.innerHTML=h;r.classList.toggle("warn",!ok)}atBarUpd();
var msg=atMsg(a),wn=typeof WA_NUM!=="undefined"?WA_NUM:"529871190311",ml=typeof MAIL!=="undefined"?MAIL:"cozumellowtours@gmail.com",wo=typeof WA_ON==="undefined"||WA_ON;
var w=$("atw"),e=$("atm");if(past){[w,e].forEach(function(el){if(el){el.removeAttribute("href");el.hidden=true;el.style.display="none"}});return}
if(w){w.hidden=false;w.href="https://wa.me/"+wn+"?text="+encodeURIComponent(msg);w.style.display=wo?"":"none"}
if(e){e.hidden=false;e.style.display=""}if(e)e.href="mailto:"+ml+"?subject="+encodeURIComponent(L("Mi tour en Cozumel","My Cozumel tour"))+"&body="+encodeURIComponent(msg)}
function atSave(f){var a=atSt();f(a);atDraft=a;ls(ATK,a);return a}
function atRedraw(){var b=$("tpb"),y=b.scrollTop;b.innerHTML=rArm();armAfter();b.scrollTop=y}
function armAfter(){var b=$("tpb");
b.onclick=function(ev){if(!activa("arm"))return;var t=ev.target.closest&&ev.target.closest("button");if(!t||!b.contains(t))return;
if(t.dataset.s){atPop(t.dataset.s);return}
if(t.dataset.n){var st=atSt();if(+t.dataset.d<0&&st.a+st.n<=2&&!(t.dataset.n==="n"&&st.n===0)){atSolo();return}atSave(function(a){var k=t.dataset.n;a[k]=Math.max(k==="a"?1:0,Math.min(20,a[k]+ +t.dataset.d))});atRedraw();return}
if(t.classList.contains("atv")){atSave(function(a){a.v=t.dataset.v});atRedraw();return}
if(t.classList.contains("atp")){atSave(function(a){a.p=t.dataset.v});atRedraw();return}};
var d=$("atd");if(d)d.onchange=function(){atSave(function(a){a.d=d.value;if(!atShip(a))a.sh=""});atRedraw()};
var sh=$("atsh");if(sh)sh.onchange=function(){atSave(function(a){a.sh=sh.value});atUpd()};
var ht=$("atht");if(ht)ht.oninput=function(){atSave(function(a){a.ht=ht.value.slice(0,120)});atUpd()};
var no=$("atno");if(no)no.oninput=function(){atSave(function(a){a.no=no.value.slice(0,500)});atUpd()};
atUpd();
if(atSt().p==="cru"&&atSt().d)window.guideRefreshShips().then(function(changed){
 if(changed&&activa("arm")&&atSt().p==="cru"&&atSt().d&&document.activeElement!==$("atno"))atRedraw()
})}

return { rArm,armAfter };
}

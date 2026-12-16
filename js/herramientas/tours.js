function crearTours({ L }) {
/* ---------- 🚙 Tours (Jeep Riders Cozumel Tours) ---------- */
var JRU="https://www.tripadvisor.com.mx/Attraction_Review-g150809-d12845134-Reviews-Jeep_Riders_Cozumel_Tours-Cozumel_Yucatan_Peninsula.html";
var JRT=[["🏎️","Tour privado en buggy: personaliza tu aventura en la isla","Private buggy tour: customize your island adventure",4.8,134,"5 h",1710,0],
["💎","Aventura en jeep a las Cavernas de Jade con almuerzo y esnórquel","Jeep adventure to the Jade Caverns with lunch and snorkeling",4.8,191,"5–6 h",1992,0],
["🌮","Tradicional cocina familiar en Cozumel","Traditional family cooking in Cozumel",5,118,"4 h",1791,0],
["🍻","Bar hopping privado: bares de playa y cantinas locales","Private bar hopping: beach bars and local cantinas",5,12,"5–6 h",1791,0],
["🤿","Tour privado en jeep: esnórquel, almuerzo y lo mejor de la isla","Private Jeep tour: snorkeling, lunch and island highlights",4.8,136,"5 h",1710,0],
["🌽","Recorrido cultural en jeep con pueblo maya y almuerzo mexicano","Cultural Jeep tour with a Mayan village and Mexican lunch",5,41,"5 h",2213,0],
["🧭","Tour privado personalizado en jeep, buggy o van","Custom private island tour by Jeep, buggy or van",4.9,16,"3 h",4425,1],
["🗿","Exploración de cuevas y ruinas con almuerzo mexicano","Caves and ruins exploration with Mexican lunch",5,30,"5–6 h",2213,0],
["🛞","Tour privado por la isla con aventura en ATV","Private island tour with an ATV adventure",5,1,"5 h",3400,0],
["👩‍🍳","Clase privada de cocina mexicana con trompito","Private Mexican cooking class with a trompo (al pastor)",5,23,"4 h",1791,0]];
function jrWa(t){var wn=typeof WA_NUM!=="undefined"?WA_NUM:"529871190311";return "https://wa.me/"+wn+"?text="+encodeURIComponent(L("Hola Fernando, me interesa el tour «"+t[1]+"» de Jeep Riders Cozumel Tours.\nFecha: \nPersonas: \nMi nombre es: ","Hi Fernando, I'm interested in the «"+t[2]+"» tour with Jeep Riders Cozumel Tours.\nDate: \nPeople: \nMy name is: "))}
function rTour(){var wo=typeof WA_ON==="undefined"||WA_ON,h='<div class="jrh"><b>Jeep Riders Cozumel Tours</b><small>'+L("Tours privados con guía local · todos los días","Private tours with a local guide · every day")+'</small><span class="jrs">★ 4.9 · '+L("787 opiniones en TripAdvisor","787 TripAdvisor reviews")+'</span><span class="jrs jrs2">'+L("desde $1,710 MXN","from $1,710 MXN")+"</span></div>";
h+="<h4>"+L("Los tours","The tours")+"</h4>";
JRT.forEach(function(t){h+='<div class="jrc"><span class="jri">'+t[0]+'</span><div class="x"><b>'+L(t[1],t[2])+'</b><small>★ '+t[3].toFixed(1)+" ("+t[4]+") · "+t[5]+'</small><div class="jrq"><span><i>'+L("desde","from")+"</i> <b>$"+t[6].toLocaleString("en-US")+"</b> <i>MXN/"+(t[7]?L("grupo","group"):L("adulto","adult"))+"</i></span>"+(wo?'<a href="'+jrWa(t)+'" target="_blank" rel="noopener">💬 '+L("Reservar","Book")+"</a>":"")+"</div></div></div>"});
h+="<h4>"+L("Bueno saber","Good to know")+'</h4><ul class="jrl"><li>'+L("Cancelación sin cargo.","Free cancellation.")+"</li><li>"+L("Guías en español e inglés. Puedes armar tu día a tu gusto.","Spanish and English-speaking guides. You can tailor your day.")+"</li><li>"+L("Te reciben a poca distancia a pie del muelle de cruceros o de la terminal de ferris: no necesitas taxi.","They meet you a short walk from the cruise pier or the ferry terminal: no taxi needed.")+"</li><li>"+L("La clase de cocina empieza en el Mercado Municipal.","The cooking class starts at the Municipal Market.")+"</li><li>"+L("Al reservar, confirma el punto exacto de encuentro y la fecha.","When you book, confirm the exact meeting point and date.")+"</li></ul>";
var wn=typeof WA_NUM!=="undefined"?WA_NUM:"529871190311",ml=typeof MAIL!=="undefined"?MAIL:"cozumellowtours@gmail.com",wo=typeof WA_ON==="undefined"||WA_ON,
jm=L("Hola Fernando, me interesa un tour con Jeep Riders Cozumel Tours.\nTour: \nFecha: \nPersonas: \nMi nombre es: ","Hi Fernando, I'm interested in a tour with Jeep Riders Cozumel Tours.\nTour: \nDate: \nPeople: \nMy name is: ");
h+="<h4>"+L("Reserva conmigo","Book with me")+"</h4>";
h+='<button type="button" class="jrb jr4" id="jrarm">🧩 '+L("Arma tu propio tour","Build your own tour")+"</button>";
if(wo)h+='<a class="jrb" href="https://wa.me/'+wn+"?text="+encodeURIComponent(jm)+'" target="_blank" rel="noopener">💬 '+L("Reservar por WhatsApp","Book on WhatsApp")+'</a><small class="jrn">+52 987 119 0311</small>';
h+='<a class="jrb jr2" href="mailto:'+ml+"?subject="+encodeURIComponent(L("Tour con Jeep Riders Cozumel","Jeep Riders Cozumel tour"))+"&body="+encodeURIComponent(jm)+'">✉️ '+L("Escribir por correo","Send an email")+'</a><small class="jrn">'+ml+"</small>";
h+='<a class="jrb jr3" href="'+JRU+'" target="_blank" rel="noopener">'+L("Ver opiniones y tours en TripAdvisor","See reviews and tours on TripAdvisor")+" ›</a>";
h+='<p class="nt">'+L("Precios y opiniones de TripAdvisor (diciembre 2026); pueden cambiar. Para verlos en dólares usa el convertidor de moneda.","Prices and ratings from TripAdvisor (December 2026); they may change. Use the currency converter to see them in dollars.")+"</p>";return h}

return { rTour };
}

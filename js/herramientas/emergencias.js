function crearEmergencias({ L }) {
/* ---------- 🆘 Emergencias ---------- */
// [nombre es, nombre en, teléfono, confirmado]
var SOS=[
 ["Emergencias (policía, ambulancia, bomberos)","Emergencies (police, ambulance, fire)","911",1],
 ["Asistencia al turista (Ángeles Verdes)","Tourist assistance (Green Angels)","078",1],
 ["Denuncia anónima","Anonymous report","089",1],
 ["Cruz Roja Cozumel","Red Cross Cozumel","9878721057",0],
 ["Hospital General de Cozumel","Cozumel General Hospital","9878725182",0],
 ["Protección Civil Cozumel","Cozumel Civil Protection","9878726452",0]];
function fmt(n){return n.length===10?"("+n.slice(0,3)+") "+n.slice(3,6)+" "+n.slice(6):n}
function rSos(){var h='<div class="rw"><div class="x"><b style="font-size:16px">'+L("Emergencias","Emergencies")+"</b><small>"+L("Gratis desde cualquier teléfono, 24 h. Hablan español; pide «English» si lo necesitas.","Free from any phone, 24 h. Ask for «English» if you need it.")+'</small></div><a class="call big" href="tel:911">📞 911</a></div><h4>'+L("Otros números","Other numbers")+"</h4>";
SOS.slice(1).forEach(function(s){h+='<div class="rw"><div class="x">'+L(s[0],s[1])+(s[3]?"":"<small>"+L("por confirmar","to be confirmed")+"</small>")+'</div><a class="call" href="tel:'+(s[2].length===10?"+52":"")+s[2]+'">📞 '+(s[2].length===10?"+52 ":"")+fmt(s[2])+"</a></div>"});
h+='<p class="nt">'+L("El +52 es la lada internacional (código de país) de México: con él, los números funcionan también desde un teléfono extranjero. El 911, 078 y 089 se marcan sin el +52.","+52 is Mexico's country code: with it, the numbers also work from a foreign phone. 911, 078 and 089 are dialed without the +52.")+"</p>";return h}

return { rSos };
}

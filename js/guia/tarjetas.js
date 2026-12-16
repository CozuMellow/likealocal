function hl(t,q){
  var e=function(z){return z.replace(/&/g,"&amp;").replace(/</g,"&lt;")};
  if(!q)return e(t);
  var n="",mp=[],x,k,ch;
  for(x=0;x<t.length;x++){ch=norm(t.charAt(x));for(k=0;k<ch.length;k++){n+=ch.charAt(k);mp.push(x)}}
  var out="",last=0,at=0,f,a,b;
  while((f=n.indexOf(q,at))>=0){a=mp[f];b=mp[f+q.length-1]+1;if(a<last){at=f+1;continue}out+=e(t.slice(last,a))+"<mark>"+e(t.slice(a,b))+"</mark>";last=b;at=f+q.length}
  return out+e(t.slice(last))
}
var VICON={"Where to eat? · ¿Dónde comer?":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3v8M4.500 3v5a2.500 2.500 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.500 1.500-3.500 4-3.500 7 0 2 1 3 3.500 3"/></svg>',"Cuzamil · Kùutsmil":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg>',"Pib / Mucbipollo":'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',"Popol Vuh":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.5C10.3 5.2 8 4.8 4 5v13c4-.2 6.3.2 8 1.5 1.7-1.3 4-1.7 8-1.5V5c-4-.2-6.3.2-8 1.5z"/><path d="M12 6.5v13"/></svg>'};
function body(t,q){
  var ls=t.split("\n"),o="",inl=false,k,l,x;
  for(k=0;k<ls.length;k++){l=ls[k];
    if(l.slice(0,2)==="- "){l=l.slice(2);if(!inl){o+='<ul class="nl">';inl=true}
      x=l.indexOf(": ");o+="<li>"+(x>0&&x<34?"<b>"+hl(l.slice(0,x),q)+":</b> "+hl(l.slice(x+2),q):hl(l,q))+"</li>"}
    else{if(inl){o+="</ul>";inl=false}o+="<p>"+hl(l,q)+"</p>"}}
  return o+(inl?"</ul>":"")
}
var QMAX=1e9;
function draw(){
  if(window.cozuReadStop)window.cozuReadStop();
  var i=L==="en"?0:1,u=UI[L],q=norm($("q").value),h="",n=0,tot=0,got=0,pc="",pg="",fr=[];
  $("sub").textContent=i?"Playas, sabores e historias de la isla":"Beaches, food and stories from the island";
  $("homeActions").setAttribute("aria-label",i?"Accesos principales":"Main navigation");
  $("exploreText").textContent=i?"Explora Cozumel":"Explore Cozumel";
  $("plant").textContent=i?"Planea tu visita":"Plan your visit";
  $("q").placeholder=i?"Barcos, playas, comida…":"Ships, beaches, food…";
  $("q").setAttribute("aria-label",i?"Buscar en la guía":"Search the guide");
  $("topicHead").textContent=i?"Explora Cozumel":"Explore Cozumel";
  $("topicHint").textContent=i?"Toca una categoría para filtrar. Mantén pulsado para ir a su primera ficha.":"Tap a category to filter. Press and hold to jump to its first card.";
  $("langs").setAttribute("role","group");$("langs").setAttribute("aria-label",u.lg);
  var c="";["en","es"].forEach(function(l){c+='<button class="chip lang'+(L===l?" on":"")+'" data-l="'+l+'" aria-pressed="'+(L===l)+'">'+l.toUpperCase()+"</button>"});
  $("langs").innerHTML=c;c="";
  $("ttl").innerHTML=u.ttl;$("lgl").textContent=u.lg;$("fl").innerHTML=IC_L+'<span class="bt"><b>'+u.fl+"</b><small>"+u.fls+"</small></span>";$("fd").innerHTML=IC_C+'<span class="bt"><b>'+u.fd+"</b><small>"+u.fds+"</small></span>";window.__fs=u.fs;document.title=u.dt+" · Beta";$("sht").textContent=i?"📲 Comparte la app":"📲 Share the app";$("shp").textContent=(i?"¿Te gustó la guía? Pide a tus amigos que escaneen este código para instalar CozuMellow en su celular (Android o iPhone), o mándales el enlace.":"Did you like the guide? Ask your friends to scan this code to install CozuMellow on their phone (Android or iPhone), or send them the link.");$("shb").textContent=i?"🔗 Compartir enlace":"🔗 Share link";$("shb").setAttribute("data-l",L);
  $("up").textContent="▲ "+u.up;
  var C=CS.length===1?CS[0]:"all";
  function admTxt(v){return Array.isArray(v)?v.map(function(x){return Array.isArray(x)?x.join(" "):String(x).replace(/^[#~]/,"")}).join(" · "):v}function admH(v){if(!Array.isArray(v))return v;return '<div class="pt">'+v.map(function(x){if(Array.isArray(x))return '<div class="ptr"><span>'+x[0]+"</span><b>"+x[1]+"</b></div>";return x.charAt(0)==="#"?'<div class="pth">'+x.slice(1)+"</div>":'<div class="ptn">'+x.slice(1)+"</div>"}).join("")+"</div>"}function xt(d){var f=INFO[d[2]];return f?" "+f[0][0]+" "+admTxt(f[0][1])+" "+f[1][0]+" "+admTxt(f[1][1]):""}function mt(d){return !q||norm(T(d,0)+" "+T(d,1)+" "+d[3]+" "+d[4]+xt(d)).indexOf(q)>=0}
  for(var k in CATS)c+='<button class="chip'+((k==="all"?!CS.length:CS.indexOf(k)>=0)?" on":"")+(q&&!D.some(function(d){return (k==="all"||d[0]===k)&&mt(d)})?" zero":"")+(SEENCATS.indexOf(k)>=0?" chk":"")+'" style="--c:'+CATS[k][3]+'" data-c="'+k+'">'+'<span class="gl"><span class="ge">'+CATS[k][2]+'</span><span>'+CATS[k][i]+'</span></span> <span class="n">'+D.filter(function(d){return (k==="all"||d[0]===k)&&mt(d)}).length+"</span></button>";
  $("cats").innerHTML=c;
  var sh="";
  Object.keys(CATS).filter(function(k){return CS.indexOf(k)>=0}).forEach(function(cc){
    var gs=[],sgc={};
    D.forEach(function(d){if(d[0]!==cc)return;var g=FGROUP[d[2]];if(!g)return;if(!(g in sgc)){sgc[g]=0;gs.push(g)}if(mt(d))sgc[g]++});
    if(SGs[cc]){SGs[cc]=SGs[cc].filter(function(g){return gs.indexOf(g)>=0});if(!SGs[cc].length)delete SGs[cc]}
    if(gs.length>1){
      var sel=SGs[cc]||[],col=CATS[cc][3],tc=D.filter(function(d){return d[0]===cc&&mt(d)}).length;
      sh+='<div class="subs" style="--c:'+col+'"><div class="subhd"><button class="chip'+(sel.length?"":" on")+'" style="--c:'+col+'" data-g="*" data-gc="'+cc+'">'+CATS[cc][2]+" "+CATS[cc][i]+" · "+(L==="en"?"All":"Todo")+' <span class="n">'+tc+'</span></button><button class="chip subx" style="--c:'+col+'" data-cx="'+cc+'" aria-label="'+(L==="en"?"Close":"Cerrar")+'">✕</button></div>';
      gs.forEach(function(g){sh+='<button class="chip'+(sel.indexOf(g)>=0?" on":"")+(q&&!sgc[g]?" zero":"")+'" style="--c:'+col+'" data-g="'+g+'" data-gc="'+cc+'"><span class="gl"><span class="ge">'+FGN[g][0]+'</span><span>'+FGN[g][1+i]+'</span></span> <span class="n">'+sgc[g]+"</span></button>"});
      sh+="</div>"
    }
  });
  $("subs").innerHTML=sh;$("leg").textContent=L==="en"?"👆 Tap several sections to combine them · hold one to jump to it · ✅ = has a checklist · 🛡️ = conservation status (IUCN Red List, global)":"👆 Toca varias secciones para combinarlas · mantén presionada una para brincar a ella · ✅ = se puede marcar en tu lista · 🛡️ = estado de conservación (Lista Roja UICN, global)";
  D.forEach(function(d,j){
    var cat=d[0],col=CATS[cat][3],can=SEENCATS.indexOf(cat)>=0&&!d[8],on=!!SEEN[d[2]];
    if(can){tot++;if(on)got++}
    if(CS.length&&CS.indexOf(cat)<0)return;
    if(SGs[cat]&&SGs[cat].indexOf(FGROUP[d[2]])<0)return;
    var txt=d[3]+" "+d[4];
    if(q&&norm(T(d,0)+" "+T(d,1)+" "+txt+xt(d)).indexOf(q)<0)return;
    n++;if(q)fr.push(j);
    if(cat!==pc){pc=cat;pg="";h+='<div class="sep" data-k="'+cat+'" style="--c:'+col+'"><span>'+CATS[cat][2]+" "+CATS[cat][i]+"</span></div>"}
    {var fgk=FGROUP[d[2]];if(fgk&&fgk!==pg){pg=fgk;if(!(SGs[cat]&&SGs[cat].length===1))h+='<div class="grp" data-g="'+fgk+'" style="--c:'+col+'"><span>'+FGN[fgk][0]+" "+FGN[fgk][1+i]+"</span></div>"}}
    h+='<div id="c'+j+'" class="card'+(on?" seen":"")+'" style="--c:'+col+'">'+'<div class="body"><div class="voiceRow"><span class="tag">'+CATS[cat][2]+" "+CATS[cat][i]+"</span>"+voiceButton(j,i)+"</div><h2>"+hl(T(d,i),q)+"</h2>"+(d[0]==="l"&&/Se dice: /.test(d[4])?'<button type="button" class="say" data-say="'+j+'">🔊 '+(i?"Escuchar pronunciación":"Hear it")+'</button>':"")+(DATES[d[2]]?'<span class="when">('+DATES[d[2]][i]+")</span>":"")+(d[5]===2?'<span class="star inv">⚠️ '+u.inv+"</span>":d[5]?'<span class="star">⭐ '+u.star+"</span>":"")+(STATUS[d[2]]?'<span class="st '+STATUS[d[2]][0]+'">🛡️ '+STATUS[d[2]][1+i]+"</span>":"")+body(d[3+i],q)+(PHOTOS[d[2]]?(function(a){return a.length>1?'<div class="figs'+(a.length>3?" grid"+(a.length===4?" g4":""):a.length>2?" three":"")+'">'+a.join("")+'</div>':a.join("")})((typeof PHOTOS[d[2]][0]==="string"?[PHOTOS[d[2]]]:PHOTOS[d[2]]).map(function(ph,j){return '<figure class="fig"><span class="ph"><img class="photo" loading="lazy" decoding="async" src="'+ph[0]+'"'+hdA(d[2],j)+' alt="'+ph[1+i]+'"></span><figcaption>'+ph[1+i]+'</figcaption></figure>'})):"")+(d[2]==="Cuzamil · Kùutsmil"?'<figure class="fig"><span class="ph"><img class="flag" loading="lazy" decoding="async" src="'+FLAG+'"'+hdA("FLAG",0)+' alt="'+(i?"Escudo de Cozumel":"Cozumel coat of arms")+'"></span><figcaption>'+(i?"Escudo de Cozumel":"Coat of arms of Cozumel")+'</figcaption></figure>':"")+(VIDEOS[d[2]]?'<div class="vid"><a href="'+(i&&VIDEOS[d[2]][5]?VIDEOS[d[2]][5]:VIDEOS[d[2]][0])+'" target="_blank" rel="noopener"><span class="ic">'+(VICON[d[2]]||"")+'</span><span>'+(i&&VIDEOS[d[2]][6]?VIDEOS[d[2]][6]:VIDEOS[d[2]][1+i]).replace(/^\S+\s/,"")+'</span></a><small>'+(i&&VIDEOS[d[2]][7]?VIDEOS[d[2]][7]:VIDEOS[d[2]][3+i])+'</small></div>':"")+(d[2]===CT_T?ctHTML(i):"")+(INFO[d[2]]?'<ul class="nl info"><li><b>'+(i?"Horario":"Hours")+":</b> "+INFO[d[2]][i][0]+"</li><li><b>"+(i?"Entrada":"Admission")+":</b> "+admH(INFO[d[2]][i][1])+'</li></ul><p class="infon">'+(i?"Los precios y horarios pueden estar sujetos a cambios sin previo aviso. Si pagas en dólares, los precios pueden variar debido al tipo de cambio.":"Prices and hours may change without prior notice. If you pay in US dollars, prices may vary due to the exchange rate.")+"</p>":ASK[d[2]]?'<ul class="nl info"><li>'+(i?"Pregunta por información a tu guía local.":"Ask your local guide for information.")+"</li></ul>":"")+(d[6+i]?'<div class="guide"><b>'+u.guide+":</b> "+hl(d[6+i],q)+"</div>":"")+(function(sb){return INFO[d[2]]&&/\d/.test(INFO[d[2]][i][1])?'<div class="cbot">'+(sb||"<span></span>")+'<button type="button" class="fxb" data-fx="'+String(d[2]).replace(/&/g,"&amp;").replace(/"/g,"&quot;")+'">💱 '+(i?"Convertir moneda":"Convert currency")+"</button></div>":sb})(can?'<button class="seenb" data-i="'+j+'">'+(on?"✓ ":"")+(u["s_"+cat]||u.seen)+"</button>":"")+"</div></div>";
  });
  var ar=q&&window.cozuAppSearch?window.cozuAppSearch(q):[];
  if(ar.length){var ah='<div class="sep apsep" style="--c:#29e6e6"><span>🧭 '+(L==="en"?"In the app":"En la app")+'</span></div><div class="apres">';
   ar.forEach(function(a,k){ah+='<button type="button" class="apr" data-ar="'+k+'"><span class="api">'+a.i+'</span><span class="apt"><b>'+hl(a.t,q)+'</b>'+(a.s?'<small>'+hl(a.s,q)+'</small>':"")+'</span><span class="apg">›</span></button>'});
   window.__ar=ar}
  $("qres").innerHTML=q?(ar.length?'<div class="apres">'+ah.replace(/^.*?<div class="apres">/,"")+"</div>":"")+(n?'<div class="qfh">📄 '+(L==="en"?n+(n===1?" card":" cards"):n+(n===1?" ficha":" fichas"))+'</div><div class="qfl">'+fr.slice(0,QMAX).map(function(j){var d=D[j],c=CATS[d[0]],ti=T(d,i),tx=(i?d[4]:d[3])||"",sn="";
   if(norm(ti).indexOf(q)<0){var src=[tx,i?d[3]:d[4],(INFO[d[2]]?INFO[d[2]][i][0]+" · "+admTxt(INFO[d[2]][i][1]):"")].find(function(x){return x&&norm(x).indexOf(q)>=0})||"";src=src.replace(/\s+/g," ");var k=norm(src).indexOf(q);if(k>=0){var a=Math.max(0,k-45),b=Math.min(src.length,k+q.length+70);sn=(a>0?"…":"")+src.slice(a,b).trim()+(b<src.length?"…":"")}}
   if(!sn){sn=tx.replace(/\s+/g," ").slice(0,90)+(tx.length>90?"…":"")}
   return '<button type="button" class="qfr" data-j="'+j+'" style="--c:'+c[3]+'"><span class="qfe">'+c[2]+'</span><span class="qft"><small>'+c[i]+'</small><b>'+hl(ti,q)+'</b><em>'+hl(sn,q)+'</em></span><span class="qfg">›</span></button>'}).join("")+'</div>'+(n>QMAX?'<button type="button" class="qsum" id="qsum"><span>'+(L==="en"?"See all "+n+" cards":"Ver las "+n+" fichas")+'</span><span>↓</span></button>':""):'<div class="qsum zero"><span>'+(L==="en"?"No cards match":"Ninguna ficha coincide")+'</span></div>'):"";
  $("list").innerHTML=h||'<p class="empty">'+u.n+"</p>";
  $("pt").textContent="✅ "+u.cnt+": "+got+" / "+tot+"  ▾";
  $("pb").style.width=(tot?got*100/tot:0)+"%";$("svf").textContent="✅ "+got+" ▴";
  var a="";
  if(TRIVIA_URL)a+='<a href="'+TRIVIA_URL+'">'+u.trivia+"</a>";
  if(MAP_URL)a+='<a href="'+MAP_URL+'">'+u.map+"</a>";
  $("guideLinks").innerHTML=a;
  document.documentElement.lang=L;
}

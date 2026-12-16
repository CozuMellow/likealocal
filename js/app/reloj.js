(function(){
var l=document.getElementById("ctl"),t=document.getElementById("ctt"),d=document.getElementById("ctd");if(!l||!t||!d)return;
var TZ="America/Cancun";
function es(){return (document.documentElement.lang||"en").slice(0,2)==="es"}
function tick(){
 var e=es(),now=new Date(),loc=e?"es-MX":"en-US";
 try{
  l.textContent=e?"Hora en Cozumel":"Cozumel time";
  t.textContent=new Intl.DateTimeFormat(loc,{timeZone:TZ,hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!e}).format(now).replace(/\u202f|\u00a0/g," ");
  d.textContent=new Intl.DateTimeFormat(loc,{timeZone:TZ,weekday:"short",day:"numeric",month:"short"}).format(now);
 }catch(x){var u=new Date(now.getTime()-5*3600000),p=function(n){return(n<10?"0":"")+n};t.textContent=p(u.getUTCHours())+":"+p(u.getUTCMinutes())+":"+p(u.getUTCSeconds());d.textContent=u.toISOString().slice(0,10)}
}
// ⏰ Next alarms (cruises and ferries) under the clock, so they can be seen without opening the tools.

tick();setInterval(tick,1000);
if(window.MutationObserver)new MutationObserver(function(){tick()}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();

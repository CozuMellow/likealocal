function T(d,i){var t=TM[d[2]];return t?t[i]:d[2]}
function $(i){return document.getElementById(i)}
function norm(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
function save(){try{localStorage.setItem("cozu-seen",JSON.stringify(SEEN))}catch(e){}}

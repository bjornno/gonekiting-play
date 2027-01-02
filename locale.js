const gkMobile=window.gkMobile=matchMedia('(pointer:coarse)').matches || (navigator.maxTouchPoints>0 && innerWidth<1100);
let preference;
try{preference=localStorage.getItem('gk-language')}catch{}
const norwegian=window.gkNorwegian=preference?preference==='nb':(Intl.DateTimeFormat().resolvedOptions().timeZone==='Europe/Oslo'||/-NO$/i.test(navigator.language)||/^(nb|nn|no)$/i.test(navigator.language));
document.documentElement.lang=norwegian?'nb':'en';
document.addEventListener('DOMContentLoaded',()=>{
 if(norwegian)document.querySelectorAll('[data-no]').forEach(e=>e.textContent=e.dataset.no);
 const toggle=document.getElementById('language');
 if(toggle)toggle.onclick=()=>{try{localStorage.setItem('gk-language',norwegian?'en':'nb')}catch{} location.reload()};
});

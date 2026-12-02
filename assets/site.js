/* OraAntes site: seasonal line + waitlist form.
   The waitlist body is the same one the server got from www.gababrands.com/oraantes/
   (email, firstName, language, platform, consent, website [honeypot], fillMs, utm*). */
(function(){
var PAGE=document.documentElement.lang==='en'?'en':'es';

/* ---- Seasonal line: shows only inside its window, so it never goes stale ---- */
(function(){
var el=document.getElementById('season');if(!el)return;
var now=new Date(),y=now.getFullYear();
function d(m,day,yr){return new Date(yr===undefined?y:yr,m,day);}
// Advent starts on the Sunday from Nov 27 to Dec 3.
var dec3=d(11,3),adventStart=d(10,27+((7-d(10,27).getDay())%7));
if(adventStart>dec3)adventStart=dec3;
var today=d(now.getMonth(),now.getDate());
var S={
es:{gua:'Adviento y Virgen de Guadalupe: empieza cada día con Dios, no con el celular.',adv:'Este Adviento, empieza cada día con Dios antes que con el celular.',nav:'Esta Navidad, empieza cada día con Dios antes que con el celular.'},
en:{gua:'Advent and Our Lady of Guadalupe: start each day with God, not with your phone.',adv:'This Advent, start each day with God before your phone.',nav:'This Christmas, start each day with God before your phone.'}}[PAGE];
var text='';
if(today>=adventStart&&today<=d(11,12))text=S.gua;
else if(today>d(11,12)&&today<=d(11,24))text=S.adv;
else if(today>=d(11,25)||today<=d(0,6))text=S.nav;
if(text){el.textContent=text;el.classList.add('on');}
})();

/* ---- Waitlist ---- */
var API='https://oraantes-helper-production.up.railway.app/v1/waitlist';
var started=Date.now();
var box=document.getElementById('lista'),form=document.getElementById('wl-form');
if(!form)return;
var email=document.getElementById('wl-email'),consent=document.getElementById('wl-consent');
var btn=document.getElementById('wl-btn'),msg=document.getElementById('wl-msg');
var qs=new URLSearchParams(location.search);
function val(name){var el=form.querySelector('input[name="'+name+'"]:checked');return el?el.value:'';}
function lang(){return val('language')==='en'?'en':'es';}
var T={es:{email:'Escribe un correo válido.',consent:'Marca la casilla para poder avisarte.',net:'No pudimos conectar. Revisa tu conexión e inténtalo de nuevo.',busy:'Enviando...'},
en:{email:'Please type a valid email.',consent:'Please tick the box so we can let you know.',net:'We could not connect. Check your connection and try again.',busy:'Sending...'}};
var label=btn.textContent;
function fail(text,field){msg.textContent=text;msg.className='wl-msg err';if(field){field.setAttribute('aria-invalid','true');field.focus();}}
email.addEventListener('input',function(){email.removeAttribute('aria-invalid');});
consent.addEventListener('change',function(){consent.removeAttribute('aria-invalid');});
form.addEventListener('submit',function(e){
e.preventDefault();
var t=T[PAGE];msg.textContent='';msg.className='wl-msg';
var address=email.value.trim();
if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(address)){fail(t.email,email);return;}
if(!consent.checked){fail(t.consent,consent);return;}
btn.disabled=true;btn.textContent=t.busy;
fetch(API,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({
email:address,firstName:document.getElementById('wl-name').value.trim(),language:lang(),platform:val('platform'),
consent:true,website:document.getElementById('wl-website').value,fillMs:Date.now()-started,
utmSource:qs.get('utm_source')||'',utmMedium:qs.get('utm_medium')||'',utmCampaign:qs.get('utm_campaign')||''})})
.then(function(r){return r.json().catch(function(){return {};}).then(function(d){return {ok:r.ok&&d.ok,d:d};});})
.then(function(res){
if(res.ok){if(res.d.message)document.getElementById('wl-done-text').textContent=res.d.message;box.classList.add('sent');document.getElementById('wl-done').focus();return;}
fail(res.d.error||t.net);
})
.catch(function(){fail(t.net);})
.then(function(){btn.disabled=false;btn.textContent=label;});
});

/* ---- Keep UTM tags on the in-page and language links, so the source is not lost ---- */
if(location.search&&/utm_/.test(location.search)){
var keep=new URLSearchParams();qs.forEach(function(v,k){if(/^utm_/.test(k))keep.set(k,v);});
document.querySelectorAll('a[data-keep-utm]').forEach(function(a){
var u=new URL(a.getAttribute('href'),location.href);keep.forEach(function(v,k){u.searchParams.set(k,v);});
a.setAttribute('href',u.pathname+u.search+u.hash);});
}
})();

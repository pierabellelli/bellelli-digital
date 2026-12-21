(function(){
const keys=['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
const params=new URLSearchParams(location.search);
document.querySelectorAll('.campaign-link').forEach(a=>{const url=new URL(a.getAttribute('href'),location.origin);keys.forEach(k=>{if(params.get(k))url.searchParams.set(k,params.get(k).slice(0,160));});a.href=url.href;});
const dialog=document.getElementById('whatsapp-demo');
const message=document.getElementById('wa-message');
const real=document.getElementById('wa-real');
const business=document.body.dataset.business;
const source=keys.filter(k=>params.get(k)).map(k=>k.replace('utm_','')+'='+params.get(k).slice(0,160)).join(' | ');
const actual=new URL('https://wa.me/393291969548');
actual.searchParams.set('text','Ciao Piera, ho visto il sito dimostrativo '+business+' e vorrei informazioni per la mia attività.'+(source?'\nRif. campagna: '+source:''));
real.href=actual.href;
function openWA(text){message.textContent=text||document.body.dataset.message;if(!dialog.open)dialog.showModal();}
document.querySelectorAll('[data-wa]').forEach(button=>button.addEventListener('click',()=>openWA(button.dataset.wa)));
dialog.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>dialog.close()));
dialog.addEventListener('click',e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();}});
const menu=document.querySelector('.menu-toggle'),links=document.querySelector('.nav-links');
menu.addEventListener('click',()=>{let on=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(on));menu.textContent=on?'×':'☰';});
links.querySelectorAll('a,button').forEach(el=>el.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰';}));
const form=document.getElementById('demo-form');const result=document.getElementById('result');
const dates=form.querySelectorAll('input[type=date]');const today=new Date();const yyyy=today.getFullYear(),mm=String(today.getMonth()+1).padStart(2,'0'),dd=String(today.getDate()).padStart(2,'0');
dates.forEach(el=>el.min=yyyy+'-'+mm+'-'+dd);
const arrive=form.elements.namedItem('arrivo'),depart=form.elements.namedItem('partenza');if(arrive&&depart)arrive.addEventListener('change',()=>{if(arrive.value){const d=new Date(arrive.value+'T12:00:00');d.setDate(d.getDate()+1);depart.min=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(depart.value<depart.min)depart.value='';}});
function formatDate(value){return value.split('-').reverse().join('/');}
form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);let text;if(arrive&&depart){if(depart.value<=arrive.value){result.textContent='La partenza deve essere successiva all’arrivo.';return;}text='Ciao! Vorrei sapere se avete disponibilità per '+data.get('camera')+', dal '+formatDate(arrive.value)+' al '+formatDate(depart.value)+', per '+data.get('ospiti')+' ospiti.';}else{text='Ciao! Vorrei prenotare '+data.get('trattamento')+' il '+formatDate(data.get('giorno'))+' ('+data.get('fascia')+'). Avete disponibilità?';}result.textContent='Richiesta simulata: nessun dato è stato inviato.';openWA(text);});
document.querySelectorAll('[data-select]').forEach(a=>a.addEventListener('click',()=>{const field=form.querySelector('select');if(field)field.value=a.dataset.select;}));
})();

/* Raz Ai: kesan tekan. Setiap butang yang ditekan menyala emas, ada gelung cahaya dan percikan, serta bunyi lembut.
   Bunyi dibuat terus dalam telefon (tiada fail). Suara ditutup: localStorage.razbunyi='0'.
   Kesan dilukis di lapisan sendiri, jadi butang dan susunan asal tidak berubah. */
(()=>{'use strict';
if(window.RZTEKAN)return;
const T='button,a[href],summary,select,label,input,textarea,[role=button],[role=tab],[role=switch],[role=option],[contenteditable=true]';
const baca=()=>{try{return localStorage.razbunyi!=='0'}catch{return hidup}};let hidup=true;hidup=baca();
const senyap=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const gaya=document.createElement('style');gaya.textContent=`
#rzTekan{position:fixed;inset:0;width:auto;height:auto;max-width:none;max-height:none;margin:0;padding:0;border:0;background:none;overflow:hidden;pointer-events:none;z-index:2147483647;color:inherit}
#rzTekan i{position:fixed;display:block;pointer-events:none;box-sizing:border-box}
#rzTekan .ksk{border:2px solid #ffd76a;box-shadow:0 0 22px 5px rgba(255,200,70,.75),inset 0 0 20px rgba(255,226,140,.55);background:rgba(255,225,140,.16)}
#rzTekan .ksg{width:96px;height:96px;margin:-48px;border-radius:50%;background:radial-gradient(circle,rgba(255,246,210,.9) 0,rgba(255,205,80,.5) 32%,rgba(255,190,50,0) 70%)}
#rzTekan .ksp{width:7px;height:7px;margin:-3.5px;border-radius:50%;background:#ffe08a;box-shadow:0 0 9px 2px rgba(255,205,80,.95)}
#barA #rzBunyi{flex:none;width:44px;min-height:44px;padding:0!important}#rzBunyi::before{display:none!important}#rzBunyi svg{width:21px;height:21px;display:block;margin:auto}
@media(max-width:384px){#barA #bukajana,#barA #bukathumb{padding-left:6px;padding-right:6px;min-width:0}#barA #bukajana::before,#barA #bukathumb::before{display:none!important}}`;
document.head.append(gaya);
let L;
function lapis(){if(!L){L=document.createElement('div');L.id='rzTekan';L.setAttribute('aria-hidden','true');if(L.showPopover)L.popover='manual'}
  if(!L.isConnected)document.body.append(L);
  if(L.showPopover)try{if(L.matches(':popover-open'))L.hidePopover();L.showPopover()}catch{}   /* sentiasa di atas tetingkap */
  return L}
function cahaya(k,x,y){const l=lapis(),q=senyap(),add=(c,s)=>{const i=document.createElement('i');i.className=c;Object.assign(i.style,s);l.append(i);return i},buang=(i,t)=>setTimeout(()=>{i.remove();if(!l.firstChild&&l.showPopover)try{l.hidePopover()}catch{}},t);
  const a=add('ksk',{left:k.x-2+'px',top:k.y-2+'px',width:k.w+4+'px',height:k.h+4+'px',borderRadius:k.r});
  if(q){buang(a,260);return}
  a.animate([{opacity:1,transform:'scale(1)'},{opacity:.85,offset:.35},{opacity:0,transform:`scale(${1+10/Math.max(k.w,60)},${1+10/Math.max(k.h,40)})`}],{duration:460,easing:'ease-out',fill:'forwards'});buang(a,470);
  const g=add('ksg',{left:x+'px',top:y+'px'});g.animate([{opacity:.95,transform:'scale(.25)'},{opacity:0,transform:'scale(1.5)'}],{duration:420,easing:'ease-out',fill:'forwards'});buang(g,430);
  for(let n=0;n<7;n++){const s=n/7*6.283+Math.random()*.6,d=30+Math.random()*26,p=add('ksp',{left:x+'px',top:y+'px'});
    p.animate([{opacity:1,transform:'translate(0,0) scale(1)'},{opacity:0,transform:`translate(${Math.cos(s)*d}px,${Math.sin(s)*d}px) scale(.2)`}],{duration:380+Math.random()*120,easing:'cubic-bezier(.1,.7,.3,1)',fill:'forwards'});buang(p,510)}}
/* ---- bunyi ---- */
let ac;const mik=new Set();
try{const m=navigator.mediaDevices,f=m.getUserMedia.bind(m);m.getUserMedia=async o=>{const s=await f(o);if(o&&o.audio)mik.add(s);return s}}catch{}
const merakam=()=>{for(const s of mik)if(s.getTracks().some(t=>t.readyState==='live'))return true;else mik.delete(s);return false};
const NOT={biasa:[[740,0,.075,.13]],utama:[[660,0,.09,.13],[990,.07,.16,.14]],pilih:[[880,0,.06,.1]],tutup:[[620,0,.08,.11],[440,.06,.1,.1]],taip:[[560,0,.045,.06]],hidup:[[660,0,.09,.13],[880,.08,.09,.13],[1175,.16,.2,.13]]};
function bunyi(j){if(!hidup||merakam())return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();
  const main=()=>{const t0=ac.currentTime+.005;for(const[f,a,d,v]of NOT[j]||NOT.biasa){const o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain(),g2=ac.createGain(),t=t0+a;
    o.type='sine';o2.type='triangle';o.frequency.setValueAtTime(f*1.05,t);o.frequency.exponentialRampToValueAtTime(f,t+.03);o2.frequency.value=f*2;g2.gain.value=.18;
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d);
    o.connect(g);o2.connect(g2).connect(g);g.connect(ac.destination);o.start(t);o2.start(t);o.stop(t+d+.02);o2.stop(t+d+.02)}RZTEKAN.kira++};
  if(ac.state==='running')main();else ac.resume().then(main,()=>{})}catch{}}
/* ---- tekan ---- */
function cari(e){let n=e.target;if(!(n instanceof Element))return;const t=n.closest(T);if(t)return t;
  for(let k=0;n&&n!==document.body&&k<4;k++,n=n.parentElement){if(/^(VIDEO|AUDIO|DIALOG|MAIN|SECTION)$/.test(n.tagName))return;if(getComputedStyle(n).cursor==='pointer'&&(!n.parentElement||getComputedStyle(n.parentElement).cursor!=='pointer'))return n}}
function jenis(t){const s=((t.getAttribute('aria-label')||'')+' '+(t.textContent||'')).trim().slice(0,40).toLowerCase(),y=(t.type||'').toLowerCase();
  if(t.matches('textarea,[contenteditable=true]')||t.tagName==='INPUT'&&!/^(checkbox|radio|button|submit|range|color|file)$/.test(y))return'taip';
  if(/^(x|×|✕|tutup|batal|kembali|undur|padam|keluar|sebelum|close|cancel|back)(\s|$)/.test(s))return'tutup';
  if(t.matches('select,label,input,summary,[aria-pressed],[aria-selected],[aria-checked],[role=tab],[role=option]'))return'pilih';
  const c=getComputedStyle(t).backgroundColor.match(/[\d.]+/g)||[];if((c[3]===undefined||+c[3]>.5)&&c[0]>200&&c[1]>140&&c[2]<130)return'utama';return'biasa'}
let akhir=0;
document.addEventListener('click',e=>{if(!e.isTrusted)return;const t=cari(e);if(!t||t.disabled)return;const kini=performance.now();if(kini-akhir<70)return;akhir=kini;
  const r=t.getBoundingClientRect();if(!r.width||!r.height)return;const papan=!e.clientX&&!e.clientY,k={x:r.left,y:r.top,w:r.width,h:r.height,r:getComputedStyle(t).borderRadius||'12px'},x=papan?r.left+r.width/2:e.clientX,y=papan?r.top+r.height/2:e.clientY;
  if(t.id!=='rzBunyi')bunyi(jenis(t));
  if(r.height<innerHeight*.7)setTimeout(()=>cahaya(k,x,y),0)},true);
/* ---- suis bunyi di sebelah butang cerah/gelap ---- */
const IK=b=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="${b?'M16 9a4 4 0 010 6M18.5 6.500a8 8 0 010 11':'M16.500 9.500l5 5M21.500 9.500l-5 5'}"/></svg>`;
function suis(rujuk){const b=document.createElement('button');b.type='button';b.id='rzBunyi';b.className=rujuk.className;const k=()=>{b.innerHTML=IK(hidup);b.setAttribute('aria-pressed',hidup);b.setAttribute('aria-label','Bunyi tekan');b.title=hidup?'Bunyi tekan: hidup':'Bunyi tekan: tutup'};k();
  b.onclick=()=>{hidup=!hidup;try{localStorage.razbunyi=hidup?'1':'0'}catch{}k();if(hidup)bunyi('hidup')};rujuk.after(b);return b}
if(document.getElementById('pagar')){const u=setInterval(()=>{const t=document.querySelector('#barA #bukatema');if(t&&!document.getElementById('rzBunyi'))suis(t);if(t)clearInterval(u)},600)}   /* bar hanya wujud selepas log masuk */
window.RZTEKAN={bunyi,cahaya,suis,kira:0,jenis};
})();

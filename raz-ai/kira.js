/* Raz Ai: kira muat turun dan pemasangan, dan beritahu pemilik.
   Setiap telefon dikira sekali sahaja bagi setiap jenis. Yang disimpan hanya jenis, Android/iPhone/Komputer dan masa. Tiada nama, e-mel atau nombor.
   Firestore: muat/{16 huruf rawak}_{muat|pasang} = {j, os, at}. Hanya pemilik boleh membaca. */
(()=>{'use strict';
if(window.RZKIRA)return;
const PID='raz-ai-b9f32',KEY='AIzaSyA0vuXCMgGSxXrzMEqpyakuHCFsLayXN40',URLF=`https://firestore.googleapis.com/v1/projects/${PID}/databases/(default)/documents`,NM=`projects/${PID}/databases/(default)/documents/`;
const S={g(k){try{return localStorage['razkira_'+k]||''}catch{return''}},s(k,v){try{localStorage['razkira_'+k]=v}catch{}},d(k){try{delete localStorage['razkira_'+k]}catch{}}};
const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||/Mac/.test(ua)&&navigator.maxTouchPoints>1,OS=ios?'iPhone':/Android/.test(ua)?'Android':'Komputer';
const ID=()=>{let i=S.g('id');if(!/^[a-f0-9]{16}$/.test(i)){i=[...crypto.getRandomValues(new Uint8Array(8))].map(x=>x.toString(16).padStart(2,'0')).join('');S.s('id',i)}return i};
/* notis ke telefon pemilik: halaman panggil fungsi razai-notis di Supabase, dan fungsi itu menghantar notis (Web Push) ke telefon pemilik. Kunci di bawah ialah kunci awam (anon). Tiada maklumat peribadi dihantar. */
const KA='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF6a3l5cWhrY3RpemNiYXl6dXNwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg2MzUwNTUsImV4cCI6MjExNDIxMTA1NX0.UXvgUVJJ3I9ci_a-zGEIuOv6wFdQJyhJmYVRDcBmZDE';
const panggil=b=>fetch('https://qzkyyqhkctizcbayzusp.supabase.co/functions/v1/razai-notis',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json',apikey:KA,Authorization:'Bearer '+KA},body:JSON.stringify(b)});
const telefon=j=>panggil({j,os:OS}).catch(()=>{});
const minta=()=>{if(!S.g('tuan'))telefon('minta')};   /* orang baharu minta kod: pemilik dapat notis, tanpa nama atau nombor */
async function hantar(j){if(S.g('tuan')||S.g('siap_'+j))return;S.s('tunggu_'+j,'1');
  try{const r=await fetch(URLF+':commit?key='+KEY,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({writes:[{update:{name:NM+'muat/'+ID()+'_'+j,fields:{j:{stringValue:j},os:{stringValue:OS}}},updateTransforms:[{fieldPath:'at',setToServerValue:'REQUEST_TIME'}],currentDocument:{exists:false}}]})});
    if(r.ok)telefon(j);if(r.ok||r.status===409){S.s('siap_'+j,'1');S.d('tunggu_'+j)}}catch{}}   /* gagal: dicuba semula pada lawatan seterusnya */
const dipasang=()=>{try{return navigator.standalone===true||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: minimal-ui)').matches}catch{return false}};
const apk=document.getElementById('apk');if(apk&&!ios)apk.addEventListener('click',()=>hantar('muat'));
if(S.g('tunggu_muat'))hantar('muat');
if(S.g('tunggu_pasang')||dipasang())hantar('pasang');
addEventListener('appinstalled',()=>hantar('pasang'));

/* ---------- pemilik sahaja ---------- */
const PRT=`    match /muat/{id} { allow read, delete: if tuan(); allow create: if id.matches('^[a-f0-9]{16}_(muat|pasang)$') && request.resource.data.keys().hasOnly(['j', 'os', 'at']) && request.resource.data.j in ['muat', 'pasang'] && request.resource.data.os in ['Android', 'iPhone', 'Komputer'] && request.resource.data.at == request.time; }\n`;
const el=(t,o={},...k)=>{const e=document.createElement(t);Object.assign(e,o);if(o.style)e.style.cssText=o.style;e.append(...k);return e};
const ayat=x=>x.j==='muat'?'Seseorang memuat turun Raz Ai':x.os==='iPhone'?'Raz Ai dipasang pada iPhone':x.os==='Komputer'?'Raz Ai dipasang pada komputer':'Raz Ai dipasang pada telefon Android';
const lepas=m=>{const x=Math.max(0,Math.round((Date.now()-m)/6e4));return x<1?'baru sahaja':x<60?x+' minit lalu':x<1440?Math.floor(x/60)+' jam lalu':new Date(m).toLocaleDateString('ms-MY',{day:'numeric',month:'short',year:'numeric'})};
let jalan=false;
function pemilik(db,auth){if(jalan)return;jalan=true;S.s('tuan','1');for(const k of['tunggu_muat','tunggu_pasang'])S.d(k);
  const bt=document.getElementById('bukapantau'),pt=document.getElementById('pantau'),ls=document.getElementById('ptsegar');if(!bt||!pt||!ls)return;
  document.head.append(el('style',{textContent:`#bukapantau{position:relative}#rkB{position:absolute;top:-6px;right:-6px;min-width:22px;height:22px;padding:0 6px;border-radius:11px;background:#d4222a;color:#fff;font:800 13px/22px system-ui,sans-serif;text-align:center;box-sizing:border-box}
#rkK{border:1px solid var(--line);border-radius:16px;padding:14px;margin-bottom:12px;display:grid;gap:10px}#rkK h3,#rkK p{margin:0}#rkK .ptk{margin:0}#rkK li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;width:100%;box-sizing:border-box;margin:0;padding:8px 0;border-top:1px solid var(--line)}#rkK ul{list-style:none;margin:0;padding:0}#rkK li span{margin:0;min-width:0}#rkK li span+span{white-space:nowrap}
#rkN{position:fixed;inset:auto 12px calc(16px + env(safe-area-inset-bottom)) 12px;margin:0 auto;width:auto;max-width:420px;border:2px solid #ffd76a;border-radius:16px;padding:14px 16px;background:#1b160c;color:#fff6df;box-shadow:0 10px 34px rgba(0,0,0,.55),0 0 22px rgba(255,200,70,.35);font:600 16px/1.4 Figtree,system-ui,sans-serif;text-align:left;cursor:pointer;min-height:48px}#rkN small{display:block;font-weight:400;font-size:14px;color:#d8c99e}`}));
  const A=el('b',{textContent:'0'}),B=el('b',{textContent:'0'}),C=el('b',{textContent:'0'}),H=el('p',{className:'soft'}),U=el('ul'),K=el('section',{id:'rkK'},el('h3',{textContent:'Muat turun dan pemasangan'}),el('div',{className:'ptk'},el('div',{},A,el('span',{textContent:'muat turun APK'})),el('div',{},B,el('span',{textContent:'dipasang Android'})),el('div',{},C,el('span',{textContent:'dipasang iPhone'}))),H,U),NB=el('button',{type:'button',className:'go'}),NU=el('button',{type:'button',textContent:'Uji notis',hidden:true}),NM=el('p',{className:'soft'});
  NM.setAttribute('role','status');K.append(el('div',{style:'display:grid;gap:8px'},NB,NU,NM));ls.after(K);
  /* notis ke telefon ini, walaupun Raz Ai ditutup */
  const boleh='serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window;let SW=null,langgan=null;
  const tuanP=async b=>{const x=await(await panggil({...b,t:await auth.currentUser.getIdToken()})).json().catch(()=>({}));if(!x.ok)throw Error(x.sebab||'gagal');return x};
  const rupa=()=>{NB.hidden=!boleh;NU.hidden=!langgan;NB.textContent=langgan?'Matikan notis telefon ini':'Hidupkan notis telefon ini';NB.className=langgan?'':'go';if(!boleh)NM.textContent=ios&&!dipasang()?'Untuk notis di iPhone: dalam Safari, tekan Kongsi, Tambah ke Skrin Utama, kemudian buka Raz Ai dari ikon itu dan kembali ke sini.':'Pelayar ini tidak menyokong notis. Buka Raz Ai dalam Chrome.'};
  rupa();if(boleh)navigator.serviceWorker.getRegistration('./').then(async g=>{if(g?.active?.scriptURL.includes('notis-sw')){SW=g;langgan=await g.pushManager.getSubscription();rupa();if(langgan)NM.textContent='Notis telefon ini hidup.'}}).catch(()=>{});
  const bait=k=>Uint8Array.from(atob(k.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
  const sedia=g=>g.active?Promise.resolve(g):new Promise((y,x)=>{const w=g.installing||g.waiting,h=setTimeout(()=>x(Error('sw')),15000);if(!w)return x(Error('sw'));w.addEventListener('statechange',()=>{if(w.state==='activated'){clearTimeout(h);y(g)}})});
  NB.onclick=async()=>{if(NB.disabled)return;NB.disabled=true;try{
      if(langgan){const s=langgan.toJSON();await tuanP({a:'buang',s});await langgan.unsubscribe();langgan=null;NM.textContent='Notis telefon ini dimatikan.';return}
      if(await Notification.requestPermission()!=='granted'){NM.textContent='Notis disekat. Benarkan notis untuk Raz Ai dalam tetapan telefon, kemudian tekan semula.';return}
      NM.textContent='Menghidupkan notis';const{kunci}=await tuanP({a:'kunci'});SW=await sedia(await navigator.serviceWorker.register('notis-sw.js',{scope:'./'}));
      const s=await SW.pushManager.getSubscription()||await SW.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bait(kunci)});await tuanP({a:'daftar',s:s.toJSON()});langgan=s;NM.textContent='Notis hidup, walaupun Raz Ai ditutup. Tekan Uji notis untuk cuba.'
    }catch(e){NM.textContent='Notis tidak dapat ditukar sekarang. Semak internet, kemudian cuba lagi.'}finally{NB.disabled=false;rupa()}};
  NU.onclick=async()=>{NU.disabled=true;try{const x=await tuanP({a:'uji'});NM.textContent=x.siap?'Notis ujian sudah dihantar. Lihat skrin telefon anda.':'Notis ujian tidak sampai. Matikan, kemudian hidupkan semula.'}catch{NM.textContent='Ujian gagal. Cuba lagi sekejap.'}finally{NU.disabled=false}};
  const lencana=el('span',{id:'rkB',hidden:true});bt.append(lencana);
  let lihat=+S.g('lihat')||0,dulu=null,D=[],jam;
  const baru=()=>D.filter(x=>x.at>lihat);
  const tandaL=()=>{const n=baru().length;if(!lencana.isConnected)bt.append(lencana);lencana.hidden=!n;lencana.textContent=n>=30?'30+':n;bt.setAttribute('aria-label',n?`Pantau, ${n} muat turun atau pemasangan baharu`:'Pantau')};
  const sudah=()=>{lihat=Math.max(lihat,...D.map(x=>x.at));S.s('lihat',lihat);tandaL()};
  function notis(L){if(!L.length)return;document.getElementById('rkN')?.remove();clearTimeout(jam);
    const n=el('button',{type:'button',id:'rkN'},L.length===1?ayat(L[0]):`${L.length} muat turun atau pemasangan baharu`,el('small',{textContent:(L.length===1?L[0].os+', '+lepas(L[0].at):'Terbaharu: '+lepas(L[0].at))+'. Tekan untuk lihat.'}));n.setAttribute('aria-live','polite');
    if(n.showPopover)n.popover='manual';document.body.append(n);try{n.showPopover?.()}catch{}n.onclick=()=>{n.remove();if(!pt.open)bt.click();K.scrollIntoView({block:'center'})};jam=setTimeout(()=>n.remove(),9000);try{window.RZTEKAN?.bunyi('hidup')}catch{}}
  const syarat=(f,o,v)=>({fieldFilter:{field:{fieldPath:f},op:o,value:v}}),sv=s=>({stringValue:s});
  async function kira(...F){const t=await auth.currentUser.getIdToken(),r=await fetch(URLF+':runAggregationQuery',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({structuredAggregationQuery:{structuredQuery:{from:[{collectionId:'muat'}],where:F.length>1?{compositeFilter:{op:'AND',filters:F}}:F[0]},aggregations:[{alias:'n',count:{}}]}})});if(!r.ok)throw Error(r.status);return+(await r.json())[0].result.aggregateFields.n.integerValue}
  async function jumlah(){const h=new Date();h.setHours(0,0,0,0);try{const[a,b,c,d]=await Promise.all([kira(syarat('j','EQUAL',sv('muat'))),kira(syarat('j','EQUAL',sv('pasang')),syarat('os','EQUAL',sv('Android'))),kira(syarat('j','EQUAL',sv('pasang')),syarat('os','EQUAL',sv('iPhone'))),kira(syarat('at','GREATER_THAN_OR_EQUAL',{timestampValue:h.toISOString()}))]);A.textContent=a;B.textContent=b;C.textContent=c;H.textContent=`Hari ini: ${d} baharu. Setiap telefon dikira sekali sahaja.`}catch{H.textContent='Jumlah tidak dapat dikira sekarang. Semak internet, kemudian buka semula panel ini.'}}
  const senarai=()=>U.replaceChildren(...(D.length?D.slice(0,8).map(x=>el('li',{},el('span',{textContent:ayat(x)}),el('span',{className:'soft',textContent:lepas(x.at)}))):[el('li',{},el('span',{className:'soft',textContent:'Belum ada muat turun direkodkan.'}))]));
  function dengar(){db.collection('muat').orderBy('at','desc').limit(30).onSnapshot(q=>{D=q.docs.map(d=>{const x=d.data();return{id:d.id,j:x.j,os:x.os,at:x.at?.toMillis?.()||Date.now()}});
      const b=dulu?D.filter(x=>!dulu.has(x.id)&&x.at>lihat):baru();dulu=new Set([...(dulu||[]),...D.map(x=>x.id)]);senarai();jumlah();tandaL();notis(b);if(pt.open)sudah()},
    e=>{H.textContent=e.code==='permission-denied'?'Kiraan belum dihidupkan. Peraturan Firebase perlu dipasang sekali.':'Kiraan terputus. Buka semula Raz Ai.'})}
  new MutationObserver(()=>{if(pt.open){senarai();setTimeout(sudah,1500)}}).observe(pt,{attributes:true,attributeFilter:['open']});
  dengar()}
window.RZKIRA={hantar,pemilik,PRT,minta};
})();

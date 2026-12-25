(()=>{'use strict';
const $=i=>document.getElementById(i),tidur=m=>new Promise(r=>setTimeout(r,m));
let buka=false;try{buka=sessionStorage.razfolder==='1'}catch{}
if(!buka){$('pintu').hidden=false;return}
$('isi').hidden=false;
const GAYA=[['Kartun 3D','cute 3D animated cartoon film style, soft lighting, detailed'],['Anime','original anime style, vibrant colours, clean line art'],['Cat air','soft watercolour storybook illustration'],['Tanah liat','clay stop-motion style, handmade texture'],['Komik','colourful comic book illustration, bold ink lines'],['Seram','spooky moody cartoon style, misty night, dramatic light'],['Pemandangan','beautiful realistic landscape, cinematic light, highly detailed']];
const BENTUK={tegak:['Tegak, TikTok',576,1024],lebar:['Lebar, YouTube',1024,576],petak:['Petak, Facebook',768,768]};
const NAMA={'lili-kuih':'Lili Kuih','wira-sinar':'Wira Sinar','panda-buluh':'Panda Buluh','suri-bintang':'Suri Bintang','awie-wau':'Awie Wau','mira-kilat':'Mira Kilat','raja-rimau':'Raja Rimau','arnab-kapas':'Arnab Kapas','ayam-jagung':'Ayam Jagung','ikan-sinar':'Ikan Sinar','naga-delima':'Naga Delima','cik-kabus':'Cik Kabus','tok-awan':'Tok Awan','nek-pandan':'Nek Pandan','gajah-biru':'Gajah Biru','polis-jaya':'Polis Jaya'};
const LTX='https://lightricks-ltx-2-5.hf.space',WAN='https://zerogpu-aoti-wan2-2-fp8da-aoti-faster.hf.space',FLUX='https://black-forest-labs-flux-1-schnell.hf.space';
const pilihan={gG:0,vG:0};let sumber=null,sibuk=false;
for(const id of['gB','vB'])$(id).innerHTML=Object.entries(BENTUK).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('');
document.querySelectorAll('.pj').forEach(e=>e.innerHTML='<option value="2">2 saat (jimat had)</option><option value="3">3 saat</option><option value="5">5 saat</option>');
document.querySelectorAll('.hv').forEach(e=>e.textContent='Percuma dengan had harian. Bila had habis, Raz Ai buat video mudah daripada gambar supaya awak tetap dapat hasil.');
for(const id of['gG','vG'])GAYA.forEach((g,i)=>{const b=document.createElement('button');b.type='button';b.textContent=g[0];b.setAttribute('aria-pressed',i===0);b.onclick=()=>{pilihan[id]=i;[...$(id).children].forEach((x,j)=>x.setAttribute('aria-pressed',i===j))};$(id).append(b)});
/* simpanan dalam telefon */
const db=new Promise(r=>{try{const q=indexedDB.open('razpercuma',1);q.onupgradeneeded=()=>q.result.createObjectStore('h',{keyPath:'id'});q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch{r(null)}});
const sementara=[];
const idb=async(m,a,w)=>{const d=await db;if(!d)return null;return new Promise(r=>{try{const t=d.transaction('h',w?'readwrite':'readonly'),q=t.objectStore('h')[m](a);let v;q.onsuccess=()=>v=q.result;t.oncomplete=()=>r(w?true:v);t.onerror=t.onabort=()=>r(null)}catch{r(null)}})};
const baca=async()=>[...((await idb('getAll'))||[]).map(x=>({...x,blob:new Blob([x.data],{type:x.jenis})})),...sementara].sort((a,b)=>b.id-a.id);
async function simpan(blob,teks){const x={id:Date.now(),jenis:blob.type,data:await blob.arrayBuffer(),teks};if(!await idb('put',x,1))sementara.push({...x,blob});return{...x,blob}}
async function muatTurun(x){const v=x.jenis.startsWith('video'),n='raz-ai-'+x.id+(v?'.mp4':x.jenis.includes('png')?'.png':x.jenis.includes('webp')?'.webp':'.jpg'),f=new File([x.blob],n,{type:x.jenis});
 if(/iPhone|iPad|Android/i.test(navigator.userAgent)&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(x.blob);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}
const btn=(t,f,c='')=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.className=c;b.onclick=f;return b};
function media(x){const v=x.jenis.startsWith('video'),e=document.createElement(v?'video':'img');e.src=URL.createObjectURL(x.blob);if(v){e.controls=e.playsInline=e.loop=true}else e.alt=x.teks||'Gambar AI';return e}
function guna(x){sumber={jenis:'g',id:x.id,blob:x.blob};papar('gerak')}
function tunjuk(x){const h=$('hasil');h.replaceChildren(media(x),btn('Simpan ke telefon',()=>muatTurun(x),'go'));if(!x.jenis.startsWith('video'))h.append(btn('Jadikan video',()=>guna(x)))}
/* paparan */
async function papar(v){for(const k of['gambar','video','gerak','galeri'])$('v-'+k).hidden=k!==v;[...$('jubin').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));$('kerja').hidden=v==='galeri'||(!sibuk&&!$('hasil').children.length&&$('msg').hidden);history.replaceState(null,'','#'+v);
 if(v==='galeri')await galeri();if(v==='gerak')await senarai();$('v-'+v).scrollIntoView({behavior:'smooth'})}
$('jubin').onclick=e=>{const b=e.target.closest('button');if(b)papar(b.dataset.v)};
async function galeri(){const L=await baca();$('kosong').hidden=L.length>0;$('gl').replaceChildren(...L.map(x=>{const d=document.createElement('div');d.append(media(x),btn('Simpan',()=>muatTurun(x)));if(!x.jenis.startsWith('video'))d.append(btn('Jadikan video',()=>guna(x)));const p=btn('Padam',async()=>{if(p.dataset.y!=='1'){p.dataset.y='1';p.textContent='Tekan lagi untuk padam';return}await idb('delete',x.id,1);const i=sementara.findIndex(q=>q.id===x.id);if(i>=0)sementara.splice(i,1);galeri()});d.append(p);return d}))}
async function senarai(){const G=(await baca()).filter(x=>!x.jenis.startsWith('video')).slice(0,12),h=$('rP');h.replaceChildren();if(!sumber)sumber={jenis:'w',id:'panda-buluh'};
 const tambah=(s,src,n,isi)=>{const b=btn('',()=>{sumber=s;[...h.children].forEach(x=>x.setAttribute('aria-pressed',x===b))}),i=new Image,t=document.createElement('span');i.src=src;i.alt='';if(isi)i.className='isi';t.textContent=n;b.append(i,t);b.setAttribute('aria-pressed',sumber.jenis===s.jenis&&sumber.id===s.id);h.append(b)};
 G.forEach(x=>tambah({jenis:'g',id:x.id,blob:x.blob},URL.createObjectURL(x.blob),'Gambar saya',1));Object.entries(NAMA).forEach(([k,n])=>tambah({jenis:'w',id:k},'w/'+k+'.webp',n));h.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'center'})}
/* status */
let jam=0;const butir=e=>{const d=document.createElement('details'),m=document.createElement('summary');m.textContent='Butiran teknikal';m.style.cssText='cursor:pointer;min-height:32px;font-size:14px';d.append(m,Object.assign(document.createElement('small'),{textContent:String(e?.message||e).slice(0,400)}));d.style.overflowWrap='anywhere';return d};
function kata(t,o={}){$('kerja').hidden=false;$('msg').hidden=!t;$('mT').textContent=t;$('mP').hidden=!o.jalan;$('mB').hidden=!o.b;if(o.b){$('mB').textContent=o.b;$('mB').onclick=o.f}}
function kira(t){const m=Date.now();clearInterval(jam);const p=()=>{const s=Math.round((Date.now()-m)/1000);kata(`${t} ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}. Biarkan skrin ini terbuka.`,{jalan:1})};p();jam=setInterval(p,1000)}
class Had extends Error{}class Tunggu extends Error{}
const LARANG=/\b(bogel|telanjang|lucah|seks|seksi|bugil|porno?|nudes?|nudity|naked|sex|sexy|nsfw|topless|lingerie|bikini|hentai|undress\w*)\b/i;
/* terjemah ke Inggeris supaya enjin lebih faham; kalau gagal, guna tulisan asal */
async function inggeris(t){let bh='ms';try{bh=({zh:'zh-CN',fil:'tl'})[localStorage.razpaparan]||localStorage.razpaparan||'ms'}catch{}if(bh==='en')return t;try{const r=await fetch('https://api.mymemory.translated.net/get?langpair='+encodeURIComponent(bh+'|en')+'&q='+encodeURIComponent(t.slice(0,480)),{signal:AbortSignal.timeout(9000)}),j=await r.json(),o=j.responseData?.translatedText;return j.responseStatus==200&&o&&!/MYMEMORY|INVALID/i.test(o)?o:t}catch{return t}}
/* Hugging Face (Gradio): sertai giliran, kemudian dengar perkembangan */
const TETAP={};
async function space(A,api,data,kt){
 TETAP[A]??=fetch(A+'/config').then(r=>{if(!r.ok)throw Error('config '+r.status);return r.json()}).catch(e=>{delete TETAP[A];throw e});
 const c=await TETAP[A],d=c.dependencies.find(x=>x.api_name===api);if(!d)throw Error('tiada '+api);
 const P=A+(c.api_prefix||''),h=Math.random().toString(36).slice(2,13);
 const r=await fetch(P+'/queue/join',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({data,event_data:null,fn_index:d.id,trigger_id:null,session_hash:h})});if(!r.ok)throw Error('giliran '+r.status+' '+(await r.text()).slice(0,160));
 const s=await fetch(P+'/queue/data?session_hash='+h,{signal:AbortSignal.timeout(6e5)});if(!s.ok)throw Error('strim '+s.status);
 const rd=s.body.getReader(),de=new TextDecoder;let b='';
 try{for(;;){const{done,value}=await rd.read();if(value)b+=de.decode(value,{stream:true});let i;while((i=b.indexOf('\n'))>=0){const l=b.slice(0,i).trim();b=b.slice(i+1);if(!l.startsWith('data:'))continue;const m=JSON.parse(l.slice(5));
   if(m.msg==='estimation'&&kt&&m.rank>0)kira(kt+', giliran ke-'+(m.rank+1));else if(m.msg==='process_starts'&&kt)kira(kt);
   else if(m.msg==='process_completed'){if(m.success)return m.output.data;const o=m.output||{},x=[o.title,o.error].filter(Boolean).join(': ').replace(/<[^>]*>/g,' ')||'ralat tanpa butiran';throw /quota|exceeded/i.test(x)?new Had(x):Error(x)}
   else if(m.msg==='unexpected_error')throw Error(m.message||'ralat pelayan')}
  if(done)throw Error('terputus')}}finally{rd.cancel().catch(()=>{})}}
async function ambil(A,o){const f=o?.video||o,p=f?.path;if(!p&&!f?.url)throw Error('tiada fail');const r=await fetch(f.url||A+'/gradio_api/file='+p);if(!r.ok)throw Error('fail '+r.status);return r.blob()}
async function hantar(A,blob){const f=new FormData;f.append('files',blob,'gambar.jpg');const r=await fetch(A+'/gradio_api/upload',{method:'POST',body:f});if(!r.ok)throw Error('muat naik '+r.status);return{path:(await r.json())[0],orig_name:'gambar.jpg',mime_type:'image/jpeg',meta:{_type:'gradio.FileData'}}}
/* enjin gambar */
async function polli(p,w,h){const r=await fetch('https://image.pollinations.ai/prompt/'+encodeURIComponent(p)+`?width=${w}&height=${h}&safe=true&seed=${Math.floor(Math.random()*1e9)}`,{signal:AbortSignal.timeout(12e4)});if(r.status===402||r.status===429)throw new Tunggu(r.headers.get('Retry-After')||'45');const b=await r.blob();if(!r.ok||!b.type.startsWith('image'))throw Error('gambar '+r.status);return b}
const flux=async(p,w,h)=>ambil(FLUX,(await space(FLUX,'infer',[p,0,true,w,h,4],'Melukis dengan FLUX'))[0]);
async function gambar(p,w,h,e){if(e==='f')try{return await flux(p,w,h)}catch(x){console.warn(x);nota='FLUX tidak dapat digunakan sekarang (had habis atau sibuk), jadi gambar ini dilukis oleh Pollinations.'}
 for(let n=0;n<3;n++){try{kira('Melukis gambar');return await polli(p,w,h)}catch(x){if(!(x instanceof Tunggu)){kira('Enjin pertama sibuk, mencuba enjin kedua');return flux(p,w,h)}clearInterval(jam);for(let s=Math.min(90,Math.max(5,+x.message||45));s>0;s--){kata(`Had percuma: gambar seterusnya bermula sendiri dalam ${s} saat.`,{jalan:1});await tidur(1000)}}}throw new Had('polli')}
/* gambar sumber dijadikan JPEG pada saiz yang enjin terima */
async function sedia(s){const i=new Image;i.src=s.jenis==='w'?'w/'+s.id+'.webp':URL.createObjectURL(s.blob);await i.decode();const c=document.createElement('canvas'),w=s.jenis==='w';let W=576,H=1024;if(!w){const r=i.naturalWidth/i.naturalHeight;[W,H]=r>1.2?[1024,576]:r<.83?[576,1024]:[768,768]}c.width=W;c.height=H;const x=c.getContext('2d');
 if(w){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#8fd0f2');g.addColorStop(.62,'#e9f7ff');g.addColorStop(.63,'#9ad06a');g.addColorStop(1,'#5fa844');x.fillStyle=g;x.fillRect(0,0,W,H);const k=Math.min(W*.92/i.naturalWidth,H*.72/i.naturalHeight),a=i.naturalWidth*k,b=i.naturalHeight*k;x.fillStyle='#2f6a2a55';x.beginPath();x.ellipse(W/2,H*.9,a*.33,H*.018,0,0,7);x.fill();x.drawImage(i,(W-a)/2,H*.9-b,a,b)}
 else{const k=Math.max(W/i.naturalWidth,H/i.naturalHeight),a=i.naturalWidth*k,b=i.naturalHeight*k;x.drawImage(i,(W-a)/2,(H-b)/2,a,b)}
 return{W,H,watak:w?i:null,blob:await new Promise(r=>c.toBlob(r,'image/jpeg',.92))}}
const ltx=async(p,g,W,H,s)=>ambil(LTX,(await space(LTX,'run',[p,g?await hantar(LTX,g):null,H,W,s,42,'conv',false,true,true],'Menjana video dengan LTX'))[0]);
const NEG='nudity, static, blurry, low quality, deformed, extra fingers, text, watermark';
const wan=async(p,g,s)=>ambil(WAN,(await space(WAN,'generate_video',[await hantar(WAN,g),p,4,NEG,s,1,1,42,true],'Menjana video dengan Wan'))[0]);
/* video gerak kamera: dibuat dalam telefon ini, tiada had */
let nota='';
const mux=()=>window.Mp4Muxer?Promise.resolve():new Promise((r,j)=>{const e=document.createElement('script');e.src='../mp4-muxer.min.js';e.onload=r;e.onerror=()=>j(Error('mp4'));document.head.append(e)});
async function kamera(blob,W,H,watak){
 kira('Membuat video dalam telefon ini');const S=5,F=30,N=S*F,i=await createImageBitmap(blob),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{alpha:false});
 const titik=Array.from({length:26},(_,n)=>[(n*.618)%1,(n*.377)%1,1.5+n%4,.04+(n%5)*.012]),arah=Math.random()<.5?1:-1;
 const lukis=n=>{const t=n/F,f=n/(N-1),e=f*f*(3-2*f);
  if(watak){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#8fd0f2');g.addColorStop(.62,'#e9f7ff');g.addColorStop(.63,'#9ad06a');g.addColorStop(1,'#5fa844');x.fillStyle=g;x.fillRect(0,0,W,H);
   x.fillStyle='#ffffffcc';for(const[a,b,r]of[[.2,.14,.07],[.72,.23,.09],[.45,.36,.05]]){const X=((a+t*.014)%1.3-.12)*W;x.beginPath();x.ellipse(X,b*H,r*W*1.7,r*W*.6,0,0,7);x.ellipse(X+r*W,b*H-r*W*.35,r*W,r*W*.6,0,0,7);x.fill()}
   const l=Math.abs(Math.sin(t*Math.PI*1.2)),k=Math.min(W*.92/watak.naturalWidth,H*.72/watak.naturalHeight)*(1+.05*e),a=watak.naturalWidth*k,b=watak.naturalHeight*k,q=1-.035*(1-l);
   x.fillStyle='#2f6a2a55';x.beginPath();x.ellipse(W/2,H*.9,a*.33*(1-.25*l),H*.018,0,0,7);x.fill();x.save();x.translate(W/2,H*.9-l*H*.035);x.rotate(Math.sin(t*Math.PI*1.2)*.045);x.scale(2-q,q);x.drawImage(watak,-a/2,-b,a,b);x.restore()}
  else{const z=1.06+.2*e,a=Math.max(W/i.width,H/i.height)*z,w=i.width*a,h=i.height*a;x.drawImage(i,(W-w)/2+arah*(e-.5)*(w-W)*.7,(H-h)/2-(e-.5)*(h-H)*.35,w,h);
   for(const[p,q,r,v]of titik){const X=(p+Math.sin(t*.8+p*9)*.02)*W,Y=((q-t*v+2)%1)*H;x.globalAlpha=.22+.22*Math.sin(t*2.2+p*20);x.fillStyle='#fff6cf';x.beginPath();x.arc(X,Y,r,0,7);x.fill()}x.globalAlpha=1}};
 const cfg={codec:'avc1.42001f',width:W,height:H,bitrate:4e6,framerate:F};
 if(window.VideoEncoder&&(await VideoEncoder.isConfigSupported(cfg).catch(()=>({}))).supported){await mux();const m=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:W,height:H,frameRate:F},fastStart:'in-memory'});let r=null;const v=new VideoEncoder({output:(a,b)=>m.addVideoChunk(a,b),error:e=>r=e});v.configure(cfg);
  for(let n=0;n<N;n++){if(r)throw r;lukis(n);const f=new VideoFrame(c,{timestamp:Math.round(n*1e6/F),duration:Math.round(1e6/F)});v.encode(f,{keyFrame:n%F===0});f.close();while(v.encodeQueueSize>6)await tidur(4);if(n%8===0)await tidur(0)}await v.flush();v.close();if(r)throw r;m.finalize();return new Blob([m.target.buffer],{type:'video/mp4'})}
 const J=['video/mp4','video/webm'].find(t=>window.MediaRecorder?.isTypeSupported(t));if(!J)throw Error('telefon ini tidak boleh membuat fail video');lukis(0);const q=new MediaRecorder(c.captureStream(F),{mimeType:J,videoBitsPerSecond:4e6}),L=[];q.ondataavailable=e=>e.data.size&&L.push(e.data);const siap=new Promise(r=>q.onstop=r);q.start(500);const m0=performance.now();for(;;){const n=Math.floor((performance.now()-m0)/1000*F);if(n>=N)break;lukis(n);await new Promise(requestAnimationFrame)}q.stop();await siap;return new Blob(L,{type:J})}
async function klip(p,g,W,H,s,watak,pg){let had=false;
 try{kira('Menjana video dengan LTX');return await ltx(p,g,W,H,s)}catch(e){console.warn(e);had=e instanceof Had}
 if(!g)g=await gambar(pg||p,W,H,'p');
 if(!had)try{kira('LTX sibuk, menjana video dengan Wan');return await wan(p,g,s)}catch(e){console.warn(e);had=e instanceof Had}
 nota=(had?'Had percuma Video AI sudah habis buat masa ini':'Enjin Video AI sedang sibuk')+', jadi Raz Ai buat video daripada gambar dengan gerakan mudah. Untuk gerakan AI penuh, cuba lagi '+(had?'esok.':'sebentar nanti.');
 return kamera(g,W,H,watak)}
/* jalankan satu kerja */
async function kerja(medan,f){if(sibuk)return;const t=$(medan).value.trim();if(!t){$('hasil').replaceChildren();kata('Tulis dahulu apa yang awak mahu.');$(medan).focus();return}
 if(LARANG.test(t)){kata('Raz Ai tidak menjana kandungan lucah. Cuba tulis idea lain.');return}
 sibuk=true;nota='';['gJ','vJ','rJ'].forEach(i=>$(i).disabled=true);$('hasil').replaceChildren();kira('Menyediakan');$('kerja').scrollIntoView({behavior:'smooth',block:'center'});let kunci=null;try{kunci=await navigator.wakeLock?.request('screen')}catch{}
 try{const e=await inggeris(t);if(LARANG.test(e))throw Error('larang');const b=await f(e);if(!b?.size)throw Error('kosong');const x=await simpan(b,t);clearInterval(jam);kata('Siap. '+(nota||'Hasil ini juga ada dalam Simpanan saya.'));tunjuk(x)}
 catch(e){clearInterval(jam);console.warn(e);kata(e instanceof Had?'Had percuma hari ini sudah habis untuk telefon atau internet ini. Cuba lagi esok. ':!navigator.onLine?'Tiada internet. Sambung semula, kemudian cuba lagi.':'Enjin percuma sedang sibuk atau menolak permintaan ini. Tulisan awak masih ada, jadi cuba lagi sebentar nanti.',{b:e instanceof Had?null:'Cuba lagi',f:()=>kerja(medan,f)});$('hasil').replaceChildren(butir(e))}
 finally{clearInterval(jam);sibuk=false;['gJ','vJ','rJ'].forEach(i=>$(i).disabled=false);kunci?.release?.().catch(()=>{})}}
$('gJ').onclick=()=>kerja('gT',p=>{const[,w,h]=BENTUK[$('gB').value];return gambar(p+', '+GAYA[pilihan.gG][1],w,h,$('gE').value)});
$('vJ').onclick=()=>kerja('vT',p=>{const[,w,h]=BENTUK[$('vB').value];return klip(p+'. Style: '+GAYA[pilihan.vG][1],null,w,h,+$('vP').value)});
$('rJ').onclick=()=>kerja('rT',async p=>{const s=await sedia(sumber);return klip(p+'. Smooth natural motion, keep the character design unchanged.',s.blob,s.W,s.H,+$('rL').value,s.watak)});
const v0=location.hash.slice(1);if(['gambar','video','gerak','galeri'].includes(v0))papar(v0);
})();

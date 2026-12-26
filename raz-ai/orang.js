/* Raz Ai: Orang bergerak. Satu gambar dihantar kepada enjin AI video percuma di Hugging Face (LTX, kemudian Wan) dan pulang sebagai klip.
   Pergerakan dipilih daripada senarai tetap sahaja. */
window.ORANG=(()=>{'use strict';
const LTX='https://lightricks-ltx-2-5.hf.space',WAN='https://zerogpu-aoti-wan2-2-fp8da-aoti-faster.hf.space';
const JAGA=' Keep the same person, face, clothes and place. Fully clothed, family friendly. Natural realistic body motion, camera follows smoothly. No text.';
const AKSI={
 jalan:['Berjalan','The character walks forward naturally toward the camera with full walking steps: legs step one after the other, arms swing, body weight shifts.'],
 cakap:['Bercakap','The character talks to the viewer: the mouth opens and closes clearly as in speech, eyes blink, the head nods and the hands gesture naturally.'],
 jalancakap:['Berjalan sambil bercakap','The character walks forward with full natural steps, arms swinging, while talking: the mouth moves clearly as in speech.'],
 lari:['Berlari','The character runs forward with full running strides, arms pumping, hair and clothes moving.'],
 lambai:['Melambai','The character smiles, raises one hand and waves hello to the viewer.'],
 senyum:['Senyum dan toleh','The character slowly turns the head, looks at the viewer and smiles warmly, eyes blinking.'],
 sedih:['Sedih','The character looks down sadly, sighs, shoulders drop, and wipes the eyes with one hand.'],
 terkejut:['Terkejut','The character suddenly looks up in surprise, eyes wide, steps back and raises both hands.'],
 menari:['Menari','The character does a cheerful simple dance on the spot, moving arms and legs to a beat.']};
class Had extends Error{}
const TETAP={};
async function space(A,api,data,kt,sg){
 TETAP[A]??=fetch(A+'/config').then(r=>{if(!r.ok)throw Error('config '+r.status);return r.json()}).catch(e=>{delete TETAP[A];throw e});
 const c=await TETAP[A],d=c.dependencies.find(x=>x.api_name===api);if(!d)throw Error('tiada '+api);
 const P=A+(c.api_prefix||''),h=Math.random().toString(36).slice(2,13);
 const r=await fetch(P+'/queue/join',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({data,event_data:null,fn_index:d.id,trigger_id:null,session_hash:h}),signal:sg});if(!r.ok)throw Error('giliran '+r.status+' '+(await r.text()).slice(0,160));
 const s=await fetch(P+'/queue/data?session_hash='+h,{signal:sg});if(!s.ok)throw Error('strim '+s.status);
 const rd=s.body.getReader(),de=new TextDecoder;let b='';
 try{for(;;){const{done,value}=await rd.read();if(value)b+=de.decode(value,{stream:true});let i;while((i=b.indexOf('\n'))>=0){const l=b.slice(0,i).trim();b=b.slice(i+1);if(!l.startsWith('data:'))continue;const m=JSON.parse(l.slice(5));
   if(m.msg==='estimation'&&m.rank>0)kt('Menunggu giliran ke-'+(m.rank+1));else if(m.msg==='process_starts')kt('AI sedang menggerakkan orang dalam gambar');
   else if(m.msg==='process_completed'){if(m.success)return m.output.data;const o=m.output||{},x=[o.title,o.error].filter(Boolean).join(': ').replace(/<[^>]*>/g,' ')||'ralat tanpa butiran';throw /quota|exceeded/i.test(x)?new Had(x):Error(x)}
   else if(m.msg==='unexpected_error')throw Error(m.message||'ralat pelayan')}
  if(done)throw Error('terputus')}}finally{rd.cancel().catch(()=>{})}}
async function ambil(A,o){const f=o?.video||o,p=f?.path;if(!p&&!f?.url)throw Error('tiada fail');const r=await fetch(f.url||A+'/gradio_api/file='+p);if(!r.ok)throw Error('fail '+r.status);const b=await r.blob();return b.type.startsWith('video')?b:new Blob([b],{type:'video/mp4'})}
async function hantar(A,blob,sg){const f=new FormData;f.append('files',blob,'gambar.jpg');const r=await fetch(A+'/gradio_api/upload',{method:'POST',body:f,signal:sg});if(!r.ok)throw Error('muat naik '+r.status);return{path:(await r.json())[0],orig_name:'gambar.jpg',mime_type:'image/jpeg',meta:{_type:'gradio.FileData'}}}
/* gambar dijadikan JPEG pada saiz yang enjin terima */
async function sedia(blob){const u=URL.createObjectURL(blob),i=new Image;i.src=u;try{await i.decode();const r=i.naturalWidth/i.naturalHeight,[W,H]=r>1.2?[1024,576]:r<.83?[576,1024]:[768,768],c=document.createElement('canvas');c.width=W;c.height=H;const k=Math.max(W/i.naturalWidth,H/i.naturalHeight),a=i.naturalWidth*k,b=i.naturalHeight*k;c.getContext('2d').drawImage(i,(W-a)/2,(H-b)/2,a,b);return{W,H,blob:await new Promise(q=>c.toBlob(q,'image/jpeg',.92))}}finally{URL.revokeObjectURL(u)}}
const NEG='nudity, static, frozen, blurry, low quality, deformed, extra fingers, extra limbs, sliding feet, text, watermark';
/* pulangkan {blob, enjin}; baling Had bila kuota percuma habis */
async function jana(gambar,aksi,saat,kt=()=>{},sg){const A=AKSI[aksi];if(!A)throw Error('aksi');kt('Menyediakan gambar');const g=await sedia(gambar),p=A[1]+JAGA;let had=null;
 try{kt('Menghantar gambar');return{blob:await ambil(LTX,(await space(LTX,'run',[p,await hantar(LTX,g.blob,sg),g.H,g.W,saat,Math.floor(Math.random()*2e9),'conv',false,false,false],kt,sg))[0]),enjin:'LTX'}}
 catch(e){if(sg?.aborted)throw e;console.warn('ltx',e);if(e instanceof Had)had=e;api.ralat=String(e.message||e)}
 try{kt('Mencuba enjin kedua');return{blob:await ambil(WAN,(await space(WAN,'generate_video',[await hantar(WAN,g.blob,sg),p,4,NEG,saat,1,1,42,true],kt,sg))[0]),enjin:'Wan'}}
 catch(e){if(sg?.aborted)throw e;console.warn('wan',e);api.ralat+=' | '+String(e.message||e);throw had||e}}
const api={AKSI,Had,jana,ralat:''};return api})();

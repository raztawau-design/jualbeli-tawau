/* Raz Ai: Orang bergerak. Satu gambar dihantar kepada enjin AI video percuma di Hugging Face (LTX, kemudian Wan) dan pulang sebagai klip.
   Skrip dibaca di sini; hanya gerakan yang dikenali dalam kamus dihantar. */
window.ORANG=(()=>{'use strict';
const LTX='https://lightricks-ltx-2-5.hf.space',WAN='https://zerogpu-aoti-wan2-2-fp8da-aoti-faster.hf.space';
const JAGA=' Keep the same person, face, clothes and place. Fully clothed, family friendly. Natural realistic body motion, camera follows smoothly. No text. Silent video: no voice, no music, no sound.';
/* kamus gerakan: [nama, ayat Inggeris untuk AI, perkataan dalam skrip (Melayu, Indonesia, Inggeris)] */
const AKSI={
 jalan:['Berjalan','walks forward naturally with full walking steps, legs stepping one after the other, arms swinging','(?:ber)?jalan(?:-jalan| kaki)?|melangkah|mara|menghampiri|mendekat\\w*|datang|pergi|beredar|masuk|keluar|walk\\w*'],
 turun:['Turun','steps down carefully, one foot after the other','(?:me)?nurun\\w*|turun|step down'],
 naik:['Naik','climbs up step by step','(?:me)?naik\\w*|(?:me)?nanjak|climb\\w*'],
 lari:['Berlari','runs forward with full running strides, arms pumping','(?:ber)?lari|mengejar|kejar|run|runs|running'],
 cakap:['Bercakap','talks: the mouth opens and closes clearly as in speech, the head nods and the hands gesture naturally','(?:ber)?cakap|berkata|kata|bicara|berbicara|berbual|ngobrol|ngomong|bercerita|beritahu|menerangkan|menjelaskan|jelaskan|bertanya|tanya|menjawab|jawab|berucap|menyapa|sapa|ucap\\w*|talk\\w*|speak\\w*|say|says'],
 jerit:['Menjerit','shouts with the mouth wide open','(?:men)?jerit|berteriak|teriak|laung|melaung|shout\\w*'],
 nyanyi:['Menyanyi','sings with clear mouth movement, swaying gently','(?:me)?nyanyi|bernyanyi|sing|sings|singing'],
 lambai:['Melambai','raises one hand and waves','(?:me)?lambai\\w*|wave|waves|waving'],
 tunjuk:['Menunjuk','raises one arm and points ahead','(?:men)?unjuk\\w*|tunjuk\\w*|point|points|pointing'],
 angkat:['Angkat tangan','raises both hands','angkat (?:kedua )?(?:belah )?tangan|mengangkat (?:kedua )?tangan'],
 tepuk:['Tepuk tangan','claps the hands','(?:ber)?tepuk(?: tangan)?|clap\\w*'],
 salam:['Beri salam','places one hand on the chest and bows the head politely','salam|menunduk hormat|tunduk hormat'],
 doa:['Berdoa','raises both open palms in prayer','(?:ber)?doa'],
 senyum:['Senyum','smiles warmly','(?:ter)?senyum|smil\\w*'],
 ketawa:['Ketawa','laughs happily, shoulders shaking','ketawa|tertawa|tergelak|gelak|laugh\\w*'],
 gembira:['Gembira','looks joyful, face bright, body lively','gembira|girang|riang|happy|bahagia'],
 sedih:['Sedih','looks sad, eyes lowered, shoulders dropping','(?:ber)?sedih|kecewa|murung|sad'],
 nangis:['Menangis','cries, tears falling, wiping the eyes with one hand','(?:me)?nangis|cry|cries|crying|air mata'],
 marah:['Marah','looks angry, brows lowered, breathing heavily','marah|geram|berang|angry'],
 takut:['Takut','looks frightened, eyes wide, body tense and stepping back','(?:ke)?takut(?:an)?|gerun|scared|afraid'],
 kejut:['Terkejut','suddenly looks surprised, eyes wide, mouth open','terkejut|kaget|terperanjat|surprised'],
 fikir:['Berfikir','thinks, one hand on the chin, eyes looking up','(?:ber)?fikir|berpikir|pikir|termenung|think\\w*'],
 kiri:['Toleh kiri','turns the head to the left','(?:me)?(?:[nt]oleh|pandang|mandang|lihat)\\w* (?:ke )?(?:sebelah )?kiri|ke kiri'],
 kanan:['Toleh kanan','turns the head to the right','(?:me)?(?:[nt]oleh|pandang|mandang|lihat)\\w* (?:ke )?(?:sebelah )?kanan|ke kanan'],
 belakang:['Toleh belakang','looks back over the shoulder','(?:me)?(?:[nt]oleh|pandang|mandang|lihat)\\w* (?:ke )?belakang'],
 atas:['Pandang atas','slowly looks up','(?:me)?(?:mandang|pandang|lihat|dongak|ndongak)\\w* (?:ke )?(?:atas|langit)|mendongak|dongak|look up'],
 toleh:['Toleh','turns the head and looks around','(?:me)?[nt]oleh|berpaling|menengok|melihat|memandang|pandang|look around'],
 angguk:['Angguk','nods the head','(?:meng)?angguk\\w*|nod|nods'],
 geleng:['Geleng','shakes the head','(?:meng)?geleng\\w*'],
 tunduk:['Tunduk','lowers the head','(?:me)?nunduk|tunduk'],
 pusing:['Berpusing','turns the whole body around','(?:ber)?pusing|berputar|putar badan'],
 duduk:['Duduk','sits down','(?:ter)?duduk|sit|sits'],
 bangun:['Bangun','stands up','bangun|bangkit|berdiri|stand up|stands up'],
 henti:['Berhenti','stops and stands still, breathing','(?:ber)?henti|stop|stops'],
 lompat:['Melompat','jumps up with both feet','(?:me)?lompat\\w*|loncat|melonjak|jump\\w*'],
 menari:['Menari','does a cheerful simple dance','(?:me)?nari|joget|berjoget|dance|dances|dancing'],
 telefon:['Bercakap telefon','holds a phone to the ear and talks','(?:men|ber)?(?:telefon|telepon|elefon|elepon)'],
 minum:['Minum','drinks from a cup','(?:me)?minum|drink\\w*'],
 makan:['Makan','eats, chewing','makan|eat|eats|eating'],
 baca:['Membaca','reads, eyes moving across the page','(?:mem)?baca|read|reads|reading'],
 kerja:['Membuat kerja','works with both hands in front of the body','bekerja|membaiki|memperbaiki|baiki|menulis|tulis|mengetik|menaip'],
 kelip:['Berkelip','blinks naturally','(?:ber)?kelip|(?:ber)?kedip|pejam mata']};
const POLA=Object.entries(AKSI).map(([k,v])=>[k,new RegExp('(^|[^\\p{L}])('+v[2]+')(?![\\p{L}])','giu')]);
/* Baca skrip: cari gerakan ikut turutan. Hanya gerakan dalam kamus dihantar kepada AI, bukan ayat asal. */
function baca(teks){let t=' '+String(teks||'').replace(/\s+/g,' ')+' ',dialog=false;
 t=t.replace(/kamera\s*:[^|]*(\||$)/gi,' ').replace(/mulut\s*:\s*diam[^|]*/gi,' ');
 t=t.replace(/["“”][^"“”]{2,}["“”]/g,m=>{dialog=true;return' bercakap '});
 const H=[];for(const[k,r]of POLA){r.lastIndex=0;let m;while((m=r.exec(t))){const a=m.index+m[1].length,b=a+m[2].length,dulu=t.slice(Math.max(0,a-22),a).toLowerCase();r.lastIndex=b;
   if(/(^|[^\p{L}])(tidak|tak|jangan|tanpa|bukan|belum|don't|not)\s+(?:\p{L}+\s+)?$/u.test(dulu))continue;
   if(k==='jalan'&&/^jalan$/i.test(m[2])&&/(^|[^\p{L}])(di|tepi|ke|atas|sebuah|sepanjang|seberang|tengah|simpang)\s+$/u.test(dulu))continue;
   H.push({k,a,b})}}
 H.sort((x,y)=>x.a-y.a||y.b-x.b);const L=[];let hj=-1;for(const h of H){if(h.a<hj)continue;hj=h.b;const z=L[L.length-1];if(z&&z.k===h.k){z.b=h.b;continue}
  if(L.some(x=>x.k===h.k))continue;h.sama=!!z&&/(sambil|seraya|serta|while|dan)\s/i.test(t.slice(z.b,h.a))&&!/[.!?;]|kemudian|lepas|lalu|selepas/i.test(t.slice(z.b,h.a));L.push(h)}
 const G=L.slice(0,5),nama=G.map((h,i)=>(i?(h.sama?' sambil ':', kemudian '):'')+(i?AKSI[h.k][0].toLowerCase():AKSI[h.k][0])).join('');
 const p=G.length?'The person in the picture '+G.map((h,i)=>(i?(h.sama?' while at the same time the person ':'. Then the person '):'')+AKSI[h.k][1]).join('')+'.':'';
 const n=G.filter(h=>!h.sama).length;return{n:G.length,G:G.map(h=>({k:h.k,sama:!!h.sama})),semua:L.map(h=>({k:h.k,sama:!!h.sama})),lebih:L.slice(5).map(h=>AKSI[h.k][0]),nama,p,saat:n<2?3:n<3?4:5}}
/* Karang skrip gerakan daripada cerita. Satu hasil untuk satu klip. Berjalan dalam telefon, tiada had. */
const sebut=k=>({kerja:'bekerja',telefon:'menelefon',kiri:'menoleh ke kiri',kanan:'menoleh ke kanan',belakang:'menoleh ke belakang',atas:'memandang ke atas',toleh:'menoleh',angguk:'mengangguk',geleng:'menggeleng',lambai:'melambai'}[k]||AKSI[k][0].toLowerCase()),
 tulisG=L=>'Dia '+L.map((h,i)=>(i?(h.sama?' sambil ':', kemudian '):'')+sebut(h.k)).join('')+'.';
const RASA=[[/rindu|hilang|mati|meninggal|pergi selama|sakit|miskin|sendirian|kesunyian|sunyi|gagal|maaf|menyesal|lapar/i,['tunduk','sedih']],[/menang|berjaya|juara|syukur|hadiah|lulus|akhirnya|kejayaan|untung/i,['senyum','angkat']],[/gelap|misteri|bunyi|hantu|seram|bahaya|bayang|malam/i,['belakang','takut']],[/tiba-tiba|rupanya|terbongkar|rahsia/i,['kejut','toleh']],[/kenapa|mengapa|bagaimana|siapa|keliru|soalan/i,['fikir','geleng']],[/bohong|tipu|khianat|curi|bergaduh/i,['marah','geleng']],[/selamat|hai|hello|kawan|semua/i,['senyum','lambai']]],
 BIASA=[['kelip','senyum'],['toleh','angguk'],['atas','senyum'],['cakap','angguk']],
 IDEA=[['senyum','lambai+','cakap'],['kelip','kiri','senyum','angguk'],['jalan','cakap+','senyum'],['fikir','atas','senyum'],['cakap','tunjuk','angguk'],['tunduk','sedih','nangis'],['kejut','belakang','takut'],['ketawa','tepuk','angguk']];
const buatL=a=>a.map((k,i)=>({k:k.replace('+',''),sama:i>0&&(k.endsWith('+'))}));
function karang(cerita){const t=String(cerita||'').trim();if(!t)return[...IDEA].sort(()=>Math.random()-.5).slice(0,4).map(a=>({skrip:tulisG(buatL(a)),cerita:''}));
 const A=(t.match(/(?:["“][^"”]*["”]|[^.!?\n"“])+[.!?]*|["“][^"”]*["”]/g)||[t]).map(x=>x.trim()).filter(x=>/\p{L}/u.test(x)),O=[];let kini=null,bs=0;
 for(const a of A){let L=baca(a).semua.slice(0,5);if(!L.length){const m=RASA.find(([r])=>r.test(a));L=buatL(m?m[1]:BIASA[bs++%BIASA.length])}
  const baru=kini?L.filter(h=>!kini.L.some(x=>x.k===h.k)):L;if(kini&&kini.L.length+baru.length<=4&&kini.n<2){baru.forEach((h,i)=>kini.L.push({k:h.k,sama:i>0&&h.sama}));kini.c+=' '+a;kini.n++}else{kini={L:L.map((h,i)=>({k:h.k,sama:i>0&&h.sama})),c:a,n:1};O.push(kini)}}
 return O.slice(0,12).map(x=>({skrip:tulisG(x.L),cerita:x.c}))}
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
/* buang trek suara: kotak 'trak' suara dalam MP4 ditukar menjadi 'free', dan data gambar tidak disentuh */
function bisu(buf){const b=new Uint8Array(buf),d=new DataView(b.buffer,b.byteOffset,b.length),nama=i=>String.fromCharCode(b[i+4],b[i+5],b[i+6],b[i+7]),
 anak=(a,z)=>{const L=[];for(let i=a;i+8<=z;){let n=d.getUint32(i),k=8;if(n===1){n=d.getUint32(i+8)*4294967296+d.getUint32(i+12);k=16}else if(n===0)n=z-i;if(n<k||i+n>z)break;L.push({i,t:nama(i),a:i+k,z:i+n});i+=n}return L},cari=(x,t)=>anak(x.a,x.z).find(y=>y.t===t);
 let n=0;for(const m of anak(0,b.length).filter(x=>x.t==='moov'))for(const k of anak(m.a,m.z).filter(x=>x.t==='trak')){const md=cari(k,'mdia'),h=md&&cari(md,'hdlr');if(h&&String.fromCharCode(...b.subarray(h.a+8,h.a+12))==='soun'){b.set([102,114,101,101],k.i+4);n++}}return n}
async function ambil(A,o){const f=o?.video||o,p=f?.path;if(!p&&!f?.url)throw Error('tiada fail');const r=await fetch(f.url||A+'/gradio_api/file='+p);if(!r.ok)throw Error('fail '+r.status);const b=await r.blob(),u=await b.arrayBuffer();try{bisu(u)}catch(e){console.warn('bisu',e)}return new Blob([u],{type:b.type.startsWith('video')?b.type:'video/mp4'})}
async function hantar(A,blob,sg){const f=new FormData;f.append('files',blob,'gambar.jpg');const r=await fetch(A+'/gradio_api/upload',{method:'POST',body:f,signal:sg});if(!r.ok)throw Error('muat naik '+r.status);return{path:(await r.json())[0],orig_name:'gambar.jpg',mime_type:'image/jpeg',meta:{_type:'gradio.FileData'}}}
/* gambar dijadikan JPEG pada saiz yang enjin terima */
async function sedia(blob){const u=URL.createObjectURL(blob),i=new Image;i.src=u;try{await i.decode();const r=i.naturalWidth/i.naturalHeight,[W,H]=r>1.2?[1024,576]:r<.83?[576,1024]:[768,768],c=document.createElement('canvas');c.width=W;c.height=H;const k=Math.max(W/i.naturalWidth,H/i.naturalHeight),a=i.naturalWidth*k,b=i.naturalHeight*k;c.getContext('2d').drawImage(i,(W-a)/2,(H-b)/2,a,b);return{W,H,blob:await new Promise(q=>c.toBlob(q,'image/jpeg',.92))}}finally{URL.revokeObjectURL(u)}}
const NEG='nudity, static, frozen, blurry, low quality, deformed, extra fingers, extra limbs, sliding feet, text, watermark';
/* pulangkan {blob, enjin}; baling Had bila kuota percuma habis */
async function jana(gambar,skrip,kt=()=>{},sg){const B=baca(skrip),saat=B.saat;if(!B.n)throw Error('skrip');kt('Menyediakan gambar');const g=await sedia(gambar),p=B.p+JAGA;let had=null;
 try{kt('Menghantar gambar');return{blob:await ambil(LTX,(await space(LTX,'run',[p,await hantar(LTX,g.blob,sg),g.H,g.W,saat,Math.floor(Math.random()*2e9),'conv',false,false,false],kt,sg))[0]),enjin:'LTX'}}
 catch(e){if(sg?.aborted)throw e;console.warn('ltx',e);if(e instanceof Had)had=e;api.ralat=String(e.message||e)}
 try{kt('Mencuba enjin kedua');return{blob:await ambil(WAN,(await space(WAN,'generate_video',[await hantar(WAN,g.blob,sg),p,4,NEG,saat,1,1,42,true],kt,sg))[0]),enjin:'Wan'}}
 catch(e){if(sg?.aborted)throw e;console.warn('wan',e);api.ralat+=' | '+String(e.message||e);throw had||e}}
const api={AKSI,Had,baca,karang,sebut,bisu,jana,ralat:''};return api})();

/* Raz Ai: guna watak 3D Raz Ai (Anime 3D dan 100 watak) dalam arahan Claude. Claude mengambil helaian gerakan sebenar, bukan melukis semula watak itu.
   Watak baharu dalam watak-anime.js masuk sendiri. */
window.WATAKCLAUDE=(()=>{'use strict';
const AN=window.WATAKANIME||[],L=[...AN,...(window.WATAK100||[])],HAD=6,PILIH={},HELAI=['diri2','cakap2','fikir2','sedih2','nangis2','duduk2','dudukc2','tunjuk2','takut2','lambai2','jalan','lari','lompat','tumbuk','tendang','menari'],
el=(n,p={},...k)=>{const e=Object.assign(document.createElement(n),p);e.append(...k);return e},ada=(t,w)=>new RegExp('(?<![\\p{L}\\p{N}])(?:'+w+')(?![\\p{L}\\p{N}])','iu').test(t);
/* watak anime dikesan melalui nama pertama; 100 watak lain hanya melalui nama penuh */
const kesan=t=>L.filter((q,i)=>ada(t,i<AN.length?q[6]:q[1])).map(q=>q[0]),man=id=>PILIH[id]||(PILIH[id]={}),simpanP=()=>{try{localStorage.razpilih3d=JSON.stringify(PILIH)}catch{}},
/* watak Raz Ai hanya masuk bila pengguna sendiri menekannya, dan kekal untuk siri itu */
guna=(t,id)=>{const m=man(id);return L.map(q=>q[0]).filter(f=>m[f]===true).slice(0,HAD)};try{Object.assign(PILIH,JSON.parse(localStorage.razpilih3d||'{}'))}catch{}
const JS=String.raw`/* watak 3D Raz Ai: gambar gerakan sebenar. Jangan lukis semula watak ini. */
const GW={diri:['diri2',12,1,10],cakap:['cakap2',12,1,11],fikir:['fikir2',8,1,7.5],sedih:['sedih2',8,1,6],nangis:['nangis2',8,0,8],duduk:['duduk2',8,1,7.5],dudukc:['dudukc2',8,1,10],tunjuk:['tunjuk2',8,1,9.5],takut:['takut2',8,0,11],lambai:['lambai2',8,0,10.5],jalan:['jalan',12,0,12.8],lari:['lari',12,0,19.4],menari:['menari',8,0,7]},IMGW={};
window.SEDIA=Promise.all(Object.entries(DATAW).flatMap(([id,h])=>Object.entries(h).map(async([n,u])=>{const i=new Image();i.src=u;await i.decode();IMGW[id+'/'+n]=i})));
function anime(o){const f=(o.fasa||0)*.83,u=Math.max(0,t+f),s=o.s||M*.7;let a=o.aksi||'diri',n,k,dx=0,dy=0;a={sorak:'lompat',angkat:'tunjuk'}[a]||a;if(!DATAW[o.id])throw Error('Watak tiada: '+o.id);
 if(o.cakap)a=a==='duduk'?'dudukc':a==='diri'?'cakap':a;
 if(a==='lompat'){n='lompat';const p=u*1.1%1;k=p<.17?0:p<.26?1:p<.4?2:p<.62?3:p<.8?4:p<.9?1:0;dy=-Math.max(0,Math.sin(had((p-.22)/.6)*Math.PI))*s*.16}
 else if(a==='tumbuk'){n='tumbuk';const p=(u*1.35+.25)%1;k=p<.3?0:p<.38?1:p<.62?2:p<.72?1:0;dx=p>.3&&p<.62?Math.sin((p-.3)/.32*Math.PI)*s*.1:0}
 else if(a==='tendang'){n='tendang';const p=(u*1.2+.2)%1;k=p>.34&&p<.68?1:0;dx=k*s*.05}
 else{const g=GW[a]||GW.diri;n=g[0];const q=g[2]?2*g[1]-2:g[1],i=Math.floor(u*g[3])%q;k=i<g[1]?i:q-i;if(n==='diri2'&&k===6&&Math.floor(u*g[3]/22)%2===0)k=12}
 const im=IMGW[o.id+'/'+n],z=s/560,dk=n.startsWith('duduk'),lb=600*z,tg=690*z,kaki=(dk?612:651)*z;
 if(o.bayang!==0){c.save();c.globalAlpha=.24;c.fillStyle='#1a1208';c.beginPath();c.ellipse(o.x+(dk?(o.arah||1)*s*.1:0),o.y,s*(dk?.26:.15)*(1+dy/s),s*.028,0,0,7);c.fill();c.restore()}
 c.save();c.translate(o.x+dx*(o.arah||1),o.y+dy);c.scale(o.arah===-1?-1:1,1);c.rotate(Math.sin(u*1.7)*.008);c.drawImage(im,k%4*600,Math.floor(k/4)*690,600,690,-lb/2,-kaki,lb,tg);c.restore()}`;
const PY=String.raw`# ambil_watak.py: python3 ambil_watak.py ID [ID ...]  -> data_watak.js
import sys,glob,zipfile,base64,subprocess,tempfile,urllib.request,pathlib,json
H='${HELAI.join(' ')}'.split();I=sys.argv[1:];D={i:{} for i in I};R='raztawau-design/jualbeli-tawau'
kurang=lambda:[(i,n) for i in I for n in H if n not in D[i]]
for z in glob.glob('/mnt/user-data/uploads/**/*.zip',recursive=True)+glob.glob('*.zip'):
    try:
        Z=zipfile.ZipFile(z)
        for i,n in kurang():
            if f'{i}/{n}.webp' in Z.namelist():D[i][n]=Z.read(f'{i}/{n}.webp')
    except Exception as e:print('zip dilangkau:',z,e)
if kurang():
    try:
        d=tempfile.mkdtemp();g=lambda *a:subprocess.run(['git',*a],check=True,capture_output=True,timeout=240)
        g('clone','--depth','1','--filter=blob:none','--sparse','https://github.com/'+R+'.git',d);g('-C',d,'sparse-checkout','set',*['raz-ai/watak/'+i for i in I])
        for i,n in kurang():D[i][n]=(pathlib.Path(d)/'raz-ai/watak'/i/(n+'.webp')).read_bytes()
    except Exception as e:print('git tidak dapat:',type(e).__name__)
for i,n in kurang():
    try:D[i][n]=urllib.request.urlopen(f'https://raztawau-design.github.io/jualbeli-tawau/raz-ai/watak/{i}/{n}.webp',timeout=30).read()
    except Exception as e:print('laman tidak dapat:',type(e).__name__);break
if kurang():sys.exit('GAGAL: gambar watak belum ada')
pathlib.Path('data_watak.js').write_text('const DATAW='+json.dumps({i:{n:'data:image/webp;base64,'+base64.b64encode(b).decode() for n,b in h.items()} for i,h in D.items()})+';')
print('SIAP:',', '.join(I))`;
const teks=(t,id)=>{const G=guna(t,id);if(!G.length)return'';return`
### Watak 3D Raz Ai (WAJIB guna, jangan lukis semula)

Watak ini ada gambar gerakan 3D sebenar milik pengguna. Lukis dengan \`anime({...})\`, bukan \`pelaku\`. Rupa, warna dan bajunya tidak boleh diubah.

${G.map(f=>{const q=L.find(x=>x[0]===f);return`- ${q[1]}: id \`${f}\` (${q[2]==='p'?'perempuan':'lelaki'})`}).join('\n')}

1. Selepas mengeluarkan alat (bahagian 1), jalankan \`python3 ambil_watak.py ${G.join(' ')}\`. Keluarannya mesti \`SIAP\`.
2. Kalau \`GAGAL\`, berhenti dan minta pengguna melampirkan \`watak-raz.zip\` (dalam Raz Ai, tekan "Simpan pek watak"), kemudian jalankan semula. Jangan ganti dengan watak lukisan sendiri. Ini satu-satunya sebab untuk berhenti dan bertanya.
3. \`render.py\` memasukkan watak itu sendiri. Contoh dalam \`lukis()\`: \`anime({id:'${G[0]}',x:W*.35,y:H*.76,s:M*.8,arah:1,aksi:t<2?'jalan':'cakap'})\`.

\`x\` tengah badan, \`y\` tapak kaki, \`s\` tinggi badan (\`M*.6\` hingga \`M*1.1\`), \`arah\` 1 menghadap kanan dan -1 menghadap kiri. Aksi: diri, cakap, jalan, lari, duduk, lambai, tunjuk, fikir, sedih, nangis, takut, lompat, menari, tumbuk, tendang. Yang sedang bercakap: \`cakap:1\`. Beri \`fasa\` berbeza kepada setiap watak supaya gerakan tidak serentak. Untuk dekat muka, besarkan dengan \`kamera\`. Watak lain dalam \`watak.js\` dilukis dengan \`pelaku\`. Pilih latar yang berisipadu dan lembut supaya sesuai dengan watak 3D.

=====FAIL anime.js=====
${JS}
=====TAMAT=====

=====FAIL ambil_watak.py=====
${PY}
=====TAMAT=====
`};
/* ---------- pek watak: ZIP tanpa mampatan ---------- */
const JD=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^n>>>1:n>>>1;return n>>>0}),crc=b=>{let r=~0;for(const x of b)r=JD[(r^x)&255]^r>>>8;return~r>>>0};
function zip(F){const O=[],P=[];let at=0;for(const[n,b]of F){const N=new TextEncoder().encode(n),h=new DataView(new ArrayBuffer(30)),r=crc(b),p=new DataView(new ArrayBuffer(46));
 h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(12,33,true);h.setUint32(14,r,true);h.setUint32(18,b.length,true);h.setUint32(22,b.length,true);h.setUint16(26,N.length,true);O.push(h.buffer,N,b);
 p.setUint32(0,0x02014b50,true);p.setUint16(4,20,true);p.setUint16(6,20,true);p.setUint16(14,33,true);p.setUint32(16,r,true);p.setUint32(20,b.length,true);p.setUint32(24,b.length,true);p.setUint16(28,N.length,true);p.setUint32(42,at,true);P.push(p.buffer,N);at+=30+N.length+b.length}
 const pj=P.reduce((a,x)=>a+x.byteLength,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,F.length,true);e.setUint16(10,F.length,true);e.setUint32(12,pj,true);e.setUint32(16,at,true);return new Blob([...O,...P,e.buffer],{type:'application/zip'})}
const pek=async(G,lapor=()=>{})=>{const F=[];for(const f of G){lapor('Menyediakan '+L.find(q=>q[0]===f)[1]+'.');F.push(...await Promise.all(HELAI.map(async n=>{const r=await fetch(`watak/${f}/${n}.webp`);if(!r.ok)throw Error(f+'/'+n);return[`${f}/${n}.webp`,new Uint8Array(await r.arrayBuffer())]})))}return new File([zip(F)],'watak-raz.zip',{type:'application/zip'})};
/* ---------- pilihan watak dalam panel Claude ---------- */
function panel(teksF,id,ubah=()=>{}){const h=el('div',{className:'wcl'}),b=el('div',{className:'wclB'}),m=el('p',{className:'zstm',role:'status'}),s=el('button',{type:'button',textContent:'Simpan pek watak'});let siap=null;
 h.style.cssText='margin:12px 0';b.style.cssText='display:flex;gap:8px;overflow-x:auto;padding:4px 0';
 const lukis=()=>{const G=guna(teksF(),id),k=kesan(teksF());siap=null;s.textContent='Simpan pek watak';s.hidden=!G.length;b.replaceChildren(...L.filter((q,i)=>i<AN.length||G.includes(q[0])||k.includes(q[0])).map(q=>{const on=G.includes(q[0]),x=el('button',{type:'button'},el('img',{src:'watak/'+q[0]+'/muka2.webp',alt:'',loading:'lazy'}),el('span',{textContent:q[1]}));x.setAttribute('aria-pressed',on);x.style.cssText='flex:0 0 92px;padding:6px;display:grid;gap:4px;font-size:13px;line-height:1.2;justify-items:center;'+(on?'outline:3px solid var(--red);':'');x.firstChild.style.cssText='width:76px;height:87px;border-radius:10px;object-fit:cover';x.onclick=()=>{if(!on&&G.length>=HAD){m.textContent='Paling banyak '+HAD+' watak.';return}man(id)[q[0]]=!on;simpanP();const y=b.scrollLeft;m.textContent='';lukis();b.scrollLeft=y;ubah()};return x}))};
 s.onclick=async()=>{try{if(!siap){s.disabled=true;siap=await pek(guna(teksF(),id),t=>m.textContent=t)}s.disabled=false;
  if(/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)&&navigator.canShare?.({files:[siap]})){try{await navigator.share({files:[siap]});m.textContent='Lampirkan watak-raz.zip dalam perbualan Claude yang sama.';return}catch(e){if(e.name==='AbortError')return;if(e.name==='NotAllowedError'){s.textContent='Pek sedia. Tekan sekali lagi';m.textContent='';return}}}
  const a=el('a',{href:URL.createObjectURL(siap),download:siap.name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);m.textContent='Pek sudah disimpan. Lampirkan watak-raz.zip dalam perbualan Claude yang sama.'}catch(e){console.warn(e);siap=null;s.disabled=false;m.textContent='Pek tidak dapat disediakan. Semak internet, kemudian cuba lagi.'}};
 h.append(el('h4',{textContent:'Watak 3D Raz Ai'}),el('p',{className:'soft',textContent:'Pilihan sahaja. Tiada watak Raz Ai masuk ke dalam video kecuali awak tekan di sini.'}),b,s,el('p',{className:'soft',textContent:'Claude cuba mengambil gambar watak sendiri. Jika ia minta fail, simpan pek watak dan lampirkan.'}),m);lukis();const ikut=()=>{if(!h.isConnected)return document.removeEventListener('change',ikut);lukis()};document.addEventListener('change',ikut);return h}
return{teks,panel,guna,kesan,pek,nama:f=>L.find(q=>q[0]===f)?.[1]||''}})();

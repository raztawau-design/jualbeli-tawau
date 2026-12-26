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
 salam:['Beri salam','places one hand on the chest and bows the head politely','(?:(?:mem)?beri )?salam|menunduk hormat|tunduk hormat'],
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
 pancing:['Memancing','holds a fishing rod, casts the line into the water and waits for a fish','(?:me)?mancing|pancing ikan'],
 jala:['Menarik jala','pulls a fishing net out of the water with both hands','(?:me)?(?:narik|tarik|nebar|tebar|mbuka|buka|angkat|ngangkat)\\w* jala\\w*|menjala'],
 lepas:['Melepaskan','gently lets go of what is held in the hands and watches it move away','(?:me)?lepas(?:kan)|membebaskan|bebaskan'],
 buka:['Membuka','reaches out with both hands and opens what is in front','(?:mem)?buka'],
 tutup:['Menutup','reaches out and closes what is in front','(?:me)?nutup|tutup'],
 ambil:['Mengambil','bends down, picks the thing up with one hand and looks at it','(?:meng)?ambil|(?:me)?ngutip|kutip|mencapai|memungut'],
 beri:['Memberi','holds the thing out with both hands and gives it away','(?:mem)?beri(?:kan)?|(?:meng)?hulur(?:kan)?|(?:me)?nyerahkan|serahkan|menghadiahkan|bersedekah'],
 terima:['Menerima','reaches out both hands and receives the thing','(?:me)?nerima|terima'],
 pegang:['Memegang','holds the thing carefully in both hands','(?:me)?megang|pegang|menggenggam'],
 bawa:['Membawa','carries the thing in both arms while walking','(?:mem)?bawa|memikul|menjinjing|mengendong'],
 jumpa:['Menjumpai','notices something in front, leans closer and looks at it in wonder','(?:men)?jumpai?|terjumpa|(?:me)?nemui|(?:me)?nemukan|terlihat|ternampak|(?:me)?nampak'],
 cari:['Mencari','looks around in every direction, searching','(?:men)?cari'],
 masak:['Memasak','cooks, stirring a pot with a ladle','(?:me)?masak|menggoreng|merebus'],
 sapu:['Menyapu','sweeps the floor with a broom','(?:me)?nyapu|sapu'],
 basuh:['Membasuh','washes with both hands in water','(?:mem)?basuh|mencuci|cuci'],
 tidur:['Tidur','lies down, closes the eyes and sleeps, breathing slowly','(?:ter)?tidur|terlelap|berbaring'],
 panjat:['Memanjat','climbs up using both hands and feet','(?:me)?manjat|panjat|mendaki|daki'],
 renang:['Berenang','swims through the water with steady arm strokes','(?:be)?renang'],
 dayung:['Mendayung','rows a small boat with a paddle','(?:men)?dayung|berdayung|berkayuh'],
 tanam:['Menanam','kneels and plants a seedling into the soil','(?:me)?nanam|tanam|bercucuk tanam'],
 gali:['Menggali','digs the ground with a hoe','(?:meng)?gali|mencangkul|cangkul'],
 siram:['Menyiram','waters the plants with a watering can','(?:me)?nyiram|siram'],
 potong:['Memotong','cuts carefully on a wooden board','(?:me)?motong|potong'],
 tolak:['Menolak','pushes forward with both hands','(?:me)?nolak|tolak'],
 tarik:['Menarik','pulls hard with both hands','(?:me)?narik|tarik'],
 baling:['Membaling','throws the thing forward with one arm','(?:mem)?baling|(?:me)?lempar\\w*|melontar|campak\\w*'],
 peluk:['Memeluk','gives a warm family hug','(?:me)?meluk|berpelukan|berpeluk|peluk'],
 main:['Bermain','plays cheerfully','bermain(?:-main)?|main'],
 jatuh:['Jatuh','stumbles and falls down softly, then sits up','(?:ter)?jatuh|tersungkur|tergelincir|rebah'],
 sembunyi:['Bersembunyi','crouches down and hides, peeking out','(?:ber)?sembunyi|menyorok'],
 dengar:['Mendengar','tilts the head and listens carefully','(?:men)?dengar\\w*|terdengar'],
 kayuh:['Menunggang basikal','rides a bicycle, legs pedalling','(?:me)?ngayuh|kayuh|(?:me)?nunggang basikal|naik basikal'],
 pandu:['Memandu','drives, both hands on the steering wheel','(?:me)?mandu|pandu'],
 jual:['Berjual','stands behind a stall and serves customers','(?:ber|men)?jual(?:an)?|berniaga|meniaga'],
 beli:['Membeli','hands over money and takes the goods','(?:mem)?beli(?:-belah)?|berbelanja'],
 kiraW:['Mengira','counts carefully with the fingers','(?:me)?ngira|kira|menghitung'],
 rayu:['Merayu','pleads softly with hopeful eyes','(?:me)?rayu|memohon|meminta|minta'],
 bantu:['Membantu','leans in and helps with both hands','(?:mem)?bantu|(?:me)?nolong|tolong'],
 tunggu:['Menunggu','stands waiting, looking into the distance','(?:me)?nunggu|tunggu|menanti'],
 terbang:['Terbang','flies through the air','terbang'],
 kelip:['Berkelip','blinks naturally','(?:ber)?kelip|(?:ber)?kedip|pejam mata']};
/* siapa, benda, tempat dan masa yang boleh ada dalam cerita: [nama, Inggeris, perkataan] */
const SIAPA=[['ikan emas','a small glowing golden fish','ikan emas'],['ikan','a fish','ikan'],['kucing','a cat','kucing'],['anjing','a dog','anjing'],['ayam','a chicken','ayam'],['burung','a bird','burung'],['lembu','a cow','lembu|kerbau'],['kambing','a goat','kambing'],['harimau','a tiger','harimau'],['singa','a lion','singa'],['gajah','an elephant','gajah'],['monyet','a monkey','monyet|kera'],['ular','a snake','ular'],['arnab','a rabbit','arnab|kelinci'],['kancil','a small mouse-deer','kancil'],['buaya','a crocodile','buaya'],['kura-kura','a tortoise','kura-kura|penyu'],['kuda','a horse','kuda'],['naga','a friendly dragon','naga'],['hantu','a pale ghostly figure','hantu|lembaga|jembalang'],
 ['ibu','an older woman, the mother','ibu|emak|mak|mama'],['ayah','an older man, the father','ayah|bapa|abah|papa'],['nenek','an elderly grandmother','nenek|opah'],['datuk','an elderly grandfather','datuk|atuk|kakek'],['adik','a younger sibling','adik'],['kakak','an older sister','kakak'],['abang','an older brother','abang'],['anak','a young child','anak'],['kawan','a friend','kawan|sahabat|rakan|teman'],['guru','a teacher','guru|cikgu|ustaz|ustazah'],['raja','a king with a crown','raja|sultan'],['puteri','a princess in a long gown','puteri|putri|permaisuri'],['jiran','a neighbour','jiran|tetangga'],['orang tua','an elderly man','orang tua|lelaki tua|pak cik|pakcik'],['orang ramai','a crowd of villagers','orang ramai|penduduk|orang kampung']];
const BENDA=[['jala','a fishing net','jala'],['joran','a fishing rod','joran|pancing|kail'],['peti harta','a wooden treasure chest','peti\\w*'],['emas','shining gold coins','emas|syiling'],['wang','paper money','wang|duit'],['permata','a sparkling gem','permata|berlian|mutiara'],['bunga','flowers','bunga'],['pokok','a big tree','pokok'],['buah','fresh fruit','buah(?:-buahan)?|mangga|pisang|durian|epal'],['makanan','a plate of food','makanan|nasi|kuih|roti|lauk'],['buku','a book','buku|kitab'],['surat','a letter','surat'],['lampu','a glowing lamp','lampu|pelita|lampu suluh'],['api','a small campfire','unggun|api'],['payung','an umbrella','payung'],['bola','a ball','bola'],['basikal','a bicycle','basikal'],['motosikal','a motorcycle','motosikal|motor'],['kereta','a car','kereta|mobil'],['bas','a bus','bas'],['perahu','a small wooden boat','perahu|sampan|bot'],['pintu','a wooden door','pintu'],['tingkap','a window','tingkap|jendela'],['kunci','an old key','kunci'],['beg','a bag','beg'],['kotak','a box','kotak'],['hadiah','a wrapped gift','hadiah'],['kek','a cake','kek'],['cermin','a mirror','cermin'],['katil','a bed','katil'],['kerusi','a chair','kerusi'],['meja','a table','meja'],['mahkota','a golden crown','mahkota'],['peta','an old map','peta'],['komputer','a computer','komputer|laptop'],['kain','folded cloth','kain'],['bakul','a woven basket','bakul|raga'],['kayu','firewood','kayu(?: api)?'],['batu','a large stone','batu']];
const TEMPAT=[['tepi sungai','beside a wide river','sungai'],['tepi laut','by the sea','laut|lautan'],['pantai','on a sandy beach','pantai'],['tasik','beside a calm lake','tasik|kolam'],['air terjun','near a waterfall','air terjun'],['hutan','in a dense green forest','hutan|rimba|belukar'],['sawah','in a green paddy field','sawah|bendang'],['kebun','in a vegetable garden','kebun|ladang|dusun'],['pasar','at a busy village market','pasar'],['kedai','in a small shop','kedai|gerai|warung'],['sekolah','at a school','sekolah'],['kelas','in a classroom','kelas|bilik darjah'],['dapur','in a home kitchen','dapur'],['bilik','in a simple bedroom','bilik|kamar'],['istana','in a grand palace','istana'],['masjid','at a mosque','masjid|surau'],['pejabat','in an office','pejabat'],['hospital','in a hospital','hospital|klinik'],['bandar','on a city street','bandar|kota'],['jalan','on a road','jalan(?: raya)?'],['gunung','on a high mountain','gunung'],['bukit','on a grassy hill','bukit'],['padang','on an open field','padang'],['taman','in a park','taman'],['gua','in a dark cave','gua'],['jambatan','on a bridge','jambatan'],['kampung','in a Malay village with wooden houses','kampung|desa'],['rumah','at a wooden village house','rumah(?:nya|ku)?|halaman|beranda']];
const MASA=[['malam','at night, moonlight','malam|tengah malam'],['pagi','in soft morning light','pagi|subuh|fajar'],['senja','at sunset, orange sky','senja|petang|maghrib'],['hujan','rain falling','hujan'],['ribut','stormy sky, strong wind, lightning far away','ribut|petir|guruh|kilat'],['kabus','light fog','kabus|kabut']];
const W='(^|[^\\p{L}])',Z='(?:nya|ku|mu)?(?![\\p{L}])';for(const L of[SIAPA,BENDA,TEMPAT,MASA])for(const x of L)x.r=new RegExp((L===TEMPAT?W+'(?:di|ke|dalam|dari|tepi|depan|atas|tengah|sebuah|menuju|dekat|belakang)\\s+(?:(?:tepi|depan|dalam|tengah|atas|sebuah|seberang|dekat|belakang|tebing|halaman|kawasan|pinggir)\\s+){0,2}':W)+'('+x[2]+')'+Z,'iu');
/* siapa yang membuat gerakan itu, jika bukan orang dalam gambar: "ikan itu merayu", "ibu memasak" */
const SELANG='(?:\\s+(?:itu|ini|tersebut|yang|boleh|dapat|pandai|pun|kecil|besar|tua|muda|miskin|lapar|mula|telah|sudah|sedang|terus|tadi|sambil|juga|ajaib|cantik|tiba-tiba))*\\s*$';
for(const x of SIAPA)x.p=new RegExp(W+'('+x[2]+')(?:nya)?'+SELANG,'iu');
const pelaku=d=>{const a=d.split(/[.,;!?]|(?:^|\s)(?:kemudian|lalu|dan|sebab|kerana|supaya|untuk|dengan|kepada|membantu)(?=\s)/i).pop();return SIAPA.find(x=>x.p.test(a))};
/* baca latar cerita: tempat, masa, siapa dan benda */
function latar(t){t=' '+String(t||'')+' ';const c=L=>L.filter(x=>x.r.test(t)),/* orang yang dirindui atau yang akan dibantu tidak semestinya ada di situ */ tS=t.replace(/(?:rindu|teringat|ingat|untuk\s+(?:mem)?bantu)(?:kan)?\s+(?:akan\s+|kepada\s+)?\p{L}+/giu,' '),S=SIAPA.filter(x=>x.r.test(tS)).filter((x,i,a)=>!(x[0]==='ikan'&&a.some(y=>y[0]==='ikan emas'))),B=c(BENDA).filter(x=>!(x[0]==='emas'&&S.some(y=>y[0]==='ikan emas')&&!/syiling|peti|kepingan/i.test(t)));
 const T=c(TEMPAT).filter((x,i,a)=>!(x[0]==='kampung'&&a.length>1&&0));let tp=null,ak=-1;for(const x of T){const m=x.r.exec(t);if(m.index>ak){ak=m.index;tp=x}}return{tempat:tp,masa:c(MASA).slice(0,2),siapa:S.slice(0,3),benda:B.slice(0,4)}}
const POLA=Object.entries(AKSI).map(([k,v])=>[k,new RegExp('(^|[^\\p{L}])('+v[2]+')(?![\\p{L}])','giu')]);
/* Baca skrip: cari gerakan ikut turutan. Hanya gerakan dalam kamus dihantar kepada AI, bukan ayat asal. */
function baca(teks){let t=' '+String(teks||'').replace(/\s+/g,' ')+' ',dialog=false;
 t=t.replace(/kamera\s*:[^|]*(\||$)/gi,' ').replace(/mulut\s*:\s*diam[^|]*/gi,' ');
 t=t.replace(/["“”][^"“”]{2,}["“”]/g,m=>{dialog=true;return' bercakap '});
 const H=[];for(const[k,r]of POLA){r.lastIndex=0;let m;while((m=r.exec(t))){const a=m.index+m[1].length,b=a+m[2].length,dulu=t.slice(Math.max(0,a-22),a).toLowerCase(),pl=pelaku(t.slice(Math.max(0,a-70),a));r.lastIndex=b;
   if(/(^|[^\p{L}])(tidak|tak|jangan|tanpa|bukan|belum|don't|not)\s+(?:\p{L}+\s+)?$/u.test(dulu))continue;
   if(k==='jalan'&&/^jalan$/i.test(m[2])&&/(^|[^\p{L}])(di|tepi|ke|atas|sebuah|sepanjang|seberang|tengah|simpang)\s+$/u.test(dulu))continue;
   if(k==='jumpa'&&/^nampak$/i.test(m[2])||k==='turun'&&/hujan\s+(?:lebat\s+)?$/.test(dulu)||k==='bantu'&&/untuk\s+$/.test(dulu))continue;
   H.push({k,a,b,o:pl?.[0]||''})}}
 H.sort((x,y)=>x.a-y.a||y.b-x.b);const L=[];let hj=-1;for(const h of H){if(h.a<hj)continue;hj=h.b;const z=L[L.length-1];if(z&&z.o&&!h.o&&/^[\s,]*(?:dan|untuk|lalu|sambil|serta|kemudian|terus)?\s*$/i.test(t.slice(z.b,h.a)))h.o=z.o;if(z&&z.k===h.k&&z.o===h.o){z.b=h.b;continue}
  if(L.some(x=>x.k===h.k&&x.o===h.o))continue;h.sama=!!z&&/(sambil|seraya|serta|while|dan)\s/i.test(t.slice(z.b,h.a))&&!/[.!?;]|kemudian|lepas|lalu|selepas/i.test(t.slice(z.b,h.a));L.push(h)}
 const G=L.slice(0,5),kc=x=>x[0].toLowerCase()+x.slice(1),org=o=>SIAPA.find(x=>x[0]===o),ing=h=>h.o?org(h.o)[1].split(',')[0].replace(/^an? /,'the ')+' '+(org(h.o)[1].includes('fish')&&h.k==='cakap'?'opens and closes its mouth as if speaking':AKSI[h.k][1].split(/[,:]/)[0]):'the person '+AKSI[h.k][1];
 const nama=G.map((h,i)=>(i?(h.sama?' sambil ':', kemudian '):'')+(h.o?(i?h.o:h.o[0].toUpperCase()+h.o.slice(1))+' '+kc(AKSI[h.k][0]):i?kc(AKSI[h.k][0]):AKSI[h.k][0])).join('');
 const X=latar(t),ad=[...X.siapa,...X.benda],lt=[X.tempat?.[1],...X.masa.map(x=>x[1])].filter(Boolean).join(', '),
 cer=(lt?'The scene takes place '+lt+'. ':'')+(ad.length?'Clearly visible in the scene: '+ad.map(x=>x[1]).join('; ')+'. ':'');
 const p=G.length?cer+G.map((h,i)=>(i?(h.sama?' while at the same time ':'. Then '):'')+(i?ing(h):ing(h).replace(/^the person/,'The person in the picture').replace(/^the /,'The '))).join('')+'.':'';
 const pp=h=>({k:h.k,sama:!!h.sama,o:h.o}),n=G.filter(h=>!h.sama).length,papar=[X.tempat?'di '+X.tempat[0]:'',...X.masa.map(x=>x[0]),ad.length?'ada '+ad.map(x=>x[0]).join(', '):''].filter(Boolean).join(', ');
 return{n:G.length,G:G.map(pp),semua:L.map(pp),lebih:L.slice(5).map(h=>AKSI[h.k][0]),nama,papar,latar:X,cer,p,saat:n<2?(cer?4:3):n<3?4:5}}
/* Karang skrip gerakan daripada cerita. Satu hasil untuk satu klip. Berjalan dalam telefon, tiada had. */
const sebut=k=>({kerja:'bekerja',telefon:'menelefon',kiri:'menoleh ke kiri',kanan:'menoleh ke kanan',belakang:'menoleh ke belakang',atas:'memandang ke atas',toleh:'menoleh',angguk:'mengangguk',geleng:'menggeleng',lambai:'melambai',jual:'berjual'}[k]||AKSI[k][0].toLowerCase()),
 tulisG=(L,X)=>{const bs=x=>x[0].toUpperCase()+x.slice(1),dp=X?[X.tempat?'di '+X.tempat[0]:'',...X.masa.map(x=>'waktu '+x[0])].filter(Boolean).join(', '):'',ad=X?[...X.siapa,...X.benda].map(x=>x[0]).filter(x=>!L.some(h=>h.o===x)):[];let ko=null;
  const ay=L.map((h,i)=>{const o=h.o||'dia',tk=i&&o===ko;ko=o;return(i?(h.sama?' sambil ':', kemudian '):'')+(tk?'':o+' ')+sebut(h.k)}).join('');return bs(dp?dp+', '+ay:ay)+'.'+(ad.length?' Ada '+ad.join(', ')+'.':'')};
const RASA=[[/rindu|hilang|mati|meninggal|pergi selama|sakit|miskin|sendirian|kesunyian|sunyi|gagal|maaf|menyesal|lapar/i,['tunduk','sedih']],[/menang|berjaya|juara|syukur|hadiah|lulus|akhirnya|kejayaan|untung/i,['senyum','angkat']],[/gelap|misteri|bunyi|hantu|seram|bahaya|bayang|malam/i,['belakang','takut']],[/tiba-tiba|rupanya|terbongkar|rahsia/i,['kejut','toleh']],[/kenapa|mengapa|bagaimana|siapa|keliru|soalan/i,['fikir','geleng']],[/bohong|tipu|khianat|curi|bergaduh/i,['marah','geleng']],[/selamat|hai|hello|kawan|semua/i,['senyum','lambai']]],
 BIASA=[['kelip','senyum'],['toleh','angguk'],['atas','senyum'],['cakap','angguk']],
 IDEA=[['senyum','lambai+','cakap'],['kelip','kiri','senyum','angguk'],['jalan','cakap+','senyum'],['fikir','atas','senyum'],['cakap','tunjuk','angguk'],['tunduk','sedih','nangis'],['kejut','belakang','takut'],['ketawa','tepuk','angguk']];
const buatL=a=>a.map((k,i)=>({k:k.replace('+',''),sama:i>0&&(k.endsWith('+'))}));
function karang(cerita){const t=String(cerita||'').trim();if(!t)return[...IDEA].sort(()=>Math.random()-.5).slice(0,4).map(a=>({skrip:tulisG(buatL(a)),cerita:''}));
 const A=(t.match(/(?:["“][^"”]*["”]|[^.!?\n"“])+[.!?]*|["“][^"”]*["”]/g)||[t]).map(x=>x.trim()).filter(x=>/\p{L}/u.test(x)),O=[];let kini=null,bs=0,tp=null,ms=[],ie=0;
 const cantum=(p,q)=>[...p,...q.filter(x=>!p.includes(x))];
 for(const a of A){const B=baca(a);let L=B.semua;const X=B.latar;if(X.siapa.some(x=>x[0]==='ikan emas'))ie=1;else if(ie){const e=SIAPA[0];X.siapa=X.siapa.map(x=>x[0]==='ikan'?e:x);L=L.map(h=>h.o==='ikan'?{...h,o:e[0]}:h)}
  if(!L.length){const m=RASA.find(([r])=>r.test(a));L=buatL(X.benda.length||X.siapa.length?['jumpa',m?m[1][0]:'senyum']:m?m[1]:BIASA[bs++%BIASA.length])}
  const tukar=X.tempat&&tp&&X.tempat!==tp;if(X.tempat){if(tukar)ms=[];tp=X.tempat}if(X.masa.length)ms=X.masa;
  for(let i=0;i<L.length;i+=3){const K=L.slice(i,i+3).map((h,j)=>({k:h.k,o:h.o||'',sama:j>0&&!!h.sama})),baru=kini?K.filter(h=>!kini.L.some(x=>x.k===h.k&&x.o===h.o)):K;
   if(kini&&!tukar&&!i&&kini.L.length+baru.length<=3&&kini.n<2){baru.forEach((h,j)=>kini.L.push({...h,sama:j>0&&h.sama}));kini.c+=' '+a;kini.n++;kini.X={tempat:tp,masa:ms,siapa:cantum(kini.X.siapa,X.siapa).slice(0,3),benda:cantum(kini.X.benda,X.benda).slice(0,4)}}
   else{kini={L:K,c:a,n:L.length>3?2:1,X:{tempat:tp,masa:ms,siapa:X.siapa,benda:X.benda}};O.push(kini)}}}
 return O.slice(0,40).map(x=>({skrip:tulisG(x.L,x.X),cerita:x.c}))}
/* tempat dan masa bagi satu ayat, dibawa daripada ayat sebelumnya bila ayat itu tidak menyebutnya */
function ikut(S,n){let tp=null,ms=[],si=[];for(let i=0;i<=n;i++){const X=latar(S[i]);if(X.tempat){if(tp&&X.tempat!==tp)ms=[];tp=X.tempat}if(X.masa.length)ms=X.masa;X.siapa=X.siapa.map(x=>x[0]==='ikan'&&si.some(y=>y[0]==='ikan emas')?SIAPA[0]:x);if(X.siapa.length)si=X.siapa;if(i===n)return[X.tempat?'':tp?.[1],...(X.masa.length?[]:ms.map(x=>x[1])),/(?:^|\s)(?:itu|ini|tersebut)(?=\s)/i.test(S[n])&&X.siapa.length?X.siapa[0][1]:''].filter(Boolean).join(', ')}return''}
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
async function jana(gambar,skrip,kt=()=>{},sg){const B=baca(skrip),saat=B.saat;if(!B.n)throw Error('skrip');kt('Menyediakan gambar');const g=await sedia(gambar),p=B.p+(B.latar.tempat?JAGA.replace('face, clothes and place','face and clothes'):JAGA);let had=null;
 try{kt('Menghantar gambar');return{blob:await ambil(LTX,(await space(LTX,'run',[p,await hantar(LTX,g.blob,sg),g.H,g.W,saat,Math.floor(Math.random()*2e9),'conv',false,false,false],kt,sg))[0]),enjin:'LTX'}}
 catch(e){if(sg?.aborted)throw e;console.warn('ltx',e);if(e instanceof Had)had=e;api.ralat=String(e.message||e)}
 try{kt('Mencuba enjin kedua');return{blob:await ambil(WAN,(await space(WAN,'generate_video',[await hantar(WAN,g.blob,sg),p,4,NEG,saat,1,1,42,true],kt,sg))[0]),enjin:'Wan'}}
 catch(e){if(sg?.aborted)throw e;console.warn('wan',e);api.ralat+=' | '+String(e.message||e);throw had||e}}
const KATA={tempat:TEMPAT.map(x=>x[0]),masa:MASA.map(x=>x[0]),siapa:SIAPA.map(x=>x[0]),benda:BENDA.map(x=>x[0])};
const api={AKSI,KATA,Had,baca,latar,ikut,karang,sebut,bisu,jana,ralat:''};return api})();

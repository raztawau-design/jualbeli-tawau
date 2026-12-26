/* Raz Ai: ikon untuk butang. Ikon dilukis sendiri (garis 24x24) dan dipilih ikut perkataan pada butang.
   Teks butang tidak disentuh, jadi terjemahan dan butang yang bertukar tulisan tetap berfungsi. */
(()=>{'use strict';
const I={
simpan:'M12 3v12M7 10l5 5 5-5M4 20h16',padam:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5',main:'M7 4l13 8-13 8z',henti:'M6 6h12v12H6z',
salin:'M9 9h11v11H9zM5 15H4V4h11v1',atas:'M12 20V5M5 12l7-7 7 7',bawah:'M12 4v15M5 12l7 7 7-7',tambah:'M12 5v14M5 12h14',tutup:'M6 6l12 12M18 6L6 18',
gambar:'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5M15.5 9.5h.01',video:'M3 6h12v12H3zM15 10l6-3v10l-6-3',suara:'M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11',mik:'M9 4a3 3 0 016 0v7a3 3 0 01-6 0zM5 11a7 7 0 0014 0M12 18v3',
muzik:'M9 18V6l11-2v12M9 18a3 3 0 11-3-3 3 3 0 013 3M20 16a3 3 0 11-3-3 3 3 0 013 3',idea:'M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.7.7 1 1.500 1 2.500h6c0-1 .3-1.800 1-2.500A6 6 0 0012 3',ai:'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 16v4M17 18h4',
ubah:'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',tukar:'M4 9h14M14 5l4 4-4 4M20 15H6M10 11l-4 4 4 4',undur:'M9 7L4 12l5 5M4 12h11a5 5 0 010 8',semula:'M20 11a8 8 0 10-2 6M20 5v6h-6',riwayat:'M12 7v5l3 2M3 12a9 9 0 103-6.700M3 4v4h4',
orang:'M12 12a4 4 0 100-8 4 4 0 000 8M4 21a8 8 0 0116 0',keluar:'M10 4H4v16h6M15 8l4 4-4 4M19 12H9',masuk:'M14 4h6v16h-6M9 8l4 4-4 4M13 12H3',hantar:'M4 12l16-8-6 16-3-7z',buka:'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
lihat:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12M12 15a3 3 0 100-6 3 3 0 000 6',rawak:'M4 7h4l8 10h4M4 17h4l2.500-3M13.500 10L16 7h4M17 4l3 3-3 3M17 14l3 3-3 3',muka:'M12 21a9 9 0 100-18 9 9 0 000 18M9 10h.01M15 10h.01M8.500 14.500a4.500 4.500 0 007 0',
siap:'M4 12l5 5L20 6',terus:'M4 12h15M13 6l6 6-6 6',adegan:'M3 5h18v14H3zM8 5v14M16 5v14M3 12h5M16 12h5',buat:'M4 20L15 9M13 5l1-2 1 2 2 1-2 1-1 2-1-2-2-1zM19 11l.7-1.400L21 9l-1.300-.6L19 7l-.7 1.400L17 9l1.300.6z',tempat:'M3 20l6-11 4 7 3-5 5 9zM17 6h.01',penuh:'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',telefon:'M7 2h10v20H7zM11 18h2',cari:'M11 18a7 7 0 100-14 7 7 0 000 14M16 16l5 5',teks:'M4 6h16M4 11h16M4 16h10',gerak:'M3 8h8M3 12h5M3 16h8M13 5l8 7-8 7z',kunci:'M6 11h12v10H6zM9 11V7a3 3 0 016 0v4'};
/* yang khusus didahulukan */
const R=[['tutup',/^(tutup|batal|close|cancel|batalkan)\b/],['padam',/padam|buang|hapus|delete|remove/],['undur',/^(undur|urungkan|undo|kembalikan|kembali)/],['semula',/^(semula|ulang|redo|mula semula|mula baharu|mulai baru|mulai ulang|kembali kepada)|bina semula|lukis semula|sambung semula|guna kartun semula|kartun lagi|kembali|redraw/],['henti',/^(henti|berhenti|stop)/],
['atas',/ke atas$|^naik$|move up|^up$/],['bawah',/ke bawah$|^turun$|move down|^down$/],['riwayat',/^riwayat|^history/],
['gerak',/gerakkan|gerakan gambar|animate/],['gambar',/^buka raz ai gambar/],['ai',/gemini|\bai\b|cadangan|beri(kan)? |kembangkan|isi daripada|isi dari|saran/],['salin',/^\W*\d*\.?\s*salin|^copy|tampal|tempel|paste/],['muzik',/muzik|musik|music/],['mik',/rakam|rekam|record/],
['idea',/idea|^ide\b|\bide\b/],['suara',/suara|bunyi|dengar|voice|sound|listen/],['simpan',/simpan|muat turun|unduh|save|download/],['tukar',/tukar|ganti|ubah saiz|change|switch/],['muka',/muka|wajah|sampul|cover|face/],['ubah',/ubah|edit|tanda/],
['tambah',/tambah|tambahkan|baharu$|^projek|^proyek|add |new /],['gambar',/gambar|foto|zip|image|photo|masukkan fail|masukkan semua|tukar fail/],['orang',/watak|karakter|akaun|akun|account|character/],['tempat',/latar|background/],['rawak',/rawak|acak|random/],['siap',/^siap|^selesai|done/],
['lihat',/lihat|tunjuk|pratonton|tampilkan|show|see all/],['main',/^main|^putar|^play/],['keluar',/^keluar|log ?out|sign out/],['masuk',/log masuk|^masuk|daftar|sign in/],['hantar',/^hantar|^kirim|whatsapp|^send|kongsi/],['buka',/^buka|^open/],['penuh',/penuh skrin|layar penuh/],['telefon',/telefon|\bhp\b|ikon/],['cari',/^cari|search/],
['terus',/teruskan|sambung|lanjut|continue/],['adegan',/^adegan|^scenes?$|babak/],['video',/video|klip|clip/],['buat',/^buat|^bina|^bikin|^create|^jana|^hasilkan|^guna|^pakai/]];
const css=Object.entries(I).map(([k,d])=>{const v=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='${/^(main|henti)$/.test(k)?1.5:2.1}' stroke-linecap='round' stroke-linejoin='round'><path d='${d}'${/^(main|henti)$/.test(k)?" fill='black'":''}/></svg>`;return`[data-logo=${k}]{--ik:url("data:image/svg+xml,${encodeURIComponent(v)}")}`}).join('')+
`[data-logo]::before{content:"";flex:none;display:inline-block;width:1.2em;height:1.2em;margin-inline-end:.5em;vertical-align:-.22em;background:currentColor;-webkit-mask:var(--ik) center/contain no-repeat;mask:var(--ik) center/contain no-repeat}
.atas .top [data-logo]{flex-direction:column;gap:2px;font-size:12.5px;line-height:1.1;padding:7px 11px}.atas .top [data-logo]::before{margin:0;width:19px;height:19px}`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const LANGKAU='[aria-pressed],[role=option],[data-tiada-ikon]';
function satu(b){if(b.matches(LANGKAU)||b.querySelector('img,svg,canvas,i,b,small,.soft')){b.removeAttribute('data-logo');return}const t=b.textContent.trim().replace(/\s+/g,' ').toLowerCase();if(t.length<2){b.removeAttribute('data-logo');return}const k=b.id==='zp'?'':(R.find(x=>x[1].test(t))||[''])[0];if(k){if(b.dataset.logo!==k)b.dataset.logo=k}else if(document.documentElement.lang==='ms'||!b.dataset.logo)b.removeAttribute('data-logo')}
const P='button,a.btn,label.file',Q=new Set;let j=0;const jalan=()=>{j=0;for(const b of Q)if(b.isConnected)satu(b);Q.clear()},minta=()=>{j||=setTimeout(jalan,16)};
const semua=n=>{if(n.nodeType!==1)return;if(n.matches(P))Q.add(n);n.querySelectorAll(P).forEach(b=>Q.add(b))};
const mula=()=>{semua(document.body);jalan();new MutationObserver(M=>{for(const m of M){const e=(m.target.nodeType===1?m.target:m.target.parentElement)?.closest?.(P);if(e)Q.add(e);for(const n of m.addedNodes)semua(n)}if(Q.size)minta()}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-pressed']})};
document.body?mula():addEventListener('DOMContentLoaded',mula);
})();

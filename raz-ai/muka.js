/* Raz Ai: 4 muka depan yang bertukar sendiri setiap 3 hari (waktu Malaysia).
   Hari pertama: 31 Disember 2026. Untuk tengok satu muka tertentu, buka laman dengan ?muka=1 hingga ?muka=4. */
window.MUKA=(()=>{'use strict';
const MULA=Date.UTC(2026,11,31)/864e5,HARI=3,D=document.documentElement;
const M=[
 {f:'',w:['kucing-oyen-lompat','naga-delima-lompat','puteri-melur-lompat']},
 {f:'Baloo+2:wght@500;600;700;800',w:['penguin-comel-lompat','budak-skuter-lompat','kakak-tocang-lompat','kucing-oyen-lompat']},
 {f:'Bangers',w:['wira-petir-lompat']},
 {f:'Lilita+One&family=Rubik:wght@500;600;700;800',w:['robot-ria-lambai2','tuan-malam-menari','arnab-kapas-lompat','lanun-karang-menari']}];
const giliran=t=>{const h=Math.floor((t+8*36e5)/864e5)-MULA,n=Math.floor(h/HARI)%M.length;return(n+M.length)%M.length};
const minta=+new URLSearchParams(location.search).get('muka'),n=minta>=1&&minta<=M.length?minta-1:giliran(Date.now()),m=M[n];
D.classList.add('tm','tm'+(n+1));
if(m.f){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+m.f+'&display=swap';document.head.append(l)}
const H=document.getElementById('lgH');
if(H)m.w.forEach((w,i)=>{const g=new Image;g.className='w'+(i+1);g.alt='';g.style.animationDelay=-i*.7+'s';g.src='muka/'+w+'.webp';H.append(g)});
/* butang tutorial: muncul hanya bila video pertama dalam ../ahli/data.json sudah ada ID YouTube */
if(H)fetch('../ahli/data.json',{cache:'no-cache'}).then(r=>r.json()).then(d=>{const id=d.video?.[0]?.id||'';if(!/^[\w-]{11}$/.test(id))return;const a=document.createElement('a');a.id='lgV';a.href='https://www.youtube.com/watch?v='+id;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','Tonton tutorial di YouTube');a.textContent='\u25B6 Tutorial';H.after(a)}).catch(()=>{});
/* muka cerah (2 dan 3) ada versi malam sendiri untuk butang matahari */
return{giliran,nombor:n+1,malam(){if(!document.body.classList.contains('kunci')||n!==1&&n!==2)return false;D.classList.toggle('malam');return true}}})();

"""Senarai watak anime Raz Ai. Tambah baris baharu di bahagian BAWAH sahaja; jangan ubah yang lama.
w(id, 'Nama Dua Perkataan', 'l'/'p', ''|'b'|'t', 'kata lain dalam cerita', 'keterangan Inggeris', pilihan rupa...)"""
W=[]
KU=['#ffe3cf','#fbd3b4','#eeb68e','#c98a5c','#f9dcc6']
ANIME=dict(anime=1,kaki=.70,bw=.150,bd=.112,perut=.0,ks=1.0,lengan=.44,tr=.046,kr=.064,hidung=.42,jaw=.90,jari=4,pipi='#ff9a96',mbesar=.58,telinga=None,tinggi=.94)
def w(f,n,j,um,kata,en,**o):
    r={**ANIME,'jantina':j,'id':f,**({'bw':.136,'tr':.041,'kr':.058} if j=='p' else {}),**({'kaki':.52,'lengan':.37,'tinggi':.86,'ks':1.08} if um=='b' else {}),**o}
    W.append(dict(f=f,n=n,j=j,um=um,t='',kata=kata,en=en,r=r))
B=lambda c,l=1,**k:dict(c=c,lengan=l,**k)
S=lambda c,pj=1,**k:dict(c=c,pj=pj,**k)
# ---- 2026-12-31
w('anime-haruto-bayu','Haruto Bayu','l','','haruto','3D anime wind hero boy with spiky silver blue hair, a teal and white jacket, a red scarf and gloves',kulit=KU[1],rambut='runcing',rambutc='#7fa6e6',kening='#3f5c9c',mata='#12a58c',baju=B('#16868c',tengah='#f4f7fb',tlebar=.040,kolarc='#ffc83a',longgar=.014,lenganc='#f4f7fb'),seluar=S('#2b3358',lipat='#ffc83a'),skaf='#e8404c',sarung='#2b3358',tpinggang=dict(c='#3a2a40',c2='#ffc83a'),kasut=('#e8404c','#ffffff'))
w('anime-yumi-kirana','Yumi Kirana','p','','yumi','3D anime star heroine girl with long rose hair, violet eyes, a purple and white outfit, a short cape and boots',kulit=KU[0],rambut='panjang',rambutc='#f27aa8',kening='#b04472',mata='#7d46e0',belah=-.03,baju=B('#fbf8ff',kolarc='#7a52d6',lambang=('bintang','#ffcf3f')),skirt=S('#7a52d6',.34,lebar=.10),seluar=S('#3b2a66'),kasut=('#7a52d6','#ffffff'),but=1,sarung='#7a52d6')
# ---- 2027-01-01
w('anime-souta-rimba','Souta Rimba','l','','souta','3D anime forest ranger boy with short soft chestnut brown hair, amber eyes, a leaf green and cream jacket, brown trousers and a belt',kulit=KU[2],rambut='lembut',rl=.62,belah=.09,jambang=.11,rambutc='#8a4a24',kening='#5a2c14',mata='#c9791a',baju=B('#4f9a3c',kolarc='#4f9a3c',longgar=.014,lenganc='#f3e6c4',lambang=('jalur','#f3e6c4')),seluar=S('#6b4a32',lipat='#f3e6c4'),tpinggang=dict(c='#4a2f1e',c2='#ffc83a'),kasut=('#d9782a','#fff3dc'))
w('anime-umiko-laut','Umiko Laut','p','','umiko','3D anime ocean heroine girl with a dark navy high ponytail and an aqua streak, sea blue eyes, an aqua and white sailor striped top, a coral skirt and navy leggings',kulit=KU[1],rambut='ekortinggi',ikat='#ff7f66',belah=-.05,rambutc='#27336e',rambutc2='#4fd6d8',kening='#1c2450',mata='#1f8fd6',baju=B('#35bfc4',kolarc='#ffffff',lenganc='#ffffff',lambang=('jalur','#ffffff')),skirt=S('#ff7f66',.34,lebar=.10),seluar=S('#232c5c'),kasut=('#35bfc4','#ffffff'),but=1)
# ---- 2027-01-02
w('anime-ryota-irama','Ryota Irama','l','','ryota','3D anime music hero boy with spiky jet black hair and a crimson streak, white and gold headphones, steel blue eyes, a crimson hooded sweater with a golden star and grey trousers',kulit=KU[1],rambut='runcing',rl=.80,rambutc='#2b2a3a',rambutc2='#e23a4e',kening='#1b1a26',mata='#2f7fb8',topi='fonkepala',topic='#f6f2ea',topic2='#ffb52e',baju=B('#c92f45',kolar='hud',kolarc='#c92f45',longgar=.014,lambang=('bintang','#ffb52e')),seluar=S('#5b6070',lipat='#f6ecd9'),kasut=('#2b2a3a','#ffb52e'))
w('anime-mirai-suria','Mirai Suria','p','','mirai','3D anime sunshine heroine girl with a honey blonde bob, a white and orange flower crown, emerald eyes, a sunny yellow top with an orange sun badge, emerald trousers and orange shoes',kulit=KU[0],rambut='bob',belah=.05,rambutc='#f2b84a',kening='#a86a1c',mata='#1fa56a',topi='bunga',topiy=.078,topic='#ffffff',topic2='#ff8a4a',baju=B('#ffcf3a',kolarc='#ffcf3a',longgar=.014,lambang=('bulat','#ff8a3a')),seluar=S('#1f9d78'),kasut=('#ff9a3a','#ffffff'))

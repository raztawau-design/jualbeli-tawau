"""Semak senarai watak anime dan tulis ../watak-anime.js. Jalankan dalam folder raz-ai/anime."""
import json,os,re
from collections import Counter
from rangka import D,HELAI
from watak_anime import W
S=os.path.join(D,'..');R=[]
lama=open(os.path.join(S,'watak100.js')).read()
for k in('f','n'):R+=['berulang: '+v for v,c in Counter(x[k] for x in W).items() if c>1]
for x in W:
    if not re.fullmatch(r'anime-[a-z]+-[a-z]+',x['f']):R.append(x['f']+': id mesti anime-nama-nama')
    if len(x['n'].split())!=2:R.append(x['f']+': nama mesti dua perkataan')
    if '"'+x['n']+'"' in lama:R.append(x['f']+': nama sudah digunakan')
    for n in[*HELAI,'muka2']:
        if not os.path.exists(os.path.join(S,'watak',x['f'],n+'.webp')):R.append(x['f']+': tiada '+n+'.webp')
if R:raise SystemExit('\n'.join(R))
o=[]
for x in W:
    p=x['n'].lower().split();kata='|'.join(dict.fromkeys([' '.join(p)]+[k for k in x['kata'].split('|') if k]));o.append([x['f'],x['n'],x['j'],x['um'],x['t'],[p[0],p[1],'zz_'+x['f']],kata,x['en']])
o.reverse() # terbaru dahulu
open(os.path.join(S,'watak-anime.js'),'w').write('/* Raz Ai: watak anime 3D harian, dijana oleh anime/daftar.py. Bentuk sama seperti watak100.js; terbaru dahulu. */\nwindow.WATAKANIME=[\n'+',\n'.join(json.dumps(i,ensure_ascii=False) for i in o)+'];\n')
print('LULUS',len(W),'watak anime')

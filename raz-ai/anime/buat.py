"""Lukis semua gerakan watak anime baharu. Jalankan dalam folder raz-ai/anime:
python3 buat.py [id ...] [--semak FOLDER]   (tanpa id: hanya watak yang belum ada folder)
Dengan --semak, satu gambar semua bingkai disimpan untuk setiap watak supaya boleh diperiksa dengan mata."""
import sys,os
from multiprocessing import Pool
from badan import *
from gaya import *
from watak_anime import W
from PIL import Image
CW,CH=600,690;OUT=os.path.join(D,'..','watak')
def bingkai(r,n,k):return siap(bina(r,gerak(n,k)).lukis(CW,CH,284*r['tinggi'],CW/2,612 if n[:5]=='duduk' else 651))
def satu(a):
    x,semak=a;r=x['r'];d=os.path.join(OUT,x['f']);os.makedirs(d,exist_ok=True);amar=[];Q=[]
    for n,N in HELAI.items():
        L=Image.new('RGBA',(CW*min(N,4),CH*((N+3)//4)))
        for k in range(N):
            im=bingkai(r,n,k);A=im[...,3]
            if max(A[0].max(),A[-1].max(),A[:,0].max(),A[:,-1].max())>40:amar.append((n,k))
            i=Image.fromarray(im);L.paste(i,(k%4*CW,k//4*CH));Q.append(i.resize((200,230),Image.LANCZOS))
        L.save(os.path.join(d,n+'.webp'),quality=76,alpha_quality=85,method=4)
    i=Image.fromarray(bingkai(r,'lambai2',1)).resize((240,276),Image.LANCZOS)
    t=np.linspace(0,1,275)[:,None,None]**1.1;g=np.repeat(np.array([146,196,234.])*(1-t)+np.array([250,234,208.])*t,240,1).astype(np.uint8);m=Image.fromarray(g);m.paste(i,(0,0),i);m.save(os.path.join(d,'muka2.webp'),quality=88)
    if semak:
        O=Image.new('RGB',(200*13,230*((len(Q)+12)//13)),'#dce8f2')
        for j,i in enumerate(Q):O.paste(i,(j%13*200,j//13*230),i)
        O.save(os.path.join(semak,x['f']+'.png'))
    return x['f'],amar
if __name__=='__main__':
    a=sys.argv[1:];sm=None
    if '--semak' in a:i=a.index('--semak');sm=a[i+1];del a[i:i+2];os.makedirs(sm,exist_ok=True)
    L=[(x,sm) for x in W if (x['f'] in a if a else not os.path.exists(os.path.join(OUT,x['f'],'muka2.webp')))]
    with Pool(2) as p:
        for f,b in p.imap_unordered(satu,L):print(f,'TERPOTONG DI TEPI:'+str(b) if b else 'ok',flush=True)

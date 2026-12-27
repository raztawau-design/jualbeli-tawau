#!/usr/bin/env python3
"""Semak satu fail cerita harian, dan daftarkan ke senarai.json jika lulus.
Guna: python3 semak.py 2026-12-28.txt"""
import json,re,sys,pathlib
D=pathlib.Path(__file__).parent;K=json.loads((D/'kosa.json').read_text());f=sys.argv[1]
assert re.fullmatch(r'\d{4}-\d\d-\d\d\.txt',f),'nama fail mesti TAHUN-BULAN-HARI.txt'
S=json.loads((D/'senarai.json').read_text());R=[];lama=set(re.findall(r'^# [^|\n]+\|([^|\n]+)\|',(D.parent/'index.html').read_text(),re.M))
for g in D.glob('20*.txt'):
    if g.name!=f:lama|=set(re.findall(r'^# [^|\n]+\|([^|\n]+)\|',g.read_text(),re.M))
IDX=(D.parent/'index.html').read_text();C=[];W={}
for i,l in enumerate((D/f).read_text().strip().split('\n'),1):
    q=l.split('|');r=lambda t:R.append(f'baris {i}: {t}: {l[:70]}')
    if l[0]=='#':
        if len(q)!=4:r('tajuk perlu 4 bahagian');continue
        if q[1] in lama or re.search(r'["\'|\n]'+re.escape(q[1])+r'["\'|]',IDX):r('tajuk sudah ada')
        lama.add(q[1])
        if q[0][2:] not in K['jenis']:r('jenis tidak dikenali')
        if q[3] not in K['nada']:r('nada tidak dikenali')
        W=dict(x.split('=') for x in q[2].split(','));C.append([q[1],0])
        for w in W.values():
            if w not in K['watak']:r('watak tidak dikenali '+w)
        continue
    C[-1][1]+=1
    if len(q)!=6:r('perlu 6 bahagian');continue
    if q[1].strip('*') not in K['tempat']:r('tempat '+q[1])
    for x in q[2].split('+'):
        if x not in K['kesan']:r('kesan '+x)
    if q[3] not in K['bunyi']:r('bunyi '+q[3])
    if q[5] not in K['syot']:r('syot '+q[5])
    if q[4]!='-':
        for x in q[4].split(';'):
            m=re.fullmatch(r'(\w)(!?) (\w+)',x)
            if not m or m[1] not in W or m[3] not in K['aksi']:r('watak atau aksi '+x)
    if len(q[0].split())>26:r('ayat terlalu panjang')
for t,n in C:
    if not 8<=n<=12:R.append(f'{t}: {n} baris, perlu 8 hingga 12')
if R:print('\n'.join(R));sys.exit(1)
if f not in S['fail']:S['fail'].append(f);S['fail'].sort();(D/'senarai.json').write_text(json.dumps(S))
print('LULUS',len(C),'cerita dalam',f)

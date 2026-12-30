from rangka import *
from muka import bunga,reben
def lantai(O,F,P_):
    if not O.g['duduk'] or O.ap:return P_
    o=[]
    for p in P_:
        w=O.U.R.T@(F.w(p)-O.U.t);w[1]=max(w[1],.045);o.append(tuple(F.R.T@(O.U.w(w)-F.t)))
    return o
def pakai(O):
    B,add,c,g,P,C,H,U=O.B,O.add,O.c,O.g,O.P,O.C,O.H,O.U;bw,bd,pr,kr,tr=O.bw,O.bd,O.pr,O.kr,O.tr;D=lambda x:x if isinstance(x,dict) else dict(c=x)
    dd=g['duduk'];ap=O.ap;KK=O.KK
    def pk(d):return dict(c2=d.get('c2'),pat=d['pat'],pp=d['pp']) if d.get('pat') else {}
    b=c['baju'];s_=c['seluar'];sk=c.get('skirt')
    if s_ and not ap:
        d=D(s_);k=pk(d);pj=d.get('pj',1);m=d.get('m','kain');e=.013+d.get('longgar',0);cc=d['c']
        add(P,0,[bw+.012,.118,bd+.012],(0,.025,0),c=cc,g='seluar',k=.04,m=m,po=(0,-.05,0),**k);add(P,4,[.05,bw+.006,bw+.004,.02,(bd+pr*.5)/bw],(0,.06,pr*.2),c=cc,g='seluar',k=.05,m=m,po=(0,0,0),**k)
        for s,(a,kn,ft,F) in KK.items():
            if pj>=.98:
                B.ruas(a,kn,kr*1.12+e+.004,kr*.88+e+.006,cc,'seluar',.045,m,**k);B.ruas(kn,ft+(kn-ft)*.10,kr*.88+e+.006,kr*.72+e+.014,cc,'seluar',.03,m,**k);B.p(K(arah(kn-ft),ft+(kn-ft)*.13),4,[.028,kr*.72+e+.018,kr*.74+e+.018,.008],c=d.get('lipat') or cc,g='seluark',m=m)
            else:
                q=pj*2;e1=a+(kn-a)*min(q,1);B.ruas(a,e1,kr*1.12+e+.006,kr*.95+e+.014,cc,'seluar',.045,m,**k);e2=e1
                if q>1:e2=kn+(ft-kn)*(q-1);B.ruas(kn,e2,kr*.92+e+.012,kr*.86+e+.014,cc,'seluar',.03,m,**k)
                ax=(kn-a) if q<=1 else (ft-kn);B.p(K(arah(ax),e2),4,[.028,kr*.97+e+.016,kr*.98+e+.018,.010],c=d.get('lipat') or cc,g='seluark%d'%s,k=.0,m=m)
    if sk:
        d=D(sk);k=pk(d);cc=d['c'];m=d.get('m','kain');pj=d.get('pj',.55);lb=d.get('lebar',.06);w0=bw+pr*.6+.022
        if dd and pj<=.5 and not ap:
            for s in(1,-1):
                kn=KK[s][1];aa=KK[s][0];B.ruas(aa,aa+(kn-aa)*min(pj*2,1)*.95,kr*1.1+.026,kr+.030,cc,'skirt',.07,m,**k)
            add(P,0,[w0,.13,bd+pr*.6+.03],(0,.03,0),c=cc,g='skirt',k=.05,m=m,**k);hem=None
        elif ap:B.ruas(P.w((0,.05,0)),P.w((0,-.16,0)),w0,w0*.9,cc,'skirt',.05,m,**k)
        else:
            a=P.t;k1,k2=KK[1][1],KK[-1][1];f1,f2=KK[1][2],KK[-1][2];km=(k1+k2)/2;fm=(f1+f2)/2;sp=np.linalg.norm(k1-k2)/2;sf=np.linalg.norm(f1-f2)/2;h=U.d((0,0,1)) if not dd else U.d((0,1,0))
            q=min(pj*2,1);e=a+(km-a)*q;L=np.linalg.norm(e-a);w1=max(w0+lb*q,sp*.8+kr+.03);top=P.w((0,.095,0))
            Fk=K(arah(top-e,h),(top+e)/2);(add(Fk,4,[np.linalg.norm(top-e)/2,w1,w0-.012,.012,.84],c=cc,g='skirt',k=.05,m=m,po=(0,0,0),**k) if dd or pj<=.5 else 0)
            for s in(1,-1):kn=KK[s][1];aa=KK[s][0];B.ruas(aa,aa+(kn-aa)*q*(.78 if c.get('anime') else .97),kr*1.1+.02,kr+.034,cc,'skirt',.10,m,**k)
            hem=(Fk,-np.linalg.norm(top-e)/2,w1)
            if pj>.5 and not dd:
                r=pj*2-1;e2=km+(fm-km)*r;w2=max(w1+lb*.5*r,sf*.80+.075,sp*.85+kr+.02);u=top-e2;Lh=np.linalg.norm(u)/2;Fk=K(arah(u,h),(top+e2)/2);O.B.q.pop() if 0 else None;add(Fk,4,[Lh,w2,w0-.012,.012,.84],c=cc,g='skirt',k=.10,m=m,**k);hem=(Fk,-Lh,w2)
                for s in(1,-1):kn,ft=KK[s][1],KK[s][2];B.ruas(kn,kn+(ft-kn)*r*.92,kr+.034,kr+.028,cc,'skirt',.10,m,**k)
            elif pj>.5:
                r=pj*2-1;e2=km+(fm-km)*r;w1=min(w1,.16);w2=sf*.7+.075;u=km-e2;Fk=K(arah(u,U.d((0,0,1)) if not dd else U.d((0,1,0))),(km+e2)/2);Lh=np.linalg.norm(u)/2;add(Fk,4,[Lh+.01,w2,w1,.012,.84],c=cc,g='skirt',k=.05,m=m,po=(0,0,0),**k)
                for s in(1,-1):kn,ft=KK[s][1],KK[s][2];B.ruas(kn,kn+(ft-kn)*r*.95,kr+.034,kr+.028,cc,'skirt',.10,m,**k)
                hem=(Fk,-Lh-.01,w2)
            if d.get('tepi') and hem:add(hem[0],4,[.018,hem[2]+.007,hem[2]+.005,.007,.845],(0,hem[1]+.018,0),c=d['tepi'],g='tepi',m=m)
    if b:
        d=D(b);k=pk(d);cc=d['c'];m=d.get('m','kain');e=.016+d.get('longgar',0);ln=d.get('lengan',.5);lc=d.get('lenganc') or cc;kl=pk(d) if lc==cc else {}
        hz=(bd+pr*.8)/(bw+pr*.6)
        add(P,4,[.075,bw+pr*.6+e+.008,bw+pr*.6+e,.012,hz],(0,.030,pr*.2),c=cc,g='baju',k=.05,m=m,po=(0,-.02,0),**k)
        add(C,0,[bw+pr*.7+e,.165+pr*.35+e,bd+pr+e],(0,.12,pr*.4),c=cc,g='baju',k=.06,m=m,po=(0,.12,0),**k)
        add(C,0,[bw*.97+e,.155+e*.6,bd*.98+e],(0,.295,0),c=cc,g='baju',k=.06,m=m,po=(0,.295,0),**k)
        if O.c['sayap']!='tangan':
          for s in(1,-1):
            a,ee,h2=O.TG[s][:3];q=min(ln*2,1)
            if ln>0:
                e1=a+(ee-a)*q;B.ruas(a,e1,tr*1.12+e,tr*.95+e+(.006 if ln<=.5 else 0),lc,'baju',.045,m,**kl)
                if ln<=.5:B.p(K(arah(ee-a),e1),4,[.016,tr*.97+e+.008,tr*.95+e+.008,.006],c=d.get('tepi') or lc,g='lengan%d'%s,m=m)
                else:
                    r=ln*2-1;e2=ee+(h2-ee)*r*.94;n='lengan%d'%s;gl=d.get('labuh',0);B.ruas(a+(ee-a)*.8,ee,tr*.96+e,tr*.95+e,lc,n,.02,m,**kl);B.ruas(ee,e2,tr*.95+e,tr*.86+e+gl,lc,n,.02,m,**kl);B.p(K(arah(h2-ee),e2),4,[.015,tr*.86+e+.006+gl,tr*.86+e+.006+gl,.006],c=d.get('tepi') or lc,g=n+'t',m=m)
            else:add(K(arah(ee-a),a),3,[tr*1.1+.004,.012,1],(0,.02,0),c=d.get('tepi') or cc,g='lengan%d'%s,m=m) if d.get('tepi') else 0
        if d.get('tepi'):add(P,4,[.014,bw+pr*.6+e+.014,bw+pr*.6+e+.012,.006,hz],(0,-.030,pr*.2),c=d['tepi'],g='tepib',m=m)
        F=C((0,.405,.012),Rx(.12));kol=d.get('kolar','bulat');kc=d.get('kolarc') or d.get('tepi') or cc
        if kol=='bulat':add(F,3,[.086,.017,1],c=kc,g='kolar',m=m)
        elif kol=='tinggi':add(F,4,[.030,.093,.086,.010],(0,.012,0),c=kc,g='kolar',m=m)
        elif kol=='kemeja':
            add(F,3,[.084,.018,1],c=kc,g='kolar',m=m)
            for s in(1,-1):add(F((s*.026,.012,.090),Rz(s*2.35)@Ry(-s*.45)),9,[.050,.036,.35],c=kc,g='kolar',k=.01,m=m)
        elif kol=='hud':add(F,3,[.115,.045,1],(0,.012,-.035),Rx(-.35),c=kc,g='kolar',m=m);[B.ruas(F.w((s*.035,-.01,.105)),F.w((s*.04,-.12,.135)),.005,.005,'#ffffff','talihud',0,'kain') for s in(1,-1)]
        z=lambda x,y:max((bd+pr+e)*math.sqrt(max(1-(x/(bw+pr*.7+e))**2-((y-.12)/(.165+pr*.35+e))**2,0))+pr*.4,(bd*.98+e)*math.sqrt(max(1-(x/(bw*.97+e))**2-((y-.295)/(.155+e*.6))**2,0)),(bd if -.09<y<.03 else 0))
        O.zb=z
        if d.get('tengah'):add(C,2,[d.get('tlebar',.035),.40,.3,0],(0,.10,.30),c=d['tengah'],g='baju',k=.003,op=2)
        if d.get('yoke'):add(C,2,[.4,.10,.4,0],(0,.41,0),c=d['yoke'],g='baju',k=.003,op=2)
        if d.get('butang'):
            for i in range(d.get('nb',4)):y=.335-.085*i;add(C,0,[.011,.011,.006],(0,y,z(0,y)+.003),c=d['butang'],g='butang',m='licin')
        lb=d.get('lambang')
        if lb:
            t,lc_=lb[:2];y=.225;F=C((0,y,z(0,y)+(.004 if t in('hati','bunga','bulat') else .001)),Rx(-math.atan2(z(0,y+.03)-z(0,y-.03),.06)*-1))
            if t=='bintang':add(F,8,[.064,.45,.016,.004],c=lc_,g='lambang')
            elif t=='hati':[add(F,0,[.036,.052,.022],(s*.021,.0,0),Rz(s*.62),c=lc_,g='lambang',k=.008) for s in(1,-1)]
            elif t=='bulat':add(F,0,[.055,.055,.022],c=lc_,g='lambang')
            elif t=='petir':[B.rantai(F,[(.02,.065,0),(-.022,.004,.004),(.018,.004,.006),(-.018,-.065,0)],[.012,.014,.014,.003],lc_,'lambang',.003,'kain')]
            elif t=='bunga':bunga(O,F,lc_,.040,'lambang')
            elif t=='daun':add(F,9,[.06,.035,.25],(0,-.06,0),c=lc_,g='lambang');B.ruas(F.w((0,-.075,.005)),F.w((0,.03,.008)),.004,.003,campur(lc_,'#103010',.5),'lambang2',0,'kain')
            elif t=='jalur':add(C,2,[.4,.022,.4,0],(0,y-.02,0),c=lc_,g='baju',k=.003,op=2)
            elif t=='poket':[add(C((s*.085,.265,z(s*.085,.265)-.002),Ry(s*.4)),2,[.036,.034,.007,.006],c=lc_,g='lambang') for s in(1,-1)]
    else:O.zb=lambda x,y:max((bd+pr)*math.sqrt(max(1-(x/(bw+pr*.7))**2-((y-.12)/(.165+pr*.35))**2,0))+pr*.4,bd*.98*math.sqrt(max(1-(x/(bw*.97))**2-((y-.295)/.155)**2,0)))
    if c.get('tpinggang'):
        t=D(c['tpinggang']);r=bw+pr*.6+.030+(.016 if b else 0);hz=(bd+pr*.8+.02)/(bw+pr*.6+.02);add(P,4,[.022,r,r,.006,hz],(0,.075,pr*.2),c=t['c'],g='tp',m='kulitkasut');add(P,2,[.030,.026,.010,.006],(0,.075,r*hz+pr*.2),c=t.get('c2','#f2c84b'),g='tpk',m='logam')
    if c.get('samping'):
        t=D(c['samping']);r=bw+pr*.6+.036;hz=.82;kn=KK[1][1] if KK else P.w((0,-.2,0));add(P,4,[.13,r+.022,r,.012,hz],(0,-.03,.01) if not dd else (0,.03,.02),c=t['c'],g='samping',m='kain',pat=t.get('pat',6),pp=t.get('pp',(14,.25,.12)),c2=t.get('c2','#f2c84b'))
    if c.get('apron'):
        t=c['apron'];add(C,2,[.105,.115,.3,.02],(0,.19,.32),c=t,g='baju',k=.003,op=2);add(C,2,[.4,.17,.3,.01],(0,-.02,.33),c=t,g='baju',k=.003,op=2);add(P,2,[.4,.30,.3,0],(0,-.13,.33),c=t,g='skirt',k=.003,op=2)
    F=C((0,.415,.012),Rx(.12))
    if c.get('loceng'):add(F,3,[.092,.016,1],c=c['loceng'],g='kalung',m='kulitkasut');add(F,0,[.032,.032,.030],(0,-.035,.105),c='#ffc93a',g='loceng',m='logam');add(F,2,[.024,.003,.02,.002],(0,-.045,.128),c='#3a2a08',g='loceng',k=.002,op=2)
    if c.get('dasi'):reben(O,F((0,-.012,.108)),c['dasi'],.070,'dasi')
    if c.get('talileher'):
        t=c['talileher'];y0=.385;add(C,0,[.022,.020,.018],(0,y0,O.zb(0,.37)+.035),c=t,g='tie',m='kain');B.rantai(C,[(0,y0-.01,O.zb(0,.36)+.028),(0,.27,O.zb(0,.27)+.010),(0,.15,O.zb(0,.15)+.010),(0,.11,O.zb(0,.11)+.008)],[.016,.026,.034,.006],t,'tie',.004,'kain',f=.4)
    if c.get('skaf'):
        t=c['skaf'];w=math.sin(g['ayun'])*.03;add(F,3,[.100,.040,1],(0,.005,0),c=t,g='skaf',m='kain',pat=11,pp=(26,.3,.3),c2=campur(t,'#000000',.2));B.rantai(F,[(.07,-.01,.085),(.09,-.12,.115),(.095+w,-.24,.120)],[.034,.038,.036],t,'skaf2',.01,'kain',f=.45)
    if c.get('jubahb'):
        t=c['jubahb'];lr=min(max(g['tulang'][0],0),14)/14 if g['kibas'] else 0;w=math.sin(g['ayun']*1.0)*.03;kb=g['kibas']
        P_=[C.w((0,.39,-.055)),C.w((0,.26,-bd-.045)),C.w((0,.05,-bd-.075-.10*kb+w)),P.w((0,-.24 if not dd else -.06,-bd-.10-.24*kb-(.18 if dd else 0)-w)),P.w((0,-.44+.10*kb if not dd else -.075,-bd-.12-.34*kb-(.34 if dd else 0)+w))]
        R_=[.105,.165,.200,.225,.215]
        for i in range(4):B.ruas(P_[i],P_[i+1],R_[i],R_[i+1],t,'cape',.05,'kain',h=C.d((0,0,1)),f=.13)
        add(F,3,[.098,.024,1],c=t,g='capek',m='kain');add(F,0,[.026,.026,.016],(0,-.018,.108),c='#ffd23e',g='pin',m='logam')
    if c.get('beg'):t=c['beg'];add(C,2,[.125,.155,.065,.045],(0,.22,-bd-.075),c=t,g='beg',m='kain');add(C,2,[.085,.065,.03,.025],(0,.16,-bd-.140),c=campur(t,'#000000',.2),g='beg2',m='kain');[B.rantai(C,[(s*.085,.425,-.03),(s*.105,.40,.065),(s*.110,.28,O.zb(s*.11,.28)+.004),(s*.125,.15,O.zb(s*.125,.15)-.002)],[.016]*4,campur(t,'#000000',.2),'tali',.01,'kain') for s in(1,-1)]
    if c.get('stetoskop'):B.rantai(C,[(s_*.0+x,y,zz) for x,y,zz in((-.075,.43,-.02),(-.085,.38,.075),(-.07,.28,O.zb(.07,.28)+.012),(0,.225,O.zb(0,.225)+.014),(.07,.28,O.zb(.07,.28)+.012),(.085,.38,.075),(.075,.43,-.02))] if 0 else [(-.075,.43,-.02),(-.09,.38,.080),(-.075,.28,O.zb(.075,.28)+.012),(0,.225,O.zb(0,.225)+.014),(.075,.28,O.zb(.075,.28)+.012),(.09,.38,.080),(.075,.43,-.02)],[.0095]*7,'#30343c','steto',.004,'licin');add(C,0,[.024,.024,.012],(0,.205,O.zb(0,.205)+.018),c='#d8dde4',g='steto2',m='logam')
    if c.get('kalung'):B.rantai(C,[(.088*math.sin(a),.385-.075*max(math.cos(a),0),max(O.zb(.088*math.sin(a),.385-.075*max(math.cos(a),0))+.012,.055)) for a in np.linspace(-1.4,1.4,9)],[.013]*9,c['kalung'],'kalung',.0,'logam')
    # ekor
    lt=lambda p:lantai(O,P,p)
    e=c['ekor'];w=math.sin(g['ayun'])*.09;ec=c.get('ekorc2') or O.kulit;eh=c.get('ekorh') or O.w2;z0=-bd-.0;m=O.m;kp=O.kp if ec==O.kulit else {}
    if e=='kucing':B.rantai(P,lt([(0,.03,z0+.03),(w*.3-.03,.0,z0-.10),(w*.7-.09,.06,z0-.20),(w-.15,.18,z0-.23),(w*1.3-.17,.30,z0-.20),(w*1.6-.14,.38,z0-.17)]),[.036,.034,.033,.032,.031,.022],ec,'ekor',.02,m,cs=[ec]*4+[eh],**kp)
    elif e=='pendek':add(P,0,[.052,.055,.052],(0,.05,z0-.03),c=eh,g='ekor',k=.03,m='keriting' if m in('bulu','keriting') else m)
    elif e=='kembang':B.rantai(P,lt([(0,.03,z0+.03),(w*.3-.04,-.03,z0-.11),(w*.7-.10,.04,z0-.23),(w-.15,.19,z0-.30),(w*1.2-.17,.33,z0-.27)]),[.034,.062,.098,.090,.012],ec,'ekor',.04,m,cs=[ec,ec,ec,eh],**kp)
    elif e=='tupai':B.rantai(P,lt([(0,.02,z0+.03),(-.03,.03,z0-.12),(-.07+w*.3,.20,z0-.20),(-.09+w*.6,.42,z0-.19),(-.10+w,.58,z0-.26),(-.11+w,.55,z0-.36)]),[.034,.075,.105,.110,.085,.02],ec,'ekor',.05,m,cs=[ec]*3+[eh]*2,**kp)
    elif e=='jambak':B.rantai(P,lt([(0,.06,z0+.02),(w*.4-.02,.0,z0-.10),(w-.05,-.14,z0-.13),(w*1.2-.05,-.20,z0-.13)]),[.018,.014,.013,.013],ec,'ekor',.01,m);B.rantai(P,lt([(w*1.2-.05,-.19,z0-.13),(w*1.4-.05,-.27,z0-.13),(w*1.6-.05,-.35,z0-.12)]),[.022,.038,.006],eh,'ekorh',.02,'rambut')
    elif e=='kuda':B.rantai(P,lt([(0,.07,z0+.02),(w*.3,.05,z0-.12),(w*.8-.03,-.12,z0-.19),(w*1.2-.04,-.30,z0-.17),(w*1.5-.05,-.42,z0-.13)]),[.036,.060,.072,.056,.008],eh,'ekor',.04,'rambut')
    elif e=='tikus':B.rantai(P,lt([(0,.0,z0+.03),(w*.3-.05,-.07,z0-.10),(w*.7-.13,-.07,z0-.21),(w-.20,.05,z0-.28),(w*1.3-.24,.18,z0-.27)]),[.020,.017,.014,.011,.005],eh,'ekor',.01,'kulit')
    elif e=='cicak':B.rantai(P,lt([(0,-.0,z0+.05),(w*.2-.03,-.11,z0-.10),(w*.6-.08,-.24,z0-.25),(w-.14,-.30 if not dd else -.12,z0-.42),(w*1.3-.19,-.24 if not dd else -.08,z0-.55)]),[.115,.085,.055,.032,.006],ec,'ekor',.06,m,**kp)
    elif e=='kanggaru':B.rantai(P,lt([(0,.0,z0+.05),(-.02,-.13,z0-.12),(w*.6-.06,-.32 if not dd else -.09,z0-.27),(w-.10,-.42 if not dd else -.08,z0-.46)]),[.085,.070,.050,.018],ec,'ekor',.05,m)
    elif e=='memerang':add(P((w*.5,-.10 if not dd else -.02,z0-.12),Rx(2.35)),9,[.15,.085,.28],c=eh,g='ekor',m='sisik',pat=6,pp=(24,.25,.15),c2=campur(eh,'#000000',.4))
    elif e=='burung':
        for i in range(5):add(P((0,.02,z0+.03),Rx(rad(-118))@Rz((i-2)*.26+w)),9,[.115,.040,.3],c=eh if i%2 else ec,g='ekor',k=.01,m='pelepah')
    elif e=='ayam':
        for i in range(7):u=(i-3)/3;B.rantai(P,lt([(u*.04,.06,z0+.03),(u*.14+w*.3-.06,.26,z0-.12),(u*.24+w*.6-.12,.42-.05*abs(u),z0-.26),(u*.32+w-.16,.32-.14*abs(u),z0-.42)]),[.036,.052,.048,.008],[ec,eh][i%2],'ekor',.012,'pelepah',f=.5,h=(1,0,0))
    elif e=='merak':
        for r_,n in((1.0,11),(.72,9)):
            for i in range(n):
                a=(i/(n-1)*2-1)*1.25+w*.4;F=P((0,.06,z0-.02-.03*r_),Rx(-.22)@Rz(-a));L=.72*r_;B.ruas(F.w((0,0,0)),F.w((0,L,0)),.010,.006,'#1f7a4a','ekor',.004,'pelepah');add(F,9,[L*.30,.070,.14],(0,L*.52,0),c='#1fa06a',g='ekor%d'%(i%2),k=.0,m='pelepah')
                add(F,0,[.036,.044,.012],(0,L*.93,.008),c='#e0b040',g='ekora',m='pelepah');add(F,0,[.026,.031,.012],(0,L*.93,.014),c='#27b7d8',g='ekorb',m='licin');add(F,0,[.014,.018,.012],(0,L*.93,.021),c='#1c2f8f',g='ekorc',m='licin')
    elif e=='raikun':
        n=9;pts=[(w*(i/8)-.02*i,.02+.045*max(i-3,0)*1.0-.012*min(i,3),z0+.03-.055*min(i,5)-.01*max(i-5,0)) for i in range(n)];B.rantai(P,lt(pts),[.034,.060,.075,.080,.080,.076,.068,.052,.01],ec,'ekor',.008,m,cs=[ec if i%2 else eh for i in range(n-1)])
    # sayap belakang
    y=c.get('sayapb')
    if y:
        f=math.sin(g['ayun']*2)*.18;a,b_=c.get('sayapbc','#ffffff'),c.get('sayapbc2','#ffd23e')
        for s in(1,-1):
            F=C((s*.045,.30,-bd-.02),Ry(s*(.42+f)))
            if y=='rama':
                add(F,9,[.21,.155,.09],(0,0,0),Rz(-s*.85),c=a,g='syp%d'%s,k=.02,m='kain',pat=4,pp=(.24,.33),c2=b_);add(F,9,[.14,.105,.12],(0,-.02,0),Rz(-s*2.15),c=b_,g='syp%d'%s,k=.02,m='kain',pat=4,pp=(.14,.22),c2=a);[add(F,0,[r,r*1.2,.05],(s*x,yy,.02),c=cc,g='syp%d'%s,k=.006,op=2) for x,yy,r,cc in((.23,.20,.045,'#ffffff'),(.13,.10,.03,'#ffffff'),(.13,-.10,.03,'#ffffff'))]
            elif y=='lebah':add(F,9,[.17,.085,.10],(0,0,0),Rz(-s*.95),c='#dff2ff',g='syp%d'%s,k=.01,m='licin');add(F,9,[.12,.065,.12],(0,-.01,0),Rz(-s*1.75),c='#cfe8fb',g='syp%d'%s,k=.01,m='licin')
            elif y=='malaikat':
                for i in range(7):q=i/6;add(F(( s*.02*i,.03-.02*i,0),Rz(-s*(.45+1.75*q))),9,[.18-.05*q,.050,.3],c=campur(a,'#8fa8c8',.12*(i%2)),g='syp%d'%s,k=.018,m='pelepah')
            elif y in('kelawar','naga'):
                p=[(0,0,0),(s*.16,.20,0),(s*.36,.24,0),(s*.50,.10,0)];B.rantai(F,p,[.028,.022,.017,.006],a,'syt%d'%s,.01,'basah')
                for i,(x,yy) in enumerate(((.50,.10),(.42,-.10),(.28,-.20),(.12,-.17))):add(K(F.R@arah(V(s*x-s*.18,yy-.19,0),V(0,0,1)),F.w((s*.17,.195,0))),9,[np.hypot(x-.18,yy-.19)/2,.062,.16],c=campur(b_,a,.18*(i%2)),g='syp%d'%s,k=.012,m='basah')
    if c.get('cangkerang'):
        a=c['cangkerang'];b_=c.get('cangkerang2','#5a3a1a');add(C,0,[.235,.270,.125],(0,.17,-bd-.015),c=a,g='shell',k=.01,m='licin',pat=9 if 0 else 2,pp=(9,.42,.06),c2=campur(a,'#ffffff',.18));add(C,3,[.232,.028,1.13],(0,.17,-bd-.012),Rx(pi/2),c=b_,g='shellt',m='licin')
    if c.get('siput'):
        F=C((0,.20,-bd-.11),Ry(pi/2));a=c['siput'];n=22;B.rantai(F,[(.0+(.17-.0074*i)*math.cos(i*.62),(.17-.0074*i)*math.sin(i*.62),.004*i-.02) for i in range(n)],[.085-.0033*i for i in range(n)],a,'shell',.01,'licin',cs=[a if i%2 else campur(a,'#ffffff',.25) for i in range(n)])
    if c.get('siripb'):a=c['siripb'];add(C((0,.24,-bd-.0),Rx(-.95)),9,[.12,.085,.22],(0,-.02,0),Ry(pi/2),c=a,g='siripb',k=.02,m=m)
    if c.get('durib'):
        for i in range(7):y=.42-.10*i;F=(C if y>.02 else P);yy=y if y>.02 else y-.0;add(F,9,[.055 if i<5 else .04,.045,.25],(0,yy,-bd+.0-(.02 if y<.35 else -.03)),Rx(-1.35)@Ry(pi/2),c=c['durib'],g='duri',k=.01,m=m)
    if c.get('bonggol'):add(C,0,[.115,.150,.115],(0,.33,-bd-.045),c=O.kulit,g='badan',k=.09,m=m)
    if c.get('kantung'):add(C,0,[.115,.09,.05],(0,.045,bd+pr-.012),c=campur(O.kulit,'#ffffff',.18),g='badan',k=.03,m=m);add(C,0,[.10,.008,.09],(0,.115,bd+pr),c=campur(O.kulit,'#200a00',.6),g='badan',k=.004,op=2)
    # tudung kepala
    t=c['tudung']
    if t:
        S=O.hs;q=lambda*v:tuple(V(*v)*S);d=D(t);k=pk(d);cc=d['c']
        add(H,5,[.300*S,.302*S,.288*S,.42*S,-.075*S,.265*S,.205*S,.222*S],q(0,.020,-.018),c=cc,g='tudung',k=.03,m='kain',**k)
        add(H,0,q(.185,.075,.15),q(0,-.258,.05),c=cc,g='tudung',k=.05,m='kain',**k)
        lb=d.get('labuh',1);w=math.sin(g['ayun'])*.008;add(C,0,[.215,.10+.05*lb,.175],(0,.345,.004),c=cc,g='tudung',k=.075,m='kain',**k);add(C,9,[.10+.055*lb,.150,.35],(w,.36,.085),Rx(pi-.12),c=cc,g='tudung',k=.05,m='kain',**k)
        add(H,5,[.286*S,.288*S,.272*S,.42*S,-.09*S,.265*S,.196*S,.212*S],q(0,.022,-.010),c=d.get('dalam') or campur(cc,'#000000',.25),g='dalam',k=.02,m='kain')
        if d.get('pin'):add(C,0,[.020,.020,.012],(.055,.395,.178),c=d['pin'],g='pint',m='logam')
    pg=c.get('pegang')
    if pg and len(O.TG[-1])>4:
        F=O.TG[-1][4];F=K(F.R,F.w((0,.055,.030)));a=c.get('pegangc','#8a5a2b')
        G_=K(F.R@Rz(pi/2)@Rx(0),F.t);
        if pg=='tongkat':B.ruas(G_.w((0,-.42,0)),G_.w((0,.28,0)),.013,.015,a,'pegang',0,'kasar')
        elif pg=='sakti':B.ruas(G_.w((0,-.05,0)),G_.w((0,.22,0)),.010,.009,a,'pegang',0,'licin');add(G_,8,[.055,.45,.010,.006],(0,.265,0),c='#ffd94a',g='pegangh',m='logam',emis=.25)
        elif pg=='sudip':B.ruas(G_.w((0,-.06,0)),G_.w((0,.20,0)),.011,.011,a,'pegang',0,'kasar');add(G_,0,[.040,.050,.018],(0,.235,0),c=a,g='pegang',k=.02,m='kasar')
        elif pg=='mikrofon':B.ruas(G_.w((0,-.06,0)),G_.w((0,.07,0)),.014,.019,'#26262c','pegang',0,'licin');add(G_,0,[.033,.036,.033],(0,.100,0),c='#c8ccd4',g='pegangh',m='logam')
        elif pg=='pedang':B.ruas(G_.w((0,-.05,0)),G_.w((0,.05,0)),.014,.014,a,'pegang',0,'kulitkasut');add(G_,2,[.052,.010,.016,.006],(0,.055,0),c='#f2c84b',g='pegangh',m='logam');add(G_,9,[.17,.026,.35],(0,.055,0),c='#dfe6ee',g='pedang',m='logam')

from rangka import *
def tapis(o,d):r=dict(d);r.update(o);return r
ASAS=dict(tinggi=1,kaki=.60,bw=.165,bd=.13,perut=.03,ks=1,lengan=.40,tr=.052,kr=.068,kulit='#e2a878',m='kulit',mata='#5b3214',baju=None,seluar=None,kasut=None,jenis='orang',warna2=None,
 pat=0,pp=(),pc=None,jaw=1,ekor=None,telinga=None,tanduk=None,moncong=None,rambut=None,tudung=None,topi=None,extra=(),jantina='l',apung=0,sayap=None,kening='#2a1a12',pipi='#e8736a',hidung=None,tangan=None,tapak=None,mbesar=1,perutc=None,jari=4,tua=0)
def bina(W,g):
    c=tapis(W,ASAS);B=Babak();add=B.p;T=c['tinggi'];kulit=c['kulit'];m=c['m'];w2=c['warna2'] or kulit;hs=c['ks']
    kp=dict(c2=c['pc'],pat=c['pat'],pp=c['pp']) if c['pat'] else {}
    bw,bd,pr=c['bw'],c['bd'],c['perut'];LG=c['kaki'];l1=LG*.5;l2=LG*.5;TP=.075
    U=K(Rx(rad(7)))(V(0,0,0),Ry(rad(g['yaw'])));dd=g['duduk'];ap=c['apung']
    hip=TP+LG-.012
    if dd and not ap:hip=.118+pr*.2
    r=g['root'];y0=0
    P=U((r[0],hip+r[1]+(.10 if ap else 0),r[2]),Ry(rad(g['rot'][1]))@Rz(rad(g['rot'][2]))@Rx(rad(g['rot'][0])))
    sp=g['tulang'];C=P((0,.05,0),Ry(rad(sp[1]))@Rz(rad(-sp[2]))@Rx(rad(sp[0])))
    kh=g['kepala'];leher=.475+c.get('leher',0);H0=C((0,leher,.012),Ry(rad(kh[1]-sp[1]*.4))@Rz(rad(-kh[2]))@Rx(rad(kh[0]-sp[0]*.6)));H=H0((0,.245*hs,.02))
    # ---- badan
    badan=[(P,0,[bw,.115,bd],(0,.03,0)),(C,0,[bw*1.0+pr*.7,.165+pr*.35,bd+pr],(0,.12,pr*.4)),(C,0,[bw*.97,.155,bd*.98],(0,.295,0))]
    for F,ty,p,pos in badan:add(F,ty,p,pos,c=kulit,g='badan',k=.09,m=m,po=(pos[0],pos[1]+(0 if F is C else -.05),pos[2]),**kp)
    B.ruas(C.w((0,.38,0)),H0.w((0,.06,0)),.074+c.get('lt',0),.066+c.get('lt',0),kulit,'badan',.06,m,f=1,**kp)
    if c['perutc']:add(C,0,[bw*.72+pr*.6,.235+pr*.3,.12+pr],(0,.17,bd*.75+pr*.5),c=c['perutc'],g='badan',k=.02,op=2)
    # ---- tangan
    AL=c['lengan'];tr=c['tr'];wr=c['tangan'] or kulit;TG={}
    for s,t,h,pm,j in((1,g['tk'],g['sk'],g['pk'],g['jk']),(-1,g['tr'],g['sr'],g['pr'],g['jr'])):
        a=C.w((s*bw*.90,.375,0));fl=lambda v:C.d((s*v[0],v[1],v[2]));e,h2=ik(a,a+fl(t)*AL,AL*.51,AL*.49,uni(fl(h)))
        TG[s]=(a,e,h2,j);n='tgn%d'%s
        B.ruas(a,e,tr*1.12,tr*.94,kulit,'badan',.05,m,**kp)
        B.ruas(a+(e-a)*.7,e,tr*.97,tr*.94,kulit,n,.02,m,**kp);B.ruas(e,h2,tr*.94,tr*.80,kulit,n,.02,m,**kp)
        fw=uni(h2-e);pn=fl(pm) if pm else fl((-1,0,.25));hf=K(arah(fw,pn),h2-fw*.012);hz=c.get('tgs',1)*tr/.052
        if c['sayap']=='tangan': # sayap burung
            sc=c.get('sayapc') or kulit;L=np.linalg.norm(h2-e);ax=arah(h2-a,C.d((0,0,1)) if j!='x' else pn)
            for i in range(6):
                q=i/5;o=a+(h2-a)*(.25+.75*q) if i<3 else h2;d=uni(uni(h2-a)*(.35+1.1*q)+C.d((s*.25,-1,-.35))*(1.05-q))
                add(K(arah(d,C.d((0,.2,1))),o-d*.04),9,[.085+.028*q,.052,.32],c=campur(sc,w2,.75 if i%2 else .5) if w2!=kulit else campur(sc,'#000000',.07*(i%2)),g=n+'b',k=.012,m='pelepah')
            B.ruas(a,h2,tr*1.25,tr*.9,sc,n+'b',.05,'pelepah',f=1);continue
        if c['sayap']=='sirip':
            sc=c.get('sayapc') or kulit;d=uni(h2-a);add(K(arah(d,C.d((0,0,1))),a),9,[AL*.62,.095,.28],c=sc,g=n,k=.04,m=m);continue
        hc=c.get('sarung') or wr;gm='kain' if c.get('sarung') else(m if hc==kulit else('bulu' if m in('bulu','keriting') else m));gm='bulu' if gm=='keriting' else gm
        if c.get('kuku'):
            B.ruas(hf.w((0,-.01,0)),hf.w((0,.075*hz,0)),.043*hz,.054*hz,c['kuku'],n,.012,'kulitkasut');add(hf,2,[.006,.05,.03,.004],(0,.085*hz,.05*hz),c=campur(c['kuku'],'#000000',.6),g=n,k=.006,op=2);TG[s]+=(hf,);continue
        add(hf,0,[.044*hz,.052*hz,.029*hz],(0,.045*hz,0),c=hc,g=n,k=.025,m=gm)
        nj=c['jari']
        for i in range(nj):
            u=(i-(nj-1)/2)*(.078/nj)*hz;L=(.058-.10*abs(u)/hz*.6)*hz;b0=hf.w((u,.078*hz,0));cr={'rehat':.55,'buka':-.05,'genggam':2.2,'tunjuk':2.2,'tunjuk2':2.2}[j];idx=nj-1 if s>0 else 0
            if j[:3]=='tun' and i==idx:cr=0;L*=1.25
            sp_=u*(3.2 if j=='buka' else 1);d1=V(sp_,math.cos(cr*.5),math.sin(cr*.5));d2=V(sp_,math.cos(cr*1.25),math.sin(cr*1.25));rr=(.0155 if nj>3 else .02)*hz
            b1=b0+hf.d(uni(d1))*L*.55;b2=b1+hf.d(uni(d2))*L*.5;B.ruas(b0,b1,rr,rr*.96,hc,n,.008,gm);B.ruas(b1,b2,rr*.96,rr*.86,hc,n,.004,gm)
            if c.get('cakar') and cr<1:B.ruas(b2,b2+(b2-b1)*.55,rr*.62,.003,c['cakar'],n+'c',0,'licin')
        ts=s;t0=hf.w((ts*.034*hz,.03*hz,.004));cl=1 if j in('genggam','tunjuk','tunjuk2') else 0
        t1=t0+hf.d(uni(V(ts*(.9-.6*cl),.55,.25+.6*cl)))*.038*hz;t2=t1+hf.d(uni(V(ts*(.45-1.1*cl),.9-.3*cl,.3+.5*cl)))*.028*hz
        B.ruas(t0,t1,.019*hz,.0165*hz,hc,n,.014,gm);B.ruas(t1,t2,.0165*hz,.0145*hz,hc,n,.004,gm);TG[s]+=(hf,)
        if c.get('gelang'):add(hf,3,[tr*.86,.011],(0,-.012,0),c=c['gelang'],g=n+'g',m='logam')
    # ---- kaki
    KK={};kr=c['kr'];hw=bw*.50
    if not ap:
        for s,o,fa in((1,g['kk'],g['fk']),(-1,g['kr'],g['fr'])):
            a=P.w((s*hw,-.012,0))
            if dd:
                an=U((s*(hw+.02),.075+kr*.3,LG*.93),Ry(rad(s*8)));t=an.t;hh=U.d((s*.3,1,0));ang=-72+fa
            else:
                f=U((s*(hw+.012+o[0]*0),TP+o[1],o[2]-.01));
                an=K(f.R,f.t);t=f.t;hh=uni(P.d((s*.12,0,1)));ang=fa
                if fa>0:t=t+U.d((0,.115*math.sin(rad(fa)),.115*(1-math.cos(rad(fa)))-.05*math.sin(rad(fa))*.3))
                elif fa<0:t=t+U.d((0,.05*math.sin(rad(-fa)),0))
            kn,ft=ik(a,t,l1,l2,hh);F=K(U.R@Ry(rad(s*9))@Rx(rad(ang)),ft);KK[s]=(a,kn,ft,F);n='kaki%d'%s;tb=c.get('betis',.72)
            B.ruas(a,kn,kr*1.12,kr*.86,kulit,'badan',.045,m,**kp);B.ruas(a+(kn-a)*.75,kn,kr*.90,kr*.86,kulit,n,.02,m,**kp);B.ruas(kn,ft,kr*.86,kr*tb,kulit,n,.02,m,**kp)
            tp=c['tapak'];ks=c['kasut'];z=1.0*kr/.068
            if c.get('stokin'):B.ruas(kn+(ft-kn)*.5,ft,kr*.80,kr*tb+.008,c['stokin'],n+'s',.01,'kain')
            if ks:
                kc,sol=ks if isinstance(ks,tuple) else(ks,'#f4f4f0');q=n+'k';but=c.get('but')
                add(F,0,[.062*z,.050,.082],(0,-.016,.075*z),c=kc,g=q,k=.04,m='kulitkasut');add(F,0,[.055*z,.056,.064],(0,-.004,-.006),c=kc,g=q,k=.04,m='kulitkasut')
                if but:B.ruas(ft,ft+(kn-ft)*.42,kr*tb+.016,kr*.9+.014,kc,q,.03,'kulitkasut')
                (add(F,0,[.069*z,.030,.121],(0,-.044,.047),c=sol,g=q+'s',k=0,m='kulitkasut') if c.get('anime') else add(F,2,[.060*z,.016,.112,.015],(0,-.057,.047),c=sol,g=q+'s',k=0,m='kulitkasut'))
                if not but:
                    for i in range(2):B.ruas(F.w((-.026,.026-.013*i,.055+.03*i)),F.w((.026,.026-.013*i,.055+.03*i)),.0065,.0065,sol,q+'t',0,'kain')
            elif c.get('kuku'):
                B.ruas(F.w((0,.02,.0)),F.w((0,-.045,.022)),.052*z,.064*z,c['kuku'],n+'k',.01,'kulitkasut');add(F,4,[.018,.068*z,.064*z,.008],(0,-.056,.026),c=c['kuku'],g=n+'k',k=.02,m='kulitkasut');add(F,2,[.006,.05,.06,.003],(0,-.04,.085),c=campur(c['kuku'],'#000000',.6),g=n+'k',k=.006,op=2)
            elif tp=='burung' or tp=='selaput':
                bc=c.get('kakic','#f0a024')
                for i,an_ in enumerate((-30,0,30)):
                    d=V(math.sin(rad(an_)),0,math.cos(rad(an_)))*.115;B.rantai(F,[(0,-.035,0),(d[0]*.55,-.045,d[2]*.55),(d[0],-.060,d[2])],[.024,.019,.014],bc,n,.02,'licin')
                B.rantai(F,[(0,-.035,0),(0,-.058,-.055)],[.022,.012],bc,n,.02,'licin')
                if tp=='selaput':add(F,0,[.062,.014,.075],(0,-.058,.062),c=bc,g=n,k=.03,m='licin')
            else:
                pc=c.get('tapakc') or(w2 if c.get('kakiputih') else(c['tangan'] or kulit));pm='bulu' if m=='keriting' else m
                add(F,0,[.062*z,.050,.088],(0,-.026,.046),c=pc,g=n,k=.05,m=pm);nt=c.get('jarikaki',3)
                for i in range(nt):
                    u=(i-(nt-1)/2)*.088/nt*z;b_=F.w((u,-.044,.122-abs(u)*.5));r_=(.029 if nt<4 else .0175)*z;B.ruas(b_-F.d((0,0,.03)),b_,r_,r_*.95,pc,n,.012,pm)
                    if c.get('cakar'):B.ruas(b_+F.d((0,.004,r_*.6)),b_+F.d((0,-.012,r_+.022)),r_*.5,.003,c['cakar'],n+'c',0,'licin')
    else:
        ek=c.get('ekorlaut','ikan');w=math.sin(g['ayun'])*.06;ec=c.get('ekorc') or kulit
        if dd:pts=[(0,.02,0),(0,-.06,.16),(0,-.10,.36),(0,-.09,.52)]
        else:pts=[(0,.03,0),(w*.4,-.17,-.01),(w*1.1,-.36,-.05),(w*1.9,-.52,-.13)]
        if ek=='hantu':
            bc=ec;B.rantai(P,pts,[bw*1.06,bw*.95,bw*.62,.02],bc,'ekor',.10,c.get('ekorm',m));
            for s in(1,-1):B.rantai(P,[pts[1],(pts[2][0]+s*.08,pts[2][1]-.03,pts[2][2]),(pts[3][0]+s*.13,pts[3][1]+.05,pts[3][2]-.02)],[bw*.7,bw*.42,.012],bc,'ekor',.07,c.get('ekorm',m))
        elif ek=='sotong':
            for i in range(8):
                a=i/8*2*pi+.3;x,z=math.cos(a),math.sin(a);q=math.sin(g['ayun']+i*1.7)*.05
                B.rantai(P,[(x*.08,.02,z*.07),(x*.17,-.16,z*.14+(.1 if dd else 0)),(x*(.21+q),-.32,z*(.2+q)+(.15 if dd else 0)),(x*(.30+q),-.40+q,z*.27+(.2 if dd else 0)),(x*(.33+q),-.33+q,z*.31+(.2 if dd else 0))],[.075,.058,.042,.028,.014],kulit,'ekor',.035,m,**kp)
        else:
            B.rantai(P,pts,[bw*1.0,bw*.80,bw*.46,.040],ec,'badan',.10,m,**kp)
            e=P.w(pts[3]);d=uni(e-P.w(pts[2]))
            for s in(1,-1):
                fd=uni(d*(.55 if ek!='paus' else .3)+P.d((s*1.0,0,0)) if ek!='tegak' else d*.6+P.d((0,s*.4,-s*.9)));add(K(arah(fd,uni(np.cross(fd,P.d((s*1.,0,0)))) if ek=='tegak' else P.d((0,.3,1))),e-fd*.02),9,[.115,.062,.24],c=c.get('siripc') or ec,g='badan',k=.03,m=m)
            if c['perutc']:add(P,0,[bw*.6,.30,.12],(0,-.14,bd*.8),c=c['perutc'],g='badan',k=.03,op=2)
    O=type('O',(),{})();O.__dict__.update(B=B,add=add,c=c,g=g,U=U,P=P,C=C,H=H,H0=H0,TG=TG,KK=KK,kulit=kulit,m=m,w2=w2,hs=hs,bw=bw,bd=bd,pr=pr,kr=kr,tr=tr,kp=kp,ap=ap)
    import muka,pakaian
    muka.muka(O);pakaian.pakai(O);muka.hiasan(O);return B

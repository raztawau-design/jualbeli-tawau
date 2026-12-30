from rangka import *
_C={}
def _sd(q,p):
    t,P,c,k=q
    if t==0:
        d=(p-c)/P;k0=np.linalg.norm(d);k1=np.linalg.norm(d/P)+1e-6;return k0*(k0-1)/k1 if k0>.25 else (k0-1)*min(P)
    a,b=c;u=np.clip(np.dot(p-a,b-a)/np.dot(b-a,b-a),0,1);return np.linalg.norm(p-a-(b-a)*u)-(P[0]+(P[1]-P[0])*u)
def titik(G_,x,y):
    z=.75;key=round(x,4),round(y,4)
    if key in G_['c']:return G_['c'][key]
    for _ in range(60):
        g=1e9;p=V(x,y,z)
        for q in G_['q']:
            d=_sd(q,p);k=q[3];h=max(k-abs(g-d),0)/k if k else 0;g=min(g,d)-h*h*k*.25
        if g<.001:break
        z-=g*.9
        if z<-.3:break
    G_['c'][key]=z;return z
def normal(G_,x,y):
    e=.012;return uni(V(-(titik(G_,x+e,y)-titik(G_,x-e,y))/(2*e),-(titik(G_,x,y+e)-titik(G_,x,y-e))/(2*e),1))
def rm(n):return arah(uni(V(0,1,0)-n*n[1]),n)
KEP={ # kepala: [(pusat, jejari)], mata(x,y,saiz), mulut(y,lebar), hidung(y)
 'orang':([((0,.025,-.005),(.262,.262,.252)),((0,-.085,.035),(.214,.172,.200))],(.106,-.012,1.0),(-.168,.066),-.088),
 'bulat':([((0,.01,0),(.285,.252,.245)),((0,-.075,.02),(.235,.165,.205))],(.112,.022,1.05),(-.150,.060),-.075),
 'panjang':([((0,.03,0),(.225,.235,.225)),((0,-.07,.04),(.165,.165,.18))],(.115,.045,.98),(-.215,.052),-.12),
 'reptilia':([((0,.03,0),(.245,.215,.235)),((0,-.07,.05),(.225,.13,.21))],(.118,.085,1.0),(-.135,.115),-.05),
 'burung':([((0,.0,0),(.245,.25,.235)),((0,-.10,.01),(.205,.16,.19))],(.105,.035,1.02),(-.14,.05),-.06),
 'ikan':([((0,.0,0),(.255,.26,.25)),((0,-.10,.02),(.235,.19,.22))],(.125,.03,1.05),(-.155,.085),-.05),
 'serangga':([((0,.0,0),(.275,.26,.25)),((0,-.08,.02),(.225,.17,.20))],(.120,.015,1.18),(-.152,.058),-.05)}
def muka(O):
    B,add,c,g,H,hs=O.B,O.add,O.c,O.g,O.H,O.hs;j=c['jenis'];q,mt,ml,hy=KEP[c.get('kepala_',j)];S=hs;ku=O.kulit;m=O.m;kc=c.get('mukac') or ku
    Q=[];gk='kepala'
    def E(pos,r,col=None,k=.05,mm=None,reg=1,**o):
        pos=V(*pos)*S;r=V(*r)*S;add(H,0,r,pos,c=col or kc,g=gk,k=k,m=mm or m,**{**(O.kp if col is None and kc==ku else {}),'po':tuple(pos),**o})
        if reg:Q.append((0,r,pos,k))
    def RC(a,b,r1,r2,col=None,k=.05,**o):
        a=V(*a)*S;b=V(*b)*S;B.ruas(H.w(a),H.w(b),r1*S,r2*S,col or kc,gk,k,m,**o);Q.append((1,(r1*S,r2*S),(a,b),k))
    jw=c['jaw']
    for i,(p,r) in enumerate(q):E(p,(r[0]*(jw if i else 1),r[1],r[2]),k=.08)
    mc=c['moncong'];w2=O.w2;mz=c.get('moncongc') or w2;my,mw=ml;L=c.get('mpanjang',1);hid=None
    if c.get('dahi'):E((0,.10,.03),(.23,.16,.21),k=.06)
    if j=='orang':
        E((0,-.205,.115),(.075,.048,.06),k=.07)
        hz=c['hidung'] or 1;z0=titik(dict(q=Q,c={}),0,-.088*S)/S;E((0,-.092,z0+.006),(.030*hz,.026*hz,.034*hz),k=.035);E((0,-.05,z0-.022),(.016,.05,.03),k=.03)
        if c['tudung'] is None:
            for s in(1,-1):add(H,0,[.032*S,.055*S,.034*S],(s*.262*S,-.035*S,-.005),Rz(s*-.18),c=ku,g=gk,k=.02,m=m);add(H,0,[.02*S,.032*S,.02*S],(s*.283*S,-.032*S,.022),c=campur(ku,'#a03020',.35),g=gk,k=.012,op=2)
    elif mc=='kucing':
        for s in(1,-1):E((s*.046,-.112,.192),(.066,.050,.060),mz,k=.03)
        E((0,-.170,.160),(.080,.045,.055),mz,k=.04);hid=(0,-.074,.026,.019,'#e58a8f');my=-.150
        for s in(1,-1):
            for i in range(3):
                a=V(s*.085,-.105-.014*i,.225)*S;b=a+V(s*.17,.022-.026*i+.0,-.045)*S;B.ruas(H.w(a),H.w(b),.0032,.0012,c.get('misai','#f4f4f4'),'misai',0,'licin')
    elif mc=='anjing':
        E((0,-.098,.215),(.098,.078,.135*L),mz,k=.06);E((0,-.155,.19),(.072,.04,.10*L),mz,k=.03);hid=(0,-.055,.040,.030,c.get('hidungc','#241d1f'));my=-.148;mw=.062
    elif mc=='beruang':
        E((0,-.095,.205),(.105,.080,.085*L),mz,k=.045);hid=(0,-.056,.042,.028,c.get('hidungc','#2a2022'));my=-.140;mw=.058
    elif mc=='tikus':
        RC((0,-.07,.12),(0,-.095,.285*L),.125,.040,mz,k=.06);E((0,-.155,.17),(.055,.035,.05),mz,k=.04);hid=(0,-.080,.026,.022,c.get('hidungc','#e8808c'));my=-.158;mw=.048
        for s in(1,-1):
            for i in range(3):
                a=V(s*.05,-.10-.012*i,.25)*S;b=a+V(s*.15,.03-.028*i,-.04)*S;B.ruas(H.w(a),H.w(b),.003,.0012,'#6a5a55' if c.get('misai') is None else c['misai'],'misai',0,'licin')
    elif mc=='panjang':
        RC((0,-.05,.10),(0,-.165,.235*L),.135,c.get('mr',.098),mz,k=.07);my=-.222;mw=.055
        for s in(1,-1):O_p=(s*.040*S,-.135*S);z=titik(dict(q=Q,c={}),*O_p);add(H,0,[.014,.011,.03],(O_p[0],O_p[1],z),Rz(s*.5),c=campur(mz,'#1a0a0a',.8),g=gk,k=.004,op=2)
    elif mc=='badakair':
        E((0,-.105,.18),(.205,.135,.155),mz,k=.06);my=-.17;mw=.115
        for s in(1,-1):E((s*.085,-.02,.275),(.042,.034,.036),mz,k=.03);z=titik(dict(q=Q,c={}),s*.085*S,-.005*S);add(H,0,[.016,.013,.03],(s*.085*S,-.005*S,z),c=campur(mz,'#1a0a0a',.8),g=gk,k=.004,op=2)
    elif mc=='monyet':
        E((0,-.115,.155),(.150,.098,.115),mz,k=.05);my=-.150;mw=.085
        for s in(1,-1):add(H,0,[.095*S,.105*S,.3],(s*.085*S,.035*S,.25),c=mz,g=gk,k=.012,op=2)
        for s in(1,-1):z=titik(dict(q=Q,c={}),s*.02*S,-.062*S);add(H,0,[.010,.007,.02],(s*.02*S,-.062*S,z),Rz(-s*.5),c='#3a201a',g=gk,k=.004,op=2)
    elif mc=='gajah':
        w=math.sin(g['ayun'])*.03;pt=[(0,-.03,.17),(0,-.12,.27),(w*.4,-.235,.30),(w,-.335,.285),(w*1.6,-.40,.32),(w*1.8,-.41,.375)];pt=[tuple(V(*p)*S) for p in pt];B.rantai(H,pt,[.088*S,.076*S,.062*S,.052*S,.046*S,.044*S],ku,gk,.03,m,cs=None,pat=1,pp=(16,.22,.12),c2=campur(ku,'#20202a',.35));my=-.175;mw=.05
        for s in(1,-1):B.rantai(H,[tuple(V(*p)*S) for p in[(s*.10,-.12,.17),(s*.125,-.20,.24),(s*.125,-.225,.31)]],[.026,.021,.007],'#f6eedb','gading',.01,'licin')
        my=-.19;Q.append((0,V(.05,.05,.05)*S,V(0,-.15,.16)*S,.04))
    elif mc=='reptilia':
        E((0,-.085,.17),(.180,.082,.150*L),mz,k=.06);E((0,-.14,.14),(.165,.050,.13*L),c['perutc'] or mz,k=.03);my=-.122;mw=.125
        for s in(1,-1):z=titik(dict(q=Q,c={}),s*.04*S,-.035*S);add(H,0,[.010,.008,.03],(s*.04*S,-.035*S,z),c='#1a2015',g=gk,k=.004,op=2)
    G_=dict(q=Q,c=_C.setdefault((c['id'],'g'),{}));z=lambda x,y:titik(G_,x*S,y*S)
    O.z=z;O.G_=G_
    # corak muka
    for (x,y,rx,ry,col,*r) in c.get('tompok',()):
        for s in((1,-1) if x else(1,)):add(H,0,[rx*S,ry*S,.16],(s*x*S,y*S,.24),Rz(s*rad(r[0]) if r else 0),c=col,g=gk,k=.010,op=2)
    if c.get('topeng'):add(H,0,[.215*S,.175*S,.3],(0,-.03*S,.24),c=c['topeng'],g=gk,k=.012,op=2)
    if hid:
        x,y,a,b,col=hid;zz=z(0,y);n=normal(G_,0,y*S);add(H,0,[a*S,b*S,.022*S],(0,y*S,zz),rm(n),c=col,g='hidung',m='licin',k=.012)
        if mc in('kucing','anjing','beruang','tikus'):B.ruas(H.w((0,(y-b)*S,z(0,y-b)+.001)),H.w((0,(my+.012)*S,z(0,my+.012)+.001)),.0035,.003,campur(mz,'#30100c',.75),'garis',0,'kulit')
    # pipi
    if c['pipi']:
        for s in(1,-1):px,py=(.168,-.088) if j=='orang' else(.182,-.07);add(H,0,[.050*S,.034*S,.2],(s*px*S,py*S,.15),c=c['pipi'],g=gk,k=.022,op=2,pp=(.42,))
    # paruh
    if c.get('paruh'):paruh(O)
    elif not c.get('takmulut'):mulut(O,my,mw*c['mbesar'],G_)
    mata(O,mt)
def paruh(O):
    B,add,c,g,H,S=O.B,O.add,O.c,O.g,O.H,O.hs;t=c['paruh'];o=max(g['buka'],0)*.8;bc=c.get('paruhc','#f4a51e');z0=O.z(0,-.07)
    J=H((0,-.075*S,z0-.05*S))
    U_,Lo=J((0,0,0),Rx(rad(-5-6*o))),J((0,-.012*S,0),Rx(rad(6+26*o)))
    if t=='itik':
        add(U_,0,[.105*S,.030*S,.135*S],(0,.012*S,.075*S),c=bc,g='paruh',k=.02,m='licin');add(U_,0,[.06*S,.045*S,.06*S],(0,.02*S,.02*S),c=bc,g='paruh',k=.05,m='licin');add(Lo,0,[.088*S,.018*S,.110*S],(0,-.012*S,.068*S),c=campur(bc,'#a03000',.25),g='paruhb',m='licin')
        for s in(1,-1):add(U_,0,[.008,.006,.02],(s*.03*S,.04*S,.09*S),c='#7a3a08',g='paruh',k=.004,op=2)
    elif t in('nuri','helang'):
        n=1 if t=='nuri' else .82
        B.rantai(U_,[(0,.02*S,.0),(0,.022*S,.075*S),(0,-.02*S,.135*S),(0,-.075*S,.142*S)],[.066*S*n,.058*S*n,.034*S*n,.007],bc,'paruh',.03,'licin');add(Lo,0,[.042*S,.030*S,.060*S],(0,-.035*S,.045*S),c=c.get('paruhb') or campur(bc,'#000000',.3),g='paruhb',m='licin')
    elif t=='flamingo':
        B.rantai(U_,[(0,.0,.0),(0,0,.09*S),(0,-.04*S,.155*S),(0,-.095*S,.165*S)],[.05*S,.042*S,.034*S,.014*S],bc,'paruh',.03,'licin',cs=[bc,bc,'#2a2226']);add(Lo,0,[.034*S,.022*S,.075*S],(0,-.036*S,.065*S),c=bc,g='paruhb',m='licin')
    else:
        n=c.get('paruhn',1);B.ruas(U_.w((0,.005*S,0)),U_.w((0,-.010*S,.125*S*n)),.050*S,.008,bc,'paruh',.02,'licin');B.ruas(Lo.w((0,-.012*S,0)),Lo.w((0,-.004*S,.100*S*n)),.038*S,.007,campur(bc,'#a03000',.25),'paruhb',.02,'licin')
    if o>.1:add(J,0,[.030*S,.016*S,.05*S],(0,-.018*S,.045*S),c='#d8515c',g='lidah',m='basah')
def mulut(O,my,mw,G_):
    B,add,c,g,H,S=O.B,O.add,O.c,O.g,O.H,O.hs;o=g['buka'];b=g['senyum'];bt=g['bentuk'];w=mw*1.16*S*{'a':1.,'e':1.15,'o':.66}[bt]
    if c.get('mdiam'):o*=.6
    if o<.06:
        n=9;P_=[];ww=w*.95
        for i in range(n):x=(i/(n-1)*2-1)*ww;y=my*S+(x*x/(ww*ww)-.4)*.030*S*b;P_.append((x,y,titik(G_,x,y)-.001))
        B.rantai(H,P_,[.0035]+[.0055]*(n-2)+[.0035],c.get('bibir') or campur(O.kulit,'#4a1210',.75),'garis',.0,'kulit');return
    h=(.018+.060*o)*S*{'a':1,'e':.72,'o':1.08}[bt];n=normal(G_,0,my*S);n=uni(V(0,n[1]*.7,n[2]));F=H((0,my*S,titik(G_,0,my*S)),rm(n))
    cut=h*.16;bb=(.0205*b*S)/(w*w)*(1 if o>.2 else .8);dp=.10*S;y0=-h*.12
    add(F,7,[w,h,dp,cut,bb],(0,y0,-.012),c='#40090c',g='kepala',k=.010,op=1)
    if c['jantina']=='p' and c['jenis']=='orang':add(F,7,[w+.010,h+.010,.05,cut+.008,bb],(0,y0,-.0),c=c.get('bibir') or campur(O.kulit,'#c8283c',.6),g='kepala',k=.004,op=2)
    add(F,7,[w+.0045,h+.0045,dp+.006,cut+.0045,bb],(0,y0,-.012),c='#4a0b10',g='kepala',k=.0025,op=2,spec=.3)
    if o>.12:
        add(F,0,[w*.80,max(h*.26,.012*S),.030*S],(0,y0+cut*.72,-.034*S),c='#f8f5ec',g='gigi',m='licin')
        add(F,0,[w*.62,h*.42,.042*S],(0,y0-h*.58,-.058*S),c='#dd5a63',g='lidah',m='basah')
        if c.get('taring'):
            for s in(1,-1):B.ruas(F.w((s*w*.52,y0+cut*.9,-.016*S)),F.w((s*w*.50,y0+cut*.9-.030*S,-.006*S)),.0095*S,.002,'#fffdf4','gigi',0,'licin')
        if c.get('gigi2'):add(F,2,[.017*S,.021*S,.007,.005],(0,y0+cut*.55,-.004),c='#fffdf4',g='gigi2',m='licin')
def mata(O,mt):
    B,add,c,g,H,S=O.B,O.add,O.c,O.g,O.H,O.hs;ex,ey,es=mt;ex*=c.get('mjarak',1);ey+=c.get('mtinggi',0);es*=S*c.get('msaiz',1);G_=O.G_;ku=c.get('kelopakc') or O.kulit
    for s in(1,-1):
        n=normal(G_,s*ex*S,ey*S);n=uni(V(s*min(abs(n[0]),.42),np.clip(n[1],-.05,.18),.92));F=H((s*ex*S,ey*S,O.z(ex,ey)-.030*es-(.02 if c['moncong'] in('panjang',) else 0)),rm(n));nm='mata%d'%s;r=V(.074,.084,.064)*es
        if c.get('mtimbul'):add(F,0,r*1.18,(0,0,-.022*es),c=ku,g='kepala',k=.05,m=O.m)
        add(F,0,r,c=c.get('putih','#fbfaf6'),g=nm,m='mata',emis=c.get('mnyala',0)*.3)
        px,py=g['pandang'];ix=(-s*n[0]*.030-.006*(g['yaw']/27)+px*.016)*es;iy=(-.002+py*.018)*es;ir=c.get('iris',.057)*es
        add(F,0,[ir,ir*1.06,.2],(ix,iy,.15),c=campur(c['mata'],'#000000',.25),c2=campur(c['mata'],'#ffffff',.35),g=nm,k=.0022,op=2,pat=20,emis=c.get('mnyala',0),spec=.9)
        pu=c.get('pupil','bulat')
        if not c.get('takpupil'):add(F,0,[ir*(.26 if pu=='tegak' else .50),ir*(.80 if pu=='tegak' else .52),.2],(ix,iy,.15),c='#0c0708',g=nm,k=.0022,op=2,spec=.9)
        add(F,0,[.0165*es,.019*es,.2],(ix+.019*es,iy+.026*es,.15),c='#ffffff',g=nm,k=.002,op=2,emis=.9);add(F,0,[.0075*es,.0075*es,.2],(ix-.020*es,iy-.024*es,.15),c='#ffffff',g=nm,k=.002,op=2,emis=.6)
        L=g['kelopak']+c.get('ngantuk',0)*(1-max(0,g['kelopak']));L=min(max(L,-.3),1);cc=(.52+(-.50-.52)*max(L,0)-(.55*min(L,0)))*r[1];nz=-.62+1.05*max(L,0);sl=g['serong']*.6*(1-max(L,0)*.5)+c.get('mserong',-.10)
        nn=uni(V(-s*sl,1,nz));add(F,6,[*(r*1.085),*nn,cc,.003],c=ku,g='kel%d'%s,m=O.m if O.m in('kulit','basah') else 'kulit')
        R_=arah(nn);lt=c.get('bulumata',.0085 if c['jantina']=='p' else .006)*es;add(F,2,[.3,lt,.3,0],nn*(cc+lt*.8),R_,c=c.get('celak','#20120f'),g='kel%d'%s,k=.0022,op=2)
        cl=(.93-.13*max(0,min(1,g['buka']))*(g['senyum']>0))*r[1];add(F,6,[*(r*1.035),0,-.96,.28,cl,.003],c=ku,g='kelb%d'%s,m='kulit')
        if c['jantina']=='p' and c.get('bulumata',1):
            for i in range(3):
                x=s*(.050+.012*i)*es;zz=.03*es
                for _ in range(12):yv=(cc-nn[0]*x-nn[2]*zz)/nn[1];q=1-(x/r[0]/1.085)**2-(yv/r[1]/1.085)**2;zz=.5*zz+.5*r[2]*1.085*math.sqrt(max(q,.0))
                a=V(x,yv,zz);dy=.016-.045*max(L,0);B.rantai(F,[a,a+V(s*.016,dy*.5,.008)*es,a+V(s*(.026+.004*i),dy,.004)*es],[.0055*es,.0042*es,.001],c.get('celak','#20120f'),'bmata%d'%s,.0,'kulit')
        if c['kening'] and not c.get('mtimbul') and c.get('mtinggi',0)<.06:
            kr_=g['kserong'];kt=c.get('keningt',.0125 if c['jantina']=='l' else .009)*S;by=ey+.128*es/S+g['kening']*.018+c.get('kntinggi',0);pt=[]
            for u in np.linspace(-.064,.070,7):
                x=ex+u;y=by+.010-4.6*(u+.004)**2+(kr_-.22)*u*.36;y-=max(0,g['kelopak'])*.012;pt.append((s*x*S,y*S,O.z(x,y)+.003))
            B.rantai(H,pt,[kt*.8,kt*1.05,kt*1.1,kt*1.05,kt*.9,kt*.7,kt*.3],c['kening'],'kening',.002,'kulit')
        if g['airmata']:
            q=(g['ayun']/pi*2)%1
            for v in(0,.5):
                y=ey-.10*es/S-((q+v)%1)*.14;x=ex+.012;rr=.015*S;zz=O.z(x,y)
                if zz>.05:B.ruas(H.w((s*x*S,y*S,zz)),H.w((s*x*S,(y+.034)*S,O.z(x,y+.034)+.002)),rr,.004,'#8fd2f7','airmata',0,'licin',emis=.25)
def hiasan(O):
    B,add,c,g,H,S,ku,m,w2=O.B,O.add,O.c,O.g,O.H,O.hs,O.kulit,O.m,O.w2;q=lambda*a:tuple(V(*a)*S)
    t=c['telinga'];wg=math.sin(g['ayun'])*.05;ti=c.get('telingac') or campur(ku,'#f08a90',.55);gk='kepala';tk=c.get('telingal') or ku
    def daun(F,h,w,f,R,col,inn,k=.03,n=gk):
        G0=K(F.R@R,F.t);add(G0,9,[h,w,f],c=col,g=n,k=k,m=m)
        if inn:add(G0,9,[h*.80,w*.66,1.5],(0,h*.16,w*1.10),c=inn,g=n,k=.008,op=2)
    if t:
        for s in(1,-1):
            if t=='kucing':F=H(q(s*.165,.150,-.01),Rz(-s*(.38+wg))@Ry(s*.25));add(F,1,[.088*S,.012*S,.155*S*c.get('tl',1),.42],c=tk,g=gk,k=.04,m=m,**O.kp);add(F,1,[.060*S,.006*S,.125*S*c.get('tl',1),.5],(0,.006*S,.044*S),c=ti,g=gk,k=.008,op=2)
            elif t=='anjing':F=H(q(s*.205,.150,.0),Ry(s*.75)@Rz(-s*(2.55+wg*1.5)));daun(F,.135*S*c.get('tl',1),.080*S,.38,I3,tk,None)
            elif t=='tegak':F=H(q(s*.150,.150,-.01),Rz(-s*(.30+wg))@Ry(s*.2));daun(F,.115*S*c.get('tl',1),.070*S,.42,I3,tk,ti)
            elif t=='bulat':r=.085*c.get('tl',1);F=H(q(s*.215,.185,-.02),Rz(-s*.6)@Ry(s*.25));add(F,0,q(r,r,r*.42),c=tk,g=gk,k=.03,m=m);add(F,0,q(r*.66,r*.66,.05),q(0,0,r*.36),c=ti,g=gk,k=.008,op=2)
            elif t=='arnab':
                F=H(q(s*.095,.195,-.03),Rz(-s*(.16+wg))@Rx(-.08));
                if c.get('lipat') and s==c['lipat']:daun(F,.12*S,.068*S,.42,I3,tk,ti);F2=K(F.R,F.w((0,.215*S,.01)));daun(F2,.085*S,.062*S,.42,Rz(-s*2.2),tk,ti)
                else:daun(F,.205*S*c.get('tl',1),.068*S,.42,I3,tk,ti)
            elif t=='sisi':F=H(q(s*.205,.095,-.01),Ry(-s*.35)@Rz(-s*(1.62+c.get('tj',0)+wg)));daun(F,.110*S*c.get('tl',1),.060*S,.42,I3,tk,ti)
            elif t=='monyet':F=H(q(s*.285,.01,-.01),Ry(s*.45));add(F,0,q(.070,.085,.035),c=tk,g=gk,k=.02,m=m);add(F,0,q(.046,.060,.05),q(0,0,.03),c=ti,g=gk,k=.008,op=2)
            elif t=='gajah':F=H(q(s*.325,-.01,-.05),Ry(-s*(.35+wg*2)));add(F,0,q(.165,.200,.030),c=tk,g='tl%d'%s,k=.02,m=m);add(F,0,q(.120,.150,.05),q(0,-.005,.03),c=ti,g='tl%d'%s,k=.012,op=2)
            elif t=='koala':
                for i in range(5):a=i/5*2*pi;F=H(q(s*(.270+.055*math.cos(a)),.120+.06*math.sin(a),-.01));add(F,0,q(.062,.062,.035),c=tk,g='tl%d'%s,k=.05,m=m)
                add(H,0,q(.055,.060,.05),q(s*.275,.115,.03),c=ti,g='tl%d'%s,k=.02,op=2)
            elif t=='runcing':F=H(q(s*.255,-.02,-.01),Rz(-s*1.15)@Ry(s*.3));daun(F,.085*S,.040*S,.4,I3,tk,ti)
    d=c['tanduk'];dc=c.get('tandukc','#e6cf9a');o=dict(pat=1,pp=(22,.35,.2),c2=campur(dc,'#5a4020',.35))
    if d:
        for s in(1,-1):
            if d=='kambing':B.rantai(H,[q(s*.085,.215,.01),q(s*.115,.31,-.02),q(s*.155,.385,-.08),q(s*.19,.425,-.16)],[.038*S,.033*S,.024*S,.007],dc,'tanduk',.01,'kasar',**o)
            elif d=='biri':
                n=9;P_=[];
                for i in range(n):a=-.6+i*.62;r=.115-.006*i;P_.append(q(s*(.225+.012*i),.135+r*math.cos(a)-.05,-.03-r*math.sin(a)*-1+.0))
                B.rantai(H,P_,[(.048-.0045*i)*S for i in range(n)],dc,'tanduk',.012,'kasar',**o)
            elif d=='lembu':B.rantai(H,[q(s*.15,.175,0),q(s*.225,.215,.01),q(s*.260,.285,.02),q(s*.250,.340,.03)],[.036*S,.031*S,.022*S,.006],dc,'tanduk',.01,'licin')
            elif d=='kerbau':B.rantai(H,[q(s*.14,.165,0),q(s*.265,.155,-.02),q(s*.355,.215,-.05),q(s*.375,.305,-.07),q(s*.335,.375,-.08)],[.048*S,.044*S,.036*S,.022*S,.006],dc,'tanduk',.01,'kasar',**o)
            elif d=='rusa':
                B.rantai(H,[q(s*.075,.20,0),q(s*.12,.30,-.01),q(s*.20,.385,-.02),q(s*.215,.49,0)],[.021*S,.018*S,.015*S,.007],dc,'tanduk',.01,'kasar')
                for a,b in(((.12,.30,-.01),(.075,.375,.05)),((.20,.385,-.02),(.285,.430,.03)),((.17,.355,-.015),(.145,.46,.02))):B.ruas(H.w(q(s*a[0],a[1],a[2])),H.w(q(s*b[0],b[1],b[2])),.014*S,.006,dc,'tanduk',.012,'kasar')
            elif d=='zirafah':B.ruas(H.w(q(s*.075,.20,0)),H.w(q(s*.095,.315,0)),.018*S,.018*S,ku,'tanduk',.01,m);add(H,0,q(.032,.030,.032),q(s*.096,.325,0),c='#4a2a18',g='tandukh',m='bulu')
            elif d=='naga':B.rantai(H,[q(s*.12,.19,-.03),q(s*.18,.285,-.09),q(s*.19,.36,-.18)],[.036*S,.026*S,.006],dc,'tanduk',.01,'kasar',**o)
            elif d=='badak' and s>0:B.rantai(H,[q(0,-.065,.31),q(0,.04,.385),q(0,.13,.40)],[.058*S,.038*S,.008],dc,'tanduk',.02,'kasar');B.rantai(H,[q(0,.09,.20),q(0,.155,.255)],[.038*S,.009],dc,'tanduk',.02,'kasar')
            elif d=='tigatanduk':
                B.rantai(H,[q(s*.10,.165,.12),q(s*.13,.29,.19),q(s*.135,.40,.22)],[.036*S,.026*S,.006],dc,'tanduk',.01,'licin')
                if s>0:B.rantai(H,[q(0,-.045,.27),q(0,.03,.335)],[.032*S,.007],dc,'tanduk',.01,'licin')
            elif d=='unikorn' and s>0:add(H,1,[.036*S,.004,.24*S,1],q(0,.215,.10),Rx(.42),c='#ffe08a',g='tanduk',m='logam',pat=1,pp=(17,.3,.2),c2='#e79ad0')
            elif d=='antena':
                w=math.sin(g['ayun']+s)*.02;B.rantai(H,[q(s*.07,.225,.05),q(s*.10,.32,.09),q(s*(.155+w),.385,.13)],[.0095,.0085,.0075],dc,'tanduk',.004,'licin');add(H,0,q(.026,.026,.026),q(s*(.158+w),.392,.133),c=c.get('antenac',dc),g='antenah',m='licin')
    if c.get('jambul'):
        jb=c['jambul'];jc=c.get('jambulc') or w2
        if jb=='ayam':
            for y,zz,r in((.245,.10,.045),(.29,.035,.055),(.285,-.04,.050),(.245,-.105,.04)):add(H,0,q(.022,r,r*.85),q(0,y,zz),c=jc,g='jambul',k=.02,m='basah')
            for s in(1,-1):add(H,0,q(.024,.045,.018),q(s*.03,-.215,.235),c=jc,g='gelambir',k=.02,m='basah')
        elif jb=='bulu':
            for i in range(5):a=(i-2)*.26;add(H(q(0,.215,.02),Rz(-a*1.1)@Rx(-.35)),9,[.075*S,.022*S,.5],c=jc,g='jambul',k=.012,m=m if m!='kulit' else 'bulu')
        elif jb=='kakaktua':
            for i in range(6):F=H(q(0,.20-.02*abs(i-1),.10-.06*i),Rx(-.10-.24*i+wg));add(F,9,[(.115-.006*i)*S,.030*S,.35],c=jc,g='jambul',k=.008,m='pelepah')
        elif jb=='merak':
            for i in range(5):a=(i-2)*.30;F=H(q(0,.22,-.01),Rz(-a));B.ruas(F.w((0,0,0)),F.w((0,.12*S,0)),.004,.004,jc,'jambul',0,'pelepah');add(F,0,q(.020,.026,.012),(0,.135*S,0),c='#38c6d9',g='jambulh',m='licin')
        elif jb=='ombak':B.rantai(H,[q(-.05,.225,.10),q(.0,.275,.09),q(.07,.285,.06),q(.12,.255,.05)],[.035*S,.045*S,.034*S,.008],jc,'jambul',.03,'bulu')
        elif jb=='surai':
            for i in range(9):a=i/8;F=H(q(0,.235*math.cos(a*1.9)+.01,.12-.36*a if a<.5 else -.06-.20*math.sin(a*1.6)),Rx(.45-2.0*a)@Rz(.35*(1 if i%2 else -1)));add(F,9,[.080*S,.036*S,.5],c=jc,g='jambul',k=.02,m='rambut')
            for s,x in((1,.04),(-1,-.03),(1,.0)):add(H(q(x,.225,.11),Rx(2.0)@Rz(s*.2)),9,[.075*S,.032*S,.5],c=jc,g='jambul',k=.02,m='rambut')
        elif jb=='singa':
            for rr,n,L in((0,15,.115),(1,13,.13)):
                for i in range(n):a=(i+.5*rr)/n*2*pi;F=H(q(.215*math.sin(a),.215*math.cos(a)-.01,-.02-.06*rr),Rz(-a)@Rx(-.35-.3*rr));add(F,9,[L*S,.058*S,.45],c=campur(jc,'#3a1505',.12*(i%2)+.12*rr),g='jambul',k=.03,m='rambut')
        elif jb=='duri':
            for i in range(80):
                u=i/80;ph=i*2.39996;th=math.acos(1-1.15*u);d_=V(math.sin(th)*math.cos(ph),math.cos(th),math.sin(th)*math.sin(ph));R_=rad(-42);d_=Rx(R_)@d_
                if d_[2]>.52:continue
                p=V(.262,.24,.235)*d_*S+V(0,.015,0);e=p+d_*.12*S+V(0,.0,-.03);B.ruas(H.w(p),H.w(e),.021*S,.002,jc,'jambul',.012,'kasar',pat=4,pp=(.05,.075),c2='#fbe8c8')
        elif jb=='sirip':B.rantai(H,[q(0,.21,.08),q(0,.30,.0),q(0,.27,-.13)],[.03*S,.062*S,.02*S],jc,'jambul',.05,m,f=.35,h=(1,0,0))
        elif jb=='bulukeriting':
            for i in range(20):u=i/20;ph=i*2.4;r=.215*math.sqrt(u);add(H,0,q(.062,.052,.060),q(r*math.cos(ph),.205-.5*r*r*2.1,.04+r*math.sin(ph)*.9),c=jc,g='jambul',k=.03,m='keriting')
        elif jb=='perisai':add(H(q(0,.10,-.12),Rx(-.35)),0,q(.36,.33,.055),c=jc,g='jambul',k=.03,m=m);[add(H(q(0,.10,-.12),Rx(-.35)),0,q(.040,.040,.03),q(.345*math.sin(a),.315*math.cos(a),0),c=w2,g='jambul',k=.02,m='licin') for a in np.linspace(-1.9,1.9,9)]
    if c.get('janggut'):
        jt=c['janggut'];jc=c.get('janggutc','#f2f0ec')
        if jt=='kambing':B.rantai(H,[q(0,-.255,.20),q(0,-.32,.215),q(.0,-.385,.20)],[.036*S,.030*S,.005],jc,'janggut',.02,'rambut')
        elif jt in('misai','misaitebal'):
            t_=1.5 if jt=='misaitebal' else 1
            for s in(1,-1):B.rantai(H,[q(0,-.128,O.z(0,-.128)+.008),q(s*.045,-.133,O.z(.045,-.133)+.010),q(s*.088,-.140 +(.012 if t_>1 else 0),O.z(.088,-.14)+.004)],[.012*S*t_,.015*S*t_,.003],jc,'janggut',.012,'rambut')
        elif jt in('penuh','pendek'):
            L=1 if jt=='penuh' else .45
            for i in range(9):
                a=(i-4)/4;x=.185*math.sin(a*1.35);y=-.155-.085*math.cos(a*1.35);zz=max(titik(O.G_,x*S,y*S)/S,.02) if abs(a)<.9 else .06;B.rantai(H,[q(x,y+.02,zz-.02),q(x*.95,y-.06*L,zz+.012),q(x*.72,y-(.10+.10*(1-a*a))*L,zz-.01)],[.040*S,.042*S,.008],jc,'janggut',.035,'rambut')
            for s in(1,-1):B.rantai(H,[q(0,-.128,O.z(0,-.128)+.008),q(s*.05,-.135,O.z(.05,-.135)+.012),q(s*.105,-.165,O.z(.105,-.165)+.006)],[.013*S,.018*S,.010*S],jc,'janggut',.02,'rambut')
    if c['rambut']:rambut(O)
    if c['topi']:topi(O)
    if c.get('cermin'):
        cc=c['cermin'];ex,ey,es=KEP[c.get('kepala_',c['jenis'])][1]
        for s in(1,-1):
            F=H(q(s*ex,ey-.004,O.z(ex,ey)+.036),Ry(s*.16));add(F(( 0,0,0),Rx(pi/2)),3,q(.088,.0095,1),c=cc,g='cermin',m='licin');B.ruas(H.w(q(s*(ex+.085),ey+.01,O.z(ex,ey)+.02)),H.w(q(s*.275,ey+.015,-.01)),.008,.008,cc,'cermin',0,'licin')
        B.ruas(H.w(q(-.022,ey,O.z(0,ey)+.03)),H.w(q(.022,ey,O.z(0,ey)+.03)),.008,.008,cc,'cermin',0,'licin')
    if c.get('ikatc'):add(H,0,q(.055,.075,.055),q(0,.345,-.03),c=c['ikatc'],g='tudung',k=.05,m='kain');add(H,3,q(.040,.012,1),q(0,.312,-.03),c=campur(c['ikatc'],'#6a5a40',.5),g='ikatp',m='kain')
    if c.get('bungatl'):
        F=H(q(.215,.150,.095),Ry(.75)@Rx(-.3));bunga(O,F,c['bungatl'],.034*S)
    if c.get('reben'):
        F=H(q(c.get('rebenx',.13),.235,.045),Rz(-.45)@Rx(-.2));reben(O,F,c['reben'],.062*S)
def bunga(O,F,col,r,g='bunga'):
    for i in range(5):a=i/5*2*pi;O.add(F,0,[r*.72,r*.72,r*.30],(r*math.sin(a),r*math.cos(a),0),c=col,g=g,k=.006,m='kain')
    O.add(F,0,[r*.42,r*.42,r*.35],(0,0,r*.2),c='#ffd23e',g=g+'t',m='kain')
def reben(O,F,col,r,g='reben'):
    for s in(1,-1):O.add(F(( 0,0,0),Rz(-s*1.45)),9,[r*.72,r*.55,.55],c=col,g=g,k=.012,m='kain')
    O.add(F,0,[r*.28,r*.30,r*.30],(0,0,r*.15),c=campur(col,'#000000',.15),g=g+'t',m='kain')
def rambut(O):
    B,add,c,g,H,S=O.B,O.add,O.c,O.g,O.H,O.hs;t=c['rambut'];col=c.get('rambutc','#1d1512');w=math.sin(g['ayun'])*.015;q=lambda*a:tuple(V(*a)*S);gr='rambut';lap=g['tulang'][0]
    def cap(fy=-.075,fh=.235,fw=.232,rz=.272,ry=.285,rx=.282,py=.03):add(H,5,[rx*S,ry*S,rz*S,.40*S,fy*S,.26*S,fw*S,fh*S],q(0,py,-.022),c=col,g=gr,k=.03,m='rambut')
    def helai_(p,a,L,wd,yz=0,f=.42,k=.015,cc=None):F=H(q(*p),a);add(F,9,[L*S,wd*S,f],c=cc or col,g=gr,k=k,m='rambut')
    def poni(n=7,L=.085,sw=.35,y=.232,sp=.20,ln=.55):
        for i in range(n):u=(i/(n-1)*2-1);x=u*sp;yy=y-.075*u*u;zz=O.z(x*.9,yy-.05)*.86/S*1.0;helai_((x,yy,zz+.004),Rz(u*-.35+sw)@Rx(pi-ln+.25*0),L*(1+.12*(i%2)),.042,k=.02)
    if t=='pendek':cap();poni(7,.078,.45,sp=.19);[helai_((-.16+.05*i,.255+.028*math.sin(i*.55),.095-.012*abs(i-3)),Rz(-1.25+.12*i)@Rx(.75),.080,.044,k=.03) for i in range(6)];[helai_((-.12+.06*i,.275,-.02),Rz(-1.0+.15*i)@Rx(.35),.075,.045,k=.03) for i in range(4)]
    elif t=='kemas':cap(fh=.215);[helai_((-.12+.055*i,.215+.03*math.sin(i*.8),.115-.012*i),Rz(-1.15+.08*i)@Rx(.55),.095,.045,k=.03) for i in range(5)]
    elif t=='cacak':cap();[helai_((x,.235-.30*x*x,zz),Rz(-x*2.6)@Rx(rx_),L,.062,k=.03) for x,zz,rx_,L in((-.15,.06,.5,.075),(-.07,.10,.55,.095),(.02,.115,.55,.105),(.11,.09,.5,.09),(.17,.04,.3,.07),(-.11,-.03,-.1,.085),(0,-.02,-.1,.10),(.11,-.04,-.1,.085),(-.05,-.13,-.7,.08),(.07,-.13,-.7,.08))]
    elif t=='afro':
        for i in range(70):
            u=(i+.5)/70;ph=i*2.39996;th=math.acos(1-1.55*u);d=Rx(-.55)@V(math.sin(th)*math.cos(ph),math.cos(th),math.sin(th)*math.sin(ph))
            if d[2]>.45 and d[1]<.62:continue
            p=d*V(.292,.285,.28)+V(0,.03,-.02);add(H,0,q(.062,.062,.062),q(*p),c=col,g=gr,k=.025,m='keriting')
        cap()
    elif t in('panjang','bob','tocang','sanggul','ekorkuda','kerinting','tocangsatu'):
        cap(fy=-.09,fh=.245,fw=.215);poni(7,.080,.30 if t!='bob' else 0,sp=.18,ln=.45)
        for s in(1,-1):helai_((s*.225,.10,.09),Rz(s*.10)@Rx(pi-.05),.105,.040)
        if t in('panjang','kerinting'):
            n=9;Lp=.52*c.get('rl',1)
            for i in range(n):
                a=(i/(n-1)*2-1)*1.75;x,zz=.235*math.sin(a),-.03-.215*math.cos(a);bn=.03*(1 if i%2 else -1)
                y=.02 if abs(a)<1.4 else .0;P_=[q(x*.95,y,zz*.9)]
                for u in(.3,.55,.8,1):
                    kr_=(.025*math.sin(u*14+i)) if t=='kerinting' else 0;P_.append(q(x*(1+.10*u)+w*u*3+kr_,y-Lp*u*.86,zz*(1+.05*u)-.055*u+lap*.0+kr_))
                B.rantai(H,P_,[.066*S,.066*S,.060*S,.046*S,.010*S],col,gr,.03,'rambut',f=.75)
        elif t=='bob':
            for i in range(11):a=(i/10*2-1)*2.0;x,zz=.245*math.sin(a),-.02-.225*math.cos(a);B.rantai(H,[q(x*.92,.03,zz*.92),q(x*1.10,-.10,zz*1.08),q(x*.98,-.215,zz*.98)],[.060*S,.062*S,.022*S],col,gr,.03,'rambut')
        elif t=='tocang':
            for s in(1,-1):
                B.rantai(H,[q(s*.245,-.02,-.06)]+[q(s*(.285+.02*i)+w*i,-.09-.075*i,-.055+.012*i) for i in range(5)]+[q(s*.38+w*6,-.48,-.0)],[.050*S,.056*S,.050*S,.052*S,.046*S,.040*S,.008],col,'tocang%d'%s,.006,'rambut')
                add(H,3,q(.040,.016,1),q(s*.283,-.055,-.056),Rz(s*.35),c=c.get('ikat','#ff5d8f'),g='ikat',m='kain')
        elif t=='tocangsatu':
            B.rantai(H,[q(0,.02,-.25)]+[q(.10*u*2+w*i,-.06-.095*i,-.27-.01*i+.05*u) for i,u in enumerate((0,.25,.5,.75,1))]+[q(.24+w*6,-.55,-.20)],[.07*S,.064*S,.060*S,.056*S,.05*S,.043*S,.008],col,'tocang',.006,'rambut')
        elif t=='sanggul':add(H,0,q(.105,.095,.10),q(0,.265,-.13),c=col,g='sanggul',k=.02,m='rambut');add(H,3,q(.070,.016,1),q(0,.205,-.10),Rx(-.6),c=c.get('ikat','#ffd23e'),g='ikat',m='logam')
        elif t=='ekorkuda':
            add(H,3,q(.042,.017,1),q(0,.155,-.265),Rx(-1.0),c=c.get('ikat','#ff5d8f'),g='ikat',m='kain');B.rantai(H,[q(0,.14,-.24),q(w,.17,-.35),q(w*3,.04,-.42),q(w*5,-.12,-.41),q(w*7,-.27,-.36)],[.045*S,.072*S,.080*S,.058*S,.008],col,'ekorr',.03,'rambut')
    elif t=='sisi':cap(fh=.225);[helai_((s*.262,.02,-.02-.05*i),Rx(pi-.1)@Rz(0),.07,.035) for s in(1,-1) for i in range(3)]
    elif t=='tipis': # tua, rambut tepi sahaja
        for s in(1,-1):
            for i in range(4):add(H,0,q(.045,.065,.055),q(s*(.255-.02*i),-.0-.012*i,-.05-.055*i),c=col,g=gr,k=.04,m='rambut')
        add(H,0,q(.20,.10,.07),q(0,-.02,-.22),c=col,g=gr,k=.05,m='rambut')
    elif t=='landak':cap();[helai_((x,y,zz),Rz(-x*3.2)@Rx(rx_),.12,.05) for x,y,zz,rx_ in((-.16,.20,.06,.7),(-.06,.25,.10,.8),(.05,.25,.10,.8),(.15,.20,.06,.7),(-.21,.10,-.05,-.3),(.21,.10,-.05,-.3),(-.12,.22,-.06,-.2),(0,.27,-.03,-.1),(.12,.22,-.06,-.2),(-.13,.12,-.19,-1.1),(0,.16,-.2,-1.0),(.13,.12,-.19,-1.1))]
def topi(O):
    B,add,c,g,H,S=O.B,O.add,O.c,O.g,O.H,O.hs;t=c['topi'];a=c.get('topic','#d83a3a');b=c.get('topic2','#ffd23e');q=lambda*p:tuple(V(*p)*S);y=c.get('topiy',0);F=H(q(0,y,0),Rx(-.10));ad=lambda ty,P,pos,R=I3,col=a,gg='topi',k=0,mm='kain',**o:add(F,ty,P,q(*pos),R,c=col,g=gg,k=k,m=mm,**o)
    sc=lambda*v:[x*S for x in v]
    if t=='songkok':ad(4,sc(.075,.262,.235,.022),(0,.215,-.015),k=.01)
    elif t=='ketayap':ad(6,[*sc(.298,.262,.288),0,1,0,.085*S],(0,.050,-.018),col=a,pat=7,pp=(16,.30,.1),c2=b)
    elif t=='petani':ad(4,sc(.115,.46,.02,.012),(0,.285,-.01),col=a,pat=1,pp=(20,.25,.2),c2=b,mm='kasar')
    elif t in('cap','capterbalik'):
        ad(6,[*sc(.285,.262,.278),0,1,0,.075*S],(0,.045,-.012));zz=1 if t=='cap' else -1;add(F,0,sc(.185,.016,.170),q(0,.125,.235*zz),Rx(.16*zz),c=b,g='visor',m='kain');ad(0,sc(.022,.014,.022),(0,.308,-.012),col=b,gg='butang')
        if t=='cap':add(F,8,[.034*S,.45,.006,.003],q(0,.215,.215),Rx(-.62),c=b,g='lambang',m='kain')
    elif t=='cef':
        ad(4,sc(.062,.225,.238,.015),(0,.235,-.01));[ad(0,sc(.125,.10,.125),(.125*math.cos(i*1.257),.345,.125*math.sin(i*1.257)-.01),k=.05) for i in range(5)];ad(0,sc(.15,.12,.15),(0,.36,-.01),k=.06)
    elif t in('keselamatan','askar'):
        ad(6,[*sc(.300,.275,.300),0,1,0,.045*S],(0,.045,-.012),mm='licin' if t!='askar' else 'kain',**(dict(pat=3,pp=(9,.42,.05,3),c2=b) if t=='askar' else {}));ad(3,sc(.292,.015,1),(0,.092,-.008),mm='licin')
        if t!='askar':ad(0,sc(.030,.055,.27),(0,.27,-.012),k=.02,mm='licin');add(F,0,sc(.17,.014,.12),q(0,.095,.255),Rx(.15),c=a,g='visor',m='licin')
    elif t=='mahkota':
        ad(4,sc(.038,.205,.212,.008),(0,.225,.0),mm='logam',col=a)
        for i in range(8):ang=i/8*2*pi;P0=(.200*math.sin(ang),.262,.200*math.cos(ang));add(F,1,[.032*S,.006,.075*S,.5],q(*P0),Ry(ang),c=a,g='topi',k=.01,m='logam');ad(0,sc(.015,.015,.015),(.206*math.sin(ang),.348,.206*math.cos(ang)),col=b,gg='permata',mm='licin')
    elif t=='tiara':
        for i in range(7):u=(i-3)/3;x=.20*math.sin(u*1.1);zz=.20*math.cos(u*1.1);add(F,9,sc(.050-.022*abs(u),.022,.5),q(x,.195,zz-.02),Ry(u*1.1)@Rx(-.15),c=a,g='topi',k=.012,m='logam')
        ad(0,sc(.018,.022,.012),(0,.245,.195),col=b,gg='permata',mm='licin')
    elif t=='beanie':ad(6,[*sc(.288,.285,.282),0,1,0,.06*S],(0,.045,-.012),pat=8,pp=(26,.35,.2),c2=campur(a,'#000000',.25));ad(3,sc(.268,.036,1),(0,.112,-.012),col=b,gg='lipat',pat=11,pp=(40,.4,.2),c2=campur(b,'#000000',.2));ad(0,sc(.058,.058,.058),(0,.352,-.012),col=b,gg='pom',mm='keriting')
    elif t=='jerami':ad(4,sc(.012,.43,.43,.01),(0,.155,-.01),col=a,mm='kasar',pat=11,pp=(60,.3,.2),c2=campur(a,'#7a4a10',.3));ad(4,sc(.080,.225,.20,.03),(0,.225,-.01),mm='kasar',pat=1,pp=(26,.3,.2),c2=campur(a,'#7a4a10',.3));ad(4,sc(.024,.229,.225,.006),(0,.180,-.01),col=b,gg='reben2')
    elif t=='koboi':ad(0,sc(.43,.020,.33),(0,.175,-.01),mm='kulitkasut');[ad(0,sc(.10,.03,.27),(s*.36,.215,-.01),Rz(s*.75),k=.05,mm='kulitkasut') for s in(1,-1)];ad(4,sc(.095,.215,.165,.045),(0,.265,-.01),k=.03,mm='kulitkasut');ad(4,sc(.018,.222,.216,.005),(0,.205,-.01),col=b,gg='reben2')
    elif t=='ahli':ad(4,sc(.030,.32,.32,.008),(0,.165,-.01));B.rantai(F,[q(0,.17,-.01),q(.02,.34,-.02),q(.07,.50,-.06),q(.17,.58,-.10)],sc(.225,.155,.085,.012),a,'topi',.05,'kain');ad(4,sc(.022,.226,.212,.006),(0,.205,-.01),col=b,gg='reben2');add(F,8,[.045*S,.45,.008,.003],q(.0,.33,.165),Rx(-.35),c=b,g='lambang',m='logam')
    elif t=='tanjak':ad(4,sc(.058,.262,.255,.02),(0,.175,-.012),pat=7,pp=(14,.2,.08),c2=b);add(F,9,sc(.135,.085,.35),q(-.10,.18,.12),Rz(.35)@Rx(-.2),c=a,g='topi',k=.02,c2=b,pat=7,pp=(14,.2,.08));add(F,9,sc(.09,.06,.35),q(.06,.18,.10),Rz(-.45)@Rx(-.2),c=campur(a,'#000000',.2),g='topi',k=.02)
    elif t=='serban':[ad(3,sc(.225,.062,1),(0,.140+.052*i,-.015),Rz(.13*(1 if i%2 else -1))@Rx(.05),gg='topi%d'%i) for i in range(3)];ad(0,sc(.18,.10,.18),(0,.27,-.015))
    elif t=='bandana':ad(6,[*sc(.279,.262,.272),0,1,-.15,.075*S],(0,.045,-.012),pat=7,pp=(11,.2,.07),c2=b);[add(F,9,sc(.07,.03,.4),q(-.24,.08,-.12),Rz(2.0+.5*i)@Ry(.8),c=a,g='topi',k=.01,m='kain') for i in range(2)]
    elif t=='ikatkepala':ad(3,sc(.268,.020,.96,1.6),(0,.105,-.005),Rx(.05));[add(F,9,sc(.09,.024,.4),q(-.20,.09,-.20),Rz(2.3+.5*i)@Ry(1.1),c=a,g='topi',k=.01,m='kain') for i in range(2)]
    elif t=='fonkepala':
        n=9;B.rantai(F,[q(.290*math.sin(u),.02+.300*math.cos(u),-.01) for u in np.linspace(-1.5,1.5,n)],[.016*S]*n,a,'topi',.01,'licin');[ad(0,sc(.045,.080,.080),(s*.292,.0,-.0),col=b,gg='fon',mm='licin') for s in(1,-1)]
    elif t=='bunga':
        for i in range(9):u=(i/8*2-1)*1.75;bunga(O,F(q(.232*math.sin(u),.185-.03*abs(u),.215*math.cos(u)-.02),Ry(u)@Rx(-.35)),[a,b,'#ffffff'][i%3],.032*S,'bg%d'%(i%2))
        B.rantai(F,[q(.225*math.sin(u),.175-.03*abs(u),.21*math.cos(u)-.02) for u in np.linspace(-2.4,2.4,11)],[.012*S]*11,'#3f8f3a','daun',.004,'kain')
    elif t=='halo':ad(3,sc(.175,.018,1),(0,.42,-.02),Rx(.12),mm='logam',emis=.55)
    elif t=='tandukapi':[B.rantai(F,[q(x,.20,zz),q(x*1.15,.30+h_*.4,zz-.01),q(x*1.0+.02*math.sin(g['ayun']+x*30),.32+h_,zz-.02)],sc(.075,.055,.006),a,'topi',.05,'kulit',emis=.6,cs=[a,b]) for x,zz,h_ in((-.15,.02,.08),(-.05,.05,.17),(.07,.04,.14),(.16,.0,.07),(0,-.12,.14))]

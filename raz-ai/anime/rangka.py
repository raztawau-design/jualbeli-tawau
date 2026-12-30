"""Rangka, badan, muka, baju dan gerakan watak 3D. Unit: 1.0 = 284 piksel; tapak kaki di y=0; +z = hadapan watak."""
import numpy as np, ctypes, math, os
D=os.path.dirname(os.path.abspath(__file__))
def _pustaka():
    import subprocess,tempfile,shutil
    so=os.path.join(tempfile.gettempdir(),'watak_sdf_%d.so'%int(os.path.getmtime(D+'/sdf.c')))
    if not os.path.exists(so):subprocess.run(['gcc','-O3','-march=native','-ffast-math','-shared','-fPIC','-o',so+'.t',D+'/sdf.c','-lm'],check=True);os.replace(so+'.t',so)
    return ctypes.CDLL(so)
LIB=_pustaka()
LIB.lukis.argtypes=[ctypes.c_void_p]+[ctypes.c_int]*3+[ctypes.c_float]*3+[ctypes.c_void_p,ctypes.c_int]
pi=math.pi;rad=math.radians
def lin(c):
    if isinstance(c,(tuple,list,np.ndarray)):return tuple(c)
    c=c.lstrip('#');c=c if len(c)==6 else ''.join(x*2 for x in c);v=[int(c[i:i+2],16)/255 for i in(0,2,4)];return tuple(x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in v)
def campur(a,b,t):a,b=lin(a),lin(b);return tuple(x+(y-x)*t for x,y in zip(a,b))
def Rx(a):c,s=math.cos(a),math.sin(a);return np.array([[1,0,0],[0,c,-s],[0,s,c]])
def Ry(a):c,s=math.cos(a),math.sin(a);return np.array([[c,0,s],[0,1,0],[-s,0,c]])
def Rz(a):c,s=math.cos(a),math.sin(a);return np.array([[c,-s,0],[s,c,0],[0,0,1]])
I3=np.eye(3);V=lambda*a:np.array(a,float)
def uni(v):n=np.linalg.norm(v);return v/n if n>1e-9 else V(0,1,0)
def arah(y,h=V(0,0,1)):
    """matriks: paksi y ikut arah, z sedekat mungkin dengan h"""
    y=uni(y);z=h-y*np.dot(h,y)
    if np.linalg.norm(z)<1e-3:z=V(1,0,0)-y*y[0]
    z=uni(z);return np.column_stack([np.cross(y,z),y,z])
class K: # kerangka
    def __init__(s,R=I3,t=V(0,0,0)):s.R=R;s.t=np.asarray(t,float)
    def __call__(s,p,R=I3):return K(s.R@R,s.t+s.R@np.asarray(p,float))
    def w(s,p):return s.t+s.R@np.asarray(p,float)
    def d(s,v):return s.R@np.asarray(v,float)
BAHAN={'kulit':(.16,22,0,.85,0),'bulu':(.05,9,.5,.3,1),'keriting':(.03,6,.75,.35,6),'pelepah':(.08,14,.35,.3,7),'rambut':(.32,26,.55,.1,2),'kain':(.05,10,.22,.12,3),'licin':(.55,70,0,.35,0),
 'basah':(.5,48,0,.55,0),'sisik':(.28,26,.35,.4,4),'logam':(.9,40,0,0,0),'kasar':(.06,10,.5,.2,5),'kulitkasut':(.35,34,0,.05,0),'mata':(.9,160,0,.25,0),'pasir':(.04,8,.25,.2,5)}
class Babak:
    def __init__(s):s.q=[];s.g={}
    def gid(s,g):return s.g.setdefault(g,len(s.g)+1)
    def p(s,F,ty,P,pos=(0,0,0),R=I3,c='#fff',g='a',k=.0,m='kain',op=0,c2=None,pat=0,pp=(),po=(0,0,0),emis=0,spec=None):
        P=list(P)+[0]*(8-len(P));M=F.R@R;t=F.w(pos)
        if ty==1 and P[3]==0:P[3]=1
        if ty==0:br=max(P[:3])
        elif ty==1:br=None
        elif ty==2:br=math.sqrt(P[0]**2+P[1]**2+P[2]**2)
        elif ty==3:br=P[0]+P[1]*max(1,P[3])
        elif ty==4:br=math.hypot(P[0],max(P[1],P[2]))
        elif ty==8:br=P[0]+P[2]+P[3]
        elif ty==9:br=P[0]*2.05
        else:br=max(P[:3])
        if ty==1: # asal di pangkal: pusatkan sempadan
            br=P[2]+max(P[0],P[1])
        b=BAHAN[m];sp=b[0] if spec is None else spec
        if op==2:sp=-1 if spec is None else spec
        pp=list(pp)+[0]*(4-len(pp));c=lin(c);c2=lin(c2) if c2 is not None else c
        s.q.append((s.gid(g),min(op,2),len(s.q),[ty,op,s.gid(g),k,*M.T.reshape(-1),*t,*P,*c,*c2,pat,*pp,*po,sp,b[1],b[2],b[3],emis,br,b[4],0,0,0,0]))
    def ruas(s,a,b,r1,r2,c,g,k=.02,m='kulit',h=V(0,0,1),f=1,**o):
        a=np.asarray(a,float);b=np.asarray(b,float);L=np.linalg.norm(b-a)
        if L<1e-4:L=1e-4;b=a+V(0,1e-4,0)
        s.p(K(arah(b-a,h),a),1,[r1,r2,L,f],c=c,g=g,k=k,m=m,**o)
    def rantai(s,F,pts,rs,c,g,k=.03,m='kulit',h=(0,0,1),f=1,cs=None,**o):
        w=[F.w(p) for p in pts];h=F.d(h)
        for i in range(len(w)-1):s.ruas(w[i],w[i+1],rs[i],rs[i+1],cs[i] if cs else c,g,k,m,h,f,**o)
    def lukis(s,w=600,h=690,sk=284,ox=300,oy=651,aa=1):
        q=sorted(s.q,key=lambda a:a[:3]);A=np.array([x[3] for x in q],np.float32);assert A.shape[1]==52 or 1
        im=np.zeros((h,w,4),np.uint8);A=np.ascontiguousarray(A);LIB.lukis(A.ctypes.data,len(A),w,h,sk,ox,oy,im.ctypes.data,aa);return im
def ik(a,t,l1,l2,h):
    d=t-a;L=np.linalg.norm(d);mx=(l1+l2)*.9985
    if L>mx:t=a+d/L*mx;d=t-a;L=mx
    if L<abs(l1-l2)+.02:L=abs(l1-l2)+.02;d=uni(d)*L;t=a+d
    u=d/L;x=(l1*l1-l2*l2+L*L)/(2*L);y=math.sqrt(max(l1*l1-x*x,0));n=h-u*np.dot(h,u)
    n=uni(n) if np.linalg.norm(n)>1e-4 else V(0,0,1);return a+u*x+n*y,t
# ---------------------------------------------------------------- gerakan
def G(**o):
    d=dict(yaw=27,root=(0,0,0),rot=(0,0,0),tulang=(0,0,0),kepala=(0,0,0),tk=(.14,-.93,.10),tr=(.14,-.93,.10),sk=(.45,-.2,-1),sr=(.45,-.2,-1),pk=None,pr=None,jk='rehat',jr='rehat',kk=(0,0,0),kr=(0,0,0),fk=0,fr=0,lk=None,
      buka=.3,senyum=1,kelopak=0,serong=0,kening=0,kserong=0,pandang=(0,0),airmata=0,ayun=0,bentuk='a',duduk=0,kibas=0)
    d.update(o);return d
def langkah(p,lari):
    """kitaran kaki: pulang (z, y, sudut tapak)"""
    p%=1
    if not lari:
        if p<.6:q=p/.6;return .235-.47*q,0,(-16*(1-q/.18) if q<.18 else (max(0,(q-.62)/.38))**1.5*38)
        q=(p-.6)/.4;e=q*q*(3-2*q);return -.235+.47*e,.10*math.sin(pi*q)**.9,38*(1-q)**1.4-18*q**2
    if p<.36:q=p/.36;return .22-.52*q,0,(-10*(1-q/.2) if q<.2 else max(0,(q-.5)/.5)**1.4*52)
    q=(p-.36)/.64;e=q*q*(3-2*q);return -.30+.52*e,.30*math.sin(pi*min(1,q*1.02))**.8*(1-.45*q),52+34*math.sin(pi*q)-62*q**1.5
def gerak(n,k):
    s=math.sin;c=math.cos;tau=2*pi
    if n=='diri2':
        kk=6 if k==12 else k;q=kk/11;b=.5-.5*c(q*pi)
        return G(root=(.006*s(q*pi-1.5),-.004*b,0),tulang=(-1+2*b,0,1.2*s(q*pi-pi/2)),kepala=(1-2.5*b,-3+6*q,-1.5+3*q),tk=(.15+.02*b,-.92+.01*b,.10+.03*b),tr=(.15+.02*b,-.92+.01*b,.10+.02*b),kelopak=1 if k==6 else 0,buka=.26,ayun=q*pi)
    if n=='cakap2':
        q=k/11;m=[.15,.75,.35,.95,.5,.1,.8,.4,1,.55,.2,.7][k];bt='aeaoaeoaeaoe'[k]
        a=.5-.5*c(q*tau);d=.5-.5*c(q*tau+1.1)
        return G(tulang=(1+2*a,3*s(q*tau),0),kepala=(2-7*a,-4+8*q,-3*s(q*tau)),tk=(.34+.14*a,-.34+.20*a,.62-.05*a),tr=(.30+.10*d,-.42+.24*d,.58),pk=(-.3,.75,.6),pr=(-.3,.75,.6),jk='buka',jr='buka',buka=m,bentuk=bt,kening=.3+.7*a,kelopak=1 if k==9 else 0,ayun=q*tau)
    if n=='fikir2':
        q=k/7;b=.5-.5*c(q*pi)
        return G(tulang=(2,0,-2),kepala=(-9+3*b,10-5*b,7-3*b),tr=(-.36,-.62,.42),sr=(1,-.35,0),tk=(-.40,.10+.02*b,.60),sk=(.5,-1,.1),pk=(0,.2,-1),jk='tunjuk2',jr='genggam',buka=0,senyum=.25,pandang=(.35-.5*b,.65),kening=.8,kserong=-.3+.5*b,kelopak=1 if k==5 else .08,ayun=q*pi)
    if n in('sedih2','nangis2'):
        cy=n[0]=='n';q=k/8 if cy else k/7;b=.5-.5*c(q*(tau if cy else pi));j=s(q*tau*2) if cy else 0
        o=G(root=(0,-.012,0),tulang=(9+2*b+1.5*j,0,0),kepala=(15+4*b+2*j,-2+4*b,3-6*b if not cy else 2*j),tk=(.06,-.95,.14),tr=(.06,-.95,.14),buka=.0 if not cy else .55+.3*j,senyum=-1,kelopak=.42 if not cy else .72+.2*j,serong=-.55,kserong=-1,kening=.35,pandang=(0,-.5),airmata=1 if cy else 0,ayun=q*pi)
        if cy:o.update(tk=(-.30,.47+.03*j,.52),sk=(.9,-.8,.2),pk=(0,0,-1),jk='genggam')
        return o
    if n in('duduk2','dudukc2'):
        q=k/7;b=.5-.5*c(q*pi);ck=n!='duduk2'
        o=G(yaw=40,duduk=1,tulang=(-3+2*b,0,0),kepala=(2-3*b,-3+5*b,-2+4*b),tk=(.34,-.80,-.20),tr=(.34,-.80,-.20),sk=(.3,0,-1),sr=(.3,0,-1),fk=-3+5*b,fr=3-5*b,buka=.25,ayun=q*pi,kelopak=1 if k==4 and not ck else 0)
        if ck:o.update(buka=[.2,.85,.4,.95,.15,.7,1,.5][k],bentuk='aeaoeaoa'[k],tk=(.24+.12*b,-.34+.24*b,.62),sk=(.5,-.7,-.7),pk=(-.3,.75,.6),jk='buka',kening=.6*b,kepala=(1-6*b,-4+8*q,-3+5*b))
        return o
    if n=='tunjuk2':
        q=k/7;b=.5-.5*c(q*pi)
        return G(yaw=30,tulang=(2,6,0),kepala=(-1-3*b,8,-3*b),tk=(.52,.10+.05*b,.84),sk=(.4,-1,0),pk=(-.6,-.8,0),jk='tunjuk',tr=(.36,-.62,-.05),sr=(1,.1,-.5),jr='genggam',buka=.35+.4*b,kening=.6,kelopak=1 if k==5 else 0,ayun=q*pi)
    if n=='takut2':
        q=k/8;j=s(q*tau*2);b=.5-.5*c(q*tau)
        return G(root=(0,-.055,-.02),tulang=(-5+j,0,j),kepala=(-2-2*j,5*s(q*tau),2.5*j),tk=(-.02+.03*b,.18,.50),tr=(-.02+.03*b,.18,.50),sk=(.6,-1,.1),sr=(.6,-1,.1),pk=(-.6,0,-.8),pr=(-.6,0,-.8),jk='buka',jr='buka',kk=(-.03,0,.02),kr=(-.03,0,0),buka=.75+.2*b,bentuk='o',senyum=-.6,kelopak=-.25,kserong=-1.1,kening=1.3,pandang=(.5*s(q*tau),0),ayun=q*tau)
    if n=='lambai2':
        q=k/8;w=s(q*tau)
        return G(tulang=(0,0,-2+w),kepala=(-3,2,-4+2*w),tk=(.62+.17*w,.76-.05*abs(w),.24),sk=(1,-.6,.0),pk=(.1,0,1),jk='buka',buka=.6,kening=.7,kelopak=1 if k==5 else 0,ayun=q*tau)
    if n in('jalan','lari'):
        lr=n=='lari';p=k/12;a=langkah(p,lr);b=langkah(p+.5,lr);sw=c(p*tau)
        if lr:
            y=-.075+.055*math.cos((p-.09-.36/2-.32)*2*tau);A=.75
            return G(yaw=52,root=(0,y+.02,0),rot=(0,0,0),tulang=(13,-9*sw,0),kepala=(-9,7*sw,0),kk=(-.03,a[1],a[0]),kr=(-.03,b[1],b[0]),fk=a[2],fr=b[2],
             tk=(.16,-.36-.12*sw,.12-.52*sw),tr=(.16,-.36+.12*sw,.12+.52*sw),sk=(.35,-.1,-1),sr=(.35,-.1,-1),jk='genggam',jr='genggam',buka=.45,ayun=p*tau,kibas=1)
        return G(yaw=48,root=(0,-.026+.013*math.cos(2*tau*(p-.3)),0),tulang=(2.5,-7*sw,1.5*s(p*tau)),kepala=(-1.5,6*sw,-1*s(p*tau)),kk=(-.03,a[1],a[0]),kr=(-.03,b[1],b[0]),fk=a[2],fr=b[2],
             tk=(.13,-.90+.05*abs(sw),.10-.44*sw),tr=(.13,-.90+.05*abs(sw),.10+.44*sw),buka=.28,kelopak=1 if k==7 else 0,ayun=p*tau,kibas=.5)
    if n=='lompat':
        L=[dict(root=(0,-.15,0),tulang=(20,0,0),kepala=(-12,0,0),tk=(.25,-.66,-.55),tr=(.25,-.66,-.55),buka=.2,kelopak=.1),
           dict(root=(0,-.03,0),tulang=(2,0,0),kepala=(-7,0,0),tk=(.72,-.40,.25),tr=(.72,-.40,.25),jk='buka',jr='buka',buka=.5,fk=22,fr=22),
           dict(root=(0,.0,0),tulang=(-5,0,0),kepala=(-9,0,0),tk=(.66,.62,.1),tr=(.66,.62,.1),jk='buka',jr='buka',buka=.9,fk=38,fr=38,kening=1),
           dict(root=(0,.02,0),tulang=(-7,0,0),kepala=(-11,0,0),tk=(.52,.80,.12),tr=(.52,.80,.12),jk='buka',jr='buka',buka=1,kk=(.02,.20,-.16),kr=(.0,.09,-.05),fk=48,fr=36,kening=1),
           dict(root=(0,-.02,0),tulang=(0,0,0),kepala=(-6,0,0),tk=(.76,.32,.12),tr=(.76,.32,.12),jk='buka',jr='buka',buka=.8,fk=15,fr=15,kening=.6)]
        return G(sk=(1,-.4,-.2),sr=(1,-.4,-.2),pk=(0,0,1),pr=(0,0,1),ayun=k,**L[k])
    if n=='tumbuk':
        return [G(yaw=46,root=(0,-.05,0),tulang=(6,-16,0),kepala=(0,10,0),tk=(.10,-.10,.42),tr=(.05,-.08,.46),jk='genggam',jr='genggam',kk=(.0,0,-.13),kr=(0,0,.15),kserong=1,kelopak=.15,buka=.1,senyum=.1),
          G(yaw=46,root=(0,-.05,.03),tulang=(9,0,0),kepala=(0,2,0),tk=(.05,-.06,.62),tr=(.05,-.10,.42),jk='genggam',jr='genggam',kk=(0,0,-.13),kr=(0,0,.15),fk=15,kserong=1,kelopak=.15,buka=.4),
          G(yaw=46,root=(0,-.06,.06),tulang=(11,20,0),kepala=(-3,-14,0),tk=(-.06,-.02,1),sk=(1,0,0),tr=(.10,-.16,.36),jk='genggam',jr='genggam',kk=(0,0,-.15),kr=(0,0,.17),fk=30,kserong=1.1,kelopak=.12,buka=.9,bentuk='e')][k]
    if n=='tendang':
        return [G(yaw=48,root=(0,-.02,0),tulang=(-3,-8,0),kepala=(2,4,0),tk=(.4,-.45,.2),tr=(.4,-.45,.35),jk='genggam',jr='genggam',kk=(-.03,.24,.16),fk=10,kserong=.9,kelopak=.1,buka=.2),
          G(yaw=48,root=(0,-.01,-.02),tulang=(-15,-8,0),kepala=(11,6,0),tk=(.62,-.35,-.15),tr=(.55,-.15,.35),jk='genggam',jr='genggam',kk=(-.03,.44,.56),fk=-35,kserong=1,kelopak=.1,buka=.9,bentuk='e')][k]
    if n=='menari':
        q=k/8;w=s(q*tau);v=c(q*tau);u=abs(v)
        return G(root=(.055*w,-.03-.03*u,0),rot=(0,8*w,0),tulang=(0,-6*w,8*w),kepala=(-3,4*w,-9*w),tk=(.60,.20+.52*w,.30),tr=(.60,.20-.52*w,.30),sk=(.8,-1,-.1),sr=(.8,-1,-.1),pk=(0,0,1),pr=(0,0,1),jk='buka',jr='buka',
          kk=(.04,max(0,-w)*.10,.02),kr=(.04,max(0,w)*.10,.02),fk=max(0,-w)*28,fr=max(0,w)*28,buka=.7,senyum=1,kening=.7,kelopak=.0 if k not in(2,3) else .85,ayun=q*tau)
HELAI={'diri2':13,'cakap2':12,'fikir2':8,'sedih2':8,'nangis2':8,'duduk2':8,'dudukc2':8,'tunjuk2':8,'takut2':8,'lambai2':8,'jalan':12,'lari':12,'lompat':5,'tumbuk':3,'tendang':2,'menari':8}

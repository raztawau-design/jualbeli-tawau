"""Rupa anime untuk enjin watak 3D Raz: mata besar berkilat, hidung kecil dan rambut runcing. Semuanya 3D penuh."""
from rangka import *
import rangka,muka,badan
BAHAN['ranime']=(.38,30,.10,.14,2)
_mata,_rambut=muka.mata,muka.rambut
def mata(O,mt):
    c=O.c
    if not c.get('anime'):return _mata(O,mt)
    B,add,g,H,S=O.B,O.add,O.g,O.H,O.hs;ku=O.kulit;gr='kepala';gelap=c.get('celak','#1d1420');z=O.z;P=c['jantina']=='p'
    ex,ey=.108,-.030;L=min(1,max(0,g['kelopak']+c.get('ngantuk',0)));rx,ry=.060,(.086 if P else .076)*(1-.85*L if L<.8 else 0)
    if g['kelopak']<0:ry*=1.08
    px,py=g['pandang'];sr=g['kserong'];
    def cap(x,y,a,b,col,emis=.35,R=I3,k=.0015):add(H,0,[a*S,b*S,.17],(x*S,y*S,.24),R,c=col,g=gr,k=k,op=2,emis=emis,spec=.05)
    for s in(1,-1):
        x0=s*ex
        if ry>.02:
            y0=ey-(.086-ry)*.35;cap(x0,y0,rx,ry,'#ffffff',.45)
            ix=x0-s*.004+px*.012;iy=y0-.002+py*.012;ir=rx*.80;ih=ry*.93;ic=c['mata']
            cap(ix,iy,ir,ih,campur(ic,'#0c0618',.62),.3);cap(ix,iy-ih*.16,ir*.84,ih*.76,ic,.4);cap(ix,iy-ih*.46,ir*.62,ih*.40,campur(ic,'#ffffff',.50),.5)
            cap(ix,iy+ih*.03,ir*.36,ih*.40,'#0c0713',.1)
            cap(ix+.017,iy+ih*.46,.0165,.0215*min(1,ry/.07),'#ffffff',1);cap(ix-.019,iy-ih*.46,.0085,.0095,'#ffffff',.9)
        # garis bulu mata atas ikut lengkung mata
        n=9;pt=[];wd=[]
        for i in range(n):
            u=(i/(n-1)*1.55-.55) if ry>.02 else i/(n-1)*2-1;x=x0+s*u*rx*1.06
            if ry>.02:y=y0+ry*1.01*math.sqrt(max(0,1-(u*.90)**2))+min(1,max(-1,sr))*.016*u
            else:y=ey-.030-(.022*(1-u*u))*(1 if g['senyum']<=0 or n==0 else -1)
            pt.append((x*S,y*S,z(x,y)+.0015));wd.append((.0045+.0062*(u*.5+.5))*S)
        if P or ry>.02:
            e=pt[-1];x,y=e[0]/S+s*.017,e[1]/S+(.012 if P else -.004);pt.append((x*S,y*S,z(x,y)+.001));wd.append(.0015)
        B.rantai(H,pt,wd,gelap,'bmata%d'%s,.002,'kulit')
        if P and ry>.03:
            x,y=x0+s*rx*.95,y0+ry*.42;x2,y2=x+s*.026,y+.020;B.ruas(H.w((x*S,y*S,z(x,y)+.001)),H.w((x2*S,y2*S,z(x2,y2)+.001)),.0055*S,.001,gelap,'bmatab%d'%s,0,'kulit')
        if c['kening']:
            by=ey+.128+g['kening']*.014;pt=[]
            for u in np.linspace(-.052,.056,6):x=ex+u;y=by+.008-3.2*(u+.004)**2+(sr-.42)*u*.42;pt.append((s*x*S,y*S,z(x,y)+.003))
            t=(.0055 if P else .0085)*S;B.rantai(H,pt,[t*.8,t,t*1.05,t,t*.7,t*.2],c['kening'],'kening',.002,'kulit')
        if g['airmata']:
            q=(g['ayun']/pi*2)%1
            for v in(0,.5):
                y=ey-.095-((q+v)%1)*.13;x=ex+.01;zz=z(x,y)
                if zz>.05:B.ruas(H.w((s*x*S,y*S,zz)),H.w((s*x*S,(y+.034)*S,z(x,y+.034)+.002)),.014*S,.004,'#8fd2f7','airmata',0,'licin',emis=.35)
def rambut(O):
    c=O.c;t=c['rambut']
    if not c.get('anime'):return _rambut(O)
    B,add,g,H,S=O.B,O.add,O.g,O.H,O.hs;col=c.get('rambutc','#1d1512');c2=c.get('rambutc2') or campur(col,'#ffffff',.18);tua=campur(col,'#120a24',.28);w=math.sin(g['ayun'])*.018;q=lambda*a:tuple(V(*a)*S);kb=g['kibas'];rl=c.get('rl',1)
    add(H,5,[.284*S,.290*S,.276*S,.40*S,-.085*S,.26*S,.224*S,.232*S],q(0,.032,-.024),c=col,g='rambut',k=.03,m='ranime')
    def jarum(pts,r,cc=col,gg='rambut',f=.55,k=.022):
        # lengkung licin (Catmull-Rom) yang meruncing sampai hujung
        p=[V(*x) for x in pts];p=[2*p[0]-p[1]]+p+[2*p[-1]-p[-2]];o=[]
        for i in range(1,len(p)-2):
            for j in range(6):u=j/6;o.append(.5*(2*p[i]+(p[i+1]-p[i-1])*u+(2*p[i-1]-5*p[i]+4*p[i+1]-p[i+2])*u*u+(3*p[i]-p[i-1]-3*p[i+1]+p[i+2])*u**3))
        o.append(p[-2]);n=len(o);B.rantai(H,[q(*x) for x in o],[r*S*(1-(i/(n-1))**1.25)+.0012 for i in range(n)],cc,gg,k,'ranime',f=f)
    # poni: helaian runcing di dahi, belahan ikut 'belah'
    bl=c.get('belah',.04);n=c.get('poni',7);pj=c.get('ponil',.150)
    for i in range(n):
        u=i/(n-1)*2-1;x0=bl+u*.125;x1=u*.225+bl*.3;d=1 if x1>bl else -1;yt=.112-.0*u-pj*(.40+.34*abs(u)+.22*(i%2));zf=lambda x,y:max(O.z(x,y),.05)
        xm=(x0+x1)/2+d*.012;jarum([(x0*.75,.268,.075),(xm,.185,zf(xm,.185)+.022),(x1,.105,zf(x1,.105)+.020),(x1+d*.012,yt,zf(x1*.98,yt)+.012)],.054,c2 if i==n//2 and c.get('rambutc2') else col,'poni%d'%(i%2),.46,.014)
    for s in(1,-1):# jambang
        L=c.get('jambang',.20);jarum([(s*.232,.10,.085),(s*.262,.0,.095),(s*.256,-L*.6,.10),(s*.232+w*.4,-L-.03,.115)],.040,col,'jambang',.6)
    if t=='runcing':# duri besar ke atas dan belakang
        for x,y,zz,a,b,L,r in((-.17,.20,.02,-1.05,.1,.20,.085),(-.09,.25,.05,-.50,.25,.25,.090),(.01,.27,.05,-.02,.25,.27,.090),(.11,.25,.03,.45,.2,.25,.090),(.18,.19,.0,.98,.0,.21,.085),(-.20,.09,-.08,-1.55,-.4,.19,.080),(.20,.09,-.08,1.55,-.4,.19,.080),(-.08,.21,-.13,-.55,-.8,.24,.090),(.09,.21,-.13,.55,-.8,.24,.090),(0,.10,-.21,0,-1.4,.22,.095),(-.13,-.02,-.17,-1.9,-1.0,.17,.080),(.13,-.02,-.17,1.9,-1.0,.17,.080)):
            L*=rl*1.18;r*=1.06;d=uni(V(math.sin(a),math.cos(a),b*.8));p=V(x,y,zz);jarum([p-d*.05,p+d*L*.45,p+d*L*.8+V(.012+w,-.004,-.015),p+d*L+V(.040+w*2,-.012,-.035-.08*kb)],r,col,'rambut',.70,.016)
    else:
        Lp={'panjang':.62,'ekortinggi':.0,'ekordua':.0,'bob':.25,'lembut':.17}[t]*rl
        if Lp:
            n=11 if t!='lembut' else 9
            for i in range(n):
                a=(i/(n-1)*2-1)*(1.85 if t!='bob' else 2.05);x,zz=.232*math.sin(a),-.025-.212*math.cos(a);P_=[(x*.9,.06,zz*.9)];L=Lp*(1-.10*(i%2))
                for u in(.25,.5,.75,1):bk=.03*math.sin(u*pi)*(1 if t!='bob' else 1.6);P_.append((x*(1.05+.16*u*(t!='bob')+bk*2)+w*u*3,.03-L*u,zz*(1.04+bk)-(.07+.30*kb)*u*(Lp>.4)))
                jarum(P_,.074,col if i%2 else tua,'rambut',.80,.030)
        for x,y,zz,a,b,L in((.02,.29,-.02,.45,.15,.13),):
            d=uni(V(math.sin(a),math.cos(a),b));p=V(x,y,zz);jarum([p-d*.04,p+d*L*.5,p+d*L+V(.05,-.03,.01)],.026)
        ik=c.get('ikat','#ff5d8f')
        if t=='ekortinggi':
            add(H,3,q(.046,.020,1),q(0,.225,-.215),Rx(-.75),c=ik,g='ikat',m='kain')
            for j in(-1,0,1):jarum([(j*.02,.215,-.20),(j*.05+w,.27,-.33),(j*.08+w*3,.10,-.44-.1*kb),(j*.10+w*5,-.14*rl,-.45-.25*kb),(j*.07+w*7,-.40*rl,-.38-.34*kb)],.085 if j==0 else .066,col if j==0 else tua,'ekorr',.8,.02)
        if t=='ekordua':
            for s in(1,-1):
                add(H,3,q(.040,.019,1),q(s*.232,.155,-.09),Rz(s*-1.0),c=ik,g='ikat',m='kain')
                for j in(0,1):jarum([(s*.225,.15,-.09),(s*(.335+.03*j),.12,-.11),(s*(.385+.02*j)+w*2,-.08*rl,-.10-.1*kb-.03*j),(s*(.375-.05*j)+w*4,-.28*rl,-.09-.2*kb),(s*(.33-.05*j)+w*6,-.46*rl,-.05-.26*kb)],.072-.014*j,col if j==0 else tua,'ekorr%d'%s,.8,.02)
muka.mata,muka.rambut=mata,rambut
def siap(im):
    """kekal 3D penuh; warna sedikit lebih hidup sahaja"""
    rgb=im[...,:3].astype(np.float32);m=rgb.mean(-1,keepdims=True);o=im.copy();o[...,:3]=np.clip(m+(rgb-m)*1.12,0,255).astype(np.uint8);return o
_gerak=rangka.gerak
def gerak(n,k):
    """gerakan sama seperti enjin asal, tetapi tangan tidak menembusi muka yang besar"""
    g=_gerak(n,k);q=k/8;j=math.sin(q*4*pi)
    if n=='nangis2':g.update(tk=(.10,-.02+.03*j,.60),tr=(.10,-.02-.03*j,.60),sk=(.9,-.9,.1),sr=(.9,-.9,.1),pk=(-.3,.3,-1),pr=(-.3,.3,-1),jk='genggam',jr='genggam')
    if n=='fikir2':g.update(tk=(-.12,-.02,.66),tr=(.02,-.52,.50),sk=(.6,-1,.1),sr=(1,-.4,0))
    if n=='takut2':g.update(tk=(.30,.02,.62),tr=(.30,.02,.62),sk=(.9,-1,0),sr=(.9,-1,0),pk=(-.2,0,1),pr=(-.2,0,1))
    return g

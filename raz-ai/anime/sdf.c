/* Pelukis watak 3D: medan jarak bertanda (SDF), ortografik, bayang lembut, AO. Ruang dunia = ruang kamera (+z ke arah penonton). */
#include <math.h>
#include <string.h>
#include <stdlib.h>
#include <immintrin.h>
typedef float v8 __attribute__((vector_size(32)));
typedef int i8 __attribute__((vector_size(32)));
#define S(x) ((v8){x,x,x,x,x,x,x,x})
static inline v8 vsqrt(v8 a){return (v8)_mm256_sqrt_ps((__m256)a);}
static inline v8 vmin(v8 a,v8 b){return (v8)_mm256_min_ps((__m256)a,(__m256)b);}
static inline v8 vmax(v8 a,v8 b){return (v8)_mm256_max_ps((__m256)a,(__m256)b);}
static inline v8 vabs(v8 a){return (v8)_mm256_andnot_ps(_mm256_set1_ps(-0.f),(__m256)a);}
static inline v8 sel(i8 m,v8 a,v8 b){return (v8)_mm256_blendv_ps((__m256)b,(__m256)a,(__m256)m);}
static inline v8 clampv(v8 a,float l,float h){return vmin(vmax(a,S(l)),S(h));}
typedef struct{float type,op,group,k; float R[9],t[3]; float p[8]; float c1[3],c2[3]; float pat,pp[4],po[3]; float spec,gloss,fur,sss,emis; float br; float id; float pad[4];}Prim; /* 48 floats */
#define MAXP 400
#define MAXG 64
static inline v8 sde(v8 x,v8 y,v8 z,float a,float b,float c){v8 ia=x/a,ib=y/b,ic=z/c;v8 k0=vsqrt(ia*ia+ib*ib+ic*ic);v8 ja=ia/a,jb=ib/b,jc=ic/c;v8 k1=vsqrt(ja*ja+jb*jb+jc*jc)+1e-6f;float m=fminf(a,fminf(b,c));v8 d=k0*(k0-1.f)/k1;return sel(k0<S(.25f),(k0-1.f)*m,d);}
static v8 sdp(const Prim*q,v8 wx,v8 wy,v8 wz){
 v8 a=wx-q->t[0],b=wy-q->t[1],c=wz-q->t[2];const float*R=q->R,*p=q->p;
 v8 x=R[0]*a+R[1]*b+R[2]*c,y=R[3]*a+R[4]*b+R[5]*c,z=R[6]*a+R[7]*b+R[8]*c;
 switch((int)q->type){
 case 0:return sde(x,y,z,p[0],p[1],p[2]);
 case 1:{ /* kon bulat: r1 di asal, r2 di y=h, z dimampatkan f */
  float r1=p[0],r2=p[1],h=p[2],f=p[3];z=z/f;v8 qx=vsqrt(x*x+z*z);float bb=(r1-r2)/h;if(bb>.98f)bb=.98f;if(bb<-.98f)bb=-.98f;float aa=sqrtf(1-bb*bb);v8 kk=-bb*qx+aa*y;
  v8 d0=vsqrt(qx*qx+y*y)-r1,yy=y-h,d1=vsqrt(qx*qx+yy*yy)-r2,d2=qx*aa+y*bb-r1;
  v8 d=sel(kk<S(0),d0,sel(kk>S(aa*h),d1,d2));return d*(f<1?f:1.f);}
 case 2:{v8 X=vabs(x)-p[0]+p[3],Y=vabs(y)-p[1]+p[3],Z=vabs(z)-p[2]+p[3];v8 A=vmax(X,S(0)),B=vmax(Y,S(0)),C=vmax(Z,S(0));return vsqrt(A*A+B*B+C*C)+vmin(vmax(X,vmax(Y,Z)),S(0))-p[3];}
 case 3:{float f=p[2]>0?p[2]:1;z=z/f;float yf=p[3]>0?p[3]:1;v8 u=vsqrt(x*x+z*z)-p[0];y=y/yf;return (vsqrt(u*u+y*y)-p[1])*fminf(1,fminf(f,yf));}
 case 4:{ /* silinder tirus: separuh tinggi h, r bawah, r atas, bulat, mampat z */
  float h=p[0],r1=p[1],r2=p[2],rr=p[3],f=p[4]>0?p[4]:1;z=z/f;v8 u=vsqrt(x*x+z*z);h-=rr;r1-=rr;r2-=rr;if(r2<.0005f)r2=.0005f;if(r1<.0005f)r1=.0005f;
  float k2x=r2-r1,k2y=2*h,kd=k2x*k2x+k2y*k2y;v8 cax=u-vmin(u,sel(y<S(0),S(r1),S(r2))),cay=vabs(y)-h;v8 tt=clampv(((r2-u)*k2x+(h-y)*k2y)/kd,0,1);v8 cbx=u-r2+k2x*tt,cby=y-h+k2y*tt;
  v8 s=sel((cbx<S(0))&(cay<S(0)),S(-1),S(1));v8 d=s*vsqrt(vmin(cax*cax+cay*cay,cbx*cbx+cby*cby))-rr;return d*fminf(1,f);}
 case 5:{ /* cangkerang: elips tolak elips muka (pusat p3..5, jejari p6, tinggi p7) */
  v8 d=sde(x,y,z,p[0],p[1],p[2]);v8 e=sde(x,y-p[4],z-p[5],p[6],p[7],p[3]);v8 g=-e;float k=.03f;v8 hh=vmax(k-vabs(d-g),S(0))/k;return vmax(d,g)+hh*hh*k*.25f;}
 case 6:{ /* elips dipotong satah: simpan n.p > c */
  v8 d=sde(x,y,z,p[0],p[1],p[2]);v8 g=p[6]-(p[3]*x+p[4]*y+p[5]*z);float k=p[7]>0?p[7]:.004f;v8 hh=vmax(k-vabs(d-g),S(0))/k;return vmax(d,g)+hh*hh*k*.25f;}
 case 7:{ /* mulut: elips, atas dipotong lengkung y<c+b*x*x */
  v8 d=sde(x,y,z,p[0],p[1],p[2]);v8 g=(y-p[3]-p[4]*x*x)*.8f;float k=.012f;v8 hh=vmax(k-vabs(d-g),S(0))/k;return vmax(d,g)+hh*hh*k*.25f;}
 case 8:{ /* bintang 5 bucu */
  float r=p[0],rf=p[1],h=p[2],rr=p[3];const float k1x=.809016994f,k1y=-.587785252f,k2x=-.809016994f;
  x=vabs(x);v8 m=2*vmax(k1x*x+k1y*y,S(0));x-=m*k1x;y-=m*k1y;m=2*vmax(k2x*x+k1y*y,S(0));x-=m*k2x;y-=m*k1y;x=vabs(x);y-=r;
  float bx=rf*-k1y,by=rf*k1x-1;v8 hh=clampv((x*bx+y*by)/(bx*bx+by*by),0,1)*1.f;hh=vmin(hh,S(r));v8 ex=x-bx*hh,ey=y-by*hh;v8 sg=sel((y*bx-x*by)<S(0),S(-1),S(1));v8 d=vsqrt(ex*ex+ey*ey)*sg;
  v8 w=vabs(z)-h;v8 A=vmax(d,S(0)),B=vmax(w,S(0));return vmin(vmax(d,w),S(0))+vsqrt(A*A+B*B)-rr;}
 case 9:{ /* daun/bulu: persilangan dua sfera leper; tinggi 2h, lebar w, tebal */
  float h=p[0],w=p[1],f=p[2];z=z/f;float R0=(h*h+w*w)/(2*w),o=R0-w;v8 u=vsqrt(x*x+z*z)+o;v8 yy=y-h;v8 d=vsqrt(u*u+yy*yy)-R0;return d*fminf(1,f);}
 }
 return S(1e3f);}
static inline v8 smin(v8 a,v8 b,float k){if(k<=1e-5f)return vmin(a,b);v8 h=vmax(k-vabs(a-b),S(0))/k;return vmin(a,b)-h*h*k*.25f;}
static inline v8 smax(v8 a,v8 b,float k){if(k<=1e-5f)return vmax(a,b);v8 h=vmax(k-vabs(a-b),S(0))/k;return vmax(a,b)+h*h*k*.25f;}
/* senarai mesti tersusun mengikut kumpulan */
static v8 peta(const Prim*P,const short*L,int n,v8 x,v8 y,v8 z){v8 T=S(1e3f),g=S(1e3f);float cg=-1;
 for(int i=0;i<n;i++){const Prim*q=P+L[i];if(q->op>1.5f)continue;if(q->group!=cg){T=vmin(T,g);g=S(1e3f);cg=q->group;}v8 d=sdp(q,x,y,z);if(q->op<.5f)g=smin(g,d,q->k);else g=smax(g,-d,q->k);}
 return vmin(T,g);}
static int bina(const Prim*P,int n,float x0,float y0,float x1,float y1,float m,short*L,float*za,float*zb){int c=0;*za=-1e9;*zb=1e9;for(int i=0;i<n;i++){const Prim*q=P+i;float r=q->br+m+(q->op<1.5f?q->k*.5f:0);float dx=fmaxf(fmaxf(x0-q->t[0],q->t[0]-x1),0),dy=fmaxf(fmaxf(y0-q->t[1],q->t[1]-y1),0);if(dx*dx+dy*dy<r*r){L[c++]=i;if(q->op<.5f){*za=fmaxf(*za,q->t[2]+r);*zb=fminf(*zb,q->t[2]-r);}}}return c;}
static v8 kejar(const Prim*P,const short*L,int n,v8 x,v8 y,float za,float zb,i8*hit){v8 z=S(za);i8 h={0},done={0};for(int i=0;i<90;i++){v8 d=peta(P,L,n,x,y,z);i8 nh=(d<S(.0012f))&~done;h|=nh;done|=nh;z=sel(done,z,z-vmax(d*.85f,S(.0008f)));done|=z<S(zb);if(_mm256_movemask_ps((__m256)done)==255)break;}*hit=h;return z;}
/* hingar */
static inline float hs(int x,int y,int z){unsigned n=x*374761393u+y*668265263u+z*2147483647u*3u+z*1274126177u;n=(n^(n>>13))*1274126177u;n^=n>>16;return (n&0xffffff)/16777215.f;}
static float ns(float x,float y,float z){int X=floorf(x),Y=floorf(y),Z=floorf(z);float a=x-X,b=y-Y,c=z-Z;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);
#define H(i,j,k) hs(X+i,Y+j,Z+k)
 float q=(H(0,0,0)*(1-a)+H(1,0,0)*a)*(1-b)+(H(0,1,0)*(1-a)+H(1,1,0)*a)*b,w=(H(0,0,1)*(1-a)+H(1,0,1)*a)*(1-b)+(H(0,1,1)*(1-a)+H(1,1,1)*a)*b;return q*(1-c)+w*c;}
static inline float ss(float a,float b,float x){float t=(x-a)/(b-a);t=t<0?0:t>1?1:t;return t*t*(3-2*t);}
static void vor(float x,float y,float z,float*f1,float*f2,float*id){int X=floorf(x),Y=floorf(y),Z=floorf(z);*f1=*f2=9;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){float a=X+i+.15f+.7f*hs(X+i,Y+j,Z+k)-x,b=Y+j+.15f+.7f*hs(X+i+71,Y+j,Z+k)-y,c=Z+k+.15f+.7f*hs(X+i,Y+j+37,Z+k)-z;float d=sqrtf(a*a+b*b+c*c);if(d<*f1){*f2=*f1;*f1=d;*id=hs(X+i+5,Y+j+9,Z+k);}else if(d<*f2)*f2=d;}}
static float corak(const Prim*q,float x,float y,float z){x+=q->po[0];y+=q->po[1];z+=q->po[2];const float*p=q->pp;float f=p[0],w=p[1],s=p[2]>0?p[2]:.08f;
 switch((int)q->pat){
 case 1:{float n=(ns(x*7+3,y*7,z*7)-.5f)*p[3];float v=.5f+.5f*sinf((y+n)*f*6.2832f);return ss(1-w-s,1-w+s,v);} /* jalur melintang */
 case 2:{float a,b,i;vor(x*f,y*f,z*f,&a,&b,&i);return 1-ss(w-s,w+s,a*(1+.4f*(i-.5f)));} /* tompok */
 case 3:{float v=ns(x*f+p[3],y*f,z*f)*.7f+ns(x*f*2.1f,y*f*2.1f+p[3],z*f*2.1f)*.3f;return ss(1-w-s,1-w+s,v);} /* tampalan */
 case 4:return ss(f,w,y); /* gradien y */
 case 5:{float yy=y*f,r=floorf(yy);float a=atan2f(x,z)*p[1]/6.2832f*2+(((int)r)&1)*.5f;a-=floorf(a)+.5f;yy-=r;float d=sqrtf(a*a*1.6f+(yy-.95f)*(yy-.95f));return ss(.72f,.98f,d)*.9f;} /* sisik */
 case 6:{float a=.5f+.5f*sinf(x*f*6.2832f),b=.5f+.5f*sinf(y*f*6.2832f);return .5f*ss(1-w-s,1-w+s,a)+.5f*ss(1-w-s,1-w+s,b);} /* kotak-kotak */
 case 7:{float yy=y*f,r=floorf(yy),a=x*f+(((int)r)&1)*.5f;a-=floorf(a)+.5f;yy-=r+.5f;return 1-ss(w-s,w+s,sqrtf(a*a+yy*yy));} /* bintik */
 case 8:{float n=(ns(x*7+3,y*7,z*7)-.5f)*p[3];float v=.5f+.5f*sinf((x+n)*f*6.2832f);return ss(1-w-s,1-w+s,v);} /* jalur menegak */
 case 9:{float a,b,i;vor(x*f,y*f,z*f,&a,&b,&i);a*=1+.5f*(i-.5f);return ss(w*.45f,w*.45f+s,a)*(1-ss(w,w+s,a))*ss(.25f,.4f,ns(x*f*3,y*f*3,z*f*3)+.12f);} /* roset */
 case 10:{float yy=y*f,r=floorf(yy),a=x*f+(((int)r)&1)*.5f;a-=floorf(a)+.5f;yy-=r+.5f;float d=sqrtf(a*a+yy*yy),t=atan2f(yy,a);float e=w*(.68f+.32f*cosf(5*t));return (1-ss(e-s,e+s,d))*ss(w*.2f,w*.2f+s,d);} /* bunga batik */
 case 11:{float r=sqrtf(x*x+z*z*1.f);float v=.5f+.5f*sinf(atan2f(x,z)*f);return ss(1-w-s,1-w+s,v)+0*r;} /* jejari */
 case 12:{float v=1-ss(w-s,w+s,fabsf(y-f));return v;} /* satu jalur pada y=f, separuh lebar w */
 }return 0;}
static float bam(const Prim*q,float x,float y,float z){int j=(int)q->id; /* 0 biasa 1 bulu 2 rambut 3 kain 4 sisik 5 kulit pokok/kasar 6 bulu keriting 7 bulu burung */
 switch(j){case 1:return .6f*ns(x*60,y*17,z*60)+.4f*ns(x*125,y*34,z*125);
 case 2:{float a=q->type==9?x*26:atan2f(x,z+.03f);return .65f*ns(a*15,y*3.f,1)+.35f*ns(a*38,y*6,5);}
 case 3:return .75f*ns(x*7,y*11,z*7)+.05f*(sinf(x*420)*sinf(y*420));
 case 4:{float a,b,i;vor(x*24,y*24,z*24,&a,&b,&i);return ss(0,.3f,b-a)*.6f;}
 case 5:return .6f*ns(x*14,y*14,z*14)+.4f*ns(x*40,y*40,z*40);
 case 6:{float a,b,i;vor(x*13,y*13,z*13,&a,&b,&i);return 1.5f*(1-a*a);}
 case 7:{float yy=y*17,r=floorf(yy);float a=atan2f(x,z)*3.2f+(((int)r)&1)*.5f;a-=floorf(a)+.5f;yy-=r;return .55f*ss(1.f,.55f,sqrtf(a*a*1.6f+(yy-.95f)*(yy-.95f)))+.3f*ns(x*60,y*14,z*60);}
 }return 0;}
static float KL[3],SX[3],SY[3];static float *SM;static int SN=320;static float SW=3.4f,SCX,SCY;
static void unit(float*a){float l=1/sqrtf(a[0]*a[0]+a[1]*a[1]+a[2]*a[2]);a[0]*=l;a[1]*=l;a[2]*=l;}
static void petabayang(const Prim*P,int n){Prim*Q=malloc(sizeof(Prim)*n);memcpy(Q,P,sizeof(Prim)*n);float M[9]={SX[0],SX[1],SX[2],SY[0],SY[1],SY[2],KL[0],KL[1],KL[2]};
 for(int i=0;i<n;i++){float*t=Q[i].t,o[3];for(int j=0;j<3;j++)o[j]=M[j*3]*t[0]+M[j*3+1]*t[1]+M[j*3+2]*t[2];memcpy(t,o,12);float R[9];for(int a=0;a<3;a++)for(int b=0;b<3;b++)R[a*3+b]=P[i].R[a*3]*M[b*3]+P[i].R[a*3+1]*M[b*3+1]+P[i].R[a*3+2]*M[b*3+2];memcpy(Q[i].R,R,36);}
 float px=SW/SN;short L[MAXP];for(int ty=0;ty<SN;ty+=16)for(int tx=0;tx<SN;tx+=16){float x0=SCX+(tx-SN/2)*px,y0=SCY+(ty-SN/2)*px,za,zb;int c=bina(Q,n,x0,y0,x0+16*px,y0+16*px,0,L,&za,&zb);
  for(int y=ty;y<ty+16;y++)for(int x=tx;x<tx+16;x+=8){v8 r=S(-9.f);if(c&&za>-1e8){v8 X=x0+((v8){0,1,2,3,4,5,6,7}+(float)(x-tx)+.5f)*px,Y=S(y0+(y-ty+.5f)*px);i8 h;v8 z=kejar(Q,L,c,X,Y,za,zb,&h);r=sel(h,z,r);}memcpy(SM+y*SN+x,&r,32);}}
 free(Q);}
static float teduh(float x,float y,float z,float nl){float a=(x*SX[0]+y*SX[1]+z*SX[2]-SCX)/SW*SN+SN/2-.5f,b=(x*SY[0]+y*SY[1]+z*SY[2]-SCY)/SW*SN+SN/2-.5f,d=x*KL[0]+y*KL[1]+z*KL[2]+.014f+.03f*(1-nl);float s=0,w=0;
 for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){float u=a+i*1.3f,v=b+j*1.3f;int X=floorf(u),Y=floorf(v);if(X<0||Y<0||X>SN-2||Y>SN-2){s+=1;w+=1;continue;}float f=u-X,g=v-Y;float*q=SM+Y*SN+X;float t=((q[0]>d?0:1)*(1-f)+(q[1]>d?0:1)*f)*(1-g)+((q[SN]>d?0:1)*(1-f)+(q[SN+1]>d?0:1)*f)*g;float k=1.f/(1+.25f*(i*i+j*j));s+=t*k;w+=k;}return s/w;}
static inline float lin(float c){return c<=.04045f?c/12.92f:powf((c+.055f)/1.055f,2.4f);}
static inline float srg(float c){c=c<0?0:c;c=c<=.0031308f?c*12.92f:1.055f*powf(c,1/2.4f)-.055f;return c>1?1:c;}
/* lorek 8 sampel */
static void lorek(const Prim*P,const short*L,int n,const short*La,int na,v8 X,v8 Y,float za,float zb,float out[8][4],int gid[8]){
 i8 hit;v8 Z=kejar(P,L,n,X,Y,za,zb,&hit);int hm=_mm256_movemask_ps((__m256)hit);for(int i=0;i<8;i++){out[i][0]=out[i][1]=out[i][2]=out[i][3]=0;gid[i]=-1;}if(!hm)return;
 const float e=.0022f;v8 a=peta(P,L,n,X+e,Y-e,Z-e),b=peta(P,L,n,X-e,Y-e,Z+e),c=peta(P,L,n,X-e,Y+e,Z-e),d=peta(P,L,n,X+e,Y+e,Z+e);v8 nx=a-b-c+d,ny=-a-b+c+d,nz=-a+b-c+d;v8 l=1.f/(vsqrt(nx*nx+ny*ny+nz*nz)+1e-9f);nx*=l;ny*=l;nz*=l;nz=vmax(nz,S(-.2f));
 v8 oc=S(0);float w=1;for(int i=1;i<=4;i++){float h=.008f+.034f*i;v8 q=peta(P,La,na,X+nx*h,Y+ny*h,Z+nz*h);oc+=vmax(h-q,S(0))*w/h*.42f;w*=.72f;}v8 ao=clampv(1.f-oc*.75f,.12f,1);
 v8 D[MAXP];v8 gd[MAXG];int ng=0;float gr[MAXG];int gi[MAXP];for(int i=0;i<n;i++){const Prim*q=P+L[i];D[i]=sdp(q,X,Y,Z);if(!ng||gr[ng-1]!=q->group){gr[ng]=q->group;gd[ng++]=S(1e3f);}gi[i]=ng-1;if(q->op<.5f)gd[ng-1]=smin(gd[ng-1],D[i],q->k);else if(q->op<1.5f)gd[ng-1]=smax(gd[ng-1],-D[i],q->k);}
 for(int s=0;s<8;s++)if(hm>>s&1){int g=0;for(int i=1;i<ng;i++)if(gd[i][s]<gd[g][s])g=i;gid[s]=(int)gr[g];
  float mn=1e9;int dom=-1;for(int i=0;i<n;i++)if(gi[i]==g&&P[L[i]].op<.5f&&D[i][s]<mn){mn=D[i][s];dom=i;}if(dom<0)continue;
  float C[3]={0},W=0,sp=0,gl=0,fu=0,sss=0,em=0;const Prim*pd=P+L[dom];
  for(int i=0;i<n;i++)if(gi[i]==g){const Prim*q=P+L[i];if(q->op>.5f)continue;float kk=q->k*.22f+.0015f;float t=(D[i][s]-mn)/kk;if(t>5)continue;float u=expf(-t);float m=0;if(q->pat>.5f){float x=X[s]-q->t[0],y=Y[s]-q->t[1],z=Z[s]-q->t[2];const float*R=q->R;m=corak(q,R[0]*x+R[1]*y+R[2]*z,R[3]*x+R[4]*y+R[5]*z,R[6]*x+R[7]*y+R[8]*z);}
   for(int j=0;j<3;j++)C[j]+=u*(q->c1[j]*(1-m)+q->c2[j]*m);sp+=u*q->spec;gl+=u*q->gloss;fu+=u*q->fur;sss+=u*q->sss;em+=u*q->emis;W+=u;}
  for(int j=0;j<3;j++)C[j]/=W;sp/=W;gl/=W;fu/=W;sss/=W;em/=W;
  for(int i=0;i<n;i++)if(gi[i]==g){const Prim*q=P+L[i];if(q->op<1.5f)continue;float t=ss(q->k,-q->k,D[i][s])*(q->pp[0]>0?q->pp[0]:1);if(t<=0)continue;float x=X[s]-q->t[0],y=Y[s]-q->t[1],z=Z[s]-q->t[2];const float*R=q->R;float lx=R[0]*x+R[1]*y+R[2]*z,ly=R[3]*x+R[4]*y+R[5]*z,lz=R[6]*x+R[7]*y+R[8]*z;
    float cc[3]={q->c1[0],q->c1[1],q->c1[2]};
    if(q->pat==20){ /* iris: cerah di bawah, gelap di tepi, urat halus */
     float rr=sqrtf(lx*lx+ly*ly)/q->p[0];float br=.75f+.75f*ss(.6f,-.9f,ly/q->p[0]);float ur=.85f+.3f*ns(atan2f(ly,lx)*7,rr*2,0);float tp=1-.75f*ss(.74f,1.f,rr);for(int j=0;j<3;j++)cc[j]=(q->c1[j]+(q->c2[j]-q->c1[j])*ss(.9f,.1f,rr)*ss(.5f,-.8f,ly/q->p[0]))*br*ur*tp;}
    if(q->emis>0)em=em*(1-t)+q->emis*t;if(q->spec>=0)sp=sp*(1-t)+q->spec*t;for(int j=0;j<3;j++)C[j]+=(cc[j]-C[j])*t;if(q->fur<0)fu*=1-t;}
  float N[3]={nx[s],ny[s],nz[s]};{ /* permukaan halus */
   const Prim*q=pd;const float*R=q->R;float x=X[s]-q->t[0],y=Y[s]-q->t[1],z=Z[s]-q->t[2];float lx=R[0]*x+R[1]*y+R[2]*z+q->po[0],ly=R[3]*x+R[4]*y+R[5]*z+q->po[1],lz=R[6]*x+R[7]*y+R[8]*z+q->po[2];
   if(fu>.001f&&q->id>.5f){float h=.0025f,b0=bam(q,lx,ly,lz),gx=bam(q,lx+h,ly,lz)-b0,gy=bam(q,lx,ly+h,lz)-b0,gz=bam(q,lx,ly,lz+h)-b0;float A=fu/h*.01f;float G[3];for(int j=0;j<3;j++)G[j]=(R[j]*gx+R[3+j]*gy+R[6+j]*gz)*A;float dn=G[0]*N[0]+G[1]*N[1]+G[2]*N[2];float gl2=0;for(int j=0;j<3;j++){G[j]-=dn*N[j];gl2+=G[j]*G[j];}float cap=gl2>.36f?.6f/sqrtf(gl2):1;for(int j=0;j<3;j++)N[j]-=G[j]*cap;unit(N);
    if(q->id!=3){float v=1+(b0-.5f)*fminf(.5f,fu*.55f);for(int j=0;j<3;j++)C[j]*=v;}}}
  float nl=N[0]*KL[0]+N[1]*KL[1]+N[2]*KL[2];float sh=teduh(X[s],Y[s],Z[s],fmaxf(nl,0));float wr=.12f+.38f*sss;float df=fmaxf((nl+wr)/(1+wr),0);float sw=sh*(1-.25f*sss)+.25f*sss;float A=ao[s];
  float up=N[1]*.5f+.5f;float fr=powf(1-fmaxf(N[2],0),3.2f);
  float H[3]={KL[0],KL[1],KL[2]+1};unit(H);float nh=fmaxf(N[0]*H[0]+N[1]*H[1]+N[2]*H[2],0);float sc=sp*powf(nh,gl)*(nl>0?sh:0);
  static const float F2[3]={-.72f,.25f,.64f};float f2=fmaxf(N[0]*F2[0]+N[1]*F2[1]+N[2]*F2[2],0);float rm=fmaxf(N[0]*-.8f+N[1]*.45f-N[2]*.05f,0)*fr+fmaxf(N[0]*.85f+N[1]*.35f,0)*fr*.8f;
  static const float K[3]={2.05f,1.95f,1.8f},F[3]={.34f,.40f,.52f},UP[3]={.74f,.80f,.90f},DN[3]={.50f,.43f,.38f};
  float term=sss*ss(-.35f,.15f,nl)*ss(.6f,.1f,nl);
  for(int j=0;j<3;j++){float al=C[j];float mult=powf(fmaxf(al,.001f),.35f);float aoj=A+(1-A)*mult*A*.8f; float L0=K[j]*df*sw*(.45f+.55f*A)/1.45f+(DN[j]+(UP[j]-DN[j])*up)*.62f*aoj+F[j]*f2*aoj;
   float v=al*L0+sc*(j==0?1.f:j==1?.97f:.92f)+rm*(.28f+.5f*al)*A*.9f+(j==0?.10f:j==1?.012f:0)*term;v=v*(1-em)+al*1.6f*em; v=v*(1+v*.10f)/(1+v*.42f); out[s][j]=srg(v*1.12f);}
  out[s][3]=1;}}
/* gambar w x h, skala piksel seunit, asal px */
void lukis(const float*data,int n,int w,int h,float sk,float ox,float oy,unsigned char*rgba,int aa){const Prim*P=(const Prim*)data;
 KL[0]=.42f;KL[1]=.66f;KL[2]=.72f;unit(KL);float u[3]={0,1,0};SX[0]=u[1]*KL[2]-u[2]*KL[1];SX[1]=u[2]*KL[0]-u[0]*KL[2];SX[2]=u[0]*KL[1]-u[1]*KL[0];unit(SX);SY[0]=KL[1]*SX[2]-KL[2]*SX[1];SY[1]=KL[2]*SX[0]-KL[0]*SX[2];SY[2]=KL[0]*SX[1]-KL[1]*SX[0];
 SM=realloc(SM,SN*SN*4+64);SCX=1.05f*SX[1];SCY=1.05f*SY[1];petabayang(P,n);
 float*F=calloc(w*h*4,4);int*G=malloc(w*h*4);for(int i=0;i<w*h;i++)G[i]=-1;const int T=16;
 for(int fasa=0;fasa<(aa?2:1);fasa++){unsigned char*tanda=0;if(fasa){tanda=calloc(w*h,1);for(int y=0;y<h;y++)for(int x=0;x<w;x++){int i=y*w+x;for(int d=0;d<2;d++){int j=d?i+w:i+1;if(d?y==h-1:x==w-1)continue;float df=fabsf(F[i*4]-F[j*4])+fabsf(F[i*4+1]-F[j*4+1])+fabsf(F[i*4+2]-F[j*4+2]);if(G[i]!=G[j]||df>.14f)tanda[i]=tanda[j]=1;}}}
  for(int ty=0;ty<h;ty+=T)for(int tx=0;tx<w;tx+=T){float x0=(tx-ox)/sk,x1=(tx+T-ox)/sk,y1=(oy-ty)/sk,y0=(oy-ty-T)/sk,za,zb,zc,zd;short L[MAXP],La[MAXP];int c=bina(P,n,x0,y0,x1,y1,.004f,L,&za,&zb);if(!c||za<-1e8)continue;int ca=bina(P,n,x0,y0,x1,y1,.15f,La,&zc,&zd);
   float qx[T*T*4],qy[T*T*4];int qi[T*T*4],m=0;static const float ofs[4][2]={{-.125f,-.375f},{.375f,-.125f},{.125f,.375f},{-.375f,.125f}};
   for(int y=ty;y<ty+T&&y<h;y++)for(int x=tx;x<tx+T&&x<w;x++){int i=y*w+x;if(!fasa){qx[m]=(x+.5f-ox)/sk;qy[m]=(oy-y-.5f)/sk;qi[m++]=i;}else if(tanda[i]){F[i*4]=F[i*4+1]=F[i*4+2]=F[i*4+3]=0;for(int k=0;k<4;k++){qx[m]=(x+.5f+ofs[k][0]-ox)/sk;qy[m]=(oy-y-.5f-ofs[k][1])/sk;qi[m++]=i;}}}
   for(int i=0;i<m;i+=8){v8 X,Y;for(int k=0;k<8;k++){int j=i+k<m?i+k:m-1;X[k]=qx[j];Y[k]=qy[j];}float o[8][4];int g[8];lorek(P,L,c,La,ca,X,Y,za,zb,o,g);for(int k=0;k<8&&i+k<m;k++){int j=qi[i+k];if(!fasa){memcpy(F+j*4,o[k],16);G[j]=g[k];}else for(int q=0;q<4;q++)F[j*4+q]+=o[k][q]*.25f;}}}
  free(tanda);}
 for(int i=0;i<w*h;i++){float a=F[i*4+3];for(int j=0;j<3;j++)rgba[i*4+j]=a>0?(unsigned char)(fminf(F[i*4+j]/a,1)*255+.5f):0;rgba[i*4+3]=(unsigned char)(a*255+.5f);}free(F);free(G);}

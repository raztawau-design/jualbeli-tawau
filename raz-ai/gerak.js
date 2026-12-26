/* Raz Ai: Gerakkan gambar. Gambar biasa dihidupkan terus dalam telefon dengan WebGL: badan bernafas dan bergoyang,
   mata berkelip, mulut bergerak bila ada dialog, dan latar bergerak berasingan. Tiada gambar dihantar ke mana-mana. */
window.GERAK=(()=>{'use strict';
const VS='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D tx,mk;uniform float asp,zm,dz,br,sw,bob,lean,trem;uniform vec2 cam;uniform vec2 kaki;
uniform vec4 eA[3],eB[3],mu[3],hd[3];uniform vec4 st[3];/* st: kelip, mulut, senget kepala, sudut muka */
vec2 pus(vec2 d,float a){float c=cos(a),s=sin(a);return vec2(c*d.x+s*d.y,-s*d.x+c*d.y);}
vec3 kelopak(vec3 c,vec2 q,vec4 e,float a,float b){if(e.z<.001||b<.02)return c;vec2 d=pus((q-e.xy)*vec2(asp,1.),a);vec2 n=d/vec2(e.z*asp,e.w);float el=length(n*vec2(1.,.9));if(el>1.25)return c;
 float yL=mix(-1.15,.55,b)+n.x*n.x*.35*(1.-b)-n.x*n.x*.18*b;float dal=1.-smoothstep(n.y<0.?.74:.98,1.16,el);
 vec2 s=pus(vec2(d.x*.8,e.w*1.5),-a)/vec2(asp,1.)+e.xy;vec3 kulit=texture2D(tx,s).rgb;vec2 s2=pus(vec2(d.x*.5,-e.w*1.75),-a)/vec2(asp,1.)+e.xy;vec3 k2=texture2D(tx,s2).rgb;float t1=dot(kulit,vec3(.333)),t2=dot(k2,vec3(.333));kulit=mix(kulit,k2,.35*smoothstep(.45,.8,t2/max(t1,.01)));kulit*=mix(.86,1.,smoothstep(.4,.9,t2/max(t1,.01)));kulit*=1.-.10*smoothstep(-1.,yL,n.y);
 float atas=1.-smoothstep(yL-.06,yL+.06,n.y);c=mix(c,kulit,atas*dal);float g=exp(-pow((n.y-yL)/.10,2.))*dal*smoothstep(1.05,.75,abs(n.x));return mix(c,kulit*.28,g*.8);}
void main(){vec2 u=(v-.5)/zm+.5;float M=texture2D(mk,clamp(u,0.,1.)).r;
 /* kamera: orang di depan bergerak lebih daripada latar */
 u=(u-.5)/(1.+dz*(M-.5))+.5;u-=cam*(.35+.9*M);
 float h=clamp((kaki.y-u.y)/max(kaki.y,.2),0.,1.2);
 u.x-=M*(sw*pow(h,1.4)+lean*h+trem)/asp;u.y-=M*bob;
 u.y+=M*br*h*(1.-.35*h);u.x+=M*(u.x-kaki.x)*br*.9*smoothstep(.25,.6,h)*(1.-smoothstep(.75,1.05,h));
 for(int i=0;i<3;i++){if(hd[i].z<.001)continue;vec2 d=(u-hd[i].xy)*vec2(asp,1.);float w=1.-smoothstep(hd[i].z*.95,hd[i].z*2.1,length(d*vec2(1.,.85)));vec2 lh=vec2(d.x,d.y-hd[i].z*1.15);vec2 r=pus(lh,st[i].z*w);u+=(r-lh)/vec2(asp,1.);}
 float buka[3];float gb=0.;vec3 dlm=vec3(0.);
 for(int i=0;i<3;i++){if(mu[i].z<.001||st[i].y<.02)continue;float a=st[i].w;vec2 d=pus((u-mu[i].xy)*vec2(asp,1.),a);float R=mu[i].z*asp,B=st[i].y*R*.62;
  float bw=1.-smoothstep(R*1.2,R*2.6,max(d.y,0.));
  float tepi=sqrt(max(0.,1.-pow(d.x/(R*.92),2.)));float lb=tepi;float a0=-B*.18*tepi,b0=B*.82*tepi;
  float dalam=step(.001,tepi)*smoothstep(a0-.0025,a0+.0015,d.y)*(1.-smoothstep(b0-.0015,b0+.0025,d.y));
  if(dalam>0.){float yy=(d.y-a0)/max(b0-a0,.0005);vec3 k=mix(vec3(.17,.03,.04),vec3(.62,.2,.2),smoothstep(.55,.95,yy)*(1.-smoothstep(.3,.95,abs(d.x)/R)));k=mix(vec3(.93,.9,.87),k,smoothstep(.12,.2,yy+abs(d.x)/R*.12)*1.0);dlm=mix(dlm,k,dalam);gb=max(gb,dalam*smoothstep(.08,.24,st[i].y));}
  float sy=d.y>0.?min(d.y,B*.82*lb)*bw:max(d.y,-B*.18*lb)*(1.-smoothstep(R*.3,R*1.1,-d.y));
  vec2 g=pus(vec2(0.,sy*step(abs(d.x),R*2.)),-a);u-=g/vec2(asp,1.);}
 vec3 c=texture2D(tx,clamp(u,.001,.999)).rgb;
 for(int i=0;i<3;i++){c=kelopak(c,u,eA[i],st[i].w,st[i].x);c=kelopak(c,u,eB[i],st[i].w,st[i].x);}
 c=mix(c,dlm,gb);gl_FragColor=vec4(c,1.);}`;
let cv,gl,pr,U={},rosak=0;const SIM=new Map;
function mula(){if(gl||rosak)return gl;try{cv=document.createElement('canvas');gl=cv.getContext('webgl',{preserveDrawingBuffer:true,antialias:false,alpha:false});if(!gl)throw Error('webgl');
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;SIM.clear()});
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
 pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'p');const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 U={};for(const n of['tx','mk','asp','zm','dz','br','sw','bob','lean','trem','cam','kaki','eA','eB','mu','hd','st'])U[n]=gl.getUniformLocation(pr,n);gl.uniform1i(U.tx,0);gl.uniform1i(U.mk,1)}catch(e){console.warn('gerak',e);rosak=1;gl=null}return gl}
/* agak bahagian orang: warna yang berbeza daripada tepi gambar, dekat tengah, dan di bawah muka */
function topeng(c,F){const w=48,h=Math.round(48*c.height/c.width),t=document.createElement('canvas');t.width=w;t.height=h;const x=t.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0,w,h);const d=x.getImageData(0,0,w,h).data,T=[];
 for(let y=0;y<h*.8;y+=2)for(const q of[0,2,w-3,w-1])T.push([q,y]);for(let q=0;q<w;q+=2)for(const y of[0,2])T.push([q,y]);
 let m=new Float32Array(w*h);for(let y=0;y<h;y++)for(let q=0;q<w;q++){const i=(y*w+q)*4;let mn=1e9;for(const[a,b]of T){const j=(b*w+a)*4,e=Math.abs(d[i]-d[j])+Math.abs(d[i+1]-d[j+1])+Math.abs(d[i+2]-d[j+2])+Math.abs(y-b)/h*70;if(e<mn)mn=e}
  const X=q/w,Y=y/h,fg=Math.min(1,Math.max(0,(mn-18)/70));let P=Math.exp(-(((X-.5)/.3)**2))*Math.min(1,Math.max(0,(Y-.08)/.25)),k=P*(.35+.65*fg);
  if(F.length){k*=.45;for(const f of F){const r=f.h[2]*1.25*c.height/c.width,dy=Y-f.h[1],bd=dy<0?r:r*(1+Math.min(1.3,dy/f.h[2]*.45));let z=Math.max(0,1-Math.max(0,Math.abs(X-f.h[0])/bd-.75)*2.2);z*=dy<0?Math.max(0,1-Math.max(0,-dy/(f.h[2]*1.5)-.75)*3):1;k=Math.max(k,z*(.72+.28*fg))}}m[y*w+q]=k}
 for(let n=0;n<3;n++){const o=new Float32Array(w*h);for(let y=0;y<h;y++)for(let q=0;q<w;q++){let s=0,g=0;for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const Y=y+a,X=q+b;if(Y<0||X<0||Y>=h||X>=w)continue;s+=m[Y*w+X];g++}o[y*w+q]=s/g}m=o}
 let sx=0,sm=0;for(let y=h>>1;y<h;y++)for(let q=0;q<w;q++){sx+=q/w*m[y*w+q];sm+=m[y*w+q]}const im=x.createImageData(w,h);for(let i=0;i<w*h;i++){im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=Math.min(255,m[i]*265);im.data[i*4+3]=255}x.putImageData(im,0,0);return{t,k:[sm?sx/sm:.5,1.02]}}
/* kedudukan muka disimpan ikut gambar asal; tukar ke kanvas yang dipotong */
function muka(c,mk){if(!mk?.f?.length)return[];const k=Math.max(c.width/mk.w,c.height/mk.h),X=x=>(x*mk.w*k+(c.width-mk.w*k)/2)/c.width,Y=y=>(y*mk.h*k+(c.height-mk.h*k)/2)/c.height,W=r=>r*mk.w*k/c.width,H=r=>r*mk.h*k/c.height;
 return mk.f.slice(0,3).map(f=>({a:[X(f.a[0]),Y(f.a[1]),W(f.a[2]),H(f.a[3])],b:[X(f.b[0]),Y(f.b[1]),W(f.b[2]),H(f.b[3])],m:[X(f.m[0]),Y(f.m[1]),W(f.m[2]),0],h:[X(f.h[0]),Y(f.h[1]),H(f.h[2]),0],s:f.s||0}))}
function tekstur(c,n){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,t);for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,c);return t}
function ambil(c,mk){let e=SIM.get(c);if(e&&e.mk===mk){SIM.delete(c);SIM.set(c,e);return e}if(e){gl.deleteTexture(e.a);gl.deleteTexture(e.b)}const F=muka(c,mk),T=topeng(c,F);e={mk,F,k:T.k,a:tekstur(c,0),b:tekstur(T.t,1)};SIM.set(c,e);while(SIM.size>4){const[k,o]=SIM.entries().next().value;gl.deleteTexture(o.a);gl.deleteTexture(o.b);SIM.delete(k)}return e}
const AKSI=[['jalan',/(?<!\p{L})(berjalan|melangkah|berlari|lari|kejar|mengejar|walk|run|menuju|pergi ke)/iu],['getar',/(?<!\p{L})(takut|menggigil|sejuk|seram|gempa|terkejut|scared)/iu],['gelak',/(?<!\p{L})(ketawa|gelak|melompat|menari|gembira|bersorak|laugh|dance)/iu],['sedih',/(?<!\p{L})(sedih|menangis|sebak|termenung|tidur|sad|cry)/iu]];
const aksi=t=>(AKSI.find(a=>a[1].test(t||''))||['biasa'])[0];
const kelip=(u,i)=>{let b=0;for(const T of[3.1,5.3]){const x=(u+i*1.37+.9)%T;if(x<.24)b=Math.max(b,Math.sin(x/.24*Math.PI))}return Math.min(1,b*1.25)};
const cakap=u=>{const a=Math.sin(u*17.3)*.5+Math.sin(u*11.1+1)*.35+Math.sin(u*5.7)*.35;return Math.max(0,Math.min(1,.32+a*.6))};
/* lukis satu bingkai ke kanvas c; pulangkan false jika telefon tidak menyokong */
function lukis(c,W,H,g,s,u){if(!mula())return false;try{const e=ambil(g,s.mk),L=s.gk==='2'?.5:1,f=Math.min(1,Math.max(0,u/s.sec)),k=s.ak||aksi(s.say),m=s.move;
 if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}gl.viewport(0,0,W,H);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,e.a);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,e.b);
 const S=Math.sin,o={sw:S(u*1.5)*.017,bob:S(u*2.1)*.003,br:S(u*2.4)*.013,lean:S(u*.7)*.008,trem:0};
 if(k==='jalan'){o.bob=-Math.abs(S(u*5.6))*.014+.007;o.sw=S(u*5.6)*.014;o.lean=.012*S(u*2.8)}if(k==='getar'){o.trem=S(u*47)*.0022+S(u*61)*.0014;o.sw*=.5}if(k==='gelak'){o.bob=-Math.abs(S(u*7.5))*.011+.005;o.br=S(u*15)*.007;o.sw=S(u*3.7)*.02}if(k==='sedih'){o.sw*=.6;o.br=S(u*1.7)*.015}
 let z=1.12,cx=S(u*.55)*.006,cy=S(u*.8)*.004,dz=.04;if(m==='zoom_in'){z+=.10*f;dz=.02+.09*f}else if(m==='zoom_out'){z+=.10*(1-f);dz=.11-.09*f}else if(m==='rise'){z=1.16;cy+=(.5-f)*.045}else{z=1.15;cx+=(m==='pan_right'?1:-1)*(f-.5)*.05;dz=.06}
 gl.uniform1f(U.asp,W/H);gl.uniform1f(U.zm,z);gl.uniform1f(U.dz,dz);for(const q in o)gl.uniform1f(U[q],o[q]*L);gl.uniform2f(U.cam,cx,cy);gl.uniform2f(U.kaki,e.k[0],e.k[1]);
 const A=new Float32Array(12),B=new Float32Array(12),M=new Float32Array(12),D=new Float32Array(12),T=new Float32Array(12),dg=s.ck!==0&&(s.ck||/["“][^"”]{2,}["”]/.test(s.say||''));
 e.F.forEach((q,i)=>{A.set(q.a,i*4);B.set(q.b,i*4);M.set(q.m,i*4);D.set(q.h,i*4);const n=(k==='sedih'?.5:1)*L;T.set([kelip(u,i),dg&&i===0&&u<s.sec-.35?cakap(u):0,(S(u*1.1+i*2)*.035+S(u*2.3+i)*.016+(dg&&!i?S(u*5.1)*.014:0))*n,q.s],i*4)});
 gl.uniform4fv(U.eA,A);gl.uniform4fv(U.eB,B);gl.uniform4fv(U.mu,M);gl.uniform4fv(U.hd,D);gl.uniform4fv(U.st,T);gl.drawArrays(gl.TRIANGLES,0,3);c.drawImage(cv,0,0,W,H);return true}catch(x){console.warn('gerak',x);return false}}
/* ---- cari muka: MediaPipe Face Landmarker (Google, sumber terbuka), berjalan dalam telefon ---- */
const CDN='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14',MODEL='https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';let P=null;
const masa=(p,ms)=>Promise.race([p,new Promise((_,j)=>setTimeout(()=>j(Error('lambat')),ms))]);
const pencari=()=>P||=masa((async()=>{const V=await import(CDN+'/vision_bundle.mjs'),F=await V.FilesetResolver.forVisionTasks(CDN+'/wasm');return V.FaceLandmarker.createFromOptions(F,{baseOptions:{modelAssetPath:MODEL,delegate:'CPU'},runningMode:'IMAGE',numFaces:3,minFaceDetectionConfidence:.35,minFacePresenceConfidence:.35})})(),45000).catch(e=>{P=null;throw e});
function baca(L,w,h){/* L dalam pecahan gambar penuh */const p=i=>L[i],kot=I=>{const X=I.map(i=>p(i).x),Y=I.map(i=>p(i).y),a=Math.min(...X),b=Math.max(...X),c=Math.min(...Y),d=Math.max(...Y);return[(a+b)/2,(c+d)/2,(b-a)/2,(d-c)/2]},EA=[33,133,159,145,158,153,160,144],EB=[362,263,386,374,385,380,387,373],s=Math.atan2((p(263).y-p(33).y)*h,(p(263).x-p(33).x)*w),mata=I=>{const e=kot(I);return[e[0],e[1],e[2]*1.22,Math.max(e[3]*1.45,e[2]*.5*w/h)]},m=[(p(61).x+p(291).x)/2,(p(13).y+p(14).y)/2,Math.hypot((p(291).x-p(61).x)*w,(p(291).y-p(61).y)*h)/2/w],k=kot([10,152,234,454]);return{a:mata(EA),b:mata(EB),m,h:[k[0],k[1],k[3]*1.12],s}}
async function cari(blob){const u=URL.createObjectURL(blob);try{const i=await new Promise((r,j)=>{const x=new Image;x.onload=()=>r(x);x.onerror=j;x.src=u}),w=i.naturalWidth,h=i.naturalHeight,D=await pencari();
 const cuba=(x,y,q,t)=>{const c=document.createElement('canvas'),k=Math.min(1,960/Math.max(q,t))*Math.max(1,640/Math.max(q,t));c.width=q*k;c.height=t*k;c.getContext('2d').drawImage(i,x,y,q,t,0,0,c.width,c.height);const r=D.detect(c).faceLandmarks||[];c.width=0;return r.map(L=>baca(L.map(p=>({x:(x+p.x*q)/w,y:(y+p.y*t)/h})),w,h))};
 let F=cuba(0,0,w,h);if(!F.length)for(const[a,b,q]of[[.15,0,.7],[0,0,.6],[.4,0,.6],[.2,.2,.6]]){const t=Math.min(h*.65,w*q*1.1);F=cuba(w*a,h*b,w*q,Math.min(t,h*(1-b)));if(F.length)break}
 F=F.filter(f=>f.h[2]>.03).sort((a,b)=>b.h[2]-a.h[2]).slice(0,3);const bl=v=>Array.isArray(v)?v.map(bl):+(+v).toFixed(4);return{w,h,f:F.map(f=>({a:bl(f.a),b:bl(f.b),m:bl(f.m),h:bl(f.h),s:bl(f.s)}))}}finally{URL.revokeObjectURL(u)}}
return{lukis,cari,topeng,muka,aksi}})();

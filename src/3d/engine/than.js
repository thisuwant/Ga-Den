// Tượng giải phẫu: một lớp da duy nhất, đường cơ khắc bằng ảnh nướng sẵn. Cơ đang tập tô màu theo mã cơ
import {BufferGeometry,BufferAttribute,MeshStandardMaterial,MeshBasicMaterial,ShaderMaterial,SkinnedMesh,Mesh,Skeleton,Bone,Matrix4,Vector2,Vector3,Color,Vector4,DataTexture,RGBAFormat,FloatType,Texture,LinearFilter,LinearMipmapLinearFilter,Group,NearestFilter,MeshDepthMaterial,RGBADepthPacking,WebGLRenderTarget,Scene,OrthographicCamera,PlaneGeometry,BackSide,FrontSide,Quaternion} from 'three';
import {chuanbi,GLSL} from './da.js';
const b64=s=>{const t=atob(s),n=t.length,u=new Uint8Array(n);for(let i=0;i<n;i++)u[i]=t.charCodeAt(i);return u};
const goi=o=>{const u=b64(o.b).buffer,r={};for(const k in o.mang){const[t,f,n]=o.mang[k];r[k]=t==='u2'?new Uint16Array(u,f,n):t==='i1'?new Int8Array(u,f,n):new Uint8Array(u,f,n)}return r};
const pos=(a,h)=>{const n=a.length,p=new Float32Array(n);for(let i=0;i<n;i++){const k=i%3;p[i]=h.lo[k]+a[i]/65535*(h.hi[k]-h.lo[k])}return p};
const octa=a=>{const n=a.length/2,o=new Float32Array(n*3);for(let i=0;i<n;i++){let x=a[i*2]/127,y=a[i*2+1]/127;const z=1-Math.abs(x)-Math.abs(y);if(z<0){const t=x;x=(1-Math.abs(y))*(x>=0?1:-1);y=(1-Math.abs(t))*(y>=0?1:-1)}const l=Math.hypot(x,y,z)||1;o[i*3]=x/l;o[i*3+1]=y/l;o[i*3+2]=z/l}return o};
const phap=(p,t)=>{const N=new Float32Array(p.length);for(let i=0;i<t.length;i+=3){const a=t[i]*3,b=t[i+1]*3,c=t[i+2]*3,ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(const k of[a,b,c]){N[k]+=x;N[k+1]+=y;N[k+2]+=z}}for(let i=0;i<N.length;i+=3){const l=Math.hypot(N[i],N[i+1],N[i+2])||1;N[i]/=l;N[i+1]/=l;N[i+2]/=l}return N};
// chia mịn Catmull-Clark: thứ tự đỉnh mới là đỉnh cũ, cạnh, mặt
function cc(Q,n){
 const m=Q.length/4,K=new Float64Array(m*4);for(let f=0;f<m;f++)for(let a=0;a<4;a++){const x=Q[f*4+a],y=Q[f*4+(a+1)%4];K[f*4+a]=x<y?x*65536+y:y*65536+x}
 const s=K.slice().sort(),U=[];for(let i=0;i<s.length;i++)if(i===0||s[i]!==s[i-1])U.push(s[i]);const ne=U.length,M=new Map();U.forEach((k,i)=>M.set(k,i));
 const ei=new Uint32Array(m*4),e0=new Uint32Array(ne),e1=new Uint32Array(ne),ef=new Int32Array(ne*2).fill(-1),ec=new Uint8Array(ne);for(let i=0;i<ne;i++){e0[i]=Math.floor(U[i]/65536);e1[i]=U[i]%65536}
 for(let i=0;i<m*4;i++){const e=ei[i]=M.get(K[i]);if(ec[e]<2)ef[e*2+ec[e]]=i>>2;ec[e]++}
 const val=new Uint16Array(n),vf=new Uint16Array(n),bv=new Uint8Array(n);for(let e=0;e<ne;e++){val[e0[e]]++;val[e1[e]]++;if(ec[e]===1){bv[e0[e]]=1;bv[e1[e]]=1}}for(let i=0;i<Q.length;i++)vf[Q[i]]++;
 const n1=n+ne+m,q=new Uint16Array(m*16);let o=0;for(let a=0;a<4;a++)for(let f=0;f<m;f++){q[o++]=Q[f*4+a];q[o++]=n+ei[f*4+a];q[o++]=n+ne+f;q[o++]=n+ei[f*4+(a+3)%4]}
 // nội suy một trường vô hướng từ lưới thô lên lưới mịn
 const F=new Float32Array(m),out=(x,y)=>{for(let f=0;f<m;f++){const j=f*4;y[n+ne+f]=F[f]=(x[Q[j]]+x[Q[j+1]]+x[Q[j+2]]+x[Q[j+3]])*.25}
  for(let v=0;v<n;v++)y[v]=bv[v]?.75*x[v]:(val[v]-3)/val[v]*x[v];
  for(let f=0;f<m;f++)for(let a=0;a<4;a++){const v=Q[f*4+a];if(!bv[v])y[v]+=F[f]/(val[v]*vf[v])}
  for(let e=0;e<ne;e++){const a=e0[e],b=e1[e],mid=(x[a]+x[b])*.5;if(ec[e]===1){y[n+e]=mid;y[a]+=.125*x[b];y[b]+=.125*x[a]}else{y[n+e]=.5*mid+.25*(F[ef[e*2]]+F[ef[e*2+1]])}if(!bv[a])y[a]+=2/(val[a]*val[a])*mid;if(!bv[b])y[b]+=2/(val[b]*val[b])*mid}return y};
 return{n1,q,out,e0,e1,ne}}
const tamgiac=q=>{const t=new Uint16Array(q.length/4*6);for(let i=0,o=0;i<q.length;i+=4){t[o++]=q[i];t[o++]=q[i+1];t[o++]=q[i+2];t[o++]=q[i];t[o++]=q[i+2];t[o++]=q[i+3]}return t};
export let N0,A0,XG=[],CHA=[],J0={},IX={};
// các điểm rìa đế giày ở tư thế nghỉ, để biết giày chạm sàn: [thuộc xương ngón?, vị trí]
let DG=null;export const degiay=()=>{if(DG)return DG;const H=N0.H.giay,n=A0.giay_p.length/3,v=[];DG={L:[],R:[]};for(let i=0;i<n;i++){const p=[0,1,2].map(k=>H.lo[k]+A0.giay_p[i*3+k]/65535*(H.hi[k]-H.lo[k]));if(p[1]>.05)continue;let w=0;for(let k=0;k<4;k++)if(/^toe/.test(XG[A0.giay_si[i*4+k]]))w+=A0.giay_sw[i*4+k]/255;v.push([w>.5?1:0,p])}
 for(const s of['L','R']){const u=v.filter(a=>s==='L'?a[1][0]>0:a[1][0]<0);const z0=Math.min(...u.map(a=>a[1][2])),z1=Math.max(...u.map(a=>a[1][2]));for(let i=0;i<9;i++){const q=u.filter(a=>Math.min(8,Math.floor((a[1][2]-z0)/(z1-z0)*9))===i);if(!q.length)continue;for(const f of[a=>a[1][1],a=>a[1][1]*3+a[1][0],a=>a[1][1]*3-a[1][0],a=>a[1][1]*2+a[1][2]*(i<4?1:-1)]){const b=q.reduce((m,a)=>f(a)<f(m)?a:m);if(!DG[s].some(d=>d[1].distanceTo(new Vector3(...b[1]))<1e-4))DG[s].push([b[0],new Vector3(...b[1])])}}}return DG};
const doi=b=>b.endsWith('.L')?b.slice(0,-2)+'.R':b.endsWith('.R')?b.slice(0,-2)+'.L':b;
const C={};// dữ liệu đã dựng, dùng lại giữa các lần mở
export function docnguoi(){
 if(N0)return;N0=window.NGUOI;A0=goi(N0);XG=N0.xuong;CHA=N0.cha;XG.forEach((b,i)=>{IX[b]=i;J0[b]=new Vector3(...N0.J[b])});
 const H=N0.H,Q=A0.da_q,n=A0.da_p.length/3,m=Q.length/4,S=cc(Q,n),P=pos(A0.da_p,H.da),p=new Float32Array(S.n1*3),x=new Float32Array(n),y=new Float32Array(S.n1);
 for(let k=0;k<3;k++){for(let i=0;i<n;i++)x[i]=P[i*3+k];S.out(x,y);for(let i=0;i<S.n1;i++)p[i*3+k]=y[i]}
 const t=tamgiac(S.q),Nn=phap(p,t),dm=H.da.dmax/127;for(let i=0;i<S.n1;i++){const d=A0.da_d[i]*dm;p[i*3]+=Nn[i*3]*d;p[i*3+1]+=Nn[i*3+1]*d;p[i*3+2]+=Nn[i*3+2]*d}
 // trọng số: nội suy từng xương rồi giữ bốn số lớn nhất
 const B=XG.length,si=new Uint8Array(S.n1*4),sw=new Float32Array(S.n1*4);
 const cot=new Array(B);for(let i=0;i<n*4;i++){const w=A0.da_sw[i];if(w){const b=A0.da_si[i];(cot[b]||(cot[b]=new Float32Array(n)))[i>>2]+=w/255}}
 for(let b=0;b<B;b++){if(!cot[b])continue;S.out(cot[b],y);for(let i=0;i<S.n1;i++){const w=y[i];if(w<.004)continue;let m=i*4;for(let j=1;j<4;j++)if(sw[i*4+j]<sw[m])m=i*4+j;if(w>sw[m]){sw[m]=w;si[m]=b}}}
 for(let i=0;i<S.n1;i++){const j=i*4,s=sw[j]+sw[j+1]+sw[j+2]+sw[j+3]||1;for(let k=0;k<4;k++)sw[j+k]/=s}
 // điểm vẽ: đỉnh nằm ở chỗ nối của ảnh thì tách ra, vì mỗi bên có toạ độ ảnh riêng
 const nn=phap(p,t),uq=A0.da_uq,uv=A0.da_uv,ph=A0.da_ph,ne=S.ne,M=new Map(),vi=[],us=[],vs=[],ben=[],D=(key,v,u,w,b)=>{let i=M.get(key);if(i===undefined){i=vi.length;M.set(key,i);vi.push(v);us.push(u);vs.push(w);ben.push(b)}return i},ix=new Uint32Array(m*24);let o=0;const E42=4398046511104;
 for(let f=0;f<m;f++){const b=ph[f>>3]>>(7-(f&7))&1,g=[],e=[];let cu=0,cv=0;for(let a=0;a<4;a++){const q=uq[f*4+a],u=uv[q*2],w=uv[q*2+1];cu+=u/4;cv+=w/4;g.push(D(Q[f*4+a]*131072+q*2+b,Q[f*4+a],u,w,b))}
  for(let a=0;a<4;a++){const q=uq[f*4+a],r=uq[f*4+(a+1)%4],v=S.q[(a*m+f)*4+1],lo=Math.min(q,r),hi=Math.max(q,r);e.push(D(E42+(v-n)*134217728+lo*16384+hi*2+b,v,(uv[q*2]+uv[r*2])/2,(uv[q*2+1]+uv[r*2+1])/2,b))}
  const c=vi.length;vi.push(n+ne+f);us.push(cu);vs.push(cv);ben.push(b);for(let a=0;a<4;a++){const z=e[(a+3)%4];ix[o++]=g[a];ix[o++]=e[a];ix[o++]=c;ix[o++]=g[a];ix[o++]=c;ix[o++]=z}}
 const nv=vi.length,gp=new Float32Array(nv*3),gn=new Float32Array(nv*3),gs=new Uint8Array(nv*4),gw=new Float32Array(nv*4),gu=new Float32Array(nv*2),ga=new Uint8Array(nv);for(let i=0;i<nv;i++){const v=vi[i];for(let c=0;c<3;c++){gp[i*3+c]=p[v*3+c];gn[i*3+c]=nn[v*3+c]}for(let c=0;c<4;c++){gs[i*4+c]=si[v*4+c];gw[i*4+c]=sw[v*4+c]}gu[i*2]=us[i]/65535;gu[i*2+1]=vs[i]/65535;ga[i]=A0.da_ao[v]}
 const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(gp,3));g.setAttribute('normal',new BufferAttribute(gn,3));g.setAttribute('uv',new BufferAttribute(gu,2));g.setIndex(new BufferAttribute(ix,1));g.setAttribute('skinIndex',new BufferAttribute(gs,4));g.setAttribute('skinWeight',new BufferAttribute(gw,4));g.setAttribute('aI',new BufferAttribute(Uint16Array.from(vi),1));g.setAttribute('aPh',new BufferAttribute(Uint8Array.from(ben),1));g.setAttribute('aAo',new BufferAttribute(ga,1,true));C.da=g;C.S=S;C.n=n;
 // lưới thô để đổ bóng
 const g2=new BufferGeometry();g2.setAttribute('position',new BufferAttribute(P,3));g2.setIndex(new BufferAttribute(tamgiac(Q),1));g2.setAttribute('skinIndex',new BufferAttribute(A0.da_si,4));const w2=new Float32Array(n*4);for(let i=0;i<n*4;i++)w2[i]=A0.da_sw[i]/255;g2.setAttribute('skinWeight',new BufferAttribute(w2,4));C.bong=g2;
 {const gi=new Float32Array(n);for(let i=0;i<n*4;i++){const w=w2[i];if(w){const b=XG[A0.da_si[i]];gi[i>>2]+=w*(/^(head|neck03|wrist|finger|foot|toe)/.test(b)?1:/^neck02/.test(b)?.5:0)}}C.D=chuanbi({P,Q,si:A0.da_si,sw:w2,n,S,dfine:A0.da_d,dmax:H.da.dmax,mat:t,giu:gi})}
 {const g=new BufferGeometry(),a=pos(A0.giay_p,H.giay),w=new Float32Array(A0.giay_sw.length);for(let i=0;i<w.length;i++)w[i]=A0.giay_sw[i]/255;g.setAttribute('position',new BufferAttribute(a,3));g.setAttribute('normal',new BufferAttribute(octa(A0.giay_n),3));g.setIndex(new BufferAttribute(A0.giay_t,1));g.setAttribute('skinIndex',new BufferAttribute(A0.giay_si,4));g.setAttribute('skinWeight',new BufferAttribute(w,4));C.giay=g}
}
export function docxuong(){
 if(C.xuong)return C.xuong;const H=window.XUONG;if(!H)return null;docnguoi();const A=goi(H),P=pos(A.p,H),M=octa(A.n),n=P.length/3,nt=A.t.length/3,qua=new Int32Array(n).fill(-1);let m=n;for(let i=0;i<n;i++)if(!(A.l[i]&2))qua[i]=m++;
 const p=new Float32Array(m*3),q=new Float32Array(m*3),c=new Float32Array(m*3),si=new Uint8Array(m*4),sw=new Float32Array(m*4),t=[],k=[MAU.xuong,MAU.sun];
 const dat=(j,i,g)=>{p[j*3]=P[i*3]*g;p[j*3+1]=P[i*3+1];p[j*3+2]=P[i*3+2];q[j*3]=M[i*3]*g;q[j*3+1]=M[i*3+1];q[j*3+2]=M[i*3+2];const u=k[A.l[i]&1];c[j*3]=u.r;c[j*3+1]=u.g;c[j*3+2]=u.b;for(let a=0;a<2;a++){const b=XG[A.si[i*2+a]];si[j*4+a]=A.si[i*2+a]===250?XG.length+(g<0?1:0):IX[g<0?doi(b):b]}sw[j*4]=A.w[i]/255;sw[j*4+1]=1-A.w[i]/255};
 for(let i=0;i<n;i++){dat(i,i,1);if(qua[i]>=0)dat(qua[i],i,-1)}
 for(let f=0;f<nt;f++){const a=A.t[f*3],b=A.t[f*3+1],d=A.t[f*3+2];t.push(a,b,d);if(qua[a]>=0)t.push(qua[a],qua[d],qua[b])}
 const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(p,3));g.setAttribute('normal',new BufferAttribute(q,3));g.setAttribute('color',new BufferAttribute(c,3));g.setAttribute('skinIndex',new BufferAttribute(si,4));g.setAttribute('skinWeight',new BufferAttribute(sw,4));g.setIndex(new BufferAttribute(new Uint16Array(t),1));return C.xuong=g}
function anh(src,gan){const t=new Texture();t.generateMipmaps=false;t.minFilter=t.magFilter=gan?NearestFilter:LinearFilter;const i=new Image();t.cho=new Promise(r=>{i.onload=()=>{t.image=i;t.needsUpdate=true;r()};i.onerror=r});i.src=src;return t}
const TV={};export const anhnguoi=()=>{if(!TV.ban)for(const k in N0.anh)TV[k]=anh(N0.anh[k],k==='ban');return TV};
export const xongnguoi=()=>{docnguoi();return Promise.all(Object.values(anhnguoi()).map(t=>t.cho))};
// phần chung trong bộ đổ màu
const THO=`uniform float uTho;float fTho(vec3 p){return smoothstep(1.02,1.2,p.y)*(1.-smoothstep(1.34,1.44,p.y))*(.35+.65*smoothstep(-.06,.06,p.z))*(1.-smoothstep(.12,.21,abs(p.x)));}`;
const chen=(m,f)=>{m.onBeforeCompile=s=>{for(const k in m.userData.u)s.uniforms[k]=m.userData.u[k];f(s)};m.customProgramCacheKey=()=>m.userData.ten;return m};
const thay=(s,a,b)=>s.replace(a,a+'\n'+b);
// thay phần lấy đỉnh: lưới đã nướng đọc từ ảnh số, lưới dự phòng thì theo xương như thường
const DOC=(s,them='')=>{s.vertexShader=thay(s.vertexShader,'#include <common>',GLSL+'attribute float aI;');s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>',`vec3 gP=position,gN=vec3(normal);
#ifndef USE_SKINNING
 layda(int(aI+.5),gP,gN);
#endif
 vec3 objectNormal=gN;`);s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=gP;'+them)};
// viền: vẽ mặt sau của lưới, nới ra vài điểm ảnh theo pháp tuyến trên màn hình
const VIEN=(s,ddo)=>{s.vertexShader=thay(s.vertexShader,'#include <common>',(ddo?GLSL+'attribute float aI;':'')+THO+'uniform vec2 uVien;');s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`
#ifdef USE_SKINNING
 vec3 gN=objectNormal,transformed=position;
#else
 vec3 transformed,gN;${ddo?'layda(int(aI+.5),transformed,gN);':'transformed=position;gN=normal;'}
#endif
 transformed+=gN*fTho(position)*uTho;`);s.vertexShader=thay(s.vertexShader,'#include <project_vertex>','{vec3 v=normalize(normalMatrix*gN);gl_Position.xy+=v.xy*uVien*gl_Position.w;gl_Position.z+=.00022*gl_Position.w;}')};
// bảng màu
export const MAU={than:new Color('#8a97a5'),tron:new Color('#99a5b2'),net:new Color('#2f3b49'),chinh:new Color('#e0201b'),phu:new Color('#f59a1c'),gian:new Color('#12a5d6'),giu:new Color('#1f9d63'),nghich:new Color('#7d56c8'),xuong:new Color('#e6dabd'),sun:new Color('#8fb9cf'),kinh:new Color('#a9bccd'),vien:new Color('#16222f')};
// trên thân đặc thì hai màu này pha bớt với màu thân để cơ chính nổi nhất
const NHE=[MAU.giu.clone().lerp(MAU.than,.30),MAU.nghich.clone().lerp(MAU.than,.26)];
const QC_=new Quaternion(),QA_=new Quaternion(),QI_=new Quaternion(),PV_=new Vector3(),DV_=new Vector3(),NV_=new Vector3(),TV_=new Vector3(),EV_=new Vector3(1,1,1),MV_=new Matrix4();
const MAN='varying vec2 v;void main(){gl_Position=vec4(position.xy,0.,1.);}';
export function nguoi(){
 docnguoi();const T=anhnguoi(),G=new Group(),B=XG.length,bones=[...XG,0,0].map(()=>{const b=new Bone();b.matrixAutoUpdate=false;return b}),sk=new Skeleton(bones,bones.map(()=>new Matrix4()));sk.computeBoneTexture();sk.update=()=>{};const I=new Matrix4(),nM=N0.co.length;
 const RT=()=>{const r=new WebGLRenderTarget(4,4,{depthBuffer:false,generateMipmaps:true,minFilter:LinearMipmapLinearFilter,magFilter:LinearFilter});r.texture.anisotropy=8;return r},rN=RT(),rT=RT(),rP=RT();
 const u={uTho:{value:0},uSiet:{value:0},uG:{value:null},uGi:{value:new Vector4(0,0,1,0)},uLo:{value:new Vector3()},uCo3:{value:new Vector3(1,1,1)},uCT:{value:rT.texture},uCP:{value:rT.texture},uBan:{value:T.ban},uVt:{value:1},uThan:{value:MAU.than},uNoi:{value:rN.texture},uHai:{value:0},uVien:{value:new Vector2(.002,.002)}};
 const them=(g,m,o=0)=>{const x=new SkinnedMesh(g,m);x.bindMode='detached';x.bind(sk,I);x.frustumCulled=false;x.receiveShadow=true;x.renderOrder=o;G.add(x);return x},themn=(g,m,o=0)=>{const x=new Mesh(g,m);x.frustumCulled=false;x.receiveShadow=true;x.renderOrder=o;x.visible=false;G.add(x);return x};
 // ---- da
 const damau=(x=0)=>{const m=chen(new MeshStandardMaterial({roughness:.58,metalness:0,envMapIntensity:.9,...(x&&x<4?{transparent:x!==3,depthWrite:x===3,colorWrite:x!==3,side:x===2?BackSide:FrontSide}:{})}),s=>{
  DOC(s,'transformed+=objectNormal*fTho(position)*uTho;vAo=aAo;vPh=aPh;vA=uv;vR=position;');s.vertexShader=thay(s.vertexShader,'#include <common>',THO+'attribute float aAo,aPh;varying float vAo,vPh;varying vec2 vA;varying vec3 vR;');
  s.fragmentShader=thay(s.fragmentShader,'#include <common>',`varying float vAo,vPh;varying vec2 vA;varying vec3 vR;uniform sampler2D uCT,uCP,uNoi;uniform float uHai,uSiet,uVt;uniform vec3 uThan;vec4 tC;vec3 tN;
 float toc(vec3 p){float a=abs(atan(p.x,p.z+.004))*57.2958;float y=mix(1.662,1.655,smoothstep(0.,38.,a));y=mix(y,1.600,smoothstep(44.,68.,a));y=mix(y,1.612,smoothstep(80.,98.,a));y=mix(y,1.545,smoothstep(108.,150.,a));return p.y-y;}
 mat3 khungtt(vec3 e,vec3 N,vec2 w){vec3 a=dFdx(e),b=dFdy(e);vec2 s=dFdx(w),t=dFdy(w);vec3 p=cross(b,N),q=cross(N,a),X=p*s.x+q*t.x,Y=p*s.y+q*t.y;float d=max(dot(X,X),dot(Y,Y)),k=d==0.?0.:inversesqrt(d);return mat3(X*k,Y*k,N);}`);
  s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',x?`tC=texture2D(uCT,vA);if(uHai>.5)tC=mix(tC,texture2D(uCP,vA),step(.5,vPh));tN=texture2D(uNoi,vA).xyz;float hL=smoothstep(.66,.82,tC.a),hN=smoothstep(.16,.40,tC.a)*mix(hL,1.,uVt);${x===1||x===4?'':'if(hL<.5)discard;'}diffuseColor.rgb=mix(vec3(${[MAU.kinh.r,MAU.kinh.g,MAU.kinh.b].map(v=>v.toFixed(4)).join()}),tC.rgb*tC.rgb*mix(1.,.86+.2*uSiet,tC.a),hN);`:'tC=texture2D(uCT,vA);if(uHai>.5)tC=mix(tC,texture2D(uCP,vA),step(.5,vPh));tN=texture2D(uNoi,vA).xyz;diffuseColor.rgb=mix(tC.rgb*tC.rgb,uThan,smoothstep(.06,.26,tC.a)*(1.-smoothstep(.62,.80,tC.a))*(1.-uVt));diffuseColor.rgb*=mix(1.,.86+.2*uSiet,tC.a);float dT=toc(vR),eT=fwidth(dT)+1e-5;if(vR.y>1.53)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.026,.036,.052),smoothstep(-eT,eT,dT));');
  s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>','{vec2 d=(tN.xy*2.-1.)*1.3;normal=normalize(khungtt(-vViewPosition,normal,vA)*vec3(d*1.12,1.));}');
  s.fragmentShader=s.fragmentShader.replace('#include <aomap_fragment>','float a1=mix(.24,1.,smoothstep(.10,.90,tN.z))*mix(.72,1.,smoothstep(.1,.9,vAo));reflectedLight.indirectDiffuse*=a1;reflectedLight.directDiffuse*=mix(1.,a1,.85);reflectedLight.indirectSpecular*=a1*a1;reflectedLight.directSpecular*=a1;');
  s.fragmentShader=thay(s.fragmentShader,'#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*tC.a*(.16+.10*uSiet);');
  // nhìn xuyên: chỗ không làm việc chỉ còn viền mờ như kính, cơ đang làm việc giữ gần đặc
  if(x===1)s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','#include <opaque_fragment>\n{float f=1.-abs(dot(normalize(vNormal),normalize(vViewPosition)));gl_FragColor.a=mix(mix(.10+.52*pow(f,2.1),.46+.30*f,hN),.96,hL);}');if(x===2)s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','#include <opaque_fragment>\ngl_FragColor.a=.86;');if(x===4){s.fragmentShader=s.fragmentShader.replace('uniform float uHai','uniform sampler2D uBan;uniform float uHai');s.fragmentShader=s.fragmentShader.replace('#include <dithering_fragment>','gl_FragColor=vec4(texture2D(uBan,vA).r,vPh,1.,1.);')}});m.userData={u,ten:'tuong2'+x};return m},mda=damau();
 const daL=them(C.da,mda,2),da=themn(C.da,mda,2);
 const mv=chen(new MeshBasicMaterial({color:MAU.vien,side:BackSide,toneMapped:false}),s=>VIEN(s,1));mv.userData={u,ten:'vien1'};const viL=them(C.da,mv,1),vi=themn(C.da,mv,1);
 // bóng đổ
 const mb=new MeshStandardMaterial();mb.colorWrite=false;mb.depthWrite=false;const boL=them(C.bong,mb);boL.castShadow=true;boL.receiveShadow=false;const bo=themn(C.bong,mb);bo.castShadow=true;bo.receiveShadow=false;bo.customDepthMaterial=chen(new MeshDepthMaterial({depthPacking:RGBADepthPacking}),s=>{s.vertexShader=thay(s.vertexShader,'#include <common>',GLSL);s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 gP,gN;layda(gl_VertexID,gP,gN);vec3 transformed=gP-gN*.004;')});bo.customDepthMaterial.userData={u,ten:'bo5'};
 // ---- giày
 const mg=chen(new MeshStandardMaterial({roughness:.6}),s=>{s.vertexShader=thay(s.vertexShader,'#include <common>','varying vec3 vR;');s.vertexShader=thay(s.vertexShader,'#include <begin_vertex>','vR=position;');s.fragmentShader=thay(s.fragmentShader,'#include <common>','varying vec3 vR;');s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','float e=fwidth(vR.y)+1e-5,de=1.-smoothstep(.020-e,.020+e,vR.y),co=smoothstep(.096-e,.096+e,vR.y);diffuseColor.rgb=mix(mix(vec3(.030,.052,.088),vec3(.90),de),vec3(.56,.63,.70),co);')});
 mg.userData={u:{},ten:'giay4'};const giay=them(C.giay,mg);giay.castShadow=true;const mvg=chen(new MeshBasicMaterial({color:MAU.vien,side:BackSide,toneMapped:false}),s=>VIEN(s,0));mvg.userData={u,ten:'vien2'};const giayv=them(C.giay,mvg,1);
 // ---- nhìn xuyên: xương đặc, rồi cơ đang làm việc, rồi lớp kính
 let XU=null,xuyen=false;const dungxuyen=()=>{if(XU)return XU;const g=docxuong();if(!g)return null;const mx=new MeshStandardMaterial({vertexColors:true,roughness:.62,metalness:0,envMapIntensity:.95}),xg=them(g,mx,0);xg.receiveShadow=false;XU={xg,L:[],N:[]};for(const[x,o]of[[3,2],[2,3],[1,4]]){const m=damau(x);XU.L.push(them(C.da,m,o));XU.N.push(themn(C.da,m,o))}for(const m of[...XU.L,...XU.N])m.receiveShadow=false;for(const m of[xg,...XU.L,...XU.N])m.layers.mask=daL.layers.mask;return XU};
 // chạm vào người: vẽ đúng một điểm ảnh mang mã cơ rồi đọc lại, nên đúng cả khi da đã biến dạng theo tư thế
 let CH=null;const chon=(RD,cam,w,h,x,y,lat)=>{if(!CH){const m=damau(4),s=new Scene(),a=new SkinnedMesh(C.da,m),b=new Mesh(C.da,m);a.bindMode='detached';a.bind(sk,I);a.frustumCulled=b.frustumCulled=false;s.add(a,b);CH={s,a,b,rt:new WebGLRenderTarget(1,1),px:new Uint8Array(4)}}
  CH.a.visible=!nuongx;CH.b.visible=nuongx;CH.s.scale.x=lat?-1:1;const v=cam.view&&cam.view.enabled?[cam.view.offsetX,cam.view.offsetY]:null;cam.setViewOffset(w,h,(v?v[0]:0)+x,(v?v[1]:0)+y,1,1);cam.updateProjectionMatrix();
  const t=RD.getRenderTarget(),al=RD.getClearAlpha();RD.setClearAlpha(0);RD.setRenderTarget(CH.rt);RD.clear();RD.render(CH.s,cam);RD.readRenderTargetPixels(CH.rt,0,0,1,1,CH.px);RD.setRenderTarget(t);RD.setClearAlpha(al);if(v)cam.setViewOffset(w,h,v[0],v[1],w,h);else cam.clearViewOffset();cam.updateProjectionMatrix();
  const i=Math.round(CH.px[0]/3)-1;return CH.px[3]>9&&i>=0&&i<nM?[N0.co[i],CH.px[1]>127?1:0]:null};
 // ---- bảng mã cơ và hai lượt vẽ sẵn: ảnh hướng mặt cơ (một lần), ảnh màu (mỗi khi đổi bài)
 const bang=new DataTexture(new Float32Array(256*8),256,2,RGBAFormat,FloatType);bang.minFilter=bang.magFilter=NearestFilter;let to_=null,nuongx=false,canN=true,canM=true,hai=false;const SAU=new Set(N0.xuyen||[]);
 const q=new Mesh(new PlaneGeometry(2,2)),qs=new Scene(),qc=new OrthographicCamera(-1,1,1,-1,0,1);q.frustumCulled=false;qs.add(q);
 const mN=new ShaderMaterial({uniforms:{a:{value:T.nx},b:{value:T.ny},c:{value:T.khe}},vertexShader:MAN,fragmentShader:'uniform sampler2D a,b,c;void main(){ivec2 p=ivec2(gl_FragCoord.xy);gl_FragColor=vec4(texelFetch(a,p,0).r,texelFetch(b,p,0).r,texelFetch(c,p,0).r,1.);}',depthTest:false,depthWrite:false});
 const mM=new ShaderMaterial({uniforms:{a:{value:T.ban},t:{value:bang},ph:{value:0},than:{value:MAU.than},tron:{value:MAU.tron},net:{value:MAU.net},xs:{value:0}},vertexShader:MAN,fragmentShader:`uniform sampler2D a,t;uniform float ph,xs;uniform vec3 than,tron,net;float lv(float a){return a>.01?1.:a<-.01?.5:0.;}
 int ma(float v){return int(v*255./3.+.5)-1;}
 vec4 mau(int i){return i<0?vec4(tron,0.):texelFetch(t,ivec2(i+int(ph),0),0);}
 void main(){ivec2 p=ivec2(gl_FragCoord.xy),S=textureSize(a,0)-1;vec4 o=texelFetch(a,p,0);int i0=ma(o.r);vec3 c=vec3(0.);float W=0.,F=0.,L=0.,vien=0.;
	  // giữa bắp cơ thì cả vùng quanh điểm cùng một mã: khỏi dò đủ 49 ô
	  bool giua=true;for(int k=0;k<16;k++){ivec2 d=k<8?ivec2((k%3-1)*3,(k/3-1)*3):ivec2(((k&3)-1)*(k<12?1:2)-(k<12?0:1),(k<12?2:-1));if(k==4)d=ivec2(3,3);if(ma(texelFetch(a,clamp(p+d,ivec2(0),S),0).r)!=i0){giua=false;break;}}
	  if(giua){vec4 m=mau(i0);L=lv(m.a);c=L>.1?m.rgb:i0<0?tron:than;}else{
  for(int y=-3;y<=3;y++)for(int x=-3;x<=3;x++){int i=ma(texelFetch(a,clamp(p+ivec2(x,y),ivec2(0),S),0).r);float r2=float(x*x+y*y),w=exp(-r2/1.6);vec4 m=mau(i);float l=lv(m.a);vec3 k=l>.1?m.rgb:i<0?tron:than;c+=k*w;L+=l*w;W+=w;F+=(i==i0?1.:0.)*exp(-r2/5.);}
  c/=W;L/=W;vien=smoothstep(.93,.56,F/13.2);}
  // cơ sâu đang làm việc nằm dưới cơ khác: gạch chéo
  float day=0.;vec3 cs=vec3(0.);if(L<.7){for(int k=0;k<2;k++){int j=ma(k==0?o.g:o.b);if(j<0)continue;vec4 m=mau(j);float l=lv(m.a);if(l<.1||(l<.7&&L>.3)||l<=day||texelFetch(t,ivec2(j+int(ph),1),0).x<.5)continue;cs=m.rgb;day=l;}}
  if(day>.1){float d=abs(fract((gl_FragCoord.x+gl_FragCoord.y)/30.)-.5)*30.,k=xs>.5?1.:smoothstep(8.6,7.4,d);c=mix(c,cs,xs>.5?1.:(day>.7?.20:.12)+(day>.7?.75:.62)*k);L=max(L,xs>.5?(day>.7?.86:.5):day*(.2+.6*k));}
  c=mix(c,mix(net,c*.22,smoothstep(.3,.7,L)),vien*.92);gl_FragColor=vec4(sqrt(c),L);}`,depthTest:false,depthWrite:false});
 const pas=(RD,m,r)=>{const S=T.ban.image.width;if(r.width!==S)r.setSize(S,S);const a=RD.getRenderTarget(),tm=RD.toneMapping;q.material=m;RD.toneMapping=0;RD.setRenderTarget(r);RD.render(qs,qc);RD.setRenderTarget(a);RD.toneMapping=tm};
 const hien=()=>{const x=xuyen&&XU;da.visible=vi.visible=nuongx&&!x;bo.visible=nuongx;daL.visible=viL.visible=!nuongx&&!x;boL.castShadow=!nuongx;giay.visible=giayv.visible=!x;if(XU){XU.xg.visible=!!x;for(const m of XU.L)m.visible=!!x&&!nuongx;for(const m of XU.N)m.visible=!!x&&nuongx}};
 // Bả vai xoay lên trong mặt phẳng của chính nó, quanh ổ chảo: từ 30 độ trở lên, cứ giơ tay thêm 10 độ thì bả vai xoay khoảng 4 độ
 const bavai=(q,t,M)=>{const n0=window.XUONG.bv;for(const[k,g]of[['L',1],['R',-1]]){const c=IX['clavicle.'+k]*4,a=IX['upperarm01.'+k]*4,J=J0['upperarm01.'+k],E=J0['lowerarm01.'+k];QC_.set(q[c],q[c+1],q[c+2],q[c+3]);QA_.set(q[a],q[a+1],q[a+2],q[a+3]);PV_.copy(J).applyQuaternion(QA_);PV_.x+=t[a/4*3];PV_.y+=t[a/4*3+1];PV_.z+=t[a/4*3+2];DV_.copy(E).sub(J).normalize().applyQuaternion(QA_).applyQuaternion(QI_.copy(QC_).invert());const th=Math.acos(Math.min(1,Math.max(-1,-DV_.y)))*57.2958,f=.4*(Math.max(0,th-30)-13.7)/57.2958;NV_.set(n0[0]*g,n0[1],n0[2]).normalize();QA_.setFromAxisAngle(NV_,-g*f);QC_.multiply(QA_);TV_.copy(J).applyQuaternion(QC_).negate().add(PV_);MV_.compose(TV_,QC_,EV_);MV_.toArray(M,(B+(g>0?0:1))*16)}};
 const api={nhom:G,sk,u,nM,MAU,chon,
  // vẽ sẵn ảnh màu trước khi vẽ cảnh. rong, cao: cỡ khung theo điểm ảnh thật; day: bề dày viền
  soan(RD,rong,cao,day=1.7){u.uVien.value.set(2*day/rong,2*day/cao);if(!T.ban.image||!T.khe.image||!T.nx.image||!T.ny.image)return;if(canN){canN=false;pas(RD,mN,rN);for(const k of['nx','ny','khe'])T[k].dispose()}if(canM){canM=false;mM.uniforms.xs.value=xuyen&&XU?1:0;mM.uniforms.ph.value=0;pas(RD,mM,rT);if(hai){mM.uniforms.ph.value=nM;pas(RD,mM,rP);u.uCP.value=rP.texture}u.uHai.value=hai?1:0}},
  matanh(){canN=canM=true},
  // to: {mã cơ: mức}, hậu tố '<' chỉ bên trái, '>' chỉ bên phải; mức >= .75 là cơ chính. kieu 'nhiet': màu đậm dần theo mức 0..1
  to(ds,kieu,vt){to_=[ds,kieu,vt];const a=bang.image.data,k0=new Color();a.fill(0);hai=false;for(const k in ds){const s=k.slice(-1),m=s==='<'||s==='>'?k.slice(0,-1):k,i=N0.co.indexOf(m);if(i<0){console.warn('khong co co',m);continue}if(s==='<'||s==='>')hai=true;const v=ds[k],c=kieu==='nhiet'?k0.set('#f3d9cf').lerp(MAU.chinh,Math.min(1,v)):kieu==='gian'?MAU.gian:v>=.75?MAU.chinh:MAU.phu;for(const r of[0,1]){if(s==='<'&&r||s==='>'&&!r)continue;const j=(i+r*nM)*4;a[j]=c.r;a[j+1]=c.g;a[j+2]=c.b;a[j+3]=Math.max(.02,v);if(SAU.has(m)&&kieu!=='nhiet')a[1024+j]=1}}if(vt)for(const[k,c]of[['doi',xuyen?MAU.nghich:NHE[1]],['on',xuyen?MAU.giu:NHE[0]]])for(const q of vt[k]||[]){const s=q.slice(-1),m=s==='<'||s==='>'?q.slice(0,-1):q,i=N0.co.indexOf(m);if(i<0){console.warn('khong co co',m);continue}if(m!==q)hai=true;for(const r of[0,1]){if(s==='<'&&r||s==='>'&&!r)continue;const j=(i+r*nM)*4;if(a[j+3])continue;a[j]=c.r;a[j+1]=c.g;a[j+2]=c.b;a[j+3]=-1;if(SAU.has(m))a[1024+j]=1}}bang.needsUpdate=true;canM=true;hien()},
  xuyen(b){const c=xuyen;xuyen=!!b&&!!dungxuyen();if(c!==xuyen&&to_)api.to(...to_);hien();return xuyen},
  // nhận lưới đã nướng; null thì quay về lưới theo xương
  luoi(g){if(g){u.uG.value=g.tex;u.uLo.value.set(...g.lo);u.uCo3.value.set(...g.co);u.uGi.value.set(0,Math.min(1,g.K-1),g.R,0)}else u.uG.value=null;nuongx=!!g;hien()},
  khung(t,K){const x=Math.min(1,Math.max(0,t))*(K-1),i=Math.min(K-2,Math.floor(x));u.uGi.value.x=Math.max(0,i);u.uGi.value.y=Math.min(K-1,i+1);u.uGi.value.w=K>1?x-i:0},
  // đặt tư thế: q (quaternion) và t (tịnh tiến) của từng xương so với tư thế nghỉ
  dat(q,t){const M=sk.boneMatrices;for(let i=0;i<B;i++){const a=i*4,x=q[a],y=q[a+1],z=q[a+2],w=q[a+3],o=i*16,x2=x+x,y2=y+y,z2=z+z,xx=x*x2,xy=x*y2,xz=x*z2,yy=y*y2,yz=y*z2,zz=z*z2,wx=w*x2,wy=w*y2,wz=w*z2;M[o]=1-yy-zz;M[o+1]=xy+wz;M[o+2]=xz-wy;M[o+3]=0;M[o+4]=xy-wz;M[o+5]=1-xx-zz;M[o+6]=yz+wx;M[o+7]=0;M[o+8]=xz+wy;M[o+9]=yz-wx;M[o+10]=1-xx-yy;M[o+11]=0;M[o+12]=t[i*3];M[o+13]=t[i*3+1];M[o+14]=t[i*3+2];M[o+15]=1}if(xuyen&&XU)bavai(q,t,M);sk.boneTexture.needsUpdate=true}};
 return api}

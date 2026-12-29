// Dựng người mẫu: da chia mịn, cơ, xương, tóc, quần, giày. Mọi lưới dùng chung một khung xương
import {BufferGeometry,BufferAttribute,MeshStandardMaterial,MeshPhysicalMaterial,SkinnedMesh,Mesh,Skeleton,Bone,Matrix4,Vector3,Quaternion,Color,DataTexture,RGBAFormat,FloatType,Texture,SRGBColorSpace,DoubleSide,LinearFilter,LinearMipmapLinearFilter,Group,Object3D,NearestFilter,MeshDepthMaterial,RGBADepthPacking} from 'three';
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
const doi=b=>b.endsWith('.L')?b.slice(0,-2)+'.R':b.endsWith('.R')?b.slice(0,-2)+'.L':b;
const C={};// dữ liệu đã dựng, dùng lại giữa các lần mở
export function docnguoi(){
 if(N0)return;N0=window.NGUOI;A0=goi(N0);XG=N0.xuong;CHA=N0.cha;XG.forEach((b,i)=>{IX[b]=i;J0[b]=new Vector3(...N0.J[b])});
 const H=N0.H,Q=A0.da_q,n=A0.da_p.length/3,S=cc(Q,n),P=pos(A0.da_p,H.da),p=new Float32Array(S.n1*3),x=new Float32Array(n),y=new Float32Array(S.n1);
 for(let k=0;k<3;k++){for(let i=0;i<n;i++)x[i]=P[i*3+k];S.out(x,y);for(let i=0;i<S.n1;i++)p[i*3+k]=y[i]}
 const t=tamgiac(S.q),Nn=phap(p,t),dm=H.da.dmax*1.18/127;for(let i=0;i<S.n1;i++){const d=A0.da_d[i]*dm;p[i*3]+=Nn[i*3]*d;p[i*3+1]+=Nn[i*3+1]*d;p[i*3+2]+=Nn[i*3+2]*d}
 // trọng số: nội suy từng xương rồi giữ bốn số lớn nhất
 const B=XG.length,si=new Uint8Array(S.n1*4),sw=new Float32Array(S.n1*4),dau=new Float32Array(S.n1),giu=b=>/^(head|neck03|wrist|finger|foot|toe)/.test(b)?1:/^neck02/.test(b)?.55:0;
 const cot=new Array(B);for(let i=0;i<n*4;i++){const w=A0.da_sw[i];if(w){const b=A0.da_si[i];(cot[b]||(cot[b]=new Float32Array(n)))[i>>2]+=w/255}}
 for(let b=0;b<B;b++){if(!cot[b])continue;S.out(cot[b],y);const g=giu(XG[b]);for(let i=0;i<S.n1;i++){const w=y[i];if(w<.004)continue;dau[i]+=w*g;let m=i*4;for(let j=1;j<4;j++)if(sw[i*4+j]<sw[m])m=i*4+j;if(w>sw[m]){sw[m]=w;si[m]=b}}}
 for(let i=0;i<S.n1;i++){const j=i*4,s=sw[j]+sw[j+1]+sw[j+2]+sw[j+3]||1;for(let k=0;k<4;k++)sw[j+k]/=s}
 const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(p,3));g.setAttribute('normal',new BufferAttribute(phap(p,t),3));g.setIndex(new BufferAttribute(t,1));g.setAttribute('skinIndex',new BufferAttribute(si,4));g.setAttribute('skinWeight',new BufferAttribute(sw,4));
 g.setAttribute('color',new BufferAttribute(A0.da_c,3,true));g.setAttribute('aAo',new BufferAttribute(A0.da_ao,1,true));g.setAttribute('aDau',new BufferAttribute(dau,1));g.setAttribute('aChe',new BufferAttribute(A0.da_che||new Uint8Array(S.n1),1,true));C.da=g;C.S=S;C.n=n;
 // lưới thô chỉ để đổ bóng
 const g2=new BufferGeometry();g2.setAttribute('position',new BufferAttribute(P,3));g2.setIndex(new BufferAttribute(tamgiac(Q),1));g2.setAttribute('skinIndex',new BufferAttribute(A0.da_si,4));const w2=new Float32Array(n*4);for(let i=0;i<n*4;i++)w2[i]=A0.da_sw[i]/255;g2.setAttribute('skinWeight',new BufferAttribute(w2,4));C.bong=g2;
 const luoi=(k,da)=>{const g=new BufferGeometry(),a=pos(A0[k+'_p'],H[k]);g.setAttribute('position',new BufferAttribute(a,3));g.setAttribute('normal',new BufferAttribute(octa(A0[k+'_n']),3));const uv=new Float32Array(A0[k+'_uv'].length);for(let i=0;i<uv.length;i++)uv[i]=A0[k+'_uv'][i]/65535;g.setAttribute('uv',new BufferAttribute(uv,2));g.setIndex(new BufferAttribute(A0[k+'_t'],1));if(da){g.setAttribute('skinIndex',new BufferAttribute(A0[k+'_si'],4));const w=new Float32Array(A0[k+'_sw'].length);for(let i=0;i<w.length;i++)w[i]=A0[k+'_sw'][i]/255;g.setAttribute('skinWeight',new BufferAttribute(w,4))}return g};
 for(const k of['toc','mat','may','mi'])C[k]=luoi(k);C.giay=luoi('giay',1);
 {const q=pos(A0.quan_p,H.quan),t=tamgiac(A0.quan_q),g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(q,3));g.setAttribute('normal',new BufferAttribute(phap(q,t),3));g.setIndex(new BufferAttribute(t,1));g.setAttribute('skinIndex',new BufferAttribute(A0.quan_si,4));const w=new Float32Array(A0.quan_sw.length);for(let i=0;i<w.length;i++)w[i]=A0.quan_sw[i]/255;g.setAttribute('skinWeight',new BufferAttribute(w,4));g.setAttribute('aY',new BufferAttribute(A0.quan_y,1,true));C.quan=g}
 if(A0.ao_p){const q=pos(A0.ao_p,H.ao),t=tamgiac(A0.ao_q),g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(q,3));g.setAttribute('normal',new BufferAttribute(phap(q,t),3));g.setIndex(new BufferAttribute(t,1));g.setAttribute('skinIndex',new BufferAttribute(A0.ao_si,4));const w=new Float32Array(A0.ao_sw.length);for(let i=0;i<w.length;i++)w[i]=A0.ao_sw[i]/255;g.setAttribute('skinWeight',new BufferAttribute(w,4));g.setAttribute('aV',new BufferAttribute(A0.ao_v,1,true));C.ao=g}
}
let A1;
export const coco=()=>!!A1;
export function docco(){
 if(A1)return;const D=window.CO3D;A1=goi(D);const H=N0.H,p=pos(A1.co_p,H.co),nn=octa(A1.co_n),n=p.length/3,uv=new Float32Array(n*2);for(let i=0;i<n*2;i++)uv[i]=A1.co_uv[i]/65535;const nM=N0.co.length,sw=new Float32Array(n*4);for(let i=0;i<n*4;i++)sw[i]=A1.co_sw[i]/255;
 const xD=XG.map(b=>IX[doi(b)]),guong=(p,nn,si,t)=>{const a=p.slice(),b=nn.slice(),s=new Uint8Array(si.length),u=new Uint16Array(t.length);for(let i=0;i<a.length;i+=3){a[i]=-a[i];b[i]=-b[i]}for(let i=0;i<si.length;i++)s[i]=xD[si[i]];for(let i=0;i<t.length;i+=3){u[i]=t[i];u[i+1]=t[i+2];u[i+2]=t[i+1]}return[a,b,s,u]};
 const[pr,nr,sr,tr]=guong(p,nn,A1.co_si,A1.co_t),idr=new Uint8Array(n);for(let i=0;i<n;i++)idr[i]=A1.co_id[i]+nM;
 C.co=[[p,nn,A1.co_si,A1.co_t,A1.co_id],[pr,nr,sr,tr,idr]].map(([a,b,s,t,id])=>{const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(a,3));g.setAttribute('normal',new BufferAttribute(b,3));g.setAttribute('uv',new BufferAttribute(uv,2));g.setAttribute('skinIndex',new BufferAttribute(s,4));g.setAttribute('skinWeight',new BufferAttribute(sw,4));g.setAttribute('aId',new BufferAttribute(id,1));g.setAttribute('aB',new BufferAttribute(A1.co_b,1,true));g.setIndex(new BufferAttribute(t,1));return g});
 const xp=pos(A1.xg_p,H.xg),xn=octa(A1.xg_n),xw=new Float32Array(A1.xg_sw.length);for(let i=0;i<xw.length;i++)xw[i]=A1.xg_sw[i]/255;const[a,b,s,t]=guong(xp,xn,A1.xg_si,A1.xg_t);
 C.xg=[[xp,xn,A1.xg_si,A1.xg_t],[a,b,s,t]].map(([a,b,s,t])=>{const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(a,3));g.setAttribute('normal',new BufferAttribute(b,3));g.setAttribute('skinIndex',new BufferAttribute(s,4));g.setAttribute('skinWeight',new BufferAttribute(xw,4));g.setAttribute('aK',new BufferAttribute(A1.xg_k,1));g.setAttribute('aAo',new BufferAttribute(A1.xg_ao,1,true));g.setIndex(new BufferAttribute(t,1));return g});
 C.anhco={nor:anh(D.anh.nor),ao:anh(D.anh.ao)};
}
function anh(src,mau){const t=new Texture();t.flipY=false;t.generateMipmaps=true;t.minFilter=LinearMipmapLinearFilter;t.magFilter=LinearFilter;t.anisotropy=8;if(mau)t.colorSpace=SRGBColorSpace;const i=new Image();t.cho=new Promise(r=>{i.onload=()=>{t.image=i;t.needsUpdate=true;r()};i.onerror=r});i.src=src;return t}
const TV={};export const anhnguoi=()=>{if(!TV.toc){const a=N0.anh;for(const k in a)TV[k]=anh(a[k],k!=='toc');for(const k in TV)TV[k].flipY=true}return TV};
export const xongnguoi=()=>Promise.all(Object.values(anhnguoi()).map(t=>t.cho));export const xongco=()=>Promise.all([C.anhco.nor.cho,C.anhco.ao.cho]);
// phần chung trong bộ đổ màu
const THO=`uniform float uTho;float fTho(vec3 p){return smoothstep(1.02,1.2,p.y)*(1.-smoothstep(1.34,1.44,p.y))*(.35+.65*smoothstep(-.06,.06,p.z))*(1.-smoothstep(.12,.21,abs(p.x)));}`;
const NHIEU=`float nhieu(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}`;
const chen=(m,f)=>{m.onBeforeCompile=s=>{for(const k in m.userData.u)s.uniforms[k]=m.userData.u[k];f(s)};m.customProgramCacheKey=()=>m.userData.ten;return m};
const thay=(s,a,b)=>s.replace(a,a+'\n'+b);
// độ sâu kéo cơ ra trước (m): cơ nằm sâu hoặc nằm dưới quần cần kéo nhiều hơn
const SAU={nguc_giua:.03,nguc_tren:.026,nguc_duoi:.026,delta_truoc:.022,delta_giua:.02,delta_sau:.022,xo:.024,thang_tren:.024,thang_giua:.02,thang_duoi:.02,tron_lon:.022,tron_be:.02,cheo_ngoai:.018,tram:.022,nang_vai:.02,tren_gai:.02,duoi_vai:.03,dung_song:.018,vuong_lung:.03,cheo_trong:.014,ngang_bung:.02,rang_truoc:.02,nguc_be:.022,canh_tay:.013,dep:.014,rong_giua:.02,khep_lon:.02,khep_ngan:.022,chay_sau:.02,that_lung_chau:.04,mong_lon:.026,mong_nho:.026,mong_be:.035,cang_mac:.024,xoay_hong:.04,luoc:.024,khep_dai:.022,thon:.02,ban_gan:.018,ban_mac:.02,dui_sau_dai:.018,dui_sau_ngan:.02,thang_dui:.022,rong_ngoai:.022,rong_trong:.012,may:.02,duoi_gai:.02,thang_bung:.034,ngua_tay:.016};
export function nguoi(){
 docnguoi();const T=anhnguoi(),G=new Group(),B=XG.length,bones=XG.map(()=>{const b=new Bone();b.matrixAutoUpdate=false;return b}),sk=new Skeleton(bones,XG.map(()=>new Matrix4()));sk.computeBoneTexture();sk.update=()=>{};const I=new Matrix4(),u={uTho:{value:0},uDa:{value:1},uAoT:{value:0},uSiet:{value:0},uCo:{value:null},uAo:{value:null},uMau:{value:new Color('#cb9270')},uSang:{value:1},uCt:{value:J0['wrist.L'].clone()},uCh:{value:J0['wrist.L'].clone().sub(J0['lowerarm01.L']).normalize()}};
 const them=(g,m,o=0)=>{const x=new SkinnedMesh(g,m);x.bindMode='detached';x.bind(sk,I);x.frustumCulled=false;x.receiveShadow=true;x.renderOrder=o;G.add(x);return x};
 // ---- da
 const gd=C.da;
 const mda=chen(new MeshPhysicalMaterial({vertexColors:true,roughness:.56,metalness:0,sheen:.35,sheenRoughness:.5,sheenColor:new Color('#8a3b24'),specularIntensity:.55}),s=>{
  s.vertexShader=thay(s.vertexShader,'#include <common>',THO+'attribute float aAo,aDau,aChe;varying float vAo,vLo;uniform float uDa,uAoT;varying vec3 vG;');s.vertexShader=thay(s.vertexShader,'#include <begin_vertex>','transformed+=objectNormal*fTho(position)*uTho;vAo=aAo;vG=position;vLo=max(smoothstep(.45,.8,aDau),uDa)*(1.-uAoT*smoothstep(.3,.7,aChe));');
  s.fragmentShader=thay(s.fragmentShader,'#include <common>','varying float vAo,vLo;varying vec3 vG;uniform vec3 uMau;'+NHIEU);
  s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`if(vLo<nhieu(gl_FragCoord.xy)*.98+.01)discard;
  vec3 c=vColor.rgb;float so=clamp((c.r-c.b)*2.2,0.,1.);vec3 da=uMau*mix(vec3(1.),c*c*1.06,.85);da*=mix(vec3(1.),vec3(1.05,.93,.88),so*.6);diffuseColor.rgb=da;`);
  s.fragmentShader=s.fragmentShader.replace('#include <aomap_fragment>','float ao1=mix(1.,vAo,.95);reflectedLight.indirectDiffuse*=mix(vec3(1.,.55,.45)*ao1*.35+ao1*.65,vec3(1.),ao1);reflectedLight.directDiffuse*=mix(.62,1.,smoothstep(.0,.75,vAo));reflectedLight.indirectSpecular*=ao1*ao1;')});
 mda.userData={u,ten:'da3'};const da=them(gd,mda,2);
 // bóng đổ dùng lưới thô
 const mb=new MeshStandardMaterial();mb.colorWrite=false;mb.depthWrite=false;const bo=them(C.bong,mb);bo.castShadow=true;bo.receiveShadow=false;
 // ---- quần
 const gq=C.quan;
 const mq=chen(new MeshStandardMaterial({color:'#16335c',roughness:.86,side:DoubleSide}),s=>{s.vertexShader=thay(s.vertexShader,'#include <common>','attribute float aY;varying float vY;varying vec3 vG;');s.vertexShader=thay(s.vertexShader,'#include <begin_vertex>','vY=aY;vG=position;');s.fragmentShader=thay(s.fragmentShader,'#include <common>','varying float vY;varying vec3 vG;uniform float uDa;'+NHIEU);
  s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`if(uDa<nhieu(gl_FragCoord.xy)*.98+.01)discard;
  float an=atan(vG.z+.012,abs(vG.x)-.02);float soc=1.-smoothstep(.10,.13,abs(an+.10));float cap=smoothstep(.905,.915,vY);vec3 v=vec3(.80,.90,.10);diffuseColor.rgb=mix(diffuseColor.rgb,v,soc*(1.-cap)*.95);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.07,.14),cap);diffuseColor.rgb*=1.-.35*smoothstep(.045,.0,vY);`)});
 mq.userData={u,ten:'quan3'};const quan=them(gq,mq,1);quan.castShadow=true;
 // ---- áo thun, chỉ mặc ở cảnh tennis
 let ao=null;if(C.ao){const ma=chen(new MeshStandardMaterial({color:'#f3f5f7',roughness:.9,side:DoubleSide}),s=>{s.vertexShader=thay(s.vertexShader,'#include <common>',THO+'attribute float aV;varying float vV;varying vec3 vG;');s.vertexShader=thay(s.vertexShader,'#include <begin_vertex>','vV=aV;vG=position;transformed+=objectNormal*fTho(position)*uTho;');s.fragmentShader=thay(s.fragmentShader,'#include <common>','varying float vV;varying vec3 vG;uniform float uDa;'+NHIEU);s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','if(uDa<nhieu(gl_FragCoord.xy)*.98+.01)discard;float an=atan(vG.z+.005,abs(vG.x)-.02);float ho=(1.-smoothstep(.16,.20,abs(an)))*step(abs(vG.x),.22)*(1.-smoothstep(1.24,1.27,vG.y));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.05,.16,.38),max(ho,smoothstep(.45,.6,vV)));')});ma.userData={u,ten:'ao3'};ao=them(C.ao,ma,1);ao.castShadow=true;ao.visible=false}
 // ---- giày
 const mg=chen(new MeshStandardMaterial({map:T.giay,roughness:.62}),s=>{s.vertexShader=thay(s.vertexShader,'#include <common>','varying vec3 vG;');s.vertexShader=thay(s.vertexShader,'#include <begin_vertex>','vG=position;');s.fragmentShader=thay(s.fragmentShader,'#include <common>','varying vec3 vG;');s.fragmentShader=thay(s.fragmentShader,'#include <map_fragment>',`float l=dot(diffuseColor.rgb,vec3(.333));float vo=smoothstep(.092,.097,vG.y);float de=1.-smoothstep(.016,.019,vG.y);vec3 up=mix(vec3(.86,.88,.90),vec3(1.),l)*(.62+.5*l);diffuseColor.rgb=mix(up,vec3(.93)*(.75+.35*l),vo);float so=smoothstep(.034,.037,vG.y)*(1.-smoothstep(.056,.059,vG.y));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.30,.62)*(.6+.6*l),so*(1.-vo));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.90,.10),de);`)});
 mg.userData={u:{},ten:'giay3'};const giay=them(C.giay,mg);giay.castShadow=true;
 // ---- đầu: tóc, mắt, mày, mi gắn cứng vào xương đầu
 const dau=new Group();dau.matrixAutoUpdate=false;G.add(dau);const themd=(g,m)=>{const x=new Mesh(g,m);x.frustumCulled=false;dau.add(x);return x};
 const mt=chen(new MeshStandardMaterial({color:'#2a211c',map:T.toc,alphaTest:.42,side:DoubleSide,roughness:.52,metalness:.05}),s=>{s.fragmentShader=thay(s.fragmentShader,'#include <map_fragment>','diffuseColor.rgb=mix(vec3(.006,.005,.005),vec3(.042,.034,.030),pow(clamp(sampledDiffuseColor.r,0.,1.),1.6));diffuseColor.a=pow(diffuseColor.a,.6);')});mt.alphaToCoverage=true;mt.userData={u:{},ten:'toc3'};const toc=themd(C.toc,mt);toc.castShadow=true;toc.receiveShadow=true;
 const mm=chen(new MeshStandardMaterial({map:T.mat,roughness:.12}),s=>{s.vertexShader=thay(s.vertexShader,'#include <common>','attribute float aM;varying float vM;');s.vertexShader=thay(s.vertexShader,'#include <begin_vertex>','vM=aM;');s.fragmentShader=thay(s.fragmentShader,'#include <common>','varying float vM;');s.fragmentShader=thay(s.fragmentShader,'#include <map_fragment>','if(vM>1.5)discard;if(vM>.5)diffuseColor.rgb*=vec3(.22,.12,.07);else diffuseColor.rgb*=vec3(.95,.92,.90);')});mm.userData={u:{},ten:'mat3'};C.mat.setAttribute('aM',new BufferAttribute(A0.mat_m,1));themd(C.mat,mm);
 for(const[k,t]of[['may',T.may],['mi',T.mi]]){const m=new MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.9,color:'#1a1310',side:DoubleSide,polygonOffset:true,polygonOffsetFactor:-2});const x=themd(C[k],m);x.renderOrder=3}
 // ---- cơ và xương, có thể nạp sau
 const bang=new DataTexture(new Float32Array(256*8),256,2,RGBAFormat,FloatType);bang.minFilter=bang.magFilter=NearestFilter;u.uCo.value=bang;let coM=null,xgM=null,to_=null,ngoai=false;
 function napco(){if(coM||!coco())return;u.uAo.value=C.anhco.ao;
  const mc=chen(new MeshStandardMaterial({roughness:.42,normalMap:C.anhco.nor}),s=>{s.vertexShader=thay(s.vertexShader,'#include <common>',THO+'attribute float aId,aB;uniform sampler2D uCo;uniform float uSiet,uDa,uAoT;varying vec4 vCo;varying vec2 vU;varying float vTay;uniform vec3 uCt,uCh;float vSau;');s.vertexShader=thay(s.vertexShader,'#include <begin_vertex>','vCo=texture2D(uCo,vec2((aId+.5)/256.,.25));vSau=texture2D(uCo,vec2((aId+.5)/256.,.75)).r;vU=uv;vTay=abs(position.x)>.33?dot(vec3(abs(position.x),position.yz)-uCt,uCh):-1.;transformed+=objectNormal*(fTho(position)*uTho+aB*vCo.a*(uSiet-.25)*.0048);');s.vertexShader=thay(s.vertexShader,'#include <project_vertex>','if(uDa>.5){if(vCo.a<.02||uAoT>.5)gl_Position=vec4(0.,0.,-3.,1.);else{float zz=mvPosition.z+vSau;gl_Position.z=(projectionMatrix[2][2]*zz+projectionMatrix[3][2])/(-zz)*gl_Position.w;}}');
   s.fragmentShader=thay(s.fragmentShader,'#include <common>','varying vec4 vCo;varying vec2 vU;varying float vTay;uniform sampler2D uAo;uniform float uSiet,uDa;vec3 gM;'+NHIEU);s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','if(uDa>.5&&smoothstep(.012,-.022,vTay)<nhieu(gl_FragCoord.xy)*.98+.01)discard;gM=texture2D(uAo,vU).rgb;float gan=smoothstep(.38,.62,gM.g);float on=step(.02,vCo.a);vec3 th=mix(vec3(.55,.36,.32),vCo.rgb,on);diffuseColor.rgb=mix(th,mix(vec3(.80,.74,.66),vec3(.93,.87,.76),on),gan*mix(.8,.86,on));vec2 ra=texture2D(normalMap,vNormalMapUv).xy*2.-1.;float ranh=smoothstep(.04,.42,length(ra));diffuseColor.rgb*=mix(1.12,.42,ranh*(1.-gan*.6));');
   s.fragmentShader=thay(s.fragmentShader,'#include <roughnessmap_fragment>','roughnessFactor=mix(.40,.55,gan);');
   s.fragmentShader=s.fragmentShader.replace('#include <aomap_fragment>','float a1=mix(gM.r,1.,uDa*.35);reflectedLight.indirectDiffuse*=mix(.10,1.,a1);reflectedLight.directDiffuse*=mix(.30,1.,a1);reflectedLight.indirectSpecular*=a1*a1;reflectedLight.directSpecular*=a1;');
   s.fragmentShader=thay(s.fragmentShader,'#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*on*(.03+.05*uSiet)*(1.-gan);')});
  mc.normalScale.set(1.7,1.7);mc.userData={u,ten:'co3'};coM=C.co.map(g=>them(g,mc));
  const mx=chen(new MeshStandardMaterial({roughness:.5}),s=>{s.vertexShader=thay(s.vertexShader,'#include <common>',THO+'attribute float aK,aAo;varying float vK,vAo;');s.vertexShader=thay(s.vertexShader,'#include <begin_vertex>','vK=aK;vAo=aAo;transformed+=objectNormal*fTho(position)*uTho;');s.fragmentShader=thay(s.fragmentShader,'#include <common>','varying float vK,vAo;');s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb=vK<.5?vec3(.86,.80,.69):vK<1.5?vec3(.84,.79,.72):vK<2.5?vec3(.50,.33,.30):vec3(.86,.82,.75);');s.fragmentShader=s.fragmentShader.replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=mix(.15,1.,vAo);reflectedLight.directDiffuse*=mix(.4,1.,vAo);reflectedLight.indirectSpecular*=vAo;')});mx.userData={u,ten:'xg3'};xgM=C.xg.map(g=>them(g,mx));if(to_)api.to(...to_);else hien()}
 const hien=()=>{const x=u.uDa.value<.5;if(xgM)xgM.forEach(m=>m.visible=x||ngoai)};
 const nM=N0.co.length,DO=new Color('#cf1c12'),CAM=new Color('#ee8a1e'),LAM=new Color('#22a7c9');
 const api={nhom:G,sk,u,napco,nM,
  // to: {mã cơ: mức}, hậu tố '<' chỉ bên trái, '>' chỉ bên phải; mức >= .75 là cơ chính
  to(ds,kieu){to_=[ds,kieu];const a=bang.image.data;a.fill(0);for(let i=0;i<nM*2;i++)a[1024+i*4]=SAU[N0.co[i%nM]]??.016;const on=new Uint8Array(256);for(const k in ds){const s=k.slice(-1),m=s==='<'||s==='>'?k.slice(0,-1):k,i=N0.co.indexOf(m);if(i<0){console.warn('khong co co',m);continue}const v=ds[k],c=kieu==='gian'?LAM:v>=.75?DO:CAM;for(const r of[0,1]){if(s==='<'&&r||s==='>'&&!r)continue;const j=(i+r*nM)*4;a[j]=c.r;a[j+1]=c.g;a[j+2]=c.b;a[j+3]=v;on[i+r*nM]=1}}bang.needsUpdate=true;ngoai=false;
   hien()},
  che(da_){u.uDa.value=da_?1:0;quan.visible=!!da_;if(ao)ao.visible=!!da_&&u.uAoT.value>.5;hien()},
  ao(b){if(!ao)return;u.uAoT.value=b?1:0;ao.visible=!!b&&u.uDa.value>.5},
  mauda(c){u.uMau.value.set(c)},
  // đặt tư thế: q (quaternion) và t (tịnh tiến) của từng xương so với tư thế nghỉ
  dat(q,t){const M=sk.boneMatrices;for(let i=0;i<B;i++){const a=i*4,x=q[a],y=q[a+1],z=q[a+2],w=q[a+3],o=i*16,x2=x+x,y2=y+y,z2=z+z,xx=x*x2,xy=x*y2,xz=x*z2,yy=y*y2,yz=y*z2,zz=z*z2,wx=w*x2,wy=w*y2,wz=w*z2;M[o]=1-yy-zz;M[o+1]=xy+wz;M[o+2]=xz-wy;M[o+3]=0;M[o+4]=xy-wz;M[o+5]=1-xx-zz;M[o+6]=yz+wx;M[o+7]=0;M[o+8]=xz+wy;M[o+9]=yz-wx;M[o+10]=1-xx-yy;M[o+11]=0;M[o+12]=t[i*3];M[o+13]=t[i*3+1];M[o+14]=t[i*3+2];M[o+15]=1}sk.boneTexture.needsUpdate=true;const h=IX.head*16;dau.matrix.fromArray(M,h);dau.matrixWorldNeedsUpdate=true},
  huy(){for(const m of G.children){m.material&&m.material.dispose()}bang.dispose();sk.dispose();for(const m of dau.children)m.material.dispose()}};
 return api}

// Dựng người mẫu: da chia mịn, cơ, xương, tóc, quần, giày. Mọi lưới dùng chung một khung xương
import {BufferGeometry,BufferAttribute,MeshStandardMaterial,MeshPhysicalMaterial,SkinnedMesh,Mesh,Skeleton,Bone,Matrix4,Vector3,Quaternion,Color,Vector4,DataTexture,RGBAFormat,FloatType,Texture,SRGBColorSpace,DoubleSide,LinearFilter,LinearMipmapLinearFilter,Group,Object3D,NearestFilter,MeshDepthMaterial,RGBADepthPacking,SphereGeometry,InstancedBufferGeometry,InstancedBufferAttribute} from 'three';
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
 const H=N0.H,Q=A0.da_q,n=A0.da_p.length/3,S=cc(Q,n),P=pos(A0.da_p,H.da),p=new Float32Array(S.n1*3),x=new Float32Array(n),y=new Float32Array(S.n1);
 for(let k=0;k<3;k++){for(let i=0;i<n;i++)x[i]=P[i*3+k];S.out(x,y);for(let i=0;i<S.n1;i++)p[i*3+k]=y[i]}
 const t=tamgiac(S.q),Nn=phap(p,t),dm=H.da.dmax*1.18/127;for(let i=0;i<S.n1;i++){const d=A0.da_d[i]*dm;p[i*3]+=Nn[i*3]*d;p[i*3+1]+=Nn[i*3+1]*d;p[i*3+2]+=Nn[i*3+2]*d}
 // trọng số: nội suy từng xương rồi giữ bốn số lớn nhất
 const B=XG.length,si=new Uint8Array(S.n1*4),sw=new Float32Array(S.n1*4),dau=new Float32Array(S.n1),giu=b=>/^(head|neck03|wrist|finger|foot|toe)/.test(b)?1:/^neck02/.test(b)?.55:0;
 const cot=new Array(B);for(let i=0;i<n*4;i++){const w=A0.da_sw[i];if(w){const b=A0.da_si[i];(cot[b]||(cot[b]=new Float32Array(n)))[i>>2]+=w/255}}
 for(let b=0;b<B;b++){if(!cot[b])continue;S.out(cot[b],y);const g=giu(XG[b]);for(let i=0;i<S.n1;i++){const w=y[i];if(w<.004)continue;dau[i]+=w*g;let m=i*4;for(let j=1;j<4;j++)if(sw[i*4+j]<sw[m])m=i*4+j;if(w>sw[m]){sw[m]=w;si[m]=b}}}
 for(let i=0;i<S.n1;i++){const j=i*4,s=sw[j]+sw[j+1]+sw[j+2]+sw[j+3]||1;for(let k=0;k<4;k++)sw[j+k]/=s}
 const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(p,3));g.setAttribute('normal',new BufferAttribute(phap(p,t),3));g.setIndex(new BufferAttribute(t,1));g.setAttribute('skinIndex',new BufferAttribute(si,4));g.setAttribute('skinWeight',new BufferAttribute(sw,4));
 g.setAttribute('color',new BufferAttribute(A0.da_c,3,true));g.setAttribute('aAo',new BufferAttribute(A0.da_ao,1,true));g.setAttribute('aDau',new BufferAttribute(dau,1));C.da=g;C.S=S;C.n=n;
 // lưới thô để đổ bóng
 const g2=new BufferGeometry();g2.setAttribute('position',new BufferAttribute(P,3));g2.setIndex(new BufferAttribute(tamgiac(Q),1));g2.setAttribute('skinIndex',new BufferAttribute(A0.da_si,4));const w2=new Float32Array(n*4);for(let i=0;i<n*4;i++)w2[i]=A0.da_sw[i]/255;g2.setAttribute('skinWeight',new BufferAttribute(w2,4));C.bong=g2;
 {const gi=new Float32Array(n);for(let i=0;i<n*4;i++){const w=w2[i];if(w){const b=XG[A0.da_si[i]];gi[i>>2]+=w*(/^(head|neck03|wrist|finger|foot|toe)/.test(b)?1:/^neck02/.test(b)?.5:0)}}C.D=chuanbi({P,Q,si:A0.da_si,sw:w2,n,S,dfine:A0.da_d,dmax:H.da.dmax,mat:t,giu:gi})}
 toc_(p,t,S.n1);
 const luoi=(k,da)=>{const g=new BufferGeometry(),a=pos(A0[k+'_p'],H[k]);g.setAttribute('position',new BufferAttribute(a,3));g.setAttribute('normal',new BufferAttribute(octa(A0[k+'_n']),3));const uv=new Float32Array(A0[k+'_uv'].length);for(let i=0;i<uv.length;i++)uv[i]=A0[k+'_uv'][i]/65535;g.setAttribute('uv',new BufferAttribute(uv,2));g.setIndex(new BufferAttribute(A0[k+'_t'],1));if(da){g.setAttribute('skinIndex',new BufferAttribute(A0[k+'_si'],4));const w=new Float32Array(A0[k+'_sw'].length);for(let i=0;i<w.length;i++)w[i]=A0[k+'_sw'][i]/255;g.setAttribute('skinWeight',new BufferAttribute(w,4))}return g};
 for(const k of['may','mi'])C[k]=luoi(k);C.giay=luoi('giay',1);
}
// tóc cua: nhiều lớp mỏng mọc từ da đầu. Chân tóc cho theo góc quanh đầu (0 = trước, 180 = sau gáy)
const CT=[[0,1.667],[22,1.669],[38,1.664],[52,1.652],[62,1.628],[70,1.600],[82,1.598],[96,1.602],[108,1.580],[125,1.556],[150,1.530],[180,1.522]];
const chan=a=>{let i=0;while(i<CT.length-2&&a>CT[i+1][0])i++;const[x,y]=CT[i],[u,v]=CT[i+1],f=Math.min(1,Math.max(0,(a-x)/(u-x)));return y+(v-y)*f*f*(3-2*f)};const mut=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
function toc_(p,t,n){const m=new Float32Array(n),L=new Float32Array(n);for(let i=0;i<n;i++){const x=p[i*3],y=p[i*3+1],z=p[i*3+2];if(y<1.51)continue;const a=Math.atan2(Math.abs(x),z+.004)*180/Math.PI;let k=mut(-.002,.007,y-chan(a));if(Math.abs(x)>.0815&&y<1.634&&z>-.050&&z<.026)k=0;m[i]=k;L[i]=k*(.0022+.0105*mut(1.640,1.690,y))*(.45+.55*mut(.0,.016,y-chan(a)))}
 C.da.setAttribute('aToc',new BufferAttribute(Uint8Array.from(m,v=>v*255),1,true));const ix=[],mp=new Int32Array(n).fill(-1),us=[];for(let i=0;i<t.length;i+=3){const a=t[i],b=t[i+1],c=t[i+2];if(m[a]+m[b]+m[c]<.05)continue;for(const v of[a,b,c]){if(mp[v]<0){mp[v]=us.length;us.push(v)}ix.push(mp[v])}}
 const g=new InstancedBufferGeometry(),N=C.da.attributes.normal.array,P=new Float32Array(us.length*3),M=new Float32Array(us.length*3),l=new Float32Array(us.length);us.forEach((v,i)=>{for(let c=0;c<3;c++){P[i*3+c]=p[v*3+c];M[i*3+c]=N[v*3+c]}l[i]=L[v]});g.setAttribute('position',new BufferAttribute(P,3));g.setAttribute('normal',new BufferAttribute(M,3));g.setAttribute('aL',new BufferAttribute(l,1));g.setIndex(ix);const lop=16;g.setAttribute('aH',new InstancedBufferAttribute(Float32Array.from({length:lop},(_,i)=>(i+.5)/lop),1));g.instanceCount=lop;C.toc=g}
let A1;
export const coco=()=>!!A1;
export function docco(){
 if(A1)return;const D=window.CO3D;A1=goi(D);const H=N0.H,p=pos(A1.co_p,H.co),nn=octa(A1.co_n),n=p.length/3,uv=new Float32Array(n*2);for(let i=0;i<n*2;i++)uv[i]=A1.co_uv[i]/65535;const nM=N0.co.length,sw=new Float32Array(n*4);for(let i=0;i<n*4;i++)sw[i]=A1.co_sw[i]/255;
 const xD=XG.map(b=>IX[doi(b)]),guong=(p,nn,si,t)=>{const a=p.slice(),b=nn.slice(),s=new Uint8Array(si.length),u=new Uint16Array(t.length);for(let i=0;i<a.length;i+=3){a[i]=-a[i];b[i]=-b[i]}for(let i=0;i<si.length;i++)s[i]=xD[si[i]];for(let i=0;i<t.length;i+=3){u[i]=t[i];u[i+1]=t[i+2];u[i+2]=t[i+1]}return[a,b,s,u]};
 const[pr,nr,sr,tr]=guong(p,nn,A1.co_si,A1.co_t),idr=new Uint8Array(n);for(let i=0;i<n;i++)idr[i]=A1.co_id[i]+nM;
 C.co=[[p,nn,A1.co_si,A1.co_t,A1.co_id],[pr,nr,sr,tr,idr]].map(([a,b,s,t,id])=>{const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(a,3));g.setAttribute('normal',new BufferAttribute(b,3));g.setAttribute('uv',new BufferAttribute(uv,2));g.setAttribute('skinIndex',new BufferAttribute(s,4));g.setAttribute('skinWeight',new BufferAttribute(sw,4));g.setAttribute('aId',new BufferAttribute(id,1));g.setAttribute('aB',new BufferAttribute(A1.co_b,1,true));g.setIndex(new BufferAttribute(t,1));return g});
 const xp=pos(A1.xg_p,H.xg),xn=octa(A1.xg_n),xw=new Float32Array(A1.xg_sw.length);for(let i=0;i<xw.length;i++)xw[i]=A1.xg_sw[i]/255;const[a,b,s,t]=guong(xp,xn,A1.xg_si,A1.xg_t);
 C.xg=[[xp,xn,A1.xg_si,A1.xg_t],[a,b,s,t]].map(([a,b,s,t])=>{const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(a,3));g.setAttribute('normal',new BufferAttribute(b,3));g.setAttribute('skinIndex',new BufferAttribute(s,4));g.setAttribute('skinWeight',new BufferAttribute(xw,4));g.setAttribute('aK',new BufferAttribute(A1.xg_k,1));g.setAttribute('aAo',new BufferAttribute(A1.xg_ao,1,true));g.setIndex(new BufferAttribute(t,1));return g});
 {const I=A1.dc_i,m=A1.dc_id.length,G=A1.dc_g,I2=new Uint16Array(I.length),T=A1.dc_t,T2=new Uint16Array(T.length),id2=new Uint8Array(m),u2=new Float32Array(m*2),R=C.da.attributes.position.array;for(let i=0;i<I.length;i++)I2[i]=G[I[i]];for(let i=0;i<T.length;i+=3){T2[i]=T[i];T2[i+1]=T[i+2];T2[i+2]=T[i+1]}for(let i=0;i<m;i++)id2[i]=A1.dc_id[i]+nM;for(let i=0;i<m*2;i++)u2[i]=A1.dc_uv[i]/65535;
  C.dan=[[I,T,A1.dc_id],[I2,T2,id2]].map(([I,T,id])=>{const g=new BufferGeometry(),p=new Float32Array(m*3);for(let i=0;i<m;i++){const v=A1.dc_b[i*2]/255,w=A1.dc_b[i*2+1]/255,u=1-v-w;for(let c=0;c<3;c++)p[i*3+c]=R[I[i*3]*3+c]*u+R[I[i*3+1]*3+c]*v+R[I[i*3+2]*3+c]*w}g.setAttribute('position',new BufferAttribute(p,3));g.setAttribute('aI',new BufferAttribute(Float32Array.from(I),3));g.setAttribute('aBa',new BufferAttribute(A1.dc_b,2,true));g.setAttribute('aS',new BufferAttribute(A1.dc_s,1,true));g.setAttribute('uv',new BufferAttribute(u2,2));g.setAttribute('aId',new BufferAttribute(id,1));g.setIndex(new BufferAttribute(T,1));return g})}
 C.anhco={nor:anh(D.anh.nor),ao:anh(D.anh.ao)};
}
function anh(src,mau){const t=new Texture();t.flipY=false;t.generateMipmaps=true;t.minFilter=LinearMipmapLinearFilter;t.magFilter=LinearFilter;t.anisotropy=8;if(mau)t.colorSpace=SRGBColorSpace;const i=new Image();t.cho=new Promise(r=>{i.onload=()=>{t.image=i;t.needsUpdate=true;r()};i.onerror=r});i.src=src;return t}
const TV={};export const anhnguoi=()=>{if(!TV.toc){const a=N0.anh;for(const k in a)TV[k]=anh(a[k],1);for(const k in TV)TV[k].flipY=true}return TV};
export const xongnguoi=()=>Promise.all(Object.values(anhnguoi()).map(t=>t.cho));export const xongco=()=>Promise.all([C.anhco.nor.cho,C.anhco.ao.cho]);
// phần chung trong bộ đổ màu
const THO=`uniform float uTho;float fTho(vec3 p){return smoothstep(1.02,1.2,p.y)*(1.-smoothstep(1.34,1.44,p.y))*(.35+.65*smoothstep(-.06,.06,p.z))*(1.-smoothstep(.12,.21,abs(p.x)));}`;
const NHIEU=`float nhieu(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}`;
const chen=(m,f)=>{m.onBeforeCompile=s=>{for(const k in m.userData.u)s.uniforms[k]=m.userData.u[k];f(s)};m.customProgramCacheKey=()=>m.userData.ten;return m};
const thay=(s,a,b)=>s.replace(a,a+'\n'+b);
const VAI=`float vaiq(vec3 p){float cap=.950+.13*clamp(-p.z,0.,.12);return smoothstep(-.004,.004,cap-p.y)*smoothstep(-.004,.004,p.y-.632)*step(abs(p.x),.27);}`;
// thay phần lấy đỉnh: lưới đã nướng đọc từ ảnh số, lưới dự phòng thì theo xương như thường
const DOC=(s,them='')=>{s.vertexShader=thay(s.vertexShader,'#include <common>',GLSL+VAI);s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>',`vec3 gP=position,gN=vec3(normal);
#ifndef USE_SKINNING
 layda(gl_VertexID,gP,gN);
#endif
 vec3 objectNormal=gN;
#ifdef USE_TANGENT
 vec3 objectTangent=vec3(tangent.xyz);
#endif`);s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=gP;'+them)};
export function nguoi(){
 docnguoi();const T=anhnguoi(),G=new Group(),B=XG.length,bones=XG.map(()=>{const b=new Bone();b.matrixAutoUpdate=false;return b}),sk=new Skeleton(bones,XG.map(()=>new Matrix4()));sk.computeBoneTexture();sk.update=()=>{};const I=new Matrix4(),u={uTho:{value:0},uDa:{value:1},uSiet:{value:0},uCo:{value:null},uAo:{value:null},uMau:{value:new Color('#c98d69')},uCt:{value:J0['wrist.L'].clone()},uCh:{value:J0['wrist.L'].clone().sub(J0['lowerarm01.L']).normalize()},uG:{value:null},uGi:{value:new Vector4(0,0,1,0)},uLo:{value:new Vector3()},uCo3:{value:new Vector3(1,1,1)}};
 const them=(g,m,o=0)=>{const x=new SkinnedMesh(g,m);x.bindMode='detached';x.bind(sk,I);x.frustumCulled=false;x.receiveShadow=true;x.renderOrder=o;G.add(x);return x},themn=(g,m,o=0)=>{const x=new Mesh(g,m);x.frustumCulled=false;x.receiveShadow=true;x.renderOrder=o;x.visible=false;G.add(x);return x};
 // ---- da, kèm quần bó vẽ thẳng trên da nên không bao giờ thủng
 const gd=C.da;
 const mda=chen(new MeshPhysicalMaterial({vertexColors:true,roughness:.52,metalness:0,sheen:.3,sheenRoughness:.5,sheenColor:new Color('#8a3b24'),specularIntensity:.5}),s=>{
  DOC(s,'transformed+=objectNormal*(fTho(position)*uTho+.0016*vaiq(position));vAo=aAo;vToc=aToc;vG=position;vLo=max(smoothstep(.45,.8,aDau),uDa);');
  s.vertexShader=thay(s.vertexShader,'#include <common>',THO+'attribute float aAo,aDau,aToc;varying float vAo,vLo,vToc;uniform float uDa;varying vec3 vG;');
  s.fragmentShader=thay(s.fragmentShader,'#include <common>','varying float vAo,vLo,vToc;varying vec3 vG;uniform vec3 uMau;float vai;'+NHIEU);
  s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`if(vG.y<.155||vLo<nhieu(gl_FragCoord.xy)*.98+.01)discard;
  vec3 c=vColor.rgb;float so=clamp((c.r-c.b)*2.2,0.,1.);vec3 da=uMau*mix(vec3(1.),c*c*1.06,.80);da*=mix(vec3(1.),vec3(1.04,.94,.89),so*.5);da=mix(da,vec3(.020,.016,.014),vToc*.93);
  float cap=.950+.13*clamp(-vG.z,0.,.12),w1=cap-vG.y,w2=vG.y-.632,e1=fwidth(w1)+1e-5,e2=fwidth(w2)+1e-5;vai=smoothstep(-e1,e1,w1)*smoothstep(-e2,e2,w2)*step(abs(vG.x),.27);
  vec3 q=vec3(.028,.075,.175);float an=atan(vG.z+.012,abs(vG.x)-.030);float ea=fwidth(an)+1e-4;float soc=smoothstep(.115+ea,.115-ea,abs(an+.08))*step(vG.y,cap-.034);q=mix(q,vec3(.62,.74,.055),soc);float vien=smoothstep(.030+e1,.030-e1,w1);q=mix(q,vec3(.012,.032,.080),vien);float chi=smoothstep(.0011+e2,.0011-e2,abs(w2-.013))+smoothstep(.0009+e1,.0009-e1,abs(w1-.031));q=mix(q,q*1.9+.012,clamp(chi,0.,1.)*.55);
  diffuseColor.rgb=mix(da,q,vai);`);
  s.fragmentShader=thay(s.fragmentShader,'#include <roughnessmap_fragment>','roughnessFactor=mix(roughnessFactor,.84,vai);roughnessFactor=mix(roughnessFactor,.9,vToc);');
  s.fragmentShader=s.fragmentShader.replace('#include <aomap_fragment>','float ao1=mix(1.,vAo,.9);reflectedLight.indirectDiffuse*=mix(mix(vec3(1.,.55,.45),vec3(1.),vai)*ao1*.35+ao1*.65,vec3(1.),ao1);reflectedLight.directDiffuse*=mix(.66,1.,smoothstep(.0,.7,vAo));reflectedLight.indirectSpecular*=ao1*ao1*(1.-.7*vai);reflectedLight.directSpecular*=1.-.8*vai;')});
 mda.userData={u,ten:'da4'};const daL=them(gd,mda,2),da=themn(gd,mda,2);
 // bóng đổ
 const mb=new MeshStandardMaterial();mb.colorWrite=false;mb.depthWrite=false;const boL=them(C.bong,mb);boL.castShadow=true;boL.receiveShadow=false;const bo=themn(C.bong,mb);bo.castShadow=true;bo.receiveShadow=false;bo.customDepthMaterial=chen(new MeshDepthMaterial({depthPacking:RGBADepthPacking}),s=>{s.vertexShader=thay(s.vertexShader,'#include <common>',GLSL);s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 gP,gN;layda(gl_VertexID,gP,gN);vec3 transformed=gP-gN*.004;')});bo.customDepthMaterial.userData={u,ten:'bo4'};
 // ---- giày
 const mg=chen(new MeshStandardMaterial({map:T.giay,roughness:.62}),s=>{s.vertexShader=thay(s.vertexShader,'#include <common>','varying vec3 vG;');s.vertexShader=thay(s.vertexShader,'#include <begin_vertex>','vG=position;');s.fragmentShader=thay(s.fragmentShader,'#include <common>','varying vec3 vG;');s.fragmentShader=thay(s.fragmentShader,'#include <map_fragment>',`float l=dot(diffuseColor.rgb,vec3(.333));float vo=smoothstep(.092,.097,vG.y);float de=1.-smoothstep(.016,.019,vG.y);vec3 up=mix(vec3(.86,.88,.90),vec3(1.),l)*(.62+.5*l);diffuseColor.rgb=mix(up,vec3(.93)*(.75+.35*l),vo);float so=smoothstep(.034,.037,vG.y)*(1.-smoothstep(.056,.059,vG.y));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.30,.62)*(.6+.6*l),so*(1.-vo));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.90,.10),de);`)});
 mg.userData={u:{},ten:'giay3'};const giay=them(C.giay,mg);giay.castShadow=true;
 // ---- đầu: tóc, mắt, mày, mi gắn cứng vào xương đầu
 const dau=new Group();dau.matrixAutoUpdate=false;G.add(dau);const themd=(g,m)=>{const x=new Mesh(g,m);x.frustumCulled=false;dau.add(x);return x};
 const mt=chen(new MeshStandardMaterial({color:'#ffffff',roughness:.62}),s=>{s.vertexShader=thay(s.vertexShader,'#include <common>','attribute float aL,aH;varying vec3 vR;varying float vH,vL2;');s.vertexShader=thay(s.vertexShader,'#include <begin_vertex>','vR=position;vH=aH;vL2=aL;float tren=smoothstep(1.655,1.70,position.y);vec3 chai=mix(vec3(0.,-.9,-.35),vec3(.35*sign(position.x)*.4+.25,.15,.85),tren);chai-=objectNormal*dot(chai,objectNormal);transformed+=aL*(objectNormal*aH*(1.-.25*aH)+chai*aH*aH*.75);');
  s.fragmentShader=thay(s.fragmentShader,'#include <common>','varying vec3 vR;varying float vH,vL2;float bam(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}');
  s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`vec3 q=vR*760.;q.xz+=sin(vR.yy*300.)*.4;vec3 o=floor(q),f=fract(q)-.5;float r=bam(o),r2=bam(floor(vR*210.)+7.);float dai=.35+.65*r;dai*=.72+.28*r2;float ban=length(f)*1.25;float th=smoothstep(0.,1.,vH/dai);float px=clamp(length(fwidth(q))*.55,0.,1.);float day=mix(step(ban,1.05-th*.95)*step(vH,dai),clamp(1.35-vH*1.55,0.,1.),px*.55);if(day<bam(vec3(gl_FragCoord.xy,vH*91.))*.98+.01||vL2<.0003)discard;diffuseColor.rgb=mix(vec3(.006,.005,.0045),vec3(.034,.027,.022),vH*(.55+.45*r));`);});mt.userData={u:{},ten:'toc4'};const toc=themd(C.toc,mt);toc.receiveShadow=true;toc.renderOrder=3;
 // mắt: cầu có tròng nâu đậm
 const mm=chen(new MeshStandardMaterial({roughness:.10,envMapIntensity:1.1}),s=>{s.vertexShader=thay(s.vertexShader,'#include <common>','varying vec3 vM;');s.vertexShader=thay(s.vertexShader,'#include <begin_vertex>','vM=normalize(position);');s.fragmentShader=thay(s.fragmentShader,'#include <common>','varying vec3 vM;');s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`vec3 m=normalize(vM);float a=acos(clamp(dot(m,normalize(vec3(0.,-.05,1.))),-1.,1.));float e=fwidth(a)+.012;vec3 k=mix(vec3(.72,.67,.63),vec3(.78,.60,.54),smoothstep(.55,1.1,a));float g=atan(m.y,m.x);vec3 tr=mix(vec3(.075,.036,.018),vec3(.030,.014,.008),smoothstep(.16,.37,a))*(.85+.3*sin(g*37.)*sin(g*11.));tr=mix(vec3(.004),tr,smoothstep(.155-e,.155+e,a));k=mix(tr,k,smoothstep(.385-e,.385+e,a));k*=mix(1.,.38,smoothstep(.10,.55,m.y));diffuseColor.rgb=k;`)});mm.userData={u:{},ten:'mat4'};const cau=new SphereGeometry(.0156,40,28);for(const x of[.0334,-.0334]){const e=themd(cau,mm);e.position.set(x,1.6027,.0860);e.rotation.y=x*1.2}
 for(const[k,t]of[['may',T.may],['mi',T.mi]]){const m=new MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.9,color:'#1a1310',side:DoubleSide,polygonOffset:true,polygonOffsetFactor:-2});const x=themd(C[k],m);x.renderOrder=3}
 // ---- cơ và xương, có thể nạp sau
 const bang=new DataTexture(new Float32Array(256*8),256,2,RGBAFormat,FloatType);bang.minFilter=bang.magFilter=NearestFilter;u.uCo.value=bang;let coM=null,xgM=null,danM=null,sauM=null,to_=null,nuongx=false;const SAU=new Set(N0.xuyen||[]);
 function napco(){if(coM||!coco())return;u.uAo.value=C.anhco.ao;
  const MAUCO='gM=texture2D(uAo,vU).rgb;float gan=smoothstep(.38,.62,gM.g);float on=step(.02,vCo.a);vec3 th=mix(vec3(.55,.36,.32),vCo.rgb,on);diffuseColor.rgb=mix(th,mix(vec3(.80,.74,.66),vec3(.93,.87,.76),on),gan*mix(.8,.86,on));vec2 ra=texture2D(normalMap,vNormalMapUv).xy*2.-1.;float ranh=smoothstep(.04,.42,length(ra));diffuseColor.rgb*=mix(1.12,.42,ranh*(1.-gan*.6));';
  const mc=chen(new MeshStandardMaterial({roughness:.42,normalMap:C.anhco.nor}),s=>{s.vertexShader=thay(s.vertexShader,'#include <common>',THO+'attribute float aId,aB;uniform sampler2D uCo;uniform float uSiet;varying vec4 vCo;varying vec2 vU;varying float vMo;');s.vertexShader=thay(s.vertexShader,'#include <begin_vertex>','vMo=abs(mod(aId,'+N0.co.length.toFixed(1)+')-'+N0.co.indexOf('thang_bung').toFixed(1)+')<.5?1.:0.;vCo=texture2D(uCo,vec2((aId+.5)/256.,.25));vU=uv;transformed+=objectNormal*(fTho(position)*uTho+aB*vCo.a*(uSiet-.25)*.0048);');
   s.fragmentShader=thay(s.fragmentShader,'#include <common>','varying vec4 vCo;varying vec2 vU;varying float vMo;uniform sampler2D uAo;uniform float uSiet;vec3 gM;');s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',MAUCO);
   s.fragmentShader=thay(s.fragmentShader,'#include <roughnessmap_fragment>','roughnessFactor=mix(.40,.55,gan);');
   s.fragmentShader=s.fragmentShader.replace('#include <aomap_fragment>','float a1=mix(gM.r,max(gM.r,.88),vMo);reflectedLight.indirectDiffuse*=mix(.10,1.,a1);reflectedLight.directDiffuse*=mix(.30,1.,a1);reflectedLight.indirectSpecular*=a1*a1;reflectedLight.directSpecular*=a1;');
   s.fragmentShader=thay(s.fragmentShader,'#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*on*(.03+.05*uSiet)*(1.-gan);')});
  mc.normalScale.set(1.7,1.7);mc.userData={u,ten:'co5'};coM=C.co.map(g=>them(g,mc));
  // mảng cơ dán trên da: ba đỉnh da gần nhất cho vị trí, nên bám da ở mọi tư thế
  const mdan=chinh=>{const md=chen(new MeshStandardMaterial({roughness:.46,normalMap:C.anhco.nor,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),s=>{s.vertexShader=thay(s.vertexShader,'#include <common>',THO+GLSL+VAI+'attribute vec3 aI;attribute vec2 aBa;attribute float aId,aS;uniform sampler2D uCo;uniform float uSiet;varying vec4 vCo;varying vec2 vU;varying float vS,vTay,vRy;uniform vec3 uCt,uCh;');
   s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>','vec3 pa,pb,pc,na,nb,nc;layda(int(aI.x+.5),pa,na);layda(int(aI.y+.5),pb,nb);layda(int(aI.z+.5),pc,nc);vec3 ba=vec3(1.-aBa.x-aBa.y,aBa);vec3 objectNormal=normalize(na*ba.x+nb*ba.y+nc*ba.z);');s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vCo=texture2D(uCo,vec2((aId+.5)/256.,.25));vU=uv;vS=aS;vRy=position.y;vTay=abs(position.x)>.33?dot(vec3(abs(position.x),position.yz)-uCt,uCh):-1.;vec3 transformed=pa*ba.x+pb*ba.y+pc*ba.z+objectNormal*(.0011+.0018*vaiq(position)+fTho(position)*uTho);');s.vertexShader=thay(s.vertexShader,'#include <project_vertex>','{vec4 zq=projectionMatrix*(mvPosition+vec4(0.,0.,.0065,0.));gl_Position.z=zq.z/zq.w*gl_Position.w;}if(vCo.a<.02||(vCo.a>=.75)!='+chinh+')gl_Position=vec4(0.,0.,-3.,1.);');
   s.fragmentShader=thay(s.fragmentShader,'#include <common>','varying vec4 vCo;varying vec2 vU;varying float vS,vTay,vRy;uniform sampler2D uAo;uniform float uSiet;vec3 gM;');s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',MAUCO.replace('gan*mix(.8,.86,on)','gan*.16')+'diffuseColor.a=smoothstep(.12,.52,vS)*smoothstep(.006,-.03,vTay)*smoothstep(.186,.205,vRy)*.95;');
   s.fragmentShader=thay(s.fragmentShader,'#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*(.06+.08*uSiet);')});
  md.normalScale.set(1.3,1.3);md.userData={u,ten:'dan5'+chinh};return md};danM=[false,true].flatMap((c,i)=>{const md=mdan(c);return C.dan.map(g=>themn(g,md,3+i*.5))});
  // cơ sâu đang làm việc: hiện mờ xuyên qua lớp ngoài, chỉ khi nằm gần phía mắt nhìn
  const ms=chen(new MeshStandardMaterial({roughness:.6,normalMap:C.anhco.nor,transparent:true,depthWrite:false}),s=>{s.vertexShader=thay(s.vertexShader,'#include <common>','attribute float aId;uniform sampler2D uCo;varying vec4 vCo;');s.vertexShader=thay(s.vertexShader,'#include <begin_vertex>','vCo=texture2D(uCo,vec2((aId+.5)/256.,.25));float sau=texture2D(uCo,vec2((aId+.5)/256.,.75)).x;');s.vertexShader=thay(s.vertexShader,'#include <project_vertex>','{vec4 zq=projectionMatrix*(mvPosition+vec4(0.,0.,.050,0.));gl_Position.z=zq.z/zq.w*gl_Position.w;}if(vCo.a<.02||sau<.5)gl_Position=vec4(0.,0.,-3.,1.);');
   s.fragmentShader=thay(s.fragmentShader,'#include <common>','varying vec4 vCo;uniform float uDa;');s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','diffuseColor=vec4(vCo.rgb,mix(.66,.58,uDa));');s.fragmentShader=thay(s.fragmentShader,'#include <emissivemap_fragment>','totalEmissiveRadiance+=vCo.rgb*.12;')});
  ms.normalScale.set(1.1,1.1);ms.userData={u,ten:'sau5'};sauM=C.co.map(g=>them(g,ms,4));
  const mx=chen(new MeshStandardMaterial({roughness:.5}),s=>{s.vertexShader=thay(s.vertexShader,'#include <common>',THO+'attribute float aK,aAo;varying float vK,vAo;');s.vertexShader=thay(s.vertexShader,'#include <begin_vertex>','vK=aK;vAo=aAo;transformed+=objectNormal*fTho(position)*uTho;');s.fragmentShader=thay(s.fragmentShader,'#include <common>','varying float vK,vAo;');s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb=vK<.5?vec3(.86,.80,.69):vK<1.5?vec3(.84,.79,.72):vK<2.5?vec3(.50,.33,.30):vec3(.86,.82,.75);');s.fragmentShader=s.fragmentShader.replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=mix(.15,1.,vAo);reflectedLight.directDiffuse*=mix(.4,1.,vAo);reflectedLight.indirectSpecular*=vAo;')});mx.userData={u,ten:'xg3'};xgM=C.xg.map(g=>them(g,mx));if(to_)api.to(...to_);hien()}
 const hien=()=>{const x=u.uDa.value<.5;if(xgM)for(const m of[...xgM,...coM])m.visible=x;if(danM)danM.forEach(m=>m.visible=!x&&nuongx);da.visible=bo.visible=nuongx;daL.visible=!nuongx;boL.castShadow=!nuongx};
 const nM=N0.co.length,DO=new Color('#cf1c12'),CAM=new Color('#ee8a1e'),LAM=new Color('#22a7c9');
 const api={nhom:G,sk,u,napco,nM,
  // to: {mã cơ: mức}, hậu tố '<' chỉ bên trái, '>' chỉ bên phải; mức >= .75 là cơ chính
  to(ds,kieu){to_=[ds,kieu];const a=bang.image.data;a.fill(0);const on=new Uint8Array(256);for(const k in ds){const s=k.slice(-1),m=s==='<'||s==='>'?k.slice(0,-1):k,i=N0.co.indexOf(m);if(i<0){console.warn('khong co co',m);continue}const v=ds[k],c=kieu==='gian'?LAM:v>=.75?DO:CAM;for(const r of[0,1]){if(s==='<'&&r||s==='>'&&!r)continue;const j=(i+r*nM)*4;a[j]=c.r;a[j+1]=c.g;a[j+2]=c.b;a[j+3]=v;on[i+r*nM]=1;if(SAU.has(m))a[1024+j]=1}}bang.needsUpdate=true;
   hien()},
  che(da_){u.uDa.value=da_?1:0;hien()},
  // nhận lưới đã nướng; null thì quay về lưới theo xương
  luoi(g){if(g){u.uG.value=g.tex;u.uLo.value.set(...g.lo);u.uCo3.value.set(...g.co);u.uGi.value.set(0,Math.min(1,g.K-1),g.R,0)}else u.uG.value=null;nuongx=!!g;hien()},
  khung(t,K){const x=Math.min(1,Math.max(0,t))*(K-1),i=Math.min(K-2,Math.floor(x));u.uGi.value.x=Math.max(0,i);u.uGi.value.y=Math.min(K-1,i+1);u.uGi.value.w=K>1?x-i:0},
  mauda(c){u.uMau.value.set(c)},
  // đặt tư thế: q (quaternion) và t (tịnh tiến) của từng xương so với tư thế nghỉ
  dat(q,t){const M=sk.boneMatrices;for(let i=0;i<B;i++){const a=i*4,x=q[a],y=q[a+1],z=q[a+2],w=q[a+3],o=i*16,x2=x+x,y2=y+y,z2=z+z,xx=x*x2,xy=x*y2,xz=x*z2,yy=y*y2,yz=y*z2,zz=z*z2,wx=w*x2,wy=w*y2,wz=w*z2;M[o]=1-yy-zz;M[o+1]=xy+wz;M[o+2]=xz-wy;M[o+3]=0;M[o+4]=xy-wz;M[o+5]=1-xx-zz;M[o+6]=yz+wx;M[o+7]=0;M[o+8]=xz+wy;M[o+9]=yz-wx;M[o+10]=1-xx-yy;M[o+11]=0;M[o+12]=t[i*3];M[o+13]=t[i*3+1];M[o+14]=t[i*3+2];M[o+15]=1}sk.boneTexture.needsUpdate=true;const h=IX.head*16;dau.matrix.fromArray(M,h);dau.matrixWorldNeedsUpdate=true},
  huy(){for(const m of G.children){m.material&&m.material.dispose()}bang.dispose();sk.dispose();for(const m of dau.children)m.material.dispose()}};
 return api}

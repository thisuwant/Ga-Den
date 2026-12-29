// Biến dạng da: tính trước từng khung trên CPU. Xoay theo xương, làm mượt kiểu "delta mush" để khớp không xẹp,
// ép phẳng chỗ tì vào đệm, chia mịn, rồi nén vào ảnh số nguyên cho bộ đổ hình đọc
import {DataTexture,RGBAIntegerFormat,UnsignedShortType,NearestFilter} from 'three';
export const RONG=2048;
let D=null;// dữ liệu nghỉ
export function chuanbi({P,Q,si,sw,n,S,dfine,dmax,mat,giu}){
 // hàng xóm theo cạnh
 const nb=Array.from({length:n},()=>[]),m=Q.length/4;for(let f=0;f<m;f++)for(let a=0;a<4;a++){const x=Q[f*4+a],y=Q[f*4+(a+1)%4];if(!nb[x].includes(y))nb[x].push(y);if(!nb[y].includes(x))nb[y].push(x)}
 const dau=new Uint32Array(n+1);let c=0;for(let i=0;i<n;i++){dau[i]=c;c+=nb[i].length}dau[n]=c;const ke=new Uint16Array(c);for(let i=0,o=0;i<n;i++)for(const j of nb[i])ke[o++]=j;
 const dong=[];for(let i=0;i<n;i++)if(giu[i]<.98)dong.push(i);
 D={P,Q,si,sw,n,m,S,dfine,dmax,dau,ke,giu,dong:Uint16Array.from(dong),a:new Float32Array(n*3),b:new Float32Array(n*3),N:new Float32Array(n*3),del:new Float32Array(n*3),p0:new Float32Array(n*3),x:new Float32Array(n),y:[0,1,2].map(()=>new Float32Array(S.n1)),N1:new Float32Array(S.n1*3),T:mat,dv:new Float32Array(n*3)};
 // độ lệch so với mặt đã làm mượt ở tư thế nghỉ, viết trong khung cục bộ của từng đỉnh
 D.p0.set(P);muot(D.p0);phapq(D.a);const{a,N,del}=D;const t=[0,0,0],bn=[0,0,0];for(const i of D.dong){khung(a,N,i,t,bn);const k=i*3,x=P[k]-a[k],y=P[k+1]-a[k+1],z=P[k+2]-a[k+2];del[k]=x*N[k]+y*N[k+1]+z*N[k+2];del[k+1]=x*t[0]+y*t[1]+z*t[2];del[k+2]=x*bn[0]+y*bn[1]+z*bn[2]}
 return D}
const LAP=26;
function muot(p){let{a,b,dau,ke,dong}=D;a.set(p);b.set(p);for(let r=0;r<LAP;r++){for(let q=0;q<dong.length;q++){const i=dong[q],s=dau[i],e=dau[i+1],w=1/(e-s);let x=0,y=0,z=0;for(let j=s;j<e;j++){const k=ke[j]*3;x+=a[k];y+=a[k+1];z+=a[k+2]}const k=i*3;b[k]=x*w;b[k+1]=y*w;b[k+2]=z*w}const t=a;a=b;b=t}D.a=a;D.b=b}
function phapq(p){const{Q,m,N,n}=D;N.fill(0);for(let f=0;f<m;f++){const A=Q[f*4]*3,B=Q[f*4+1]*3,C=Q[f*4+2]*3,E=Q[f*4+3]*3,ux=p[C]-p[A],uy=p[C+1]-p[A+1],uz=p[C+2]-p[A+2],vx=p[E]-p[B],vy=p[E+1]-p[B+1],vz=p[E+2]-p[B+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(const k of[A,B,C,E]){N[k]+=x;N[k+1]+=y;N[k+2]+=z}}for(let i=0;i<n*3;i+=3){const l=1/(Math.sqrt(N[i]*N[i]+N[i+1]*N[i+1]+N[i+2]*N[i+2])||1);N[i]*=l;N[i+1]*=l;N[i+2]*=l}}
function khung(p,N,i,t,b){const k=i*3,j=D.ke[D.dau[i]]*3,nx=N[k],ny=N[k+1],nz=N[k+2];let x=p[j]-p[k],y=p[j+1]-p[k+1],z=p[j+2]-p[k+2];const d=x*nx+y*ny+z*nz;x-=d*nx;y-=d*ny;z-=d*nz;const l=1/(Math.sqrt(x*x+y*y+z*z)||1);t[0]=x*l;t[1]=y*l;t[2]=z*l;b[0]=ny*t[2]-nz*t[1];b[1]=nz*t[0]-nx*t[2];b[2]=nx*t[1]-ny*t[0]}
// lưới thô ở một tư thế. q,t: xoay và tịnh tiến từng xương; dem: các khối đệm để tì
const MB=new Float32Array(128*12);
export function tho(q,t,dem){const{P,si,sw,n,p0,giu,del,dong}=D,B=q.length/4;for(let i=0;i<B;i++){const a=i*4,x=q[a],y=q[a+1],z=q[a+2],w=q[a+3],o=i*12;MB[o]=1-2*(y*y+z*z);MB[o+1]=2*(x*y-w*z);MB[o+2]=2*(x*z+w*y);MB[o+3]=t[i*3];MB[o+4]=2*(x*y+w*z);MB[o+5]=1-2*(x*x+z*z);MB[o+6]=2*(y*z-w*x);MB[o+7]=t[i*3+1];MB[o+8]=2*(x*z-w*y);MB[o+9]=2*(y*z+w*x);MB[o+10]=1-2*(x*x+y*y);MB[o+11]=t[i*3+2]}
 for(let i=0;i<n;i++){const k=i*3,x=P[k],y=P[k+1],z=P[k+2];let a=0,b=0,c=0;for(let j=0;j<4;j++){const w=sw[i*4+j];if(w===0)continue;const o=si[i*4+j]*12;a+=w*(MB[o]*x+MB[o+1]*y+MB[o+2]*z+MB[o+3]);b+=w*(MB[o+4]*x+MB[o+5]*y+MB[o+6]*z+MB[o+7]);c+=w*(MB[o+8]*x+MB[o+9]*y+MB[o+10]*z+MB[o+11])}p0[k]=a;p0[k+1]=b;p0[k+2]=c}
 muot(p0);const p=D.a;phapq(p);const N=D.N,T=[0,0,0],U=[0,0,0],r=D.b;r.set(p0);for(let h=0;h<dong.length;h++){const i=dong[h];khung(p,N,i,T,U);const k=i*3,g=giu[i],m=1-g;for(let c=0;c<3;c++)r[k+c]=p0[k+c]*g+m*(p[k+c]+N[k+c]*del[k]+T[c]*del[k+1]+U[c]*del[k+2])}
 if(dem&&dem.length)ti(r,dem);return r}
// đẩy da ra khỏi các khối đệm bo góc, rồi làm mượt phần bị đẩy cho mặt tì phẳng tự nhiên
function ti(r,dem){const{n,dv,dau,ke}=D;let co=0;dv.fill(0);for(const d of dem){const e=d.inv,g=d.mat,[hx,hy,hz]=d.b,R=d.r,ex=hx-R,ey=hy-R,ez=hz-R;for(let i=0;i<n;i++){const k=i*3,X=r[k],Y=r[k+1],Z=r[k+2],x=e[0]*X+e[4]*Y+e[8]*Z+e[12];if(x>hx||x<-hx)continue;const y=e[1]*X+e[5]*Y+e[9]*Z+e[13];if(y>hy||y<-hy)continue;const z=e[2]*X+e[6]*Y+e[10]*Z+e[14];if(z>hz||z<-hz)continue;
  const ax=Math.abs(x)-ex,ay=Math.abs(y)-ey,az=Math.abs(z)-ez,ox=Math.max(ax,0),oy=Math.max(ay,0),oz=Math.max(az,0),ol=Math.hypot(ox,oy,oz),s=ol+Math.min(Math.max(ax,ay,az),0)-R;if(s>=0||s<-.075)continue;let nx=0,ny=0,nz=0;if(ol>1e-6){nx=ox/ol*Math.sign(x);ny=oy/ol*Math.sign(y);nz=oz/ol*Math.sign(z)}else if(d.truc===1||ay>=ax&&ay>=az)ny=Math.sign(y);else if(ax>=az)nx=Math.sign(x);else nz=Math.sign(z);const u=-s+.0006;dv[k]+=(g[0]*nx+g[4]*ny+g[8]*nz)*u;dv[k+1]+=(g[1]*nx+g[5]*ny+g[9]*nz)*u;dv[k+2]+=(g[2]*nx+g[6]*ny+g[10]*nz)*u;co=1}}
 if(!co)return;const w=D.a;for(let l=0;l<2;l++){w.set(dv);for(let i=0;i<n;i++){const k=i*3;if(dv[k]||dv[k+1]||dv[k+2])continue;let x=0,y=0,z=0,c=0;for(let j=dau[i];j<dau[i+1];j++){const q=ke[j]*3;x+=dv[q];y+=dv[q+1];z+=dv[q+2];c++}w[k]=x/c*.55;w[k+1]=y/c*.55;w[k+2]=z/c*.55}dv.set(w)}for(let i=0;i<n*3;i++)r[i]+=dv[i]}
// lưới mịn kèm pháp tuyến
function min(r){const{S,x,y,n,dfine,dmax,T,N1}=D,n1=S.n1,[X,Y,Z]=y;for(let c=0;c<3;c++){for(let i=0;i<n;i++)x[i]=r[i*3+c];S.out(x,y[c])}
 const phap=()=>{N1.fill(0);for(let i=0;i<T.length;i+=3){const a=T[i],b=T[i+1],c=T[i+2],ux=X[b]-X[a],uy=Y[b]-Y[a],uz=Z[b]-Z[a],vx=X[c]-X[a],vy=Y[c]-Y[a],vz=Z[c]-Z[a],p=uy*vz-uz*vy,q=uz*vx-ux*vz,s=ux*vy-uy*vx;let k=a*3;N1[k]+=p;N1[k+1]+=q;N1[k+2]+=s;k=b*3;N1[k]+=p;N1[k+1]+=q;N1[k+2]+=s;k=c*3;N1[k]+=p;N1[k+1]+=q;N1[k+2]+=s}for(let i=0;i<n1*3;i+=3){const l=1/(Math.sqrt(N1[i]*N1[i]+N1[i+1]*N1[i+1]+N1[i+2]*N1[i+2])||1);N1[i]*=l;N1[i+1]*=l;N1[i+2]*=l}};
 phap();const h=dmax/127;for(let i=0;i<n1;i++){const d=dfine[i]*h;if(d){X[i]+=N1[i*3]*d;Y[i]+=N1[i*3+1]*d;Z[i]+=N1[i*3+2]*d}}phap()}
// nướng cả động tác. khung: [{q,t,dem}], trả về bộ sinh để chia nhỏ thời gian
export function*nuongda(ks){const n1=D.S.n1,R=Math.ceil(n1/RONG),K=ks.length;let lo=[9,9,9],hi=[-9,-9,-9];const tam=[];for(const k of ks){const r=tho(k.q,k.t,k.dem).slice();tam.push(r);for(let i=0;i<r.length;i++){const c=i%3;if(r[i]<lo[c])lo[c]=r[i];if(r[i]>hi[c])hi[c]=r[i]}yield 0}
 lo=lo.map(v=>v-.03);hi=hi.map(v=>v+.03);const s=lo.map((v,c)=>65535/(hi[c]-v)),d=new Uint16Array(RONG*R*K*4),[X,Y,Z]=D.y,N=D.N1;
 for(let f=0;f<K;f++){min(tam[f]);let o=f*RONG*R*4;for(let i=0;i<n1;i++,o+=4){d[o]=(X[i]-lo[0])*s[0];d[o+1]=(Y[i]-lo[1])*s[1];d[o+2]=(Z[i]-lo[2])*s[2];const x=N[i*3],y=N[i*3+1],z=N[i*3+2],l=1/(Math.abs(x)+Math.abs(y)+Math.abs(z)||1);let u=x*l,v=y*l;if(z<0){const a=u;u=(1-Math.abs(v))*(a>=0?1:-1);v=(1-Math.abs(a))*(v>=0?1:-1)}d[o+3]=((u*.5+.5)*255+.5|0)<<8|((v*.5+.5)*255+.5|0)}yield 1}
 const t=new DataTexture(d,RONG,R*K,RGBAIntegerFormat,UnsignedShortType);t.internalFormat='RGBA16UI';t.minFilter=t.magFilter=NearestFilter;t.generateMipmaps=false;t.unpackAlignment=8;t.needsUpdate=true;t.onUpdate=()=>{t.image.data=null};return{tex:t,K,R,lo,co:hi.map((v,c)=>v-lo[c]),tho:tam}}
export const GLSL=`uniform highp usampler2D uG;uniform vec3 uLo,uCo3;uniform vec4 uGi;
vec3 giaima(uint p){vec2 e=vec2(float(p>>8u),float(p&255u))/127.5-1.;vec3 v=vec3(e,1.-abs(e.x)-abs(e.y));float t=max(-v.z,0.);v.x+=v.x>=0.?-t:t;v.y+=v.y>=0.?-t:t;return normalize(v);}
void layda(int i,out vec3 p,out vec3 n){int R=int(uGi.z);ivec2 a=ivec2(i%${RONG},i/${RONG});uvec4 A=texelFetch(uG,a+ivec2(0,int(uGi.x)*R),0),B=texelFetch(uG,a+ivec2(0,int(uGi.y)*R),0);p=uLo+mix(vec3(A.xyz),vec3(B.xyz),uGi.w)/65535.*uCo3;n=normalize(mix(giaima(A.w),giaima(B.w),uGi.w));}`;

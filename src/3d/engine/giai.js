// Bộ giải tư thế: từ mô tả bài tập ra góc xoay của từng xương
import {Vector3,Quaternion,Matrix4} from 'three';
import {XG,CHA,J0,IX,degiay} from './than.js';
export const V=(x=0,y=0,z=0)=>new Vector3(x,y,z),D=Math.PI/180,kep=(x,a,b)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
export const qx=a=>new Quaternion().setFromAxisAngle(V(1),a*D),qy=a=>new Quaternion().setFromAxisAngle(V(0,1),a*D),qz=a=>new Quaternion().setFromAxisAngle(V(0,0,1),a*D),qa=(v,a)=>new Quaternion().setFromAxisAngle(v,a);
const mul=(...q)=>{const r=q[0].clone();for(let i=1;i<q.length;i++)r.multiply(q[i]);return r},inv=q=>q.clone().invert(),I=new Quaternion();
const basis=(u,v)=>{const a=u.clone().normalize(),b=v.clone().addScaledVector(a,-v.dot(a)).normalize();return new Matrix4().makeBasis(a,b,a.clone().cross(b))};
const align=(u0,v0,u,v)=>new Quaternion().setFromRotationMatrix(basis(u,v).multiply(basis(u0,v0).transpose()));
const phan=(q,f)=>I.clone().slerp(q.w<0?new Quaternion(-q.x,-q.y,-q.z,-q.w):q,f);
const goc_quanh=(q,ax)=>{const s=q.x*ax.x+q.y*ax.y+q.z*ax.z;let a=2*Math.atan2(s,q.w);while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a};
const vung=(a,b)=>new Quaternion().setFromUnitVectors(a.clone().normalize(),b.clone().normalize());
// ---- nắm tay ôm thanh 28 mm nằm chéo 12 độ trong lòng bàn tay (góc giải bằng tối ưu hoá, độ): khép, ba khớp gập; ngón cái: ba vectơ xoay theo (h,n,k)
const NGON={2:[8.4,20,34,37],3:[-7.7,30.5,44,46],4:[-17.5,32,34,37],5:[-23.4,14,24,28]},CAI=[[-35,22.3,-7.9],[1.6,-11.9,16],[1.6,-2.9,-28.3]];
// ---- số đo nghỉ
export const R0={};export let HONG;
const TS=['.L','.R'];
export function do_nghi(){if(R0.L)return;HONG=J0['upperleg01.L'].clone().add(J0['upperleg01.R']).multiplyScalar(.5);
 for(const s of TS){const j=b=>J0[b+s],sub=(a,b)=>j(a).clone().sub(j(b)),L=s==='.L',u=sub('lowerarm01','upperarm01'),f=sub('wrist','lowerarm01'),h=sub('finger3-1','wrist').normalize();let k=sub('finger2-1','finger5-1');k.addScaledVector(h,-k.dot(h)).normalize();
  const n=h.clone().cross(k);if(n.dot(sub('finger3-3','finger3-1'))<0)n.negate();
  const t=sub('lowerleg01','upperleg01'),c=sub('foot','lowerleg01');
  R0[s[1]]={s,L,sg:L?1:-1,S:j('upperarm01'),E:j('lowerarm01'),W:j('wrist'),u,f,h,k,n,la:u.length(),lb:f.length(),cr:f.clone().addScaledVector(u,-f.dot(u)/u.lengthSq()).normalize(),hin:null,nam:h.clone().multiplyScalar(.083).addScaledVector(n,.035),gk:k.clone().multiplyScalar(Math.cos(12*D)).addScaledVector(h,Math.sin(12*D)),H:j('upperleg01'),K:j('lowerleg01'),A:j('foot'),B:j('toe'),t,c,lt:t.length(),lc:c.length(),fr:V(0,0,1)};const r=R0[s[1]];r.hin=u.clone().cross(f).normalize()}
}
// từ trục vợt R và mặt vợt F suy ra hướng bàn tay h, ngón cái k của tay r
function tayvot(r,R,F,g,a){const s0=Math.sign(r.h.clone().cross(r.k).dot(r.n)),n=F.clone().applyAxisAngle(R,g*D),q=n.clone().multiplyScalar(-s0).cross(R),k=R.clone().multiplyScalar(Math.cos(a)).addScaledVector(q,-Math.sin(a)),h=R.clone().multiplyScalar(Math.sin(a)).addScaledVector(q,Math.cos(a));return{h,k,n}}
// trục vợt và pháp tuyến mặt thuận. vm: mặt thuận hướng tới đâu; hoặc pm: lòng bàn tay phải hướng tới đâu
export const matvot=P=>{const R=V(...P.vt).normalize(),F=V(...(P.pm||P.vm));F.addScaledVector(R,-F.dot(R)).normalize();if(P.pm)F.applyAxisAngle(R,-(P.gk||0)*D);return[R,F]};
const truvot=q=>{const k=new Quaternion(...q).normalize();return[V(0,1,0).applyQuaternion(k),V(0,0,1).applyQuaternion(k)]};
export const vq_=P=>{const[R,F]=matvot(P),q=new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(R.clone().cross(F),R,F));return[q.x,q.y,q.z,q.w]};
const FS=[['spine05',.17,.03,.14],['spine04',.21,.07,.2],['spine03',.22,.16,.24],['spine02',.21,.34,.26],['spine01',.19,.40,.16]],FN=[['neck01',.28],['neck02',.27],['neck03',.2],['head',.25]];
const KL={dau:.0694,than1:.1596,than2:.1633,than3:.1117,ua:.0271,la:.0162,tay:.0061,dui:.1416,cang:.0433,ban:.0137};// tỉ lệ khối lượng (de Leva 1996)
function ik(A,T,a,b,pole){const d=T.clone().sub(A);let L=d.length();const m=(a+b)*.9995;if(L>m){d.multiplyScalar(m/L);L=m}L=Math.max(L,Math.abs(a-b)+.02);const n=d.clone().normalize(),c=kep((a*a+L*L-b*b)/(2*a*L),-1,1),h=a*Math.sqrt(1-c*c),p=pole.clone().addScaledVector(n,-pole.dot(n));if(p.lengthSq()<1e-8)p.set(0,0,1).addScaledVector(n,-n.z);p.normalize();return[A.clone().addScaledVector(n,a*c).addScaledVector(p,h),A.clone().addScaledVector(n,L)]}
const ben=(P,k,s)=>{const R=s==='R';if(R&&P[k+'r']!==undefined)return Array.isArray(P[k+'r'])?V(...P[k+'r']):P[k+'r'];const v=P[k];return Array.isArray(v)?V(R?-v[0]:v[0],v[1],v[2]):v};
/* Tư thế P (mét, y lên, mặt hướng +z, bên trái +x, sàn y=0):
 at: tâm giữa hai khớp háng; pit/yaw/rol: nghiêng chậu; sp/tw/sb: gập, xoay, nghiêng cột sống; nk/ny: gật, quay đầu
 u,f: hướng bắp tay, cẳng tay (bên trái; bên phải soi gương hoặc ur,fr)   hw: điểm nắm cố định, ep: hướng khuỷu
 th: hướng ngón cái; hd: hướng bàn tay; wr: gập cổ tay; g: độ nắm; el: nâng vai; pr: đưa bả vai ra sau(+)
 ft: vị trí cổ chân, kp: hướng gối; hoặc t,s: hướng đùi, cẳng chân; fp: chúi mũi chân; fy: xoay mũi chân ra; fs: bàn chân theo cẳng chân; to: gập ngón chân */
// góc xoắn đi liền mạch từ khung trước sang khung sau, không nhảy qua mốc 180°
export const LM={bat:0,v:{}};const lien=(k,a)=>{if(!LM.bat)return a;const p=LM.v[k];if(p!==undefined)a+=2*Math.PI*Math.round((p-a)/(2*Math.PI));LM.v[k]=a;return a};
export const SAN=.008;// đế giày
export const TL=[-.030,-.096];// thanh đòn trên lưng, so với gốc cổ
export function giai(P,grips){
 const Q={},X={},Tr={},Qp=mul(qy(P.yaw||0),qx(P.pit||0),qy(P.lan||0),qz(P.rol||0)),at=V(...P.at);at.y-=SAN;
 Q.root=Qp;X.root=at.clone().add(J0.root.clone().sub(HONG).applyQuaternion(Qp));
 const dat=(b,p,q)=>{X[b]=X[p].clone().add(J0[b].clone().sub(J0[p]).applyQuaternion(Q[p]));Q[b]=q};
 let q=Qp,p='root';for(const[b,a,t,n]of FS){q=mul(q,qy((P.tw||0)*t),qx((P.sp||0)*a),qz((P.sb||0)*n));dat(b,p,q);p=b}
 for(const[b,a]of FN){q=mul(q,qx((P.nk||0)*a),qy((P.ny||0)*a));dat(b,p,q);p=b}
 const o={Q,X,Tr,nam:{},truc:{},long:{},S:{},E:{},W:{},H:{},K:{},A:{},B:{},goc:{}},Cq=Q.spine01,Ci=inv(Cq);
 // cầm vợt: vt = hướng cán tới đầu vợt, vm = hướng mặt vợt đánh tới, gk = kiểu cầm (độ), lt = tay trái đặt trên vợt (0..1), ld = vị trí trên cán
 let vot=null;if(P.vq||P.vt){const[R,Fm]=P.vq?truvot(P.vq):matvot(P);vot={R,F:Fm,...tayvot(R0.R,R,Fm,P.gk||0,(P.ga??38)*D)};if(P.lt>0){const l=tayvot(R0.L,R,Fm.clone().negate(),-(P.gkl??0),(P.gal??38)*D);vot.L=l;vot.Lp=V(...P.hwr).addScaledVector(R,P.ld??.095)}}
 // một chân: từ cổ chân (ft) hoặc hướng đùi, cẳng chân (t,s)
 const chan=s=>{const r=R0[s],sg=r.sg,H=X.root.clone().add(r.H.clone().sub(J0.root).applyQuaternion(Qp)),ft=s==='R'&&P.tr&&!P.ftr?null:ben(P,'ft',s),kp=ben(P,'kp',s)||V(sg*.12,0,1),fsb=s==='R'?P.fsr??(ft&&P.ftr?0:P.fs):P.fs;let K,A,T,Cg;
  if(ft){const f2=ft.clone();f2.y-=SAN;
   // đế giày không lún sàn (hoặc bục be=[cao, mép z]); cs: hở dưới chừng này thì hạ cho chạm
   if(!fsb&&(P.sy??0)>-5){const Qg=mul(qy(P.fw||0),qy(sg*(ben(P,'fy',s)??8)),qx(ben(P,'fp',s)||0)),Qm=mul(Qg,qx(-(ben(P,'to',s)||0)));let th=-9;for(const[g,p]of degiay()[s]){const v=g?p.clone().sub(r.B).applyQuaternion(Qm).add(r.B.clone().sub(r.A).applyQuaternion(Qg)):p.clone().sub(r.A).applyQuaternion(Qg),nen=P.be?(v.z+f2.z>P.be[1]?P.be[0]:0):P.sy??0;th=Math.max(th,nen-SAN-f2.y-v.y)}if(th>0||P.cs&&th>-P.cs)f2.y+=th}
   [K,A]=ik(H,f2,r.lt,r.lc,kp);T=K.clone().sub(H).normalize();Cg=A.clone().sub(K).normalize()}else{T=ben(P,'t',s).normalize();Cg=ben(P,'s',s).normalize();K=H.clone().addScaledVector(T,r.lt);A=K.clone().addScaledVector(Cg,r.lc)}
  return{H,K,A,T,Cg,ft,kp,fsb}};
 // thanh đòn nằm trong nếp gấp hông: tiếp xúc cả bụng dưới lẫn mặt trước đùi
 if(P.bam&&P.bam[0]==='hong'){const T=chan('L').T.applyQuaternion(inv(Qp)),f=Math.atan2(T.z,-T.y),R=P.bk??.045,z=.104+R,h2=.080+R,y=f<.12?-.01:kep((h2-z*Math.cos(f))/Math.sin(f),-.012,.15);o.bh=V(0,y,z).applyQuaternion(Qp).add(at)}
 for(const s of['L','R']){const r=R0[s],sg=r.sg,b=k=>k+r.s;let hw=grips?grips[s]:ben(P,'hw',s);if(P.bam){const[k,x,y,z]=P.bam;hw=k==='hong'?o.bh.clone():k==='vai'?V(0,X.neck01.y+y,z):k==='goi'?(()=>{const c=chan('L'),d=V(0,c.T.y,c.T.z).normalize(),n=V(0,d.z,-d.y);return c.K.clone().addScaledVector(d,-.085+z).addScaledVector(n,.120+y)})():V(0,y??TL[0],z??TL[1]).applyQuaternion(Q.spine01).add(X.neck01);hw.x=sg*x}if(P.bc&&s==='L'){const c=chan('L'),f=c.T.clone().sub(c.Cg);f.addScaledVector(c.Cg,-f.dot(c.Cg)).normalize();hw=c.A.clone().addScaledVector(f,P.bc===1?.062:P.bc).addScaledVector(c.Cg,-.02)}let U=ben(P,'u',s),F=ben(P,'f',s);const th=(P.tt&&ben(P,'th',s)?ben(P,'th',s).applyQuaternion(Q.spine01):ben(P,'th',s))||V(-sg,0,0),wr=ben(P,'wr',s)||0,el=ben(P,'el',s),pr=ben(P,'pr',s)||0,hd=ben(P,'hd',s);if(P.tt){if(U)U.applyQuaternion(Q.spine01);if(F)F.applyQuaternion(Q.spine01)}let pole=grips&&grips.ep?grips.ep[s]:ben(P,'ep',s)||V(0,-1,0);let co=null;if(vot){if(s==='R')co=align(r.h,r.k,vot.h,vot.k);else if(vot.L){co=align(r.h,r.k,vot.L.h,vot.L.k);if(P.lt<1&&hw){hw=hw.clone().lerp(vot.Lp,P.lt)}else hw=vot.Lp}}
  X[b('clavicle')]=X.spine01.clone().add(J0[b('clavicle')].clone().sub(J0.spine01).applyQuaternion(Cq));let Sp,E,W,QH,c;
  for(let it=0;it<(hw?6:2);it++){
   const d=(it||!hw)&&U?U.clone():V(sg*.3,-1,0),lc=d.applyQuaternion(Ci).normalize(),an=Math.acos(kep(-lc.y,-1,1))/D,si=Math.sin(Math.min(an,90)*D),e=(el??0)+Math.max(0,an-25)*.15,fw=kep(lc.z,-1,1)*si*(lc.z>0?11:14)-pr,ra=kep(lc.x*sg,-1,1);
   const qc=mul(Cq,qz(sg*e),qy(-sg*fw));Q[b('clavicle')]=qc;Sp=X[b('clavicle')].clone().add(r.S.clone().sub(J0[b('clavicle')]).applyQuaternion(qc));
   if(hw){const g=QH?r.nam.clone().applyQuaternion(QH):(F||V(0,1,0)).clone().normalize().multiplyScalar(.09);[E,W]=ik(Sp,hw.clone().sub(g),r.la,r.lb,pole);U=E.clone().sub(Sp).normalize();F=W.clone().sub(E).normalize()}
   else{U=U.clone().normalize();F=F.clone().normalize();E=Sp.clone().addScaledVector(U,r.la);W=E.clone().addScaledVector(F,r.lb)}
   c=F.clone().addScaledVector(U,-F.dot(U));const st=c.length();if(st<.16){const pp=hw?pole.clone().negate():(ben(P,'cr',s)||V(0,0,1));pp.addScaledVector(U,-pp.dot(U)).normalize();c.normalize().multiplyScalar(st/.16).add(pp.multiplyScalar(1-st/.16))}
   const h1=U.clone().cross(c).normalize(),N=align(r.f,r.hin,F,h1),hv=hd||F,xt=ben(P,'xt',s);if(xt!==undefined)th.copy(r.k).applyQuaternion(N).applyAxisAngle(F,sg*xt*D);QH=align(r.h,r.k,hv,th);if(!hd&&xt===undefined&&ben(P,'th',s)&&(ben(P,'g',s)??1)>.55){const nn=r.n.clone().applyQuaternion(QH),gk=r.gk.clone().applyQuaternion(QH),tp=th.clone().addScaledVector(nn,-th.dot(nn)).normalize(),de=Math.atan2(nn.dot(gk.clone().cross(tp)),gk.dot(tp));QH=mul(qa(nn,kep(de,-24*D,24*D)),QH)}if(co)QH=s==='R'?co:QH.slerp(co,P.lt);if(wr)QH=mul(qa(r.k.clone().applyQuaternion(QH),(r.L?-1:1)*wr*D),QH);
   const fd=r.f.clone().normalize(),tw=lien('tw'+s,goc_quanh(mul(inv(N),QH),fd));o.goc['xoay'+s]=tw/D*sg;{const Nt=mul(N,qa(fd,tw)),hh=r.h.clone().applyQuaternion(QH),f0=r.h.clone().applyQuaternion(Nt);o.goc['gap'+s]=Math.atan2(hh.dot(r.n.clone().applyQuaternion(Nt)),hh.dot(f0))/D;o.goc['lech'+s]=Math.atan2(hh.dot(r.k.clone().applyQuaternion(Nt)),hh.dot(f0))/D}
   Q[b('lowerarm01')]=mul(N,qa(fd,tw*.25));Q[b('lowerarm02')]=mul(N,qa(fd,tw*.72));Q[b('wrist')]=QH;
   const Qu=align(r.u,r.cr,U,c),rel=mul(inv(qc),Qu),ud=r.u.clone().normalize(),sw=vung(ud,ud.clone().applyQuaternion(rel)),tq=mul(inv(sw),rel),ta=lien('ta'+s,(a=>(a>117?a-360:a<-243?a+360:a)*sg*D)(goc_quanh(tq,ud)*sg/D));o.goc['xoayvai'+s]=ta/D*sg;
   Q[b('shoulder01')]=mul(qc,phan(sw,.34));Q[b('upperarm01')]=mul(qc,sw,qa(ud,ta*.32));Q[b('upperarm02')]=mul(qc,sw,qa(ud,ta))}
  X[b('shoulder01')]=null;Tr[b('shoulder01')]=Sp.clone().sub(r.S.clone().applyQuaternion(Q[b('shoulder01')]));
  X[b('upperarm01')]=Sp;X[b('upperarm02')]=Sp.clone().add(J0[b('upperarm02')].clone().sub(r.S).applyQuaternion(Q[b('upperarm01')]));Tr[b('upperarm02')]=Sp.clone().sub(r.S.clone().applyQuaternion(Q[b('upperarm02')]));
  X[b('lowerarm01')]=E;X[b('lowerarm02')]=E.clone().add(J0[b('lowerarm02')].clone().sub(r.E).applyQuaternion(Q[b('lowerarm01')]));Tr[b('lowerarm02')]=E.clone().sub(r.E.clone().applyQuaternion(Q[b('lowerarm02')]));X[b('wrist')]=W;
  o.S[s]=Sp;o.E[s]=E;o.W[s]=W;o.nam[s]=W.clone().add(r.nam.clone().applyQuaternion(QH));o.truc[s]=r.gk.clone().applyQuaternion(QH);o.long[s]=r.n.clone().applyQuaternion(QH);o.goc['khuyu'+s]=180-U.angleTo(F)/D;o.goc['cotay'+s]=F.angleTo(r.h.clone().applyQuaternion(QH))/D;o.goc['dang'+s]=U.angleTo(V(0,-1,0).applyQuaternion(Cq))/D;
  // ngón tay cuộn quanh trục khớp ngón
  const g=ben(P,'g',s)??1,gt=ben(P,'gt',s)??g,cu=new Vector3().crossVectors(r.h,r.n).normalize();
  for(let i=2;i<=5;i++){let p=b('wrist');const[kh,...ag]=NGON[i];ag.forEach((a,j)=>{const n=b(`finger${i}-${j+1}`);let q=mul(Q[p],qa(cu,a*g*D));if(!j)q=mul(q,qa(r.n,-r.sg*kh*Math.min(1,g)*D));dat(n,p,q);p=n})}
  {let p=b('wrist');CAI.forEach((v,j)=>{const n=b(`finger1-${j+1}`),ax=V().addScaledVector(r.h,v[0]).addScaledVector(r.n,v[1]).addScaledVector(r.k,v[2]),L=ax.length();dat(n,p,mul(Q[p],qa(ax.multiplyScalar(1/L),-r.sg*L*Math.min(1.25,gt)*D)));p=n})}
  // chân
  const{H,K,A,T,Cg,ft,kp,fsb}=chan(s);
  let f=T.clone().sub(Cg);f.addScaledVector(T,-f.dot(T));const bl=f.length();if(bl<.14){const k2=kp.clone().addScaledVector(T,-kp.dot(T)).normalize();f.normalize().multiplyScalar(bl/.14).add(k2.multiplyScalar(1-bl/.14))}
  const Qt=align(r.t,r.fr,T,f),rt=mul(inv(Qp),Qt),td=r.t.clone().normalize(),s1=vung(td,td.clone().applyQuaternion(rt)),t1=lien('t1'+s,goc_quanh(mul(inv(s1),rt),td));
  Q[b('pelvis')]=mul(Qp,phan(s1,.26));Tr[b('pelvis')]=H.clone().sub(r.H.clone().applyQuaternion(Q[b('pelvis')]));X[b('pelvis')]=null;Q[b('upperleg01')]=mul(Qp,s1,qa(td,t1*.4));Q[b('upperleg02')]=mul(Qp,s1,qa(td,t1));X[b('upperleg01')]=H;Tr[b('upperleg02')]=H.clone().sub(r.H.clone().applyQuaternion(Q[b('upperleg02')]));X[b('upperleg02')]=null;
  let f3=T.clone().sub(Cg);f3.addScaledVector(Cg,-f3.dot(Cg));if(f3.length()<.14){const k2=kp.clone().addScaledVector(Cg,-kp.dot(Cg)).normalize();const l=f3.length();f3.normalize().multiplyScalar(l/.14).add(k2.multiplyScalar(1-l/.14))}
  const Qc=align(r.c,r.fr,Cg,f3),fp=ben(P,'fp',s)||0,fy=ben(P,'fy',s)??8,Qf=fsb?mul(Qc,qx(fp)):mul(qy(P.fw||0),qy(sg*fy),qx(fp));
  Q[b('lowerleg01')]=Qc;Q[b('lowerleg02')]=Qc;X[b('lowerleg01')]=K;X[b('lowerleg02')]=null;Tr[b('lowerleg02')]=K.clone().sub(r.K.clone().applyQuaternion(Qc));Q[b('foot')]=Qf;X[b('foot')]=A;dat(b('toe'),b('foot'),mul(Qf,qx(-(ben(P,'to',s)||0))));
  o.H[s]=H;o.K[s]=K;o.A[s]=A;o.B[s]=X[b('toe')];o.goc['goi'+s]=180-T.angleTo(Cg)/D;o.goc['hong'+s]=T.clone().negate().angleTo(V(0,1,0).applyQuaternion(Qp))/D}
 // trọng tâm
 const cm=V(),ad=(m,p)=>cm.addScaledVector(p,m),mid=(a,b,t)=>a.clone().lerp(b,t);ad(KL.dau,X.head.clone().add(V(0,.07,.03).applyQuaternion(Q.head)));ad(KL.than1,X.spine01.clone().add(V(0,.08,.055).applyQuaternion(Q.spine01)));ad(KL.than2,X.spine03.clone().add(V(0,.09,.045).applyQuaternion(Q.spine03)));ad(KL.than3,at.clone().add(V(0,.05,.01).applyQuaternion(Qp)));
 for(const s of['L','R']){ad(KL.ua,mid(o.S[s],o.E[s],.577));ad(KL.la,mid(o.E[s],o.W[s],.457));ad(KL.tay,o.nam[s]);ad(KL.dui,mid(o.H[s],o.K[s],.41));ad(KL.cang,mid(o.K[s],o.A[s],.446));ad(KL.ban,mid(o.A[s],o.B[s],.5))}
 o.tt=cm;o.at=at;return o}
// ghi ra mảng: quaternion và tịnh tiến từng xương
export function xuat(o,q,t){for(let i=0;i<XG.length;i++){const b=XG[i],a=o.Q[b],T=o.Tr[b]||o.X[b].clone().sub(J0[b].clone().applyQuaternion(a));q[i*4]=a.x;q[i*4+1]=a.y;q[i*4+2]=a.z;q[i*4+3]=a.w;t[i*3]=T.x;t[i*3+1]=T.y+SAN;t[i*3+2]=T.z}}
const num=(a,b,t)=>Array.isArray(a)?a.map((v,i)=>typeof v==='number'?lerp(v,(b||a)[i],t):v):typeof a==='number'?lerp(a,b??a,t):a;
export const tron=(A,Z,t)=>{const o={};for(const k of new Set([...Object.keys(A),...Object.keys(Z)]))o[k]=num(A[k]??(typeof Z[k]==='number'?0:Z[k]),Z[k]??(typeof A[k]==='number'?0:A[k]),t);return o};
// nội suy nhiều mốc: Hermite đơn điệu theo thời gian, từng thành phần
function nhieumoc(K,t,vong){const n=K.length;let i=0;while(i<n-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],h=b[0]-a[0],x=kep((t-a[0])/h,0,1),keys=new Set(K.flatMap(k=>Object.keys(k[1]))),o={};
 const g=(k,j,c)=>{const v=K[j][1][k];return c===undefined?v:v[c]},m=(k,j,c)=>{const dau=j===0||j===n-1;if(dau&&!vong)return 0;const y0=dau?g(k,n-2,c):g(k,j-1,c),y1=dau?g(k,0,c):g(k,j,c),y2=dau?g(k,1,c):g(k,j+1,c),d0=((dau?g(k,n-1,c):y1)-y0)/(dau?K[n-1][0]-K[n-2][0]:K[j][0]-K[j-1][0]),d1=(y2-y1)/(dau?K[1][0]-K[0][0]:K[j+1][0]-K[j][0]);if(d0*d1<=0)return 0;return 2*d0*d1/(d0+d1)*.5+(d0+d1)/2*.5},f=(k,c)=>{const p0=g(k,i,c),p1=g(k,i+1,c),x2=x*x,x3=x2*x;return p0*(2*x3-3*x2+1)+m(k,i,c)*h*(x3-2*x2+x)+p1*(-2*x3+3*x2)+m(k,i+1,c)*h*(x3-x2)};
 for(const k of keys){const v=g(k,i);o[k]=typeof v==='number'?f(k):Array.isArray(v)?v.map((_,c)=>f(k,c)):v}
 // chân đổi chỗ trên sàn thì nhấc lên, không trượt lê
 for(const[k,q]of[['ft','fp'],['ftr','fpr']]){const A=a[1][k],Z=b[1][k];if(!A||!Z||A[1]>.106||Z[1]>.106)continue;const d=Math.hypot(Z[0]-A[0],Z[2]-A[2]);if(d<.05)continue;const e=kep((x-.12)/.76,0,1),s=e*e*(3-2*e),n=Math.sin(Math.PI*e);o[k]=[lerp(A[0],Z[0],s),lerp(A[1],Z[1],s)+Math.min(.09,.025+d*.16)*n*n,lerp(A[2],Z[2],s)];o[q]=(o[q]||0)+(1-e)*26*n}
 return o}
// mốc nào thiếu thông số thì lấy giá trị của mốc gần nhất có khai báo
const dien=K=>{for(const k of new Set(K.flatMap(m=>Object.keys(m[1])))){let i=K.findIndex(m=>m[1][k]!==undefined),v=K[i][1][k];if(i>0&&/^(fpr?|tor?|sp|sb|nk|ny|tw|yaw|rol|pit|lan|pr|wr)$/.test(k))v=0;for(const m of K){if(m[1][k]===undefined)m[1]={...m[1],[k]:v};else v=m[1][k]}}
 if(K[0][1].vq){let p=null;K=K.map(([t,k])=>{let q=k.vq;if(p&&q[0]*p[0]+q[1]*p[1]+q[2]*p[2]+q[3]*p[3]<0)q=q.map(v=>-v);p=q;return[t,{...k,vq:q}]})}return K};
// chuỗi tư thế mốc của một động tác (đã cộng dồn)
export const mocs=(X,g)=>{let c=g;return dien(X.khoa.map(([x,k],i)=>{c=k?lap(c,k):{...g};const kq=X.kq&&X.kq[i],m={...c,...(kq||{})};if(m.vt&&!m.vq)m.vq=vq_(c);delete m.vt;delete m.vm;delete m.pm;delete m.uf;return[x,m]}))};
const lap=(a,b)=>{const r={...a};if(b.pm)delete r.vm;if(b.vm)delete r.pm;for(const k in b)r[k]=b[k];return r};
// tư thế ở vị trí t (0..1)
export function khung(X,t,bt){do_nghi();const g=bt?{...X.p,...(bt.p||{})}:X.p;let P,gr=null;
 if(X.khoa){const K=bt?mocs(X,g):(X._K||(X._K=mocs(X,g)));P=nhieumoc(K,t,X.vong)}
 else{const A={...g,...X.a,...(bt?.a||{})},Z={...g,...X.a,...X.b,...(bt?.b||{})};P=tron(A,Z,t);
  if(X.giua){// lồi/lõm giữa đường đi
   const k=4*t*(1-t);for(const n in X.giua){const v=X.giua[n];P[n]=Array.isArray(v)?P[n].map((x,i)=>x+v[i]*k):(P[n]||0)+v*k}}
  if(X.thang){const a=giai(A),z=giai(Z);gr={L:a.nam.L.lerp(z.nam.L,t),R:a.nam.R.lerp(z.nam.R,t),ep:{}};const cg=(bt&&bt.cong)||X.cong;if(cg){const k=4*t*(1-t);for(const s of['L','R']){gr[s].x+=cg[0]*k*(s==='L'?1:-1);gr[s].y+=cg[1]*k;gr[s].z+=cg[2]*k}}for(const s of['L','R']){const p=o=>{const d=o.W[s].clone().sub(o.S[s]).normalize(),e=o.E[s].clone().sub(o.S[s]);return e.addScaledVector(d,-e.dot(d)).normalize()};gr.ep[s]=p(a).lerp(p(z),t).normalize();gr[s].y+=0}}}
 let o=giai(P,gr);
 // ghim vai (gS: [y,z]) hoặc khuỷu (gE: [y,z], gEL: [x,y,z]) đứng yên một chỗ
 if(P.gS||P.gE||P.gEL)for(let i=0;i<4;i++){const k=P.gEL?o.E.L:P.gE?o.E.L.clone().lerp(o.E.R,.5):o.S.L.clone().lerp(o.S.R,.5),y=k.y+SAN,d=P.gEL?[P.gEL[0]-k.x,P.gEL[1]-y,P.gEL[2]-k.z]:[0,(P.gE||P.gS)[0]-y,(P.gE||P.gS)[1]-k.z];if(Math.abs(d[0])+Math.abs(d[1])+Math.abs(d[2])<3e-4)break;P.at=P.at.map((v,j)=>v+d[j]);o=giai(P,gr)}
 // tự giữ thăng bằng: dời chậu để trọng tâm (người + tạ) rơi giữa bàn chân
 if(X.can){const kg=X.kg||0,ng=66;for(let i=0;i<5;i++){const w=kg?o.tt.clone().multiplyScalar(ng).addScaledVector(o.nam.L,kg/2).addScaledVector(o.nam.R,kg/2).multiplyScalar(1/(ng+kg)):o.tt,m=X.can===2?o.A.L.clone().lerp(o.B.L,.45):o.A.L.clone().lerp(o.B.L,.45).add(o.A.R.clone().lerp(o.B.R,.45)).multiplyScalar(.5),dz=(m.z-w.z)*.85,dx=X.can===2?(m.x-w.x)*.85:0;if(Math.abs(dz)+Math.abs(dx)<4e-4)break;P.at=[P.at[0]+dx,P.at[1],P.at[2]+dz];if(gr&&!X.codinh){gr.L.z+=dz;gr.R.z+=dz}o=giai(P,gr)}}
 o.P=P;return o}

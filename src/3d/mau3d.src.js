import {Scene,PerspectiveCamera,WebGLRenderer,BufferGeometry,BufferAttribute,MeshStandardMaterial,MeshBasicMaterial,Mesh,SkinnedMesh,Skeleton,Bone,Vector3,Quaternion,Matrix4,Color,HemisphereLight,DirectionalLight,CylinderGeometry,SphereGeometry,CapsuleGeometry,BoxGeometry,TorusGeometry,CircleGeometry,Group,PCFSoftShadowMap,CanvasTexture,Sprite,SpriteMaterial,TubeGeometry,CatmullRomCurve3,ShadowMaterial,SRGBColorSpace,Float32BufferAttribute} from 'three';
const V=(x=0,y=0,z=0)=>new Vector3(x,y,z),D=Math.PI/180,cl=(x,a,b)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const qx=a=>new Quaternion().setFromAxisAngle(V(1),a*D),qy=a=>new Quaternion().setFromAxisAngle(V(0,1),a*D),qz=a=>new Quaternion().setFromAxisAngle(V(0,0,1),a*D);
const mul=(...q)=>q.reduce((a,b)=>a.clone().multiply(b));
// quay khung (u,v) nghỉ thành khung (u,v) mới; v chỉ cần gần vuông góc
const basis=(u,v)=>{const a=u.clone().normalize(),b=v.clone().addScaledVector(a,-v.dot(a)).normalize();return new Matrix4().makeBasis(a,b,a.clone().cross(b))};
const align=(u0,v0,u,v)=>new Quaternion().setFromRotationMatrix(basis(u,v).multiply(basis(u0,v0).transpose()));
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
let M,B,IX,J={},GEO,MI,MW;
function load(){
 M=window.NGUOI;B=M.bones;IX=Object.fromEntries(B.map((b,i)=>[b,i]));for(const k in M.J)J[k]=V(...M.J[k]);
 const u=new Uint16Array(b64(M.p).buffer),p=new Float32Array(M.n*3);for(let i=0;i<u.length;i++){const k=i%3;p[i]=M.min[k]+u[i]/65535*(M.max[k]-M.min[k])}
 GEO=new BufferGeometry();GEO.setAttribute('position',new BufferAttribute(p,3));GEO.setAttribute('rest',new BufferAttribute(p.slice(),3));
 GEO.setIndex(new BufferAttribute(new Uint16Array(b64(M.t).buffer),1));GEO.setAttribute('skinIndex',new BufferAttribute(b64(M.si),4));
 const w=b64(M.sw),wf=new Float32Array(w.length);for(let i=0;i<w.length;i+=4){const s=w[i]+w[i+1]+w[i+2]+w[i+3];for(let j=0;j<4;j++)wf[i+j]=w[i+j]/s}GEO.setAttribute('skinWeight',new BufferAttribute(wf,4));
 GEO.setAttribute('tay',new BufferAttribute(b64(M.arm),1,true));GEO.computeVertexNormals();MI=b64(M.mi);MW=b64(M.mw);
}
const R0={};
function rest(){
 for(const s of['l','r']){const j=k=>J[k+'_'+s],sub=(a,b)=>j(a).clone().sub(j(b));
  const u=sub('lowerarm','upperarm'),f=sub('hand','lowerarm'),h=sub('middle_01','hand'),k=sub('index_01','pinky_01'),t=sub('calf','thigh'),sn=sub('foot','calf');
  R0[s]={u,f,h,k,t,sn,la:u.length(),lb:f.length(),lt:t.length(),ls:sn.length(),cr:f.clone().addScaledVector(u,-f.dot(u)/u.lengthSq()).normalize(),fr:V(0,0,1)};
  // tâm nắm tay: giữa lòng bàn tay
  const hd=h.clone().normalize(),kk=k.clone().addScaledVector(hd,-k.dot(hd)).normalize(),n=s==='l'?hd.clone().cross(kk):kk.clone().cross(hd);R0[s].pn=n;R0[s].k=kk;R0[s].grip=hd.clone().multiplyScalar(.088).addScaledVector(n,.028)}
}
/* Tư thế P (đơn vị mét, y lên, mặt hướng +z, bên trái là +x):
 at:[x,y,z] khớp chậu; pit/yaw/rol: độ nghiêng chậu; sp/tw/sb: gập, xoay, nghiêng cột sống; nk: cổ
 u,f: hướng bắp tay và cẳng tay (bên trái, bên phải tự soi gương, hoặc ur/fr)
 hw: điểm nắm cố định trong không gian, ep: hướng khuỷu; th: hướng ngón cái; wr: gập cổ tay; g: độ nắm
 ft: vị trí cổ chân cố định, kp: hướng gối; hoặc t,s: hướng đùi, cẳng chân; fp: độ chúi mũi chân, fy: mũi chân xoay ra; fs:1 bàn chân đi theo cẳng chân */
const mir=(a,s)=>a&&V(s==='r'?-a[0]:a[0],a[1],a[2]);
const side=(P,k,s)=>s==='r'&&P[k+'r']!==undefined?(Array.isArray(P[k+'r'])?V(...P[k+'r']):P[k+'r']):Array.isArray(P[k])?mir(P[k],s):P[k];
function ik(A,T,la,lb,pole){const d=T.clone().sub(A);let L=d.length();const m=(la+lb)*.9995;if(L>m){d.multiplyScalar(m/L);L=m}L=Math.max(L,Math.abs(la-lb)+.02);const n=d.clone().normalize(),c=cl((la*la+L*L-lb*lb)/(2*la*L),-1,1),h=la*Math.sqrt(1-c*c);const p=pole.clone().addScaledVector(n,-pole.dot(n));if(p.lengthSq()<1e-6)p.set(0,0,1).addScaledVector(n,-n.z);p.normalize();const E=A.clone().addScaledVector(n,la*c).addScaledVector(p,h);return[E,A.clone().addScaledVector(n,L)]}
function solve(P,grips){
 const W={},X={},Qp=mul(qy(P.yaw||0),qx(P.pit||0),qz(P.rol||0));W.pelvis=Qp;X.pelvis=V(...P.at);
 const place=(b,p)=>{X[b]=X[p].clone().add(J[b].clone().sub(J[p]).applyQuaternion(W[p]))};
 let q=Qp;for(const[b,p,k]of[['spine_01','pelvis',.3],['spine_02','spine_01',.35],['spine_03','spine_02',.35]]){place(b,p);q=mul(q,qy((P.tw||0)*k),qx((P.sp||0)*k),qz((P.sb||0)*k));W[b]=q}
 place('neck_01','spine_03');W.neck_01=mul(q,qx((P.nk||0)*.5));place('head','neck_01');W.head=mul(W.neck_01,qx((P.nk||0)*.5),qy(P.ny||0));
 const out={W,X,grip:{},ax:{},el:{},pn:{}};
 for(const s of['l','r']){const r=R0[s],sg=s==='l'?1:-1,n=k=>k+'_'+s,C=W.spine_03;place(n('clavicle'),'spine_03');
  const hw=grips?grips[s]:side(P,'hw',s);let Uw=side(P,'u',s),Fw=side(P,'f',s);const th=side(P,'th',s)||V(-sg,0,0),wr=side(P,'wr',s)||0;let el=side(P,'el',s);let elev=null,pro=P.pr||0;let S,E,H,qh,pole=side(P,'ep',s)||V(0,-1,0);
  if(grips&&grips.ep)pole=grips.ep[s];
  for(let it=0;it<(hw?5:2);it++){
   const dir=(it||!hw)&&Uw?Uw.clone():V(sg*.3,-1,0),lc=dir.clone().applyQuaternion(C.clone().invert()).normalize(),ang=Math.acos(cl(-lc.y,-1,1))/D;
   const e=el??cl((ang-55)*.34,-4,34),fw=cl(lc.z,-1,1)*Math.sin(Math.min(ang,90)*D)*8;
   W[n('clavicle')]=mul(C,qz(sg*e),qy(-sg*(pro+fw)));X[n('upperarm')]=S=X[n('clavicle')].clone().add(J[n('upperarm')].clone().sub(J[n('clavicle')]).applyQuaternion(W[n('clavicle')]));
   if(hw){const hd=(Fw||V(0,1,0)).clone().normalize(),hq=qh||new Quaternion();const g=qh?r.grip.clone().applyQuaternion(qh):hd.multiplyScalar(.09);[E,H]=ik(S,hw.clone().sub(g),r.la,r.lb,pole);Uw=E.clone().sub(S).normalize();Fw=H.clone().sub(E).normalize()}
   else{Uw=Uw.clone().normalize();Fw=Fw.clone().normalize();E=S.clone().addScaledVector(Uw,r.la);H=E.clone().addScaledVector(Fw,r.lb)}
   let c=Fw.clone().addScaledVector(Uw,-Fw.dot(Uw));const str=c.length();if(str<.12){const pp=hw?pole.clone().negate():(side(P,'cr',s)||V(0,0,1));c=c.multiplyScalar(str/.12).add(pp.addScaledVector(Uw,-pp.dot(Uw)).normalize().multiplyScalar(1-str/.12))}
   W[n('upperarm')]=align(r.u,r.cr,Uw,c);
   const h0=r.u.clone().cross(r.f),h1=Uw.clone().cross(c),N0=align(r.f,h0,Fw,h1);
   // bàn tay thẳng theo cẳng tay, ngón cái theo th, rồi gập cổ tay
   const hdv=side(P,'hd',s)||Fw;let QH=align(r.h,r.k,hdv,th);if(wr)QH=mul(new Quaternion().setFromAxisAngle(r.k.clone().applyQuaternion(QH),sg*wr*D),QH);qh=QH;
   const rel=mul(N0.clone().invert(),QH),fd=r.f.clone().normalize(),tws=2*Math.atan2(rel.x*fd.x+rel.y*fd.y+rel.z*fd.z,rel.w),tw=((tws+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;
   W[n('lowerarm')]=mul(N0,new Quaternion().setFromAxisAngle(fd,cl(tw,-2.6,2.6)*.55));W[n('hand')]=QH}
  X[n('lowerarm')]=E;X[n('hand')]=H;out.el[s]=E;out.pn[s]=r.pn.clone().applyQuaternion(qh);out.grip[s]=H.clone().add(r.grip.clone().applyQuaternion(qh));out.ax[s]=r.k.clone().applyQuaternion(qh);
  const g=P.g??1,ax=V().copy(r.k).multiplyScalar(-sg);
  for(const fg of['index','middle','ring','pinky']){let p=n('hand');[68,82,42].forEach((a,i)=>{const b=`${fg}_0${i+1}_${s}`;place(b,p);W[b]=mul(W[p],new Quaternion().setFromAxisAngle(ax,(a*g+4)*D));p=b})}
  let p=n('hand');[[18,-22],[0,-26],[0,-22]].forEach((a,i)=>{const b=`thumb_0${i+1}_${s}`;place(b,p);W[b]=mul(W[p],new Quaternion().setFromAxisAngle(ax,a[0]*g*D),new Quaternion().setFromAxisAngle(r.h.clone().normalize(),sg*a[1]*-.9*g*D));p=b});
  place(n('thigh'),'pelvis');const HP=X[n('thigh')],ft=s==='r'&&P.tr&&!P.ftr?null:side(P,'ft',s);let K,An,T,Sn,kp=side(P,'kp',s)||V(sg*.12,0,1);
  if(ft){[K,An]=ik(HP,ft,r.lt,r.ls,kp);T=K.clone().sub(HP).normalize();Sn=An.clone().sub(K).normalize()}else{T=side(P,'t',s).normalize();Sn=side(P,'s',s).normalize();K=HP.clone().addScaledVector(T,r.lt);An=K.clone().addScaledVector(Sn,r.ls)}
  let f=T.clone().sub(Sn).addScaledVector(T,-T.clone().sub(Sn).dot(T));const b=f.length();if(b<.1){const k2=kp.clone().addScaledVector(T,-kp.dot(T)).normalize();f=f.multiplyScalar(b/.1).add(k2.multiplyScalar(1-b/.1))}
  W[n('thigh')]=align(r.t,r.fr,T,f);W[n('calf')]=align(r.sn,r.fr,Sn,ft||b>.1?f.clone():f);X[n('calf')]=K;X[n('foot')]=An;
  const fp=side(P,'fp',s)||0,fy=side(P,'fy',s)??8;W[n('foot')]=(P.fs&&!(ft&&s==='r'))?mul(W[n('calf')],qx(fp)):mul(qy(P.fw||0),qy(sg*fy),qx(fp));place(n('ball'),n('foot'));W[n('ball')]=mul(W[n('foot')],qx(-(side(P,'to',s)||0)))}
 return out}
const num=(a,b,t)=>Array.isArray(a)?a.map((v,i)=>lerp(v,(b||a)[i],t)):typeof a==='number'?lerp(a,b??a,t):a;
const mix=(A,Z,t)=>{const o={};for(const k of new Set([...Object.keys(A),...Object.keys(Z)]))o[k]=num(A[k]??(typeof Z[k]==='number'?0:Z[k]),Z[k]??(typeof A[k]==='number'?0:A[k]),t);return o};
// một khung hình ở thời điểm t (0..1) giữa đầu và cuối động tác
function frame(X,t){const A={...X.p,...X.a},Z={...X.p,...X.a,...X.b};
 if(X.thang){const a=solve(A),z=solve(Z),g={l:a.grip.l.lerp(z.grip.l,t),r:a.grip.r.lerp(z.grip.r,t),ep:{}};for(const s of['l','r']){const p=o=>{const S=o.X['upperarm_'+s],H=o.X['hand_'+s],d=H.clone().sub(S).normalize(),e=o.el[s].clone().sub(S);return e.addScaledVector(d,-e.dot(d)).normalize()};g.ep[s]=p(a).lerp(p(z),t)}const P=mix(A,Z,t);return solve(P,g)}
 return solve(mix(A,Z,t))}
// ---- đồ dùng
const mat=(c,r=.55,m=0)=>new MeshStandardMaterial({color:c,roughness:r,metalness:m});
let K;const mats=()=>K||(K={thep:mat('#9fb0bf',.35,.7),dem:mat('#1c2a38',.7),khung:mat('#d8402f',.45,.15),ta:mat('#22282e',.6,.2),cap:mat('#11181f',.6),day:mat('#f2b705',.6),bong:mat('#2f7fd0',.5),tham:mat('#2c5f8a',.9),nuoc:mat('#4aa8e8',.3)});
function rod(g,a,b,r,m,cap){const d=b.clone().sub(a),L=d.length();if(L<1e-4)return;const o=new Mesh(cap?new CapsuleGeometry(r,L,6,12):new CylinderGeometry(r,r,L,16),m);o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());o.castShadow=true;g.add(o);return o}
function box(g,p,s,q,m){const r=Math.min(...s)*.35,o=new Mesh(new BoxGeometry(...s),m);o.position.copy(p);if(q)o.quaternion.copy(q);o.castShadow=o.receiveShadow=true;g.add(o);return o}
function disc(g,p,ax,r,w,m){const o=new Mesh(new CylinderGeometry(r,r,w,28),m);o.position.copy(p);o.quaternion.setFromUnitVectors(V(0,1,0),ax.clone().normalize());o.castShadow=true;g.add(o)}
const v3=a=>V(...a);
// đồ đứng yên
const TINH={
 ghe(g0,o){const g=new Group();if(o.quay)g.rotation.y=Math.PI;g0.add(g);const k=mats(),a=(o.a||0)*D,h=o.h||.44,z=o.z||0,L=o.L||.78;// ghế: đệm lưng nghiêng a độ, bản lề ở z
  const w=o.w||.28;if(o.ngoi!==0)box(g,V(0,h-.035,z+(o.sl||.2)),V3(w+.04,.07,(o.sl||.2)*2),null,k.dem);const dir=V(0,Math.sin(a),-Math.cos(a)),c=V(0,h-.035,z).addScaledVector(dir,L/2+.01);box(g,c,V3(w,.07,L),qx(a/D),k.dem);
  rod(g,V(0,h-.07,z+.25),V(0,.03,z+.3),.025,k.khung);rod(g,V(0,h-.07,z-.02),V(0,.03,z-.45),.025,k.khung);rod(g,V(0,.03,z+.42),V(0,.03,z-.6),.03,k.khung);for(const q of[z+.42,z-.6])rod(g,V(-.24,.03,q),V(.24,.03,q),.03,k.khung);if(a>.2)rod(g,c.clone().addScaledVector(dir,.1),V(0,.05,z-.55),.02,k.khung)},
 dem(g,o){box(g,v3(o.p),V3(...o.s),qx(o.a||0),mats()[o.m||'dem'])},
 cot(g,o){rod(g,v3(o.a),v3(o.b),o.r||.03,mats()[o.m||'khung'])},
 tham(g,o){box(g,V(0,.008,o.z||0),V3(o.w||.75,.016,o.L||1.9),null,mats().tham)},
 dan(g,o){const k=mats(),x=o.x||0,z=o.z;for(const s of[-.16,.16])rod(g,V(x+s,.02,z),V(x+s,2.25,z),.028,k.khung);rod(g,V(x-.18,2.25,z),V(x+.18,2.25,z),.035,k.khung);box(g,V(x,.05,z),V3(.5,.08,.4),null,k.khung);for(let i=0;i<9;i++)box(g,V(x,.16+i*.075,z),V3(.24,.066,.12),null,k.ta)},
 smith(g,o){const k=mats();for(const s of[-.78,.78]){rod(g,V(s,.02,o.z),V(s,2.15,o.z),.028,k.khung);rod(g,V(s,.03,o.z-.5),V(s,.03,o.z+.5),.03,k.khung)}rod(g,V(-.78,2.15,o.z),V(.78,2.15,o.z),.03,k.khung)},
 xa(g,o){const k=mats(),y=o.y,z=o.z||0;rod(g,V(-.7,y,z),V(.7,y,z),.017,k.thep);for(const s of[-.72,.72])rod(g,V(s,.02,z-(o.lui||0)),V(s,Math.max(y,.3)+.04,z-(o.lui||0)),.032,k.khung);if(o.ss)for(const s of[-o.ss,o.ss])rod(g,V(s,y,z),V(s,y,z+.3),.016,k.thep)},
 tuong(g,o){box(g,V(o.x,1.1,o.z||0),V3(.04,2.2,2),null,mat('#b9c9d6',.9))}
};
const V3=(...a)=>a;const avg=o=>o.grip.l.clone().lerp(o.grip.r,.5);
const plate=(g,c,r,k,n=1)=>{for(const s of[-1,1])for(let i=0;i<n;i++)disc(g,V(c.x+s*(.66+i*.05),c.y,c.z),V(1),i?r*.75:r,.04,k.ta)};
// đồ đi theo tay chân
const DONG={
 don(g,o,f){const k=mats();for(const s of f.mot?['l']:['l','r']){const c=o.grip[s],a=o.ax[s];rod(g,c.clone().addScaledVector(a,-.09),c.clone().addScaledVector(a,.09),.014,k.thep);for(const q of[-1,1]){disc(g,c.clone().addScaledVector(a,q*.1),a,.056*(f.r||1),.075,k.ta)}}},
 thanh(g,o,f){const k=mats(),c=avg(o);if(f.o)c.add(v3(f.o));rod(g,V(-.98,c.y,c.z),V(.98,c.y,c.z),.014,k.thep);if(f.r!==0)plate(g,c,f.r||.19,k,f.n||1)},
 ez(g,o){const k=mats(),c=avg(o),l=o.grip.l,r=o.grip.r;rod(g,V(l.x+.05,c.y,c.z),V(.52,c.y,c.z),.014,k.thep);rod(g,V(r.x-.05,c.y,c.z),V(-.52,c.y,c.z),.014,k.thep);rod(g,V(l.x+.06,c.y,c.z),V(l.x-.05,c.y-.02,c.z),.014,k.thep);rod(g,V(r.x-.06,c.y,c.z),V(r.x+.05,c.y-.02,c.z),.014,k.thep);rod(g,V(l.x-.05,c.y-.02,c.z),V(0,c.y+.02,c.z),.014,k.thep);rod(g,V(r.x+.05,c.y-.02,c.z),V(0,c.y+.02,c.z),.014,k.thep);for(const s of[-1,1])disc(g,V(s*.46,c.y,c.z),V(1),.12,.05,k.ta)},
 // cáp: từ ròng rọc p tới thanh nối hai tay
 capthanh(g,o,f){const k=mats(),c=avg(o),p=v3(f.p),w=f.w??.12;rod(g,p,c,.006,k.cap);disc(g,p,V(1),.05,.03,k.thep);const d=o.grip.l.clone().sub(o.grip.r).normalize();if(f.day){for(const s of['l','r'])rod(g,c.clone().lerp(p,.12/Math.max(.13,c.distanceTo(p))),o.grip[s],.014,k.day)}else rod(g,o.grip.r.clone().addScaledVector(d,-w),o.grip.l.clone().addScaledVector(d,w),.015,k.thep)},
 captay(g,o,f){const k=mats();for(const s of f.mot?[f.mot]:['l','r']){const p=v3(f.p);if(s==='r'&&!f.mot)p.x*=-1;if(f.cheo&&!f.mot)p.x*=-1;const c=f.co?o.X['hand_'+s]:o.grip[s];rod(g,p,c,.006,f.day?k.day:k.cap);if(!f.day)disc(g,p,V(1),.05,.03,k.thep);if(!f.co)rod(g,c.clone().addScaledVector(o.ax[s],-.06),c.clone().addScaledVector(o.ax[s],.06),.015,f.day?k.day:k.thep)}},
 daytay(g,o){const k=mats();rod(g,o.grip.l,o.grip.r,.009,k.day)},
 daygoi(g,o){const k=mats(),y=.03;for(const z of[.055,-.055]){const a=o.X.calf_l.clone().add(V(.055,y,z)),b=o.X.calf_r.clone().add(V(-.055,y,z));rod(g,a,b,.012,k.day)}},
 // cần máy: từ trục quay tới tay nắm
 can(g,o,f){const k=mats();for(const s of['l','r']){const p=v3(f.p);if(s==='r')p.x*=-1;const c=o.grip[s],a=f.ngang?V(1):o.ax[s];rod(g,c.clone().addScaledVector(a,-.07),c.clone().addScaledVector(a,.07),.017,k.thep);const e=c.clone().addScaledVector(a,(f.ngoai||.09)*(f.ngang?(s==='l'?1:-1):(Math.sign(a.x*(s==='l'?1:-1))||1)));rod(g,c,e,.017,k.thep);rod(g,p,e,.022,k.khung);disc(g,p,V(1),.05,.05,k.thep);if(f.tru!==0){const z=f.tru??p.z-.12;rod(g,p,V(p.x*1.05,.03,z),.026,k.khung);rod(g,V(p.x*1.05,.03,z),V(0,.03,z),.026,k.khung)}if(f.dia){const m=p.clone().lerp(e,f.dia);disc(g,m.add(V(s==='l'?.07:-.07,0,0)),V(1),.17,.045,k.ta)}}},
 // cần máy gắn chân: đệm lăn ở cổ chân, trục ở gối
 canchan(g,o,f){const k=mats();const w=f.mot?0:.5,c=o.X.foot_l.clone().lerp(o.X.foot_r,w),kn=o.X.calf_l.clone().lerp(o.X.calf_r,w),sh=c.clone().sub(kn).normalize(),n=V(0,sh.z,-sh.y).multiplyScalar(f.sau?-1:1),p=c.clone().addScaledVector(n,.085).addScaledVector(sh,-.06);p.x=0;rod(g,p.clone().add(V(-.26)),p.clone().add(V(.26)),.045,k.dem);const e=p.clone().add(V(.3)),t=kn.clone().add(V(.3-kn.x));rod(g,p.clone().add(V(.2)),e,.018,k.thep);rod(g,e,t,.024,k.khung);disc(g,t,V(1),.06,.06,k.thep)},
 bandap(g,o,f){const k=mats(),c=o.X.ball_l.clone().lerp(o.X.ball_r,.5).lerp(o.X.foot_l.clone().lerp(o.X.foot_r,.5),.4),q=qx(f.a),n=V(0,-1,0).applyQuaternion(q);box(g,c.clone().addScaledVector(n,.06),[.62,.03,.44],q,k.thep);if(f.ray){const d=v3(f.ray).normalize();for(const s of[-.38,.38]){rod(g,V(s,c.y,c.z).addScaledVector(d,-.5),V(s,c.y,c.z).addScaledVector(d,.7),.022,k.khung);disc(g,V(s*1.25,c.y,c.z).addScaledVector(n,.1),V(1),.2,.09,k.ta)}rod(g,V(-.5,c.y,c.z).addScaledVector(n,.1),V(.5,c.y,c.z).addScaledVector(n,.1),.02,k.thep)}},
 vai(g,o,f){const k=mats(),c=o.X.upperarm_l.clone().lerp(o.X.upperarm_r,.5);for(const s of[-.14,.14])box(g,V(s,c.y+.1,c.z-.02),[.1,.06,.2],null,k.dem);if(f.lung){const q=o.W.spine_02;box(g,o.X.spine_02.clone().add(V(0,.05,-.17).applyQuaternion(q)),[.34,.75,.06],q,k.dem)}for(const s of[-.3,.3]){rod(g,V(s,c.y+.1,c.z),V(s,c.y+.1,c.z-.35),.022,k.khung);rod(g,V(s*.4,c.y+.1,c.z),V(s,c.y+.1,c.z),.02,k.khung);if(f.tru)rod(g,V(s,.02,c.z-.35),V(s,2,c.z-.35),.026,k.khung)}},
 thanhlung(g,o,f){const k=mats(),c=o.X.neck_01.clone().add(v3(f.o||[0,-.035,-.075]));rod(g,V(-.98,c.y,c.z),V(.98,c.y,c.z),.014,k.thep);plate(g,c,.19,k)},
 thanhhong(g,o){const k=mats(),c=o.X.pelvis.clone().add(V(0,.13,.045).applyQuaternion(o.W.pelvis)).add(V(0,.0,0));c.copy(o.X.pelvis).add(V(0,-.03,.13).applyQuaternion(o.W.pelvis));rod(g,V(-.98,c.y,c.z),V(.98,c.y,c.z),.014,k.thep);rod(g,V(-.2,c.y,c.z),V(.2,c.y,c.z),.04,k.dem);plate(g,c,.21,k)},
 bongtay(g,o,f){const c=f.bay&&f.bay(o)||avg(o),m=new Mesh(new SphereGeometry(f.r||.13,24,16),mats().bong);m.position.copy(c);m.castShadow=true;g.add(m)},
 bongchan(g,o,f){const c=o.X.foot_l.clone().lerp(o.X.foot_r,.5),m=new Mesh(new SphereGeometry(f.r,32,20),mats().bong);m.position.set(0,f.r,c.z+(f.z||0));m.castShadow=true;g.add(m)},
 miniong(g,o,f){const k=mats(),p=v3(f.p),c=avg(o),d=c.clone().sub(p).normalize(),e=c.clone().addScaledVector(d,.12);rod(g,p,e,.022,k.thep);if(f.ngang)rod(g,o.grip.l,o.grip.r,.015,k.thep);const q=f.dia==='xa'?e:c.clone().addScaledVector(d,-(f.lui||.32));disc(g,q,d,.18,.09,k.ta)},
 mottay(g,o,f){const k=mats(),c=avg(o);rod(g,c.clone().add(V(0,-.1,0)),c.clone().add(V(0,.1,0)),.016,k.thep);for(const s of[-1,1])disc(g,c.clone().add(V(0,s*.11,0)),V(0,1,0),.075,.09,k.ta)},
 chai(g,o){for(const s of['l','r'])rod(g,o.grip[s].clone().addScaledVector(o.ax[s],-.11),o.grip[s].clone().addScaledVector(o.ax[s],.09),.036,mats().nuoc,1)},
 demnguc(g,o,f){const q=o.W.spine_03,k=mats();box(g,o.X.spine_03.clone().add(V(0,f.y||0,f.z||.17).applyQuaternion(q)),[.3,.3,.06],q,k.dem)},
 demvai(g,o){const k=mats();rod(g,o.X.upperarm_l.clone().add(V(.02,-.0,.13)),o.X.upperarm_r.clone().add(V(-.02,0,.13)),.05,k.dem)},
 demkhuyu(g,o){const k=mats();for(const s of['l','r']){const c=o.X['lowerarm_'+s],q=s==='l'?1:-1,u=c.clone().sub(o.X['upperarm_'+s]).normalize(),n=V(q*-u.y,Math.abs(u.x),0).normalize();rod(g,c.clone().addScaledVector(n,.075).addScaledVector(V(0,0,1),-.07),c.clone().addScaledVector(n,.075).addScaledVector(V(0,0,1),.09),.032,k.dem);const e=c.clone().addScaledVector(n,.075).add(V(0,0,-.1)),p=o.X['upperarm_'+s].clone().add(V(q*.02,.02,0));p.z=e.z-.14;rod(g,e,V(e.x,e.y,p.z),.018,k.thep);rod(g,V(e.x,e.y,p.z),p,.022,k.khung);rod(g,p,V(q*.2,.03,p.z-.05),.026,k.khung)}},
 demduoigoi(g,o){const k=mats(),a=o.X.calf_l.clone().lerp(o.X.calf_r,.5);box(g,V(0,a.y-.09,a.z-.08),[.5,.06,.36],null,k.dem);rod(g,V(.0,a.y-.1,a.z-.2),V(0,a.y-.3,a.z-.65),.03,k.khung);rod(g,V(0,.02,a.z-.65),V(0,1.6,a.z-.65),.035,k.khung)},
 demtrengoi(g,o){const k=mats(),a=o.X.calf_l;rod(g,V(.24,a.y+.1,a.z-.07),V(-.24,a.y+.1,a.z-.07),.05,k.dem);rod(g,V(0,a.y+.12,a.z-.05),V(0,a.y+.25,a.z+.35),.022,k.khung);disc(g,V(.12,a.y+.27,a.z+.38),V(1),.14,.06,k.ta);disc(g,V(-.12,a.y+.27,a.z+.38),V(1),.14,.06,k.ta)},
 demgoi(g,o){const k=mats();const a=o.X.calf_l,b=o.X.calf_r;rod(g,V(.26,a.y+.1,a.z-.1),V(-.26,b.y+.1,b.z-.1),.055,k.dem)}
};
// ---- cảnh
let RD,ACTIVE;
const GOC={truoc:[0,.12],cheo:[.72,.24],ngang:[Math.PI/2,.08],sau:[Math.PI-.35,.2],tren:[.5,1.12]};
const jp=(o,k)=>k==='hong'?o.X.pelvis.clone():k==='lung'?o.X.spine_01.clone().add(V(0,0,-.05).applyQuaternion(o.W.spine_01)):k==='bung'?o.X.spine_01.clone().add(V(0,0,.13).applyQuaternion(o.W.spine_01)):k==='nguc'?o.X.spine_03.clone().add(V(0,.1,.13).applyQuaternion(o.W.spine_03)):k==='bavai'?o.X.spine_03.clone().add(V(0,.14,-.11).applyQuaternion(o.W.spine_03)):k==='vai'?o.X.upperarm_l.clone():k==='khuyu'?o.X.lowerarm_l.clone():k==='cotay'?o.X.hand_l.clone():k==='goi'?o.X.calf_l.clone():k==='got'?o.X.foot_l.clone().add(V(0,-.05,-.04).applyQuaternion(o.W.foot_l)):k==='co'?o.X.neck_01.clone():V();
// sân tennis cho màn chính
function san(sc){const g=(w,h,c,y,x=0,z=0)=>{const o=new Mesh(new BoxGeometry(w,.002,h),new MeshBasicMaterial({color:c}));o.position.set(x,y,z);sc.add(o)};
 g(60,60,'#2f7a56',-.012,0,0);g(9.6,16,'#1f62ae',-.008,0,2);for(const x of[-4.7,4.7,-3.55,3.55])g(.07,16,'#fff',-.005,x,2);g(7.1,.07,'#fff',-.005,0,1.15);g(.07,9,'#fff',-.005,0,-3.4);
 const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.strokeStyle='rgba(8,24,40,.8)';x.lineWidth=3;x.strokeRect(0,0,32,32);const t=new CanvasTexture(c);t.wrapS=t.wrapT=1000;t.repeat.set(210,16);
 const n=new Mesh(new BoxGeometry(12.6,.96,.001),new MeshBasicMaterial({map:t,transparent:true}));n.position.set(0,.49,-3.6);sc.add(n);const b=new Mesh(new BoxGeometry(12.6,.075,.03),new MeshBasicMaterial({color:'#fff'}));b.position.set(0,.98,-3.6);sc.add(b);
 for(const[px,pz]of[[1.15,.75],[-1.35,-.5]]){const o=new Mesh(new SphereGeometry(.045,20,14),mat('#dff03c',.8));o.position.set(px,.045,pz);o.castShadow=true;sc.add(o)}}
function numTex(n){const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.fillStyle='#00c2d6';x.beginPath();x.arc(48,48,42,0,7);x.fill();x.lineWidth=6;x.strokeStyle='#fff';x.stroke();x.fillStyle='#06262b';x.font='700 54px "Be Vietnam Pro",system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(n,48,52);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;return t}
function mount(box0,X,opt={}){
 if(!GEO){load();rest()}
 ACTIVE&&ACTIVE.stop();
 if(!RD){RD=new WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power',preserveDrawingBuffer:!!opt.giu});RD.shadowMap.enabled=true;RD.shadowMap.type=PCFSoftShadowMap;RD.domElement.style.cssText='width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab';RD.domElement.setAttribute('role','img')}
 const cv=RD.domElement;box0.prepend(cv);cv.setAttribute('aria-label',opt.nhan||'Mô phỏng 3D động tác');
 const sc=new Scene(),cam=new PerspectiveCamera(30,1,.1,30);sc.add(new HemisphereLight('#ffffff','#7f93a8',1.75));const sun=new DirectionalLight('#fff4e6',2.6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-1.6,right:1.6,top:1.8,bottom:-1.6,near:.5,far:9});sun.shadow.bias=-.0006;sun.shadow.normalBias=.02;sc.add(sun,sun.target);const rim=new DirectionalLight('#bfe3ff',1.3);sc.add(rim);
 const fl=new Mesh(new CircleGeometry(3,48),new ShadowMaterial({opacity:.22}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;sc.add(fl);
 // người
 const geo=GEO.clone(),col=new Float32Array(M.n*3),base=new Color('#d3b9a4'),c1=new Color('#ef2f1c'),c2=new Color('#ffa51f'),act={};(X.chinh||[]).forEach(k=>act[M.keys.indexOf(k)]=[1,c1]);(X.phu||[]).forEach(k=>act[M.keys.indexOf(k)]=[.8,c2]);
 const c=new Color();for(let i=0;i<M.n;i++){c.copy(base);for(const j of[1,0]){const a=act[MI[i*2+j]],w=MW[i*2+j]/255;if(a)c.lerp(a[1],Math.min(1,w*1.25)*a[0])}c.toArray(col,i*3)}geo.setAttribute('color',new BufferAttribute(col,3));
 const m=new MeshStandardMaterial({vertexColors:true,roughness:.62});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 rest;attribute float tay;varying vec3 vR;varying float vT;').replace('#include <begin_vertex>','#include <begin_vertex>\nvR=rest;vT=tay;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vR;varying float vT;').replace('#include <color_fragment>',`#include <color_fragment>
 float hot=clamp((vColor.r-vColor.b)*1.6-.45,0.,1.);
 if(vT<.5){ if(vR.y<.925&&vR.y>.70+.04*smoothstep(.06,.2,abs(vR.x))){float band=step(.905,vR.y);vec3 sh=mix(vec3(.035,.075,.13),vec3(.72,.82,.06),band);diffuseColor.rgb=mix(sh,vColor.rgb,hot*.72*(1.-band));}
 else if(vR.y<.085){diffuseColor.rgb=vec3(.045,.085,.14);} }
 float hy=mix(1.475,1.568,smoothstep(-.035,.125,vR.z));if(vT<.5&&vR.y>hy)diffuseColor.rgb=vec3(.022,.02,.02);`)};
 const bones=B.map((b,i)=>{const o=new Bone();return o});B.forEach((b,i)=>{const p=M.par[i];(p>=0?bones[p]:sc).add(bones[i])});
 const inv=B.map(b=>new Matrix4().makeTranslation(-J[b].x,-J[b].y,-J[b].z)),mesh=new SkinnedMesh(geo,m);mesh.bind(new Skeleton(bones,inv),new Matrix4());mesh.frustumCulled=false;mesh.castShadow=mesh.receiveShadow=true;sc.add(mesh);
 const stat=new Group(),dyn=new Group(),mark=new Group();sc.add(stat,dyn,mark);for(const[k,o]of X.do||[])if(TINH[k])TINH[k](stat,o||{});
 const put=o=>{B.forEach((b,i)=>{const p=M.par[i],q=o.W[b],pq=p>=0?o.W[B[p]]:null;bones[i].quaternion.copy(pq?mul(pq.clone().invert(),q):q);bones[i].position.copy(p>=0?o.X[b].clone().sub(o.X[B[p]]).applyQuaternion(pq.clone().invert()):o.X[b])})};
 if(opt.san)san(sc);if(opt.sach)mark.visible=false;
 const wipe=g=>{for(const c of[...g.children]){g.remove(c);c.traverse(x=>x.geometry&&x.geometry.dispose())}};
 // vòng đánh số chỗ cần chú ý
 const ms=(X.y||[]).map(([k],i)=>{const s=new Sprite(new SpriteMaterial({map:numTex(i+1),depthTest:false,transparent:true}));s.scale.setScalar(.075*Math.max(1.15,(X.do||[]).some(d=>d[0]==="thanh")?1.6:1.3));s.renderOrder=9;mark.add(s);return[k,s]});
 let trail;{const q=(X.vet||'tay'),pts=[];if(q!=='khong'){for(let i=0;i<=16;i++){const o=frame(X,i/16);pts.push(q==='tay'?o.grip.l:q==='chan'?o.X.foot_l:q==='hong'?o.X.pelvis:q==='nguc'?o.X.spine_03:o.X.head)}if(pts[0].distanceTo(pts[16])>.05){trail=new Mesh(new TubeGeometry(new CatmullRomCurve3(pts),24,.007,8),new MeshBasicMaterial({color:'#00c2d6',transparent:true,opacity:.85}));mark.add(trail)}}}
 const spin=X.lung?new Mesh(new BufferGeometry(),new MeshBasicMaterial({color:'#19b36b',depthTest:false,transparent:true,opacity:.9})):null;if(spin){spin.renderOrder=8;mark.add(spin)}
 // khung nhìn: ôm vừa cả người và tầm chuyển động
 const lo=V(9,9,9),hi=V(-9,-9,-9);for(const t of[0,.5,1]){const o=frame(X,t);for(const k of['head','hand_l','hand_r','foot_l','foot_r','ball_l','calf_l','calf_r','pelvis','lowerarm_l','lowerarm_r']){lo.min(o.X[k]);hi.max(o.X[k])}}lo.y=Math.min(lo.y,.02);if((X.do||[]).some(d=>/^thanh/.test(d[0]))){lo.x=Math.min(lo.x,-.55);hi.x=Math.max(hi.x,.55)}hi.y+=.14;const mid=lo.clone().lerp(hi,.5);const r=lo.distanceTo(hi)/2+.06;sun.target.position.copy(mid);sun.position.copy(mid).add(V(1.6,3.4,2.2));rim.position.copy(mid).add(V(-2,2,-3));
 let yaw=GOC[X.goc||'cheo'][0],pit=GOC[X.goc||'cheo'][1],ty=yaw,tp=pit,zoom=1;let t=opt.t??0,run=opt.chay!==false,sp=1,id=0,last=0,ph=0,dead=false,dirty=true;
 const draw=()=>{const w=box0.clientWidth,h=box0.clientHeight;if(!w||!h)return;const pr=Math.min(devicePixelRatio||1,2);if(cv.width!==Math.round(w*pr)||cv.height!==Math.round(h*pr)){RD.setPixelRatio(pr);RD.setSize(w,h,false)}cam.aspect=w/h;const f=cam.fov*D/2,dist=r/Math.sin(Math.min(f,Math.atan(Math.tan(f)*cam.aspect)))*.97/(opt.gan||1)/zoom;cam.position.set(mid.x+Math.sin(yaw)*Math.cos(pit)*dist,Math.max(.12,mid.y+Math.sin(pit)*dist),mid.z+Math.cos(yaw)*Math.cos(pit)*dist);cam.lookAt(mid.x,mid.y+(opt.nang||0),mid.z);cam.updateProjectionMatrix();
  const o=frame(X,t);put(o);wipe(dyn);for(const[k,q]of X.do||[])if(DONG[k])DONG[k](dyn,o,q||{});
  for(const[k,s]of ms){const p=jp(o,k);p.addScaledVector(cam.position.clone().sub(p).normalize(),.12);s.position.copy(p)}
  if(spin){spin.geometry.dispose();const w=(b,y,z)=>o.X[b].clone().add(V(0,y,z).applyQuaternion(o.W[b]));spin.geometry=new TubeGeometry(new CatmullRomCurve3([w('pelvis',0,-.13),w('spine_02',0,-.115),w('spine_03',.12,-.125),w('neck_01',.03,-.075)]),20,.009,8)}
  RD.render(sc,cam)};
 // nhịp: lên 1,2 giây, giữ 0,5, hạ 2,6 giây, nghỉ 0,5
 const N=X.nhip||[1.2,.5,2.6,.5],tot=N[0]+N[1]+N[2]+N[3],ez=x=>x*x*(3-2*x),at=p=>p<N[0]?ez(p/N[0]):p<N[0]+N[1]?1:p<N[0]+N[1]+N[2]?1-ez((p-N[0]-N[1])/N[2]):0;
 const loop=n=>{if(dead)return;id=requestAnimationFrame(loop);const dt=Math.min(.05,(n-last)/1000||0);last=n;if(!cv.isConnected){api.stop();return}if(document.hidden||!vis)return;if(run){ph=(ph+dt*sp)%tot;t=at(ph);api.pha&&api.pha(ph<N[0]?0:ph<N[0]+N[1]?1:ph<tot-N[3]?2:3,t);dirty=true}if(Math.abs(ty-yaw)+Math.abs(tp-pit)>.002){yaw+=(ty-yaw)*Math.min(1,dt*9);pit+=(tp-pit)*Math.min(1,dt*9);dirty=true}if(dirty){dirty=false;draw()}};
 let vis=true;const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting});io.observe(box0);let px,py,down=0;const ac=new AbortController(),on=(e,f)=>cv.addEventListener(e,f,{signal:ac.signal});on('pointerdown',e=>{down=1;px=e.clientX;py=e.clientY;cv.setPointerCapture(e.pointerId)});on('pointermove',e=>{if(!down)return;ty-=(e.clientX-px)*.011;yaw=ty;if(e.pointerType==='mouse')tp=pit=cl(pit+(e.clientY-py)*.008,-.1,1.4);px=e.clientX;py=e.clientY;dirty=true;api.xoay&&api.xoay()});for(const e of['pointerup','pointercancel'])on(e,()=>down=0);
 const ro=new ResizeObserver(()=>{dirty=true});ro.observe(box0);
 const api={goc(k){const g=GOC[k];ty=g[0]+Math.round((yaw-g[0])/(2*Math.PI))*2*Math.PI;tp=g[1];if(opt.tinh){yaw=ty;pit=tp;draw()}},chay(b){run=b},toc(s){sp=s},keo(v){run=false;t=v;dirty=true;if(opt.tinh)draw()},phong(z){zoom=z;dirty=true},ve:draw,song:()=>!dead,dang:()=>run,stop(){if(dead)return;dead=true;cancelAnimationFrame(id);ac.abort();ro.disconnect();io.disconnect();wipe(dyn);wipe(stat);geo.dispose();m.dispose();mesh.skeleton.dispose();for(const s of ms){s[1].material.map.dispose();s[1].material.dispose()}if(cv.parentNode===box0)cv.remove();if(ACTIVE===api)ACTIVE=null}};
 ACTIVE=api;draw();if(!opt.tinh)id=requestAnimationFrame(loop);return api}
window.GA3D={mount,goc:Object.keys(GOC),debug:{frame,V,solve,get J(){return J},R0}};

// Bộ kiểm va chạm và tiếp xúc: người với dụng cụ, người với chính mình, chân với sàn/bàn đạp, tay với tay nắm, mông/lưng với đệm
window.kiemva=function(ids,o={}){
const{N,V}=GA3D.thu;N.docnguoi();GA3D.thu.do_nghi();const A0=N.A0,XG=N.XG,n=A0.da_p.length/3,Q=A0.da_q,out=[];
const loai=b=>{const s=b.endsWith('.L')?'<':b.endsWith('.R')?'>':'';if(/^(head|neck)/.test(b))return'đầu';if(/^(spine|clavicle|shoulder|root|pelvis)/.test(b))return'thân';if(/^upperarm/.test(b))return'bắp tay'+s;if(/^lowerarm/.test(b))return'cẳng tay'+s;if(/^(wrist|finger)/.test(b))return'bàn tay'+s;if(/^upperleg/.test(b))return'đùi'+s;if(/^lowerleg/.test(b))return'cẳng chân'+s;return'bàn chân'+s};
const PT=[],P_=[];for(let i=0;i<n;i++){let m=0,b=0;for(let k=0;k<4;k++)if(A0.da_sw[i*4+k]>m){m=A0.da_sw[i*4+k];b=A0.da_si[i*4+k]}PT.push(loai(XG[b]))}
const phan={};PT.forEach((p,i)=>(phan[p]||(phan[p]=[])).push(i));const tam={};for(let f=0;f<Q.length;f+=4){const p=PT[Q[f]];if(PT[Q[f+1]]===p&&PT[Q[f+2]]===p&&PT[Q[f+3]]===p)(tam[p]||(tam[p]=[])).push(Q[f],Q[f+1],Q[f+2],Q[f],Q[f+2],Q[f+3])}
// giày
const H=N.N0.H.giay,gp=[],gn=A0.giay_p.length/3;for(let i=0;i<gn;i++)gp.push([0,1,2].map(k=>H.lo[k]+A0.giay_p[i*3+k]/65535*(H.hi[k]-H.lo[k])));
const giay=(q,t)=>{const r=[];for(let i=0;i<gn;i++){let a=0,b=0,c=0,s=0;const[x,y,z]=gp[i];for(let k=0;k<4;k++){const w=A0.giay_sw[i*4+k]/255;if(!w)continue;s+=w;const j=A0.giay_si[i*4+k],Q=q.slice(j*4,j*4+4),tx=2*(Q[1]*z-Q[2]*y),ty=2*(Q[2]*x-Q[0]*z),tz=2*(Q[0]*y-Q[1]*x);a+=w*(x+Q[3]*tx+Q[1]*tz-Q[2]*ty+t[j*3]);b+=w*(y+Q[3]*ty+Q[2]*tx-Q[0]*tz+t[j*3+1]);c+=w*(z+Q[3]*tz+Q[0]*ty-Q[1]*tx+t[j*3+2])}r.push([a/s,b/s,c/s,x>0?'<':'>'])}return r};
// khoảng cách có dấu tới một lưới dụng cụ
const _m=new Map();function sdf(m){const g=m.geometry,ty=g.type,pr=g.parameters||{};if(ty==='PlaneGeometry'||ty==='CircleGeometry')return null;let f,R,loaih='khối';
 const hopf=(b,c,k=1)=>(x,y,z)=>{const X=Math.abs(x-c[0])-b[0]*k,Y=Math.abs(y-c[1])-b[1]*k,Z=Math.abs(z-c[2])-b[2]*k;return Math.hypot(Math.max(X,0),Math.max(Y,0),Math.max(Z,0))+Math.min(Math.max(X,Y,Z),0)};
 if(ty==='CylinderGeometry'){const r=Math.max(pr.radiusTop,pr.radiusBottom),h=pr.height/2;loaih=r<.036?'thanh':'trụ';f=(x,y,z,s)=>{const a=Math.hypot(x,z)-r,b=Math.abs(y*s.y)-h*s.y;return Math.hypot(Math.max(a,0),Math.max(b,0))+Math.min(Math.max(a,b),0)};R=Math.hypot(r,h)}
 else if(ty==='SphereGeometry'){f=(x,y,z)=>Math.hypot(x,y,z)-pr.radius;loaih='cầu'}
 else if(ty==='CapsuleGeometry'){const h=(pr.height??pr.length)/2;f=(x,y,z)=>Math.hypot(x,y-Math.min(h,Math.max(-h,y)),z)-pr.radius;loaih='con lăn'}
 else if(ty==='TorusGeometry'){f=(x,y,z)=>Math.hypot(Math.hypot(x,y)-pr.radius,z)-pr.tube;loaih='vòng'}
 else if(ty==='TubeGeometry'){const p=pr.path.getSpacedPoints(48);f=(x,y,z)=>{let d=9;for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],ux=b.x-a.x,uy=b.y-a.y,uz=b.z-a.z,l=ux*ux+uy*uy+uz*uz||1e-9,t=Math.min(1,Math.max(0,((x-a.x)*ux+(y-a.y)*uy+(z-a.z)*uz)/l));d=Math.min(d,Math.hypot(x-a.x-ux*t,y-a.y-uy*t,z-a.z-uz*t))}return d-pr.radius};loaih='thanh'}
 else if(ty==='LatheGeometry'){const p=pr.points,y0=Math.min(...p.map(q=>q.y)),y1=Math.max(...p.map(q=>q.y)),rm=y=>{let r=0;for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],l=Math.min(a.y,b.y),h=Math.max(a.y,b.y);if(y<l-1e-6||y>h+1e-6)continue;r=Math.max(r,h-l<1e-6?Math.max(a.x,b.x):a.x+(b.x-a.x)*(y-a.y)/(b.y-a.y))}return r},M=Math.max(...p.map(q=>q.x));f=(x,y,z)=>{const r=Math.hypot(x,z),dy=Math.max(y0-y,y-y1);if(dy>0)return Math.hypot(dy,Math.max(0,r-M));return Math.max(r-rm(y),-Math.min(y-y0,y1-y))};loaih=M<.03?'thanh':'đĩa'}
 else{g.computeBoundingBox();const b=g.boundingBox,c=[(b.min.x+b.max.x)/2,(b.min.y+b.max.y)/2,(b.min.z+b.max.z)/2];f=hopf([(b.max.x-b.min.x)/2,(b.max.y-b.min.y)/2,(b.max.z-b.min.z)/2],c,ty==='ExtrudeGeometry'?.96:1)}
 g.computeBoundingSphere();return{f,loai:loaih,bs:g.boundingSphere}}
const box=document.body.appendChild(Object.assign(document.createElement('div'),{style:'width:32px;height:32px'}));
for(const id of ids){const X0=DT3D[id];if(!X0){out.push(id+': KHÔNG CÓ');continue}const bien=o.loi&&X0.loi?X0.loi.map((_,i)=>i):[-1];
 for(const bi of bien){const a=GA3D.mount(box,X0,{tinh:1,chay:false,sach:1,xuong:1});if(bi>=0)a.loi(bi);
 const ts=o.ts||(X0.khoa?[0,.08,.17,.25,.33,.42,.5,.58,.67,.75,.83,.92]:[0,.33,.67,1]),R={},ghi=(k,d,t)=>{if(!R[k]||d>R[k][0])R[k]=[d,t]},DEM=new Map(),G2=[];
 for(const t of ts){const ob=a.cap(t),kd=a.khoida(t),raw=a.tho(kd.q,kd.t,[]).slice(),ep=a.tho(kd.q,kd.t,kd.dem).slice(),gi=giay(kd.q,kd.t);
  let namok={L:9,R:9};const nam={L:ob.nam.L,R:ob.nam.R};
  for(const p of a.dungcu())p.nhom.traverse(m=>{if(!m.isMesh||!m.visible)return;let S=_m.get(m.geometry);if(S===undefined){S=sdf(m);_m.set(m.geometry,S)}if(!S)return;const e=m.matrixWorld.clone().invert().elements,s=m.getWorldScale(V()),mw=m.matrixWorld,c=S.bs.center.clone().applyMatrix4(mw),r=S.bs.radius*Math.max(s.x,s.y,s.z)+.03,ti=m.userData.ti;let gan=9;
   const thu=(x,y,z)=>S.f(e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14],s);
   const xem=(x,y,z,phan,mt)=>{const dx=x-c.x,dy=y-c.y,dz=z-c.z;if(dx*dx+dy*dy+dz*dz>r*r)return;const d=thu(x,y,z);if(d<gan)gan=d;if(d<-.003)ghi((p.k+' '+S.loai+(ti?' đệm':'')+' × '+phan),-d,t)};
   if(p.k!=='tham'){for(let i=0;i<n;i++){const P=PT[i];if(P[0]==='b'&&P[4]==='c')continue;xem(raw[i*3],raw[i*3+1],raw[i*3+2],P)}}
   for(const g of gi)xem(g[0],g[1],g[2],'giày'+g[3]);
   if(ti){let g=9;for(let i=0;i<n;i++){const d=thu(raw[i*3],raw[i*3+1],raw[i*3+2]);if(d<g)g=d}for(const q of gi)g=Math.min(g,thu(q[0],q[1],q[2]));const z=DEM.get(m)||[p.k,9,-9,ti.b.map(v=>(v*200).toFixed(0)).join('×')];z[1]=Math.min(z[1],g);z[2]=Math.max(z[2],g);DEM.set(m,z)}
   if(S.loai==='thanh'||S.loai==='khối'&&p.k==='don')for(const k of['L','R']){const d=thu(nam[k].x,nam[k].y,nam[k].z);namok[k]=Math.min(namok[k],d)}});
  G2.push([t,gi,ob,namok]);
  // tự xuyên: góc đặc phủ
  if(!o.nhanh){const cap=[['bàn tay<','thân'],['bàn tay>','thân'],['cẳng tay<','thân'],['cẳng tay>','thân'],['bàn tay<','đùi<'],['bàn tay<','đùi>'],['bàn tay>','đùi>'],['bàn tay>','đùi<'],['cẳng tay<','đùi<'],['cẳng tay>','đùi>'],['bàn tay<','đầu'],['bàn tay>','đầu'],['cẳng tay<','đầu'],['cẳng tay>','đầu'],['bắp tay<','đầu'],['bàn tay<','cẳng chân<'],['bàn tay>','cẳng chân>'],['bàn tay<','cẳng tay>'],['bàn tay>','cẳng tay<'],['bàn tay<','bàn tay>'],['đùi<','thân'],['đùi>','thân'],['cẳng chân<','thân'],['cẳng chân>','thân'],['cẳng chân<','cẳng chân>'],['đùi<','đùi>'],['bàn chân<','cẳng chân>'],['bàn chân>','cẳng chân<'],['bắp tay<','đùi<'],['cẳng tay<','cẳng tay>'],['bàn chân<','thân'],['bàn chân>','thân']];
   for(const[A,B]of cap){const vb=phan[B],tb=tam[B];let lo=[9,9,9],hi=[-9,-9,-9];for(const i of vb)for(let k=0;k<3;k++){const v=raw[i*3+k];if(v<lo[k])lo[k]=v;if(v>hi[k])hi[k]=v}const buoc=/tay/.test(A)?5:9;let sau=0;for(let q=0;q<phan[A].length;q+=buoc){const i=phan[A][q],x=raw[i*3],y=raw[i*3+1],z=raw[i*3+2];if(x<lo[0]||x>hi[0]||y<lo[1]||y>hi[1]||z<lo[2]||z>hi[2])continue;let w=0;for(let f=0;f<tb.length;f+=3){const a=tb[f]*3,b=tb[f+1]*3,c=tb[f+2]*3,ax=raw[a]-x,ay=raw[a+1]-y,az=raw[a+2]-z,bx=raw[b]-x,by=raw[b+1]-y,bz=raw[b+2]-z,cx=raw[c]-x,cy=raw[c+1]-y,cz=raw[c+2]-z,la=Math.sqrt(ax*ax+ay*ay+az*az),lb=Math.sqrt(bx*bx+by*by+bz*bz),lc=Math.sqrt(cx*cx+cy*cy+cz*cz),det=ax*(by*cz-bz*cy)+ay*(bz*cx-bx*cz)+az*(bx*cy-by*cx);w+=Math.atan2(det,la*lb*lc+(ax*bx+ay*by+az*bz)*lc+(bx*cx+by*cy+bz*cz)*la+(cx*ax+cy*ay+cz*az)*lb)}w/=2*Math.PI;if(Math.abs(w)<.62)continue;let d=9;for(const j of vb){const X=raw[j*3]-x,Y=raw[j*3+1]-y,Z=raw[j*3+2]-z,D=X*X+Y*Y+Z*Z;if(D<d)d=D}sau=Math.max(sau,Math.sqrt(d))}if(sau>.012)ghi('TỰ XUYÊN '+A+' trong '+B,sau,t)}}
  // sàn
  {let m=9,k=-1;for(let i=0;i<n;i++)if(PT[i][4]!=='c'&&raw[i*3+1]<m){m=raw[i*3+1];k=i}if(m<-.02)ghi('SÀN × '+PT[k],-m,t);for(const s of['<','>']){let y=9;for(const g of gi)if(g[3]===s)y=Math.min(y,g[1]);if(y<-.006)ghi('SÀN × giày'+s,-y,t)}}}
 // tổng kết
 const mot=(X0.do||[]).map(d=>d[1]&&d[1].mot).find(m=>m==='L'||m==='R'),cam=(X0.do||[]).some(d=>/^(chai|mottay|bongtay|bongbay)$/.test(d[0]));const cho=(k,d)=>{// ngưỡng chấp nhận
  if(/(chai|mottay|bongtay|bongbay).*× bàn tay/.test(k))return.036;if(/TỰ XUYÊN bàn tay. trong (bàn tay|cẳng tay)/.test(k))return.018;if(/TỰ XUYÊN đùi. trong đùi/.test(k))return.026;
  if(/đệm × /.test(k))return/bàn tay|giày/.test(k)?.012:.041;if(/× bàn tay/.test(k)&&/(thanh|don|captay|taycam|can|ez|xa|capthanh|ghenang|vai|cot|daytay|chai|bongtay|bongbay|mottay|miniong)/.test(k))return/đĩa|trụ/.test(k)?.012:.03;if(/con lăn/.test(k))return.026;if(/TỰ XUYÊN (đùi.) trong thân/.test(k))return.075;if(/giày/.test(k))return.009;if(/TỰ XUYÊN/.test(k))return.014;return.006};
 const xau=Object.entries(R).filter(([k,[d]])=>d>cho(k,d)).sort((a,b)=>b[1][0]-a[1][0]).map(([k,[d,t]])=>`${k} ${(d*1000).toFixed(0)}mm @${t}`);
 const hd=[];for(const[,z]of DEM){if(z[1]>.004)hd.push(`HỞ ĐỆM ${z[0]} ${z[3]}: ${(z[1]*1000).toFixed(0)}mm`);else if(z[2]>.03&&!/vai|demnguc/.test(z[0]))hd.push(`đệm ${z[0]} ${z[3]} có lúc rời ${(z[2]*1000).toFixed(0)}mm`)}
 let nt={L:0,R:0};for(const[,,,k]of G2)for(const s of['L','R'])nt[s]=Math.max(nt[s],k[s]);const nx=[];for(const s of['L','R'])if(!cam&&(!mot||mot===s)&&nt[s]>.007&&nt[s]<.3)nx.push(`TAY ${s} lệch tay nắm ${(nt[s]*1000).toFixed(0)}mm`);
 out.push([id+(bi>=0?'#'+bi:''),...xau,...hd,...nx]);a.stop()}}
return out};

// kiểm định: chạy trong trang. Trả về các vi phạm của từng bài
window.kiemdinh=(ids)=>{const G=GA3D.thu,{N,V,J0}=G,XG=NGUOI.xuong,out=[];const box=document.createElement('div');box.style.cssText='width:200px;height:200px;position:fixed;left:-999px';document.body.append(box);
 for(const id of ids){const X=DT3D[id],r=[];let a;try{a=GA3D.mount(box,X,{tinh:1,chay:false,sach:1})}catch(e){out.push(id+' HONG '+e.message);continue}
  const F=a.F(),sc=a.canh(),pads=[],bars=[];sc.updateMatrixWorld(true);sc.traverse(m=>{const g=m.geometry;if(!m.isMesh)return;if(g.type==='RoundedBoxGeometry'&&m.material&&['#20242a','#1b1e22'].includes('#'+m.material.color.getHexString())===false)return;if(m.userData.dem)pads.push(m)});
  const geo=a.da().geometry,P=geo.attributes.position.array,si=geo.attributes.skinIndex.array,sw=geo.attributes.skinWeight.array,n=P.length/3,step=2;
  const vung=i=>{const b=XG[si[i*4]];return/arm|wrist|finger|clav/.test(b)?'tay':/leg|foot|toe/.test(b)?'chan':/head|neck/.test(b)?'dau':'than'};
  let W={};for(const t of(X.khoa?[0,.25,.5,.75,1]:[0,.5,1])){a.keo(t);sc.updateMatrixWorld(true);const M=a.mt();const pt=[];for(let i=0;i<n;i+=step){let x=0,y=0,z=0;const px=P[i*3],py=P[i*3+1],pz=P[i*3+2];for(let k=0;k<4;k++){const w=sw[i*4+k];if(!w)continue;const o=si[i*4+k]*16;x+=w*(M[o]*px+M[o+4]*py+M[o+8]*pz+M[o+12]);y+=w*(M[o+1]*px+M[o+5]*py+M[o+9]*pz+M[o+13]);z+=w*(M[o+2]*px+M[o+6]*py+M[o+10]*pz+M[o+14])}pt.push([x,y,z,i])}
   // sàn
   let lo=9,lv='';for(const p of pt)if(p[1]<lo&&!/foot|toe/.test(XG[si[p[3]*4]])){lo=p[1];lv=XG[si[p[3]*4]]}if(lo<-.012)r.push(`t${t} lún sàn ${(lo*1000).toFixed(0)}mm ${lv}`);
   // đệm
   for(const m of pads){const inv=m.matrixWorld.clone().invert(),e=inv.elements,[w,h,d]=m.userData.dem;let sau=0,gan=9,ai='',vt=null;for(const p of pt){const x=e[0]*p[0]+e[4]*p[1]+e[8]*p[2]+e[12],y=e[1]*p[0]+e[5]*p[1]+e[9]*p[2]+e[13],z=e[2]*p[0]+e[6]*p[1]+e[10]*p[2]+e[14];const dx=Math.abs(x)-w/2,dy=Math.abs(y)-h/2,dz=Math.abs(z)-d/2,k=Math.max(dx,dy,dz);if(k<0){if(-k>sau){sau=-k;ai=vung(p[3]);vt=p}}else{const l=Math.hypot(Math.max(dx,0),Math.max(dy,0),Math.max(dz,0));if(l<gan)gan=l}}W[m.uuid]=W[m.uuid]||{s:0,g:9,ten:m.userData.ten||'dem',ai:''};if(sau>W[m.uuid].s){W[m.uuid].s=sau;W[m.uuid].ai=ai+'@'+vt.slice(0,3).map(v=>v.toFixed(2))+' tam'+[e.length&&m.matrixWorld.elements[12],m.matrixWorld.elements[13],m.matrixWorld.elements[14]].map(v=>v.toFixed(2));W[m.uuid].t=t}W[m.uuid].g=Math.min(W[m.uuid].g,sau>0?0:gan)}
   // thanh đòn xuyên người
   const b=a.thanh();if(b){let mn=9,ai='';for(const p of pt){const v=vung(p[3]);if(v==='tay')continue;if(Math.abs(p[0])>.6)continue;const l=Math.hypot(p[1]-b.y,p[2]-b.z)-.014;if(l<mn){mn=l;ai=v}}r.push(`t${t} thanh-${ai} ${(mn*1000).toFixed(0)}mm`)}
   const o=a.do.c;for(const s of['L','R']){const g=o.goc;if(g['khuyu'+s]<28)r.push(`t${t} khuỷu${s} ${g['khuyu'+s].toFixed(0)}`);if(g['goi'+s]<28)r.push(`t${t} gối${s} ${g['goi'+s].toFixed(0)}`);if(Math.abs(g['xoay'+s])>106)r.push(`t${t} xoay cẳng tay${s} ${g['xoay'+s].toFixed(0)}`)}}
  for(const k in W){const w=W[k];if(w.s>(/^tay/.test(w.ai)?.03:.041))r.push(`${w.ten} lún ${(w.s*1000).toFixed(0)}mm (${w.ai},t${w.t})`);else if(w.g>.012&&!/tay|goi/.test(w.ten))r.push(`${w.ten} hở ${(w.g*1000).toFixed(0)}mm`)}
  // thanh nằm ngang: hai tay cùng cao
  if((X.do||[]).some(d=>/^(thanh|ez|capthanh)$/.test(d[0]))){let m=0;for(const f of F){const L=f.o.nam.L,R=f.o.nam.R;m=Math.max(m,Math.abs(L.y-R.y),Math.abs(L.z-R.z))}if(m>.004)r.push('tay lệch '+(m*1000).toFixed(0)+'mm')}
  a.stop();out.push(id+': '+(r.join('; ')||'ổn'))}box.remove();return out};

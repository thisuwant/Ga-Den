// Tính giáo án theo hồ sơ. Không đụng tới giao diện để dễ kiểm tra.
// Hồ sơ: {ten,gt,tuoi,cao,nang,mt,kn,di,g,dur,gio,sport,sh,t[7],dau[],kieng[],benh}
const SPORT={tennis:['tennis',5.5,1],caulong:['cầu lông',5,1],pickle:['pickleball',4.5,1],bongban:['bóng bàn',3,1],bongda:['bóng đá',7,0],bongro:['bóng rổ',6,0],chay:['chạy bộ',8,0],boi:['bơi',6,0],khac:['thể thao',5,0]};
const P0={sport:'tennis',sh:2,g:6,nghi:['5','6'],dur:60,gio:'s',kn:'cu',t:['c','c','c','c','c','n','n'],dau:[],kieng:[]};
const DN=['Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7','Chủ nhật'],DI=['t2','t3','t4','t5','t6','t7','cn'];
// t: c = chơi buổi chiều, s = buổi sáng, h = hai buổi (nghỉ gym), n = không chơi
// nh: các tối hay nhậu, sáng hôm sau không xếp gym. ng: ngày muốn nghỉ gym
const LOAI=[[],['gop'],['gop','heavy'],['gop','mix','heavy'],['gop','light','mix','heavy'],['push','pull','light','mix','heavy'],['push','pull','light','mix','gop','heavy']];
// Hai buổi dùng chung nhóm cơ: số càng lớn càng nên cách xa nhau. Kéo lưng nặng hôm trước thì hôm sau RDL yếu tay, mỏi lưng dưới
const TRUNG={'push mix':2,'push gop':3,'pull mix':2,'pull gop':3,'gop mix':2,'light heavy':3,'heavy heavy':3,'pull heavy':1,'gop heavy':1},trung=(a,b)=>TRUNG[a+' '+b]||TRUNG[b+' '+a]||0;
const NHOXEP=new Map();
// Thử mọi cách xếp, lấy cách ít trùng cơ nhất. Chân nặng tránh ngày chơi thể thao và ngày ngay trước đó
function xep(d,k,t){
 const key=d.join()+k.join()+t.join('');if(NHOXEP.has(key))return NHOXEP.get(key);
 const n=d.length,cach=d.map(a=>d.map(b=>{const x=(b-a+7)%7;return Math.min(x,7-x)})),mt=i=>t[i%7]!=='n',nang=d.map(i=>(mt(i)?6:0)+(mt(i+1)?5:0)+(mt(i+2)?1:0));
 let tot=1e9,best=k;const dung=Array(n).fill(0),o=Array(n);
 const di=(i,c)=>{if(c>=tot)return;if(i===n){tot=c;best=o.slice();return}
  for(let j=0;j<n;j++){if(dung[j])continue;let e=k[j]==='heavy'?nang[i]:0;for(let q=0;q<i;q++){const g=cach[q][i];if(g<3)e+=trung(o[q],k[j])*(g===1?3:1)}dung[j]=1;o[i]=k[j];di(i+1,c+e);dung[j]=0}};
 di(0,0);if(NHOXEP.size>4000)NHOXEP.clear();NHOXEP.set(key,best);return best}
function schedule(t,g,nh=[],ng=[]){
 let av=[0,1,2,3,4,5,6].filter(i=>t[i]!=='h');
 if(av.length>3&&av.includes(6))av=av.filter(i=>i!==6);
 for(const i of ng)if(av.length>1)av=av.filter(x=>x!==i);
 for(const i of nh)if(av.length>3)av=av.filter(x=>x!==(i+1)%7);
 g=Math.min(g,av.length);
 const want={3:[0,2,4],4:[0,1,3,5],5:[0,1,3,4,5]}[g];
 const d=av.length===g?av:want&&want.every(i=>av.includes(i))?want:g<2?av.slice(0,g):Array.from({length:g},(_,i)=>av[Math.round(i*(av.length-1)/(g-1))]);
 // Không chơi thể thao thì không cần buổi chân nhẹ
 const k=LOAI[g].map(x=>x==='light'&&t.every(y=>y==='n')?'heavy':x),o=Array(7).fill('');xep(d,k,t).forEach((x,i)=>o[d[i]]=x);
 return DN.map((n,i)=>[DI[i],n,o[i],t[i]]);
}
const AVOID={vai:['ohp','over'],khuyu:['push','over','icurl','ham'],goi:['ext'],lung:[]};
const minutes=s=>s.wm+s.cm+(s.tim||0)+s.x.reduce((a,x)=>a+x[4],0);
// Sáng khoẻ tập 90 hoặc 120 phút: '+' thêm một set, 'n' thêm bài mới, làm theo thứ tự tới khi đủ giờ
const THEM={
 push:[['+','flat'],['+','lat'],['n','push',2,'10–15',75,4],['n','xr',2,'15',45,4],['+','pec'],['n','ohp',2,'8–12',120,6],['+','inc'],['n','pal',2,'8–10 mỗi bên',45,4],['+','over'],['+','lat']],
 pull:[['+','wpd'],['n','ham',2,'8–12',60,5],['+','row'],['n','cpd',2,'8–12',120,6],['n','wri',2,'12–15',45,4],['+','rev'],['n','kel',2,'10–15',90,5],['+','icurl'],['n','pal',2,'8–10 mỗi bên',45,4]],
 light:[['+','lp'],['+','lun'],['n','ext',2,'10–15',90,5],['+','cur'],['n','xr',2,'15',45,4],['n','knee',2,'8–15',60,4],['+','calf'],['+','thr']],
 heavy:[['+','lp'],['+','cur'],['n','lun',2,'8 mỗi bên',60,5],['+','ext'],['n','a_back-extension',2,'10–15',75,5],['+','calf'],['n','pal',2,'8–10 mỗi bên',45,4],['+','rdl']],
 mix:[['+','ham'],['+','push'],['+','lat'],['n','inc',2,'8–12',120,6],['n','row',2,'8–12',120,6],['+','cpd'],['n','xr',2,'15',45,4],['n','wri',2,'12–15',45,4],['+','a_face-pull'],['n','knee',2,'8–15',60,4]],
 gop:[['n','a_face-pull',2,'12–20',60,4],['+','row'],['+','lat'],['n','icurl',2,'8–12',75,5],['n','push',2,'10–15',75,4],['n','xr',2,'15',45,4],['+','wpd'],['+','flat'],['n','pal',2,'8–10 mỗi bên',45,4]]};
// Bài mới: bài nặng đứng cạnh các bài nặng, bài phụ chen vào trước phần bụng, vì bụng luôn đứng cuối buổi
const chenbung=(s,x)=>{if(BUNG.includes(x[0]))return s.x.push(x);let i=s.x.length;if(CHINH.includes(x[0])){while(i>0&&!CHINH.includes(s.x[i-1][0]))i--}if(!CHINH.includes(x[0])||!i){i=s.x.length;while(i>0&&BUNG.includes(s.x[i-1][0]))i--}s.x.splice(i,0,x)};
function extend(s,k,D,bad){
 if(D>=120){s.cm=10;s.tim=15}
 const top=D>=120?29:24,n=()=>s.x.reduce((a,x)=>a+x[1],0);
 for(const[o,c,...r]of THEM[k]){const x=s.x.find(x=>x[0]===c);
  if(o==='+'){const m=x&&Math.ceil(x[3]/60+.75);if(x&&x[1]<4&&n()<top&&minutes(s)+m<=D-2){x[1]++;x[4]+=m}}
  else if(!x&&!bad.includes(c)&&n()+r[0]<=top&&minutes(s)+r[3]<=D-2)chenbung(s,[c,...r])}
}
const bot=x=>{x[4]-=Math.round(x[4]/x[1]);x[1]--};
function session(k,p,sp){
 const s=JSON.parse(JSON.stringify(SS[k])),racket=SPORT[p.sport]?.[2],play=sp!=='n';
 if(!racket)s.x=s.x.map(x=>x[0]==='wri'?['ham',2,'8–12',60,5]:x[0]==='thr'?['ext',2,'10–15',90,5]:x);
 if(k==='pull'&&p.t?.every(x=>x==='n'))s.x[s.x.length-1]=['pal',3,'8–10 mỗi bên',45,6];
 const bad=(p.dau||[]).flatMap(d=>AVOID[d]||[]);s.off=s.x.filter(x=>bad.includes(x[0])).map(x=>EX[x[0]].n);
 s.x=s.x.filter(x=>!bad.includes(x[0]));
 // Mới tập: hai bài đầu 3 set, bài sau 2 set là đủ
 if(p.kn==='moi')s.x.forEach((x,i)=>{if(i>1&&x[1]>2)bot(x)});
 if(p.dur>60&&!p.nhe)extend(s,k,p.dur,bad);
 if(p.dur<60)s.wm-=2;
 const left=[],ten=(c,o)=>(o?'1 set ':'')+EX[c].n;
 for(const z of s.cut){const o=z[0]==='-',c=o?z.slice(1):z,x=s.x.find(x=>x[0]===c);
  if(!x)continue;
  if(minutes(s)<=p.dur){left.push(ten(c,o));continue}
  if(o&&x[1]>1)bot(x);else s.x=s.x.filter(y=>y!==x)}
 s.cut=left;
 const r=p.kn==='moi'?3:k==='light'||play?2:1;
 s.rir=k==='light'&&r===2?'2–3 RIR: dừng khi vẫn còn làm thêm được 2–3 cái':`${r} RIR: dừng khi còn làm thêm được ${r} cái${k==='heavy'&&r===1?'. Riêng RDL giữ 2 RIR để an toàn cho lưng':''}`;
 if(k==='light')s.vi=play?'Giữ sức cho buổi '+SPORT[p.sport][0]:'Chân và bụng, tập vừa sức';
 if(p.nhe){s.x.forEach(x=>{x[4]=Math.ceil(x[4]/x[1]);x[1]=1});s.cut=[];s.rir='3 RIR: dừng khi còn làm thêm được 3 cái. Tuần này để hồi sức'}
 return s;
}
// Cộng set của cả tuần theo từng nhóm cơ. L: danh sách bài [mã, set, ..., bài gốc ở vị trí 5]
function demco(L){const S=Object.fromEntries(Object.keys(MUC).map(k=>[k,0]));for(const x of L){const m=NHOM[x[0]]||NHOM[x[5]]||{};for(const k in m)S[k]+=m[k]*x[1]}return S}
// Ít buổi thì mốc tối thiểu cũng thấp theo, nhưng không dưới 3 set
const danhgia=(k,v,n)=>{const[,lo,hi]=MUC[k],l=Math.max(Math.min(lo,3),lo*Math.min(1,n/5));return v<l*.6?'thieu':v<l?'it':v>hi?'du':'tot'};
// ---- Ăn uống. [tên, kcal, đạm cho 1 đơn vị, nhóm P/C/F, đơn vị]
// thêm: [.., tinh bột, chất béo, 1 = đạm động vật]
const FOOD={com:['cơm chín',1.3,.027,'C','g',.28,.003],mi:['bánh mì',2.69,.088,'C','g',.49,.033],khoai:['khoai lang',.86,.016,'C','g',.2,.001],chuoi:['chuối',105,1.3,'C','',27,.4],
 trung:['trứng',78,6.3,'P','',.6,5.3,1],uc:['ức gà',1.65,.31,'P','g',0,.036,1],dui:['đùi gà bỏ da',2.08,.25,'P','g',0,.11,1],bo:['bò nạc',2.05,.28,'P','g',0,.1,1],sua:['sữa tươi',.62,.032,'P','ml',.048,.033,1],
 rau:['rau, 1 muỗng cà phê dầu',.525,.02,'F','g',.08,.025],hat:['đậu phộng hoặc hạnh nhân',5.7,.24,'C','g',.2,.5],
 heo:['heo nạc',2,.29,'P','g',0,.09,1],nanh:['sữa đậu nành',.5,.033,'P','ml',.03,.02],dau:['đậu hũ',.95,.1,'P','g',.02,.055],qbo:['quả bơ',1.6,.02,'C','g',.085,.147]};
const MEAL={sang:['Bữa sáng',[['com',150],['trung',2],['chuoi',1]]],ga:['Bữa phụ',[['sua',250],['chuoi',1]]],trua:['Bữa trưa',[['com',200],['dui',150],['rau',200]]],toi:['Bữa tối',[['com',200],['bo',150],['rau',200]]],
 trua3:['Bữa trưa',[['com',200],['dui',150],['rau',200]]],toi3:['Bữa tối',[['com',180],['bo',150],['rau',200]]],
 khoai:['Trước giờ chơi',[['khoai',200]]],som:['Lót dạ',[['mi',60],['chuoi',1]]],san:['Trong lúc chơi',[['chuoi',1]]],dem:['Trước khi ngủ',[['sua',200]]]};
const DAYMEAL={c:MEALS.c,s:MEALS.s,h:MEALS.h,n:MEALS.n,e:[['7h30','sang'],['12h','trua3'],['16h30','ga','Trước gym khoảng 90 phút'],['20h','toi3','Sau gym'],['22h','dem']]};
function body(p){
 const m=p.cao/100,bmi=p.nang/m/m,// Công thức Mifflin hạ 7% cho sát số đo ở người Việt và người châu Á; đạm tính theo cân nặng, trần là BMI 23
  bmr=(10*p.nang+6.25*p.cao-5*p.tuoi+(p.gt==='nu'?-161:5))*.93,ref=Math.min(p.nang,23*m*m),beo=p.bung>=(p.gt==='nu'?80:90);
 let mt=p.mt;const w=[];
 if(p.benh){if(mt==='giam')mt='giu';w.push('Bạn có bệnh nền, đang mang thai hoặc mới mổ: hỏi bác sĩ trước khi tập và trước khi đổi cách ăn. Trang này không tính mức ăn giảm cân cho trường hợp này.')}
 if(p.tuoi<18){if(mt==='giam')mt='giu';w.push('Dưới 18 tuổi: không ăn thiếu để giảm cân. Nên có người lớn biết tập kèm.')}
 if(bmi<18.5&&mt==='giam'){mt='giu';w.push('Cân nặng đang thấp so với chiều cao nên trang chuyển mục tiêu sang giữ cân.')}
 if(p.tuoi>=60)w.push('Từ 60 tuổi: kiểm tra sức khoẻ trước, tăng tạ chậm hơn và nghỉ lâu hơn giữa các set.');
 if(bmi>=23&&mt==='tang')w.push('BMI đã từ 23, mức thừa cân của người châu Á. Nên chọn Giữ cân hoặc Giảm mỡ, cơ vẫn lên nếu tập đều và đủ đạm.');
 if(beo)w.push('Vòng bụng đã ở mức mỡ bụng nhiều so với người Việt. App không cộng thêm calo dù chọn tăng cân. Nên đo huyết áp và đường huyết.');
 if(bmi>=30)w.push('Nên hỏi bác sĩ trước khi bắt đầu. Ưu tiên máy tập và đi bộ trong những tuần đầu.');
 if(p.kn==='moi')w.push('Mới tập dưới 6 tháng: mọi bài dừng khi còn 3 cái. 3 buổi mỗi tuần là đủ.');
 if((p.dau||[]).length)w.push('Đã bỏ hoặc đổi các bài dễ đụng chỗ đau. Đau kéo dài trên 1–2 tuần thì đi khám.');
 return {bmi,bmr,ref,mt,w,beo,loai:bmi<18.5?'thiếu cân':bmi<23?'bình thường':bmi<25?'thừa cân':'béo phì',tu:18.5*m*m,den:22.9*m*m};
}
function kcal(p,sp,gym){
 const b=body(p),met=(SPORT[p.sport]?.[1]||0)*({nhe:.65,nang:1.1}[p.cd]||.8),n=sp==='h'?2:sp==='n'?0:1;
 // Công thức hay ước dư phần vận động nên chỉ tính một nửa, rồi chỉnh dần theo cân nặng thật
 const burn=b.bmr*p.di+(3.8*p.nang*(p.dur/60)*gym/7+met*p.nang*p.sh*n)/2,top=p.tran||9999;
 const v=b.mt==='tang'?Math.min(top-(n?0:250),burn+(b.beo?0:{kho:200,de:50}[p.tang]??100)):b.mt==='giam'?Math.max(b.bmr,burn-Math.min(500,burn*.15)):Math.min(top,burn);
 return Math.round(Math.max(v+(p.adj||0),b.bmr)/10)*10;
}
function swap(p,[f,q]){const k=p.kieng||[],veg=k.includes('chay');
 if(f==='trung'&&k.includes('trung'))return['dau',q*80];
 if(veg&&(f==='uc'||f==='dui'||f==='bo'))return['dau',Math.round(q*1.8)];
 if(f==='bo'&&k.includes('bo'))return['heo',q];
 if(f==='sua'&&k.includes('sua'))return['nanh',q];
 if(f==='hat'&&k.includes('hat'))return['qbo',q*3.5];
 return[f,q]}
function menu(p,sp,gym,has,nhau){
 const type=sp==='n'?(p.gio==='t'&&has?'e':'n'):sp,rows=DAYMEAL[type].map(r=>({gio:r[0],ten:MEAL[r[1]][0],note:r[2]||'',id:r[1],it:MEAL[r[1]][1].map(x=>swap(p,x))}));
 // Tối nhậu: ăn đạm và rau trước, bớt cơm, chừa chỗ cho bia chứ không bỏ bữa
 if(nhau){for(const r of rows)if(r.id==='toi'||r.id==='toi3'){r.id='nhau';r.ten='Bữa tối ở quán';r.note='Ăn trước rồi mới uống. Chọn món nướng, luộc, hấp, lẩu';r.it=[['com',100],['bo',180],['rau',300]].map(x=>swap(p,x))}else if(r.id==='dem'){r.ten='Về tới nhà';r.note='Uống rồi mới ngủ';r.it=[]}}
 let goal=0,kp=1,kc=1;
 if(p.nang){goal=kcal(p,sp,gym);if(nhau)goal=Math.max(body(p).bmr,goal-200);const b=body(p),sum=c=>rows.flatMap(r=>r.it).filter(x=>FOOD[x[0]][3]===c).reduce((a,x)=>a+FOOD[x[0]][1]*x[1],0);
  kp=Math.min(1.7,Math.max(.6,b.ref/66*(b.mt==='giam'?1.1:b.mt==='giu'?.95:1)));
  kc=Math.min(2.2,Math.max(.3,(goal-sum('F')-sum('P')*kp)/sum('C')));
  // Mức ăn thấp: tinh bột đã ở mức tối thiểu thì bớt cả món đạm
  if(kc===.3)kp=Math.max(.6,Math.min(kp,(goal-sum('F')-sum('C')*kc)/sum('P')))}
 // Làm tròn từng món rồi bù trừ bằng cả quả chuối cho sát mục tiêu
 const qty=(f,q)=>{const F=FOOD[f],z=q*(F[3]==='P'?kp:F[3]==='C'?kc:1),s=z<60?5:10;return F[4]?Math.round(z/s)*s:Math.max(f==='chuoi'?0:1,Math.round(z))};
 for(const r of rows)r.it=r.it.map(([f,q])=>[f,qty(f,q)]);
 if(p.nang){const all=rows.flatMap(r=>r.it),ch=all.filter(x=>x[0]==='chuoi'),cal=()=>all.reduce((a,x)=>a+FOOD[x[0]][1]*x[1],0);
  for(const x of ch)if(x[1]>0&&cal()-goal>55)x[1]--;for(const x of ch)if(goal-cal()>55&&x[1]<2)x[1]++}
 let K=0,D=0,T=0,B=0,A=0,com=0;
 for(const r of rows){let k=0,d=0;
  r.it=r.it.map(([f,n])=>{const F=FOOD[f];
   k+=n*F[1];d+=n*F[2];T+=n*F[5];B+=n*F[6];if(F[7])A+=n*F[2];if(f==='com')com+=n;return n?`${n}${F[4]} ${F[0]}`:''}).filter(Boolean);
  if(r.id==='san')r.it.push('500–750ml nước lọc'+(p.benh?'':' pha 1/4 muỗng cà phê muối'));
  if(nhau&&r.id==='dem')r.it.push('500ml nước lọc');
  if(!has&&r.note==='Ngay sau gym')r.note='';
  r.k=Math.round(k/5)*5;r.d=Math.round(d);K+=r.k;D+=r.d}
 return {rows,K,D,T:Math.round(T),B:Math.round(B),A:Math.round(A),com,goal};
}

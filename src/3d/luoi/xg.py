# Bộ xương từ Z-Anatomy: rút gọn, gắn cứng từng mảnh vào xương điều khiển, đưa về tư thế nghỉ của người mẫu, xuất file cho web
from rig import *
import json,base64,re,sys,fast_simplification as fs
z=pickle.load(open(D+'z.pkl','rb'))['xuong'];k5=pickle.load(open(D+'k5.pkl','rb'));Rw,Jw=k5['Rrest'],k5['J0']
TZ=lambda v:np.stack([v[:,0],v[:,2],-v[:,1]],1).astype(np.float64)
s=open('../../../web/nguoi.js',encoding='utf-8').read();N=json.loads(s[s.index('window.NGUOI=')+13:].rstrip().rstrip(';'));XG=N['xuong'];print('lệch khớp mm',max(np.abs(np.array(N['J'][b])-Jw[b]).max() for b in XG)*1000)
COT=['root','spine05','spine04','spine03','spine02','spine01','neck01','neck02','neck03','head'];yj=np.array([J[b][1] for b in COT]);print('khớp cột sống',dict(zip(COT,yj.round(3))))
def cotsong(y,lo=0,hi=9):# trọng số theo chiều cao: nội suy giữa tâm hai đoạn
    c=np.r_[(yj[1:]+yj[:-1])/2,yj[-1]+.05];c[0]=yj[1];i=int(np.clip(np.searchsorted(c,y)-1,lo,hi-1));t=float(np.clip((y-c[i])/(c[i+1]-c[i]),0,1));return [(COT[i],1-t),(COT[i+1],t)]
TAM={}
for k in z:
    m=re.match(r'(?:Vertebra|Atlas|Axis) ?\(?([CTL]\d+)\)?',k)
    if m: TAM[m[1]]=TZ(z[k]['v'])[:,1].mean()
TAM['C1'],TAM['C2']=[TZ(z[k]['v'])[:,1].mean() for k in('Atlas (C1)','Axis (C2)')]
THU=dict(first=1,second=2,third=3,fourth=4,fifth=5,sixth=6,seventh=7,eighth=8,ninth=9,tenth=10,eleventh=11,twelfth=12)
SO=['Parietal bone','Frontal bone','Occipital bone','Sphenoid bone','Mandible','Temporal bone','Nasal bone','Maxilla','Zygomatic bone','tooth','incisor','canine','premolar']
def gan(n):
    # trả về [(xương, trọng số hoặc hàm theo điểm)], loại (0 xương, 1 sụn), số tam giác muốn có
    b=n.replace('.l','');l=b.lower()
    if re.search('phalanx.*foot|sesamoid',l): return [('toe.L',1)],0,26
    if 'metatarsal' in l or re.match('talus|calcaneus|navicular|cuboid|.*cuneiform',l): return [('foot.L',1)],0,46 if 'metatarsal' in l else 90 if re.match('talus|calcaneus',l) else 34
    m=re.match(r'(distal|middle|proximal) phalanx of (\w+) finger of hand',l)
    if m: i=THU[m[2]];j={'proximal':1,'middle':2,'distal':3}[m[1]];j=2 if i==1 and j==1 else j;return [(f'finger{i}-{j}.L',1)],0,38
    if l=='first metacarpal bone': return [('finger1-1.L',1)],0,46
    if 'metacarpal' in l: return [('wrist.L',1)],0,44
    if re.match('capitate|hamate|lunate|pisiform|scaphoid|trapezium|trapezoid|triquetrum',l): return [('wrist.L',1)],0,26
    if l in('femur',): return 'dui',0,520
    if l=='patella': return [('upperleg02.L',.5),('lowerleg01.L',.5)],0,70
    if l in('tibia','fibula'): return [('lowerleg01.L',1)],0,300 if l=='tibia' else 170
    if l=='hip bone': return [('root',1)],0,620
    if l in('sacrum','coccyx'): return [('root',1)],0,330 if l=='sacrum' else 40
    if l=='humerus': return 'tay',0,330
    if l=='ulna': return [('lowerarm01.L',1)],0,190
    if l=='radius': return 'quay',0,190
    if l=='clavicle': return [('clavicle.L',1)],0,130
    if l=='scapula': return [('shoulder01.L',1)],0,430
    m=re.search(r'(\w+) rib',l)
    if m: i=THU[m[1]];return cotsong(TAM['T%d'%i]),1 if 'costal' in l else 0,(64 if 'costal' in l else 190 if 1<i<11 else 110)
    if 'sternum' in l or 'xiphoid' in l: return cotsong((TAM['T3']+TAM['T6'])/2),0,170 if 'body' in l else 120 if 'manu' in l else 40
    m=re.match(r'(?:vertebra |atlas \(|axis \()([ctl]\d+)',l)
    if m: return cotsong(TAM[m[1].upper()]),0,150 if m[1][0]!='c' else 110
    if any(x.lower() in l for x in SO) and 'sinus' not in l and 'canine' not in 'x': return [('head',1)],0,{'mandible':520,'maxilla':260,'temporal bone':330,'zygomatic bone':110,'sphenoid bone':260,'frontal bone':420,'parietal bone':260,'occipital bone':330,'nasal bone':24}.get(l,30)
    return None
TEN_=[];V_=[];T_=[];W_=[];L_=[];n0=0;bo=[]
for n,r in z.items():
    g=gan(n)
    if g is None: bo.append(n);continue
    ds,loai,nt=g;v=TZ(r['v']);t=r['t'].astype(np.int64)
    _,a,inv=np.unique(np.round(v*1e5).astype(np.int64),axis=0,return_index=True,return_inverse=True);inv=inv.ravel();v=v[a];t=inv[t];t=t[(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2])]
    TEN_.append(n);c=v-v.mean(0);vol=np.einsum('ij,ij->i',c[t[:,0]],np.cross(c[t[:,1]],c[t[:,2]])).sum();t=t[:,::-1] if vol<0 else t
    if len(t)>nt*1.05: v,t=fs.simplify(v.astype(np.float32),t.astype(np.int32),target_count=nt,agg=4);v=v.astype(np.float64)
    W=np.zeros((len(v),len(BN)))
    if ds in('dui','tay','quay'):
        b0,b1,k0,k1={'dui':('upperleg01.L','upperleg02.L','upperleg01.L','lowerleg01.L'),'tay':('upperarm01.L','upperarm02.L','upperarm01.L','lowerarm01.L'),'quay':('lowerarm01.L','lowerarm02.L','lowerarm01.L','wrist.L')}[ds];d=J[k1]-J[k0];s_=np.clip(((v-J[k0])@d)/(d@d),0,1);s_=s_*s_*(3-2*s_);W[:,BN.index(b0)]=1-s_;W[:,BN.index(b1)]=s_
    else:
        for b,w in ds: W[:,BN.index(b)]+=w
    V_.append(skin(v,W,Rw,Jw,J,'lbs',4));T_.append(t+n0);W_.append(W);L_.append(np.full(len(v),loai+(0 if n.endswith('.l') else 2)));n0+=len(v)
V=np.concatenate(V_);T=np.concatenate(T_);W=np.concatenate(W_);L=np.concatenate(L_);print('bỏ',len(bo),bo[:20]);print('nửa trái và giữa:',len(V),'điểm',len(T),'tam giác')
F=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]);Nn=np.zeros_like(V)
for a in range(3): np.add.at(Nn,T[:,a],F)
Nn/=np.maximum(np.linalg.norm(Nn,axis=1,keepdims=True),1e-12)
pickle.dump(dict(V=V,T=T,W=W,L=L,N=Nn),open(D+'xg.pkl','wb'));print('hộp',V.min(0).round(3),V.max(0).round(3))
o=np.argsort(-W,1)[:,:2];w=np.take_along_axis(W,o,1);w0=np.round(w[:,0]/w.sum(1)*255).astype('u1');ib=np.concatenate([np.full(len(v),k=='Scapula.l') for k,v in zip(TEN_,V_)]);Sv=V[ib];C_=Sv-Sv.mean(0);nb=np.linalg.svd(C_,full_matrices=False)[2][2];nb=nb if nb[2]<0 else -nb;print('pháp tuyến bả vai',nb.round(3),'ổ chảo',Jw['upperarm01.L'].round(3),'góc dưới',Sv[Sv[:,1].argmin()].round(3));cs=np.array([XG.index(BN[i]) if BN[i] in XG else -1 for i in range(len(BN))]);si=cs[o];si[ib,0]=250;assert si[:,0].min()>=0 and si[w[:,1]>0].min()>=0
lo,hi=V.min(0),V.max(0);p=np.round((V-lo)/(hi-lo)*65535).astype('<u2');n_=Nn/np.maximum(np.abs(Nn).sum(1,keepdims=True),1e-9);xy=n_[:,:2].copy();ng=n_[:,2]<0;sg=np.where(n_[:,:2]>=0,1,-1);xy[ng]=((1-np.abs(n_[:,[1,0]]))*sg)[ng];oc=np.round(np.clip(xy,-1,1)*127).astype('i1')
buf=b'';mg={}
def put(k,a,t):
    global buf;buf+=b'\0'*(-len(buf)%4);mg[k]=[t,len(buf),a.size];buf+=np.ascontiguousarray(a).tobytes()
put('p',p,'u2');put('t',T.astype('<u2'),'u2');put('n',oc,'i1');put('si',np.maximum(si,0).astype('u1'),'u1');put('w',w0,'u1');put('l',L.astype('u1'),'u1')
js='/* Gà Đen: bộ xương 3D, giản lược từ Z-Anatomy (z-anatomy.com), dựa trên BodyParts3D (c) The Database Center for Life Science. Giấy phép tệp này: CC BY-SA 4.0. */\nwindow.XUONG='+json.dumps(dict(bv=nb.round(5).tolist(),lo=lo.round(6).tolist(),hi=hi.round(6).tolist(),mang=mg,b=base64.b64encode(buf).decode()),separators=(',',':'))+';\n'
open('../../../web/xuong.js','w',encoding='utf-8').write(js);print('xuong.js',len(js)//1024,'KB')

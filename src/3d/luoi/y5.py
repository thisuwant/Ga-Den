# gói dữ liệu cho web
from rig import *
import base64,json,time,sys,scipy.sparse as sp,scipy.ndimage as nd
from scipy.spatial import cKDTree
from embreex import rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
sys.path.insert(0,D);from dsco import *;from cc import cc
t0=time.time();k3,k4,k5,a2,a1=[pickle.load(open(D+f,'rb')) for f in('k3.pkl','k4.pkl','k5.pkl','a2.pkl','a1.pkl')];rng=np.random.default_rng(5)
S,Q,Q1,n0=k4['S'],k3['Q'],k4['Q1'],k4['n0'];W0,W1,J0,L=k5['W0'],k5['W1'],k5['J0'],k5['L'];Rw,Jw=k5['Rrest'],k5['J0']
rest=lambda V,W:skin(V,W,Rw,Jw,J,'lbs',8)
def vn(V,T):
    n=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]);N=np.zeros_like(V)
    for a in range(3):np.add.at(N,T[:,a],n)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-15)
tri=lambda q:np.concatenate([q[:,[0,1,2]],q[:,[0,2,3]]])
def top4(W):
    o=np.argsort(-W,1)[:,:4];w=np.take_along_axis(W,o,1);w=np.round(w/w.sum(1,keepdims=True)*255);w[:,0]+=255-w.sum(1);return o.astype('u1'),w.astype('u1')
def rays(V,T):
    s=rs.EmbreeScene();TriangleMesh(s,V[T].astype(np.float32));return s
def ao(P,N,s,K=64,far=.25,eps=.0015):
    out=np.zeros(len(P))
    for c in np.array_split(np.arange(len(P)),max(1,len(P)*K//3000000)):
        n=N[c];r1=rng.random((len(n),K));r2=rng.random((len(n),K))*2*np.pi;r=np.sqrt(r1);a=np.where(np.abs(n[:,:1])>.8,[[0,1.,0]],[[1.,0,0]]);X=np.cross(n,a);X/=np.linalg.norm(X,axis=1,keepdims=True);Y=np.cross(n,X);d=(r*np.cos(r2))[...,None]*X[:,None]+(r*np.sin(r2))[...,None]*Y[:,None]+np.sqrt(1-r1)[...,None]*n[:,None]
        h=s.run(np.repeat(P[c]+n*eps,K,0).astype(np.float32),d.reshape(-1,3).astype(np.float32),dists=np.full(len(n)*K,far,np.float32),query='OCCLUDED');out[c]=1-(np.asarray(h)>=0).reshape(-1,K).mean(1)
    return out
A_={};H={}
def put(n,a,t):a=np.ascontiguousarray(a.astype(t));A_[n]=a
def pos(n,V):lo,hi=V.min(0),V.max(0);H[n]=dict(lo=lo.round(6).tolist(),hi=hi.round(6).tolist());put(n+'_p',np.round((V-lo)/(hi-lo)*65535),'<u2')
def octa(N):
    n=N/np.maximum(np.abs(N).sum(1,keepdims=True),1e-9);xy=n[:,:2].copy();neg=n[:,2]<0;sg=np.where(n[:,:2]>=0,1,-1);xy[neg]=((1-np.abs(n[:,[1,0]]))*sg)[neg];return np.round(np.clip(xy,-1,1)*127).astype('i1')
# ---- thân hình người tập: nới từng nhóm cơ (mm), làm mượt trên mặt da
m2=pickle.load(open(D+'m2.pkl','rb'));KC=list(CO);_a,_b=KC.index('thang_tren'),KC.index('thang_duoi');KC[_a],KC[_b]=KC[_b],KC[_a]# tệp gốc Z-Anatomy đặt ngược tên phần lên và phần xuống của cơ thang (đã đối chiếu toạ độ)
NO=dict(delta_truoc=6,delta_giua=6,delta_sau=7,nguc_giua=8,nguc_tren=6,nguc_duoi=7,nhidau_dai=8,nhidau_ngan=8,canh_tay=6,bada_dai=9,bada_ngoai=9,bada_trong=6,canh_tay_quay=5,duoi_co_tay=4,gap_co_tay=4,sap_tay=3,xo=7,tron_lon=7,tron_be=5,duoi_gai=5,thang_tren=6,thang_giua=5,thang_duoi=4,tram=4,dung_song=4,rang_truoc=3,mong_lon=4,mong_nho=4,cang_mac=4,thang_dui=7,rong_ngoai=8,rong_trong=7,rong_giua=6,may=4,dui_sau_dai=6,dui_sau_ngan=5,ban_gan=6,ban_mac=5,khep_dai=4,khep_lon=4,khep_ngan=4,thon=4,luoc=3,chan_trong=5,chan_ngoai=5,dep=3,chay_truoc=2,mac=2,uc_don_chum=4,co_gay=5)
Tq=tri(Q1);Xa=k4['X1'];Pa=np.where(Xa[:,:1]>=0,Xa,Xa*[-1,1,1]);km=cKDTree(m2['V']);dd,ii=km.query(Pa,k=20);ww=np.exp(-(dd/.006)**2)+1e-12;gv_=np.array([NO.get(k,0) for k in KC])[m2['I'][ii]];G=(ww*gv_).sum(1)/ww.sum(1)*np.clip((.022-dd[:,0])/.012,0,1)
E_=np.concatenate([Q1[:,[a,(a+1)%4]] for a in range(4)]);LA=sp.coo_matrix((np.ones(len(E_)*2),(np.r_[E_[:,0],E_[:,1]],np.r_[E_[:,1],E_[:,0]])),(len(Xa),len(Xa))).tocsr();LA.data[:]=1;LA=sp.diags(1/np.asarray(LA.sum(1)).ravel())@LA
kd_=W1[:,[j for j,b in enumerate(BN) if b in('head','neck03') or any(q in b for q in('wrist','finger','foot','toe'))]].sum(1);G*=1-np.clip(kd_*1.3,0,1)
for _ in range(40):G=.4*G+.6*(LA@G)
G*=.001;Nq=vn(k5['X'],Tq);X1=k5['X']+Nq*G[:,None];Xc=rest(k3['X'],W0);Xc=Xc+vn(Xc,tri(Q))*G[:n0,None];print('nới tối đa mm',G.max()*1000,'bắp tay',G[(X1[:,0]>.24)&(X1[:,0]<.30)&(X1[:,1]>1.2)].mean()*1000)
# ---- đầu ma-nơ-canh: cắt ở vòng cổ 42 đỉnh rồi dựng lưới vuông đều lên tới đỉnh đầu
nb=[set() for _ in range(n0)];vf=[[] for _ in range(n0)]
for f_,q in enumerate(Q.tolist()):
    for a in range(4):nb[q[a]].add(q[(a+1)%4]);nb[q[(a+1)%4]].add(q[a]);vf[q[a]].append(f_)
Xg=k3['X']
def tiep(a,b):
    if len(nb[b])!=4:return None
    fa=[f for f in vf[b] if a in Q[f]];ke={x for f in fa for x in nb[b] if x in Q[f]};r=nb[b]-ke-{a};return next(iter(r)) if len(r)==1 else None
ung=[]
for v in np.nonzero((np.abs(Xg[:,0])<1e-6)&(Xg[:,1]>1.465)&(Xg[:,1]<1.476)&(Xg[:,2]>.04)&(Xg[:,2]<.06))[0]:
    for w in nb[v]:
        if Xg[w,0]<=1e-6:continue
        Lp=[v,w]
        while len(Lp)<60:
            c=tiep(Lp[-2],Lp[-1])
            if c is None or c==v:break
            Lp.append(c)
        if c==v and len(Lp)==42:ung.append(Lp)
VO=np.array(ung[0]);print('vòng cổ',len(ung),Xc[VO[0]].round(3),Xc[VO[21]].round(3))
# mặt phía trên vòng: loang từ đỉnh đầu, không vượt vòng
chan_=set(VO.tolist());dinh=int(Xg[:,1].argmax());tham={dinh};hd=[dinh]
while hd:
    a=hd.pop()
    for b in nb[a]:
        if b not in tham and b not in chan_:tham.add(b);hd.append(b)
bo=np.zeros(n0,bool);bo[list(tham)]=True;giuF=np.nonzero(~bo[Q].any(1))[0];giuV=np.nonzero(~bo)[0];print('bỏ',bo.sum(),'đỉnh')
Cd=np.array([0,1.606,.004]);T0=tri(Q[bo[Q].any(1)]);sd=rays(Xc,T0);nt_,np_=72,144;th=(np.arange(nt_)+.5)/nt_*np.pi;ph=(np.arange(np_)+.5)/np_*2*np.pi;TH,PH=np.meshgrid(th,ph,indexing='ij');dirs=np.stack([np.sin(TH)*np.sin(PH),np.cos(TH),np.sin(TH)*np.cos(PH)],-1)
r_=sd.run((Cd+dirs.reshape(-1,3)*.4).astype(np.float32),(-dirs.reshape(-1,3)).astype(np.float32),dists=np.full(nt_*np_,.39,np.float32),output=1);Rg=np.where(r_['primID']>=0,.4-r_['tfar'],np.nan).reshape(nt_,np_)
dR=Xc[VO]-Cd;rR=np.linalg.norm(dR,axis=1);dR/=rR[:,None];tR=np.arccos(dR[:,1]);aR=np.arctan2(dR[:,0],dR[:,2])%(2*np.pi);o_=np.argsort(aR);gh=np.interp(PH,aR[o_],tR[o_],period=2*np.pi)
pg=Cd+dirs*np.nan_to_num(Rg,nan=.1)[...,None];tai=(np.abs(pg[...,0])>.066)&(pg[...,1]>1.545)&(pg[...,1]<1.665)&(pg[...,2]>-.055)&(pg[...,2]<.035);Rg[tai]=np.nan;Rg[TH>gh-.06]=np.nan
dd=dirs.reshape(-1,3);wa=np.sin(TH).ravel()
def mem(sg,R):# trung bình Gauss trên mặt cầu
    v=R.ravel();ok=np.isfinite(v);G_=np.exp((dd@dd[ok].T-1)/np.radians(sg)**2)*wa[ok]+1e-30;return ((G_@v[ok])/G_.sum(1)).reshape(R.shape)
Rf=np.where(np.isfinite(Rg),Rg,mem(5,Rg));Ra=mem(6.5,Rf);Rb=mem(3.4,Rf);Rc=mem(2.6,Rf);PF=(PH+np.pi)%(2*np.pi)-np.pi;ss_=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1));mat=np.exp(-PF**2/.55**2)*np.exp(-(TH-1.72)**2/.36**2);ham=ss_(1.95,2.2,TH)*np.exp(-(PF/1.15)**4);Rs=Ra*(1-.62*mat)+Rb*.62*mat;Rs=Rs*(1-.9*ham)+Rc*.9*ham;tam=lambda f,t,sf,st:np.exp(-(f/sf)**2)*np.exp(-((TH-t)/st)**2);Rs=Rs+.0055*np.exp(-(PF/.42)**2)*np.exp(-((TH-2.34)/.17)**2)+.0085*tam(PF,1.80,.10,.17)+.0025*tam(PF,1.62,.09,.16)-.0022*(tam(PF-.36,1.60,.17,.10)+tam(PF+.36,1.60,.17,.10))+.0105*(tam(PF-1.60,1.70,.15,.22)+tam(PF+1.60,1.70,.15,.22));print('đầu: bán kính',Rs.min().round(4),Rs.max().round(4))
def rs_(d):
    a=np.arccos(np.clip(d[...,1],-1,1))/np.pi*nt_-.5;b=(np.arctan2(d[...,0],d[...,2])%(2*np.pi))/(2*np.pi)*np_-.5;P_=np.pad(Rs,((0,0),(3,3)),mode='wrap');return nd.map_coordinates(P_,[np.clip(a,0,nt_-1),b+3],order=1)
# chóp đầu: lưới 10 x 11 ô, viền 42 đỉnh khớp với vòng cổ. Đi từ giữa mép trước, vòng qua bên trái
nx_,nz_=10,11;LUOI=np.arange((nx_+1)*(nz_+1)).reshape(nz_+1,nx_+1);viền=[(0,5+a) for a in range(6)]+[(b,10) for b in range(1,12)]+[(11,10-a) for a in range(1,11)]+[(11-b,0) for b in range(1,12)]+[(0,a) for a in range(1,5)]
assert len(viền)==42 and len(set(viền))==42
gx=(np.arange(nx_+1)/nx_*2-1);gz=(1-np.arange(nz_+1)/nz_*2);GX,GZ=np.meshgrid(gx,gz);px=GX*np.sqrt(1-GZ**2/2);pz=GZ*np.sqrt(1-GX**2/2);rh=np.minimum(np.hypot(px,pz),1);gocm=np.radians(46);tc=rh*gocm;az_=np.arctan2(px,pz);cap=np.stack([np.sin(tc)*np.sin(az_),np.cos(tc),np.sin(tc)*np.cos(az_)],-1)
if Xc[VO[1],0]<0:VO=np.r_[VO[:1],VO[:0:-1]];dR=np.r_[dR[:1],dR[:0:-1]];rR=np.r_[rR[:1],rR[:0:-1]]
eV=np.array([cap[a] for a in viền]);R_n=15;moi=[];Wm=[];hb=BN.index('head');Wv=W0[VO]
def slerp(a,b,f):
    c=np.clip((a*b).sum(1,keepdims=True),-1,1);w=np.arccos(c);return (np.sin((1-f)*w)*a+np.sin(f*w)*b)/np.maximum(np.sin(w),1e-6)
lech=rR-rs_(dR)
for j_ in range(1,R_n+1):
    f=j_/R_n;d=slerp(dR,eV,f);r=rs_(d)+lech*max(0,1-j_/4)**2;moi.append(Cd+d*r[:,None]);s_=min(1,j_/3.5);s_=s_*s_*(3-2*s_);w_=Wv*(1-s_);w_[:,hb]+=s_;Wm.append(w_)
chop=Cd+cap*rs_(cap)[...,None];trong=[(a,b) for a in range(nz_+1) for b in range(nx_+1) if (a,b) not in set(viền)]
ng=len(giuV);mp=np.full(n0,-1);mp[giuV]=np.arange(ng);Xn=np.concatenate([Xc[giuV]]+moi+[np.array([chop[a] for a in trong])]);W0n=np.concatenate([W0[giuV]]+Wm+[np.eye(len(BN))[np.full(len(trong),hb)]])
vong_=[mp[VO]]+[ng+42*q+np.arange(42) for q in range(R_n)];cs={a:int(vong_[-1][q]) for q,a in enumerate(viền)};cs.update({a:ng+42*R_n+q for q,a in enumerate(trong)})
Fm=[];
for q in range(R_n):
    A_1,B_1=vong_[q],vong_[q+1]
    for a in range(42):b=(a+1)%42;Fm.append([A_1[a],A_1[b],B_1[b],B_1[a]])
for a in range(nz_):
    for b in range(nx_):Fm.append([cs[(a,b)],cs[(a,b+1)],cs[(a+1,b+1)],cs[(a+1,b)]])
Fm=np.array(Fm);c_=Xn[Fm].mean(1)-Cd;nn_=np.cross(Xn[Fm[:,1]]-Xn[Fm[:,0]],Xn[Fm[:,2]]-Xn[Fm[:,0]]);dao=(nn_*c_).sum(1)<0;print('chiều mặt mới',dao.mean());Fm[dao]=Fm[dao][:,::-1]
Qn=np.concatenate([mp[Q[giuF]],Fm]);nn0=len(Xn)
# làm trơn chỗ nối
Eo=np.concatenate([Qn[:,[a,(a+1)%4]] for a in range(4)]);L0=sp.coo_matrix((np.ones(len(Eo)*2),(np.r_[Eo[:,0],Eo[:,1]],np.r_[Eo[:,1],Eo[:,0]])),(nn0,nn0)).tocsr();L0.data[:]=1;L0=sp.diags(1/np.asarray(L0.sum(1)).ravel())@L0
gm_=np.zeros(nn0);gm_[ng:ng+42*6]=np.repeat([.6,.5,.35,.2,.1,.05],42)
cd_=Xn[:ng,1]-(1.4995-.573*Xn[:ng,2]);gm_[:ng]=np.where((np.abs(Xn[:ng,0])<.09)&(cd_>-.032)&(Xn[:ng,1]>1.42),.5*np.clip(1+cd_/.032,0,1),0)
for _ in range(18):Xn=Xn+(L0@Xn-Xn)*gm_[:,None]
# chuyển phần nhô chi tiết sang lưới mới: đỉnh, cạnh, mặt tương ứng
S2,Q2,U2=cc(Qn,nn0);C0=S@Xc;T1o=tri(Q1);N0_=vn(C0,T1o);dcu=((X1-C0)*N0_).sum(1);Ucu=k4['U'];eid={tuple(e):q for q,e in enumerate(np.sort(Ucu,1).tolist())};dsp=np.zeros(nn0+len(U2)+len(Qn));dsp[:ng]=dcu[giuV]
for q,(a,b) in enumerate(U2.tolist()):
    if a<ng and b<ng:
        e=eid.get(tuple(sorted((int(giuV[a]),int(giuV[b])))));
        if e is not None:dsp[nn0+q]=dcu[n0+e]
dsp[nn0+len(U2):nn0+len(U2)+len(giuF)]=dcu[n0+len(Ucu)+giuF]
fade=np.ones(len(dsp));C2=S2@Xn;gy=C2[:,1]-(1.4995-.573*C2[:,2]);ct_=(np.abs(C2[:,0])<.1)&(C2[:,1]>1.40);fade[ct_]=np.clip(-gy[ct_]/.03,0,1);dsp*=fade
Q,Q1,S,Xc,W0,n0=Qn,Q2,S2,Xn,W0n,nn0;C=S@Xc;T1=tri(Q1);Nc=vn(C,T1);X1=C+Nc*dsp[:,None]
pos('da',Xc);put('da_q',Q,'<u2');put('da_d',np.round(np.clip(dsp/.013,-1,1)*127),'i1');i,w=top4(W0);put('da_si',i,'u1');put('da_sw',w,'u1');H['da']['dmax']=.013;print('lưới mới',n0,len(Q))
s=rays(X1,T1);N1=vn(X1,T1);AO=ao(X1,N1,s,72);put('da_ao',np.round(AO*255),'u1');print('da',round(time.time()-t0,1),n0,'AO',AO.mean())
# ---- tóc, mắt, mày, mi, giày
def do(n,r,uvflip=True):
    k=np.c_[r['t'].ravel(),np.round(r['uv'].reshape(-1,2)*65535).astype(int),np.repeat(r['mi'],3)];U,inv=np.unique(k,axis=0,return_inverse=True);v=r['v'][U[:,0]];pos(n,v);N=vn(r['v'],r['t'])[U[:,0]];put(n+'_n',octa(N),'i1');put(n+'_uv',np.clip(U[:,1:3],0,65535),'<u2');put(n+'_t',inv.reshape(-1,3),'<u2');put(n+'_m',U[:,3],'u1')
    if r['w'].max(1).min()<.999:i,w=top4(r['w'][U[:,0]]);put(n+'_si',i,'u1');put(n+'_sw',w,'u1')
    H[n]['mats']=r['mats'];print(n,len(U),len(r['t']))
R_=a2['do'];do('giay',R_['Cloth_shoes'])
# ---- chỗ tách của ảnh nướng: mỗi góc mặt trỏ tới một điểm trên ảnh, bên phải dùng chung với bên trái
u1=pickle.load(open(D+'t1.pkl','rb'));mi=k3['mi'];Qc=k3['Q'];Lf=u1['L'];uvf=np.zeros((len(Qc),4,2));uvf[Lf]=u1['uv'];key={tuple(sorted(q)):i for i,q in enumerate(Qc.tolist())};traif=np.zeros(len(Qc),bool);traif[Lf]=True
for f in np.nonzero(~traif)[0]:
    g=key[tuple(sorted(mi[Qc[f]].tolist()))];o=Qc[g].tolist();uvf[f]=[uvf[g][o.index(mi[v])] for v in Qc[f]]
uvn=np.full((len(Q),4,2),0.);uvn[:]=[.97,.03];uvn[:len(giuF)]=uvf[giuF];phn=np.zeros(len(Q),bool);phn[:len(giuF)]=~traif[giuF]
qu=np.round(uvn.reshape(-1,2)*65535).astype(int);Uu,iu=np.unique(qu,axis=0,return_inverse=True);put('da_uv',Uu,'<u2');put('da_uq',iu.reshape(-1,4),'<u2');put('da_ph',np.packbits(phn),'u1');print('uv',len(Uu))
y1=pickle.load(open(D+'x1.pkl','rb'))[1];H_={k:y1[k] for k in('xuong','cha','J','co','coten','sau','xuyen')};H_['H']=H
pickle.dump((A_,H_),open(D+'y5.pkl','wb'));print('tong KB',sum(a.nbytes for a in A_.values())//1024,{k:a.nbytes//1024 for k,a in A_.items() if a.nbytes>20000},round(time.time()-t0,1))

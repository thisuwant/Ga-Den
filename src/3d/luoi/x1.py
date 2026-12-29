# gói dữ liệu cho web
from rig import *
import base64,json,time,sys,scipy.sparse as sp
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
# quần bó: vùng da từ cạp tới giữa đùi, lấp các rãnh cho phẳng như vải
CAP=lambda P:.950+.13*np.clip(-P[:,2],0,.12);GAU=.632
def vq(P,b=.012):return np.clip((CAP(P)-P[:,1])/b,0,1)*np.clip((P[:,1]-GAU)/b,0,1)*(np.abs(P[:,0])<.27)
Eo=np.concatenate([Q[:,[a,(a+1)%4]] for a in range(4)]);L0=sp.coo_matrix((np.ones(len(Eo)*2),(np.r_[Eo[:,0],Eo[:,1]],np.r_[Eo[:,1],Eo[:,0]])),(n0,n0)).tocsr();L0.data[:]=1;L0=sp.diags(1/np.asarray(L0.sum(1)).ravel())@L0
m_=vq(Xc)[:,None];Y=Xc.copy()
for _ in range(26):Y=np.where(m_>.02,Y+.55*(L0@Y-Y),Y)
Nn_=vn(Xc,tri(Q));dv=np.maximum(((Y-Xc)*Nn_).sum(1),0)
for _ in range(6):dv=np.maximum(dv,.5*dv+.5*(L0@dv))
Xc0=Xc.copy();Xc=Xc+Nn_*(dv[:,None]*m_);print('lấp rãnh mm',(dv*m_[:,0]).max()*1000)
X1=X1+(S@(Xc-Xc0))
# ---- da
C=S@Xc;T1=tri(Q1);Nc=vn(C,T1);dsp=((X1-C)*Nc).sum(1);mv=vq(C);dsp=dsp*(1-.75*mv);X1=C+Nc*dsp[:,None];print('dich chuyen mm',np.percentile(dsp*1000,[0,1,50,99,100]).round(2),'lech ngang',np.linalg.norm(X1-C-dsp[:,None]*Nc,axis=1).max())
pos('da',Xc);put('da_q',Q,'<u2');put('da_d',np.round(np.clip(dsp/.013,-1,1)*127),'i1');i,w=top4(W0);put('da_si',i,'u1');put('da_sw',w,'u1');H['da']['dmax']=.013
# màu da theo đỉnh lấy từ ảnh
from PIL import Image
im=np.asarray(Image.open(D+'img/base_body_skin_albedo.png').convert('RGB')).astype(np.float32)/255
VT=K2['VT'];uv0=np.zeros((n0,2));cnt=np.zeros(n0);ix={a:i for i,a in enumerate(k3['used'])}
# trung bình màu theo góc mặt để không bị vệt ở chỗ tách UV
F=K2['F'];cq=np.array([[t for a,t in f] for f in F])
import scipy.ndimage as nd
def sample(uv,s=1.2):
    g=[nd.gaussian_filter(im[...,c],s) for c in range(3)];x=np.clip(uv[...,0],0,1)*(im.shape[1]-1);y=(1-np.clip(uv[...,1],0,1))*(im.shape[0]-1);return np.stack([nd.map_coordinates(q,[y.ravel(),x.ravel()],order=1).reshape(x.shape) for q in g],-1)
ne=len(k4['U']);n1=len(X1);col=np.zeros((n1,3));cw=np.zeros(n1);uvq=VT[cq]
# mặt con a: đỉnh a, cạnh a, tâm, cạnh a-1
cen=uvq.mean(1)
m=len(Q)
for a in range(4):
    sub=np.stack([uvq[:,a],(uvq[:,a]+uvq[:,(a+1)%4])/2,cen,(uvq[:,a]+uvq[:,(a+3)%4])/2],1);c=sample(sub);f=Q1[a*m:(a+1)*m]
    for j in range(4):np.add.at(col,f[:,j],c[:,j]);np.add.at(cw,f[:,j],1)
col/=cw[:,None]
put('da_c',np.round(np.clip(col,0,1)*255),'u1')
s=rays(X1,T1);N1=vn(X1,T1);AO=ao(X1,N1,s,72);put('da_ao',np.round(AO*255),'u1');print('da',round(time.time()-t0,1),n0,n1,'AO',AO.mean())
# ---- cơ và xương: lưới + trọng số lấy từ da gần nhất ở tư thế atlas
Xz=k4['X1'];kd=cKDTree(Xz)
def gan_w(V,sig=.012,k=28):
    d,i=kd.query(V,k=k);d=d-d[:,:1]*.92;w=np.exp(-(d/sig)**2)+1e-9;w/=w.sum(1,keepdims=True);return np.einsum('nk,nkb->nb',w,W1[i])
def muot(W,V,T,it):
    _,g=np.unique(np.round(V*1e6).astype(np.int64),axis=0,return_inverse=True);g=g.ravel();m=g.max()+1;G=sp.csr_matrix((np.ones(len(V)),(g,np.arange(len(V)))),(m,len(V)));G=sp.diags(1/np.asarray(G.sum(1)).ravel())@G;w=G@W;t=g[T];E=np.concatenate([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]);M=sp.coo_matrix((np.ones(len(E)*2),(np.r_[E[:,0],E[:,1]],np.r_[E[:,1],E[:,0]])),(m,m)).tocsr();M.data[:]=1;M=sp.diags(1/np.maximum(np.asarray(M.sum(1)).ravel(),1))@M
    for _ in range(it):w=.5*w+.5*(M@w)
    return w[g]
m2=pickle.load(open(D+'m2.pkl','rb'));V,T,UV,I=m2['V'],m2['T'],m2['UV'],m2['I'];nM=len(CO)
W=muot(gan_w(V),V,T,6);Vr=rest(V,W);dk,jk=cKDTree(k5['X']).query(Vr);Vr=Vr+Nq[jk]*(G[jk]*np.clip(1-dk/.045,0,1))[:,None];_,g=np.unique(np.c_[np.round(V*1e6).astype(np.int64),I],axis=0,return_inverse=True);g=g.ravel();Vg=np.zeros((g.max()+1,3));Vg[g]=Vr;Nr=vn(Vg,g[T])[g]
pos('co',Vr);put('co_n',octa(Nr),'i1');put('co_uv',np.round(UV*65535),'<u2');
# cân của ba lớp cơ bụng bên phủ trước cơ thẳng bụng: bỏ đi để thấy cơ thẳng bụng, như hình giải phẫu đã mở bao cơ
_tb=I==KC.index('thang_bung');_yb=np.arange(V[_tb][:,1].min(),V[_tb][:,1].max(),.01);_xr=np.array([V[_tb&(np.abs(V[:,1]-y)<.012)][:,0].max() for y in _yb]);_xr=np.convolve(np.pad(_xr,2,'edge'),np.ones(5)/5,'valid')
phu_=np.isin(I,[KC.index(x) for x in ('cheo_ngoai','cheo_trong','ngang_bung')])&(V[:,2]>.02)&(V[:,1]>_yb[0])&(V[:,1]<_yb[-1])&(V[:,0]<np.interp(V[:,1],_yb,_xr)-.002)
put('co_t',T[~phu_[T].all(1)],'<u2');print('bỏ cân trước cơ thẳng bụng',phu_.sum(),'đỉnh')
i,w=top4(W);put('co_si',i,'u1');put('co_sw',w,'u1');put('co_id',I,'u1')
z=np.load(D+'m3.npz');gm=z['gan'].astype(np.float32);Sg=gm.shape[0];px=np.clip((UV*Sg).astype(int),0,Sg-1);gv=nd.uniform_filter(gm,9)[px[:,1],px[:,0]];b=muot((1-gv)[:,None],V,T,10)[:,0];put('co_b',np.round(np.clip(b,0,1)*255),'u1');print('co',round(time.time()-t0,1),len(V),len(T))
# ---- mảng cơ dán lên mặt da
hiV,hiT,hiI=m0_['lo'] if (m0_:=pickle.load(open(D+'m0.pkl','rb'))) else 0;sc=rays(hiV,hiT);nz_=lambda a:a/np.maximum(np.linalg.norm(a,axis=1,keepdims=True),1e-12)
dn,jn=cKDTree(Xz).query(V,k=1);vf=[[] for _ in range(len(Xz))]
Tz=Tq
for a in range(3):
    for t_,v_ in enumerate(Tz[:,a]):vf[v_].append(t_)
best=np.full(len(V),9.);bt_=np.zeros(len(V),int);bb=np.zeros((len(V),3))
d3,j3=cKDTree(Xz).query(V,k=3)
def gannhat(p,a,b,c):
    ab,ac,ap=b-a,c-a,p-a;d1,d2=(ab*ap).sum(1),(ac*ap).sum(1);bp=p-b;d3_,d4=(ab*bp).sum(1),(ac*bp).sum(1);cp=p-c;d5,d6=(ab*cp).sum(1),(ac*cp).sum(1);va,vb,vc=d3_*d6-d5*d4,d5*d2-d1*d6,d1*d4-d3_*d2;den=np.where(np.abs(va+vb+vc)<1e-18,1,va+vb+vc);v=vb/den;w=vc/den;u=1-v-w
    B=np.clip(np.stack([u,v,w],1),0,None);return B/B.sum(1,keepdims=True)
for k in range(3):
    for r_ in range(8):
        tt_=np.array([vf[j][r_] if len(vf[j])>r_ else vf[j][0] for j in j3[:,k]]);A3,B3,C3=(Xz[Tz[tt_,q]] for q in range(3));B_=gannhat(V,A3,B3,C3);p_=B_[:,:1]*A3+B_[:,1:2]*B3+B_[:,2:]*C3;d_=np.linalg.norm(p_-V,axis=1);ok=d_<best;best[ok]=d_[ok];bt_[ok]=tt_[ok];bb[ok]=B_[ok]
sk=(Xz[Tz[bt_]]*bb[...,None]).sum(1);Nz=vn(Xz,Tz);ns=nz_((Nz[Tz[bt_]]*bb[...,None]).sum(1));Nv=vn(V,T);u_,g2=np.unique(np.round(V*1e6).astype(np.int64),axis=0,return_inverse=True);g2=g2.ravel();Nw=np.zeros((g2.max()+1,3));np.add.at(Nw,g2,Nv);Nv=nz_(Nw)[g2]
dr=nz_(sk-V);kv=cKDTree(V);che_=np.zeros(len(V),bool);con=best>.0025;tt0=np.full(len(V),.0010)
# cơ lưng sâu vẫn cần thấy ngoài da: bỏ qua lớp cơ mỏng phủ trên
BO_=np.zeros((nM,nM),bool)
for a_,b_ in dict(tram=['thang_tren','thang_giua','thang_duoi'],dung_song=['xo','thang_duoi','tram','vuong_lung','mong_lon','cheo_ngoai','cheo_trong'],tren_gai=['thang_tren','thang_giua','delta_sau']).items():
    for q_ in b_:BO_[KC.index(a_),KC.index(q_)]=True
# cân mỏng (phần gân của cơ khác) coi như trong suốt: thấy được thẳng bụng dưới cân chéo ngoài, dựng sống dưới cân ngực thắt lưng
for _ in range(6):
    k=np.nonzero(con)[0]
    if not len(k):break
    ln=np.maximum(best[k]-tt0[k]-.0004,1e-5);h=sc.run((V[k]+dr[k]*tt0[k][:,None]).astype(np.float32),dr[k].astype(np.float32),dists=ln.astype(np.float32),output=1);hp=h['primID'];hit=hp>=0;con[k[~hit]]=False;k=k[hit];th=h['tfar'][hit]+tt0[k];ph=V[k]+dr[k]*th[:,None];mm=hiI[hp[hit]];_,q=kv.query(ph,k=6);gvh=np.where(I[q]==mm[:,None],gv[q],np.nan);gvh=np.nan_to_num(np.nanmean(np.where(np.isnan(gvh).all(1)[:,None],0,gvh),1));mang=(gvh>.45)|BO_[I[k],mm]|np.isin(mm,[KC.index(x) for x in ('cheo_ngoai','cheo_trong','ngang_bung')])&np.isin(I[k],[KC.index('thang_bung')]);che_[k[~mang]]=True;con[k[~mang]]=False;tt0[k]=th+.0008
nong=np.where(che_|phu_,0,1.)*np.clip((.032-best)/.012,0,1)*np.clip(((Nv*ns).sum(1)-.02)/.25,0,1)
gk=I.astype(np.int64)*10**7;_,gw=np.unique(np.c_[np.round(V*1e6).astype(np.int64),I],axis=0,return_inverse=True);gw=gw.ravel();mw=gw.max()+1;tw_=gw[T];Ew=np.concatenate([tw_[:,[0,1]],tw_[:,[1,2]],tw_[:,[2,0]]]);Ew=np.unique(np.r_[Ew,Ew[:,::-1]],axis=0)
def dong(x,n):
    w=np.zeros(mw);np.maximum.at(w,gw,x)
    for k_ in (np.maximum,np.minimum):
        for _ in range(n):
            y=w.copy();k_.at(y,Ew[:,0],w[Ew[:,1]]);w=y
    return w[gw]
nd_=dong(nong,2)
for k in range(nM):
    q=I==k
    if np.percentile(nong[q],88)>.5:nong[q]=nd_[q]
g1_=1-dong(1-gv,2);gv=np.minimum(gv,g1_)
gm_=muot(np.clip((gv-.30)/.4,0,1)[:,None],V,T,8)[:,0]
nong=muot(nong[:,None],V,T,9)[:,0];nong=np.clip((nong-.28)/.42,0,1)*np.clip((.80-gm_)/.38,0,1);nong=muot(nong[:,None],V,T,2)[:,0]*(1-.9*muot(phu_[:,None]*1.,V,T,1)[:,0]);giu=nong[T].max(1)>.05;Td=T[giu];ud=np.unique(Td);mpd=np.full(len(V),-1);mpd[ud]=np.arange(len(ud));sau_=[KC[k] for k in range(nM) if (nong[I==k]>.5).mean()<.05 and KC[k]!='cang_mac'];print('cơ sâu',sau_);mir_=cKDTree(k5['X']).query(k5['X']*[-1,1,1])[1]
put('dc_t',mpd[Td],'<u2');put('dc_i',Tz[bt_[ud]],'<u2');put('dc_b',np.round(bb[ud][:,1:]*255),'u1');put('dc_s',np.round(nong[ud]*255),'u1');put('dc_uv',np.round(UV[ud]*65535),'<u2');put('dc_id',I[ud],'u1');put('dc_g',mir_,'<u2');print('dán',len(ud),len(Td),'nông',{KC[k]:round(float(nong[I==k].mean()),2) for k in range(0,nM,4)})
# xương, cân mạc
m0=pickle.load(open(D+'m0.pkl','rb'));VX=[];TX=[];KX=[];WX=[];n=0
def cung(ten):
    s='.L'
    return {'Clavicle':'clavicle.L','Scapula':'shoulder01.L','Humerus':'upperarm02.L','Radius':'lowerarm02.L','Ulna':'lowerarm01.L','Femur':'upperleg02.L','Tibia':'lowerleg01.L','Fibula':'lowerleg01.L','Talus':'foot.L','Calcaneus':'foot.L','Hip bone':'root','Sacrum':'root','Coccyx':'root'}.get(ten)
v,t,_i=m0['lx'];w=gan_w(v,.02,40)
# nhận diện từng xương qua điểm gần nhất của lưới gốc
zp=pickle.load(open(D+'z.pkl','rb'))['xuong'];TZ=lambda v:np.stack([v[:,0],v[:,2],-v[:,1]],1);cp=np.concatenate([TZ(zp[n]['v']) for n in XU]);cn=np.concatenate([np.full(len(zp[n]['v']),j) for j,n in enumerate(XU)]);who=cn[cKDTree(cp).query(v)[1]]
for j,nme in enumerate(XU):
    c=cung(nme.replace('.l',''));k=who==j
    if c:w[k]=0;w[k,BN.index(c)]=1
    elif nme.startswith('Patella'):w[k]=0;w[k,BN.index('upperleg02.L')]=.6;w[k,BN.index('lowerleg01.L')]=.4
    else:w[k]=muot(w,v,t,25)[k]
VX.append(v);TX.append(t);KX.append(np.zeros(len(v)));WX.append(w);n=len(v)
v,t,i=m0['lp'];w=muot(gan_w(v),v,t,8);VX.append(v);TX.append(t+n);WX.append(w);kv=np.zeros(len(v));kv[t.ravel()]=np.repeat(i-nM+1,3);KX.append(kv)
V=np.concatenate(VX);T=np.concatenate(TX);K=np.concatenate(KX);W=np.concatenate(WX);Vr=rest(V,W);N=vn(V,T);Nr=vn(Vr,T)
mir=lambda V,T:(np.concatenate([V,V*[-1,1,1]]),np.concatenate([T,T[:,::-1]+len(V)]))
bv,bt=mir(V,T);s1=rays(bv,bt);mv,mt=mir(m0['lo'][0],m0['lo'][1]);s2=rays(np.concatenate([bv,mv]),np.concatenate([bt,mt+len(bv)]));a_=.45*ao(V,N,s1,40,.05)+.55*ao(V,N,s2,40,.05)
pos('xg',Vr);put('xg_n',octa(Nr),'i1');put('xg_t',T,'<u2');i,w=top4(W);put('xg_si',i,'u1');put('xg_sw',w,'u1');put('xg_k',K,'u1');put('xg_ao',np.round(a_*255),'u1');print('xuong',round(time.time()-t0,1),len(V),len(T))
# ---- cơ nào nằm dưới từng điểm da (4 lớp đầu)
hiV,hiT,hiI=m0['lo'];s=rays(hiV,hiT);Xz0=k3['X'];Nz0=vn(Xz0,tri(Q));lf=Xz0[:,0]>=-1e-9;P=Xz0*np.where(lf[:,None],1,[-1,1,1]);Nn=Nz0*np.where(lf[:,None],1,[-1,1,1]);duoi=np.full((n0,4),255);o=P+Nn*.004;far=np.zeros(n0);cnt=np.zeros(n0,int)
for _ in range(14):
    r=s.run((o-Nn*far[:,None]).astype(np.float32),(-Nn).astype(np.float32),dists=np.full(n0,.06,np.float32),output=1);h=r['primID'];ok=(h>=0)&(cnt<4)&(far<.05);
    for j in np.nonzero(ok)[0]:
        q=hiI[h[j]]
        if q not in duoi[j]:duoi[j,cnt[j]]=q;cnt[j]+=1
    far+=np.where(h>=0,r['tfar']+2e-4,1)
put('da_co',duoi,'u1');print('duoi da',(duoi[:,0]<255).mean(),round(time.time()-t0,1))
# ---- tóc, mắt, mày, mi, giày
def do(n,r,uvflip=True):
    k=np.c_[r['t'].ravel(),np.round(r['uv'].reshape(-1,2)*65535).astype(int),np.repeat(r['mi'],3)];U,inv=np.unique(k,axis=0,return_inverse=True);v=r['v'][U[:,0]];pos(n,v);N=vn(r['v'],r['t'])[U[:,0]];put(n+'_n',octa(N),'i1');put(n+'_uv',np.clip(U[:,1:3],0,65535),'<u2');put(n+'_t',inv.reshape(-1,3),'<u2');put(n+'_m',U[:,3],'u1')
    if r['w'].max(1).min()<.999:i,w=top4(r['w'][U[:,0]]);put(n+'_si',i,'u1');put(n+'_sw',w,'u1')
    H[n]['mats']=r['mats'];print(n,len(U),len(r['t']))
R_=a2['do'];do('may',R_['Eyebrows']);do('mi',R_['Eyelashes']);do('giay',R_['Cloth_shoes'])
json_={'xuong':BN,'cha':[BN.index(par[b]) if par[b] else -1 for b in BN],'J':{b:np.round(J0[b],5).tolist() for b in BN},'co':KC,'coten':[CO[k][0] for k in KC],'sau':sau_,'xuyen':[k for k in sau_ if k not in('rong_giua','khep_ngan','khep_lon','qua_canh_tay','ngua_tay')],'H':H,'mang':{}}
pickle.dump((A_,json_),open(D+'x1.pkl','wb'));print('tong KB',sum(a.nbytes for a in A_.values())//1024,{k:a.nbytes//1024 for k,a in A_.items() if a.nbytes>60000},round(time.time()-t0,1))

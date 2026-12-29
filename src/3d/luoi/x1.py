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
# ---- da
Xc=rest(k3['X'],W0);X1=k5['X'];C=S@Xc;T1=tri(Q1);Nc=vn(C,T1);dsp=((X1-C)*Nc).sum(1);print('dich chuyen mm',np.percentile(dsp*1000,[0,1,50,99,100]).round(2),'lech ngang',np.linalg.norm(X1-C-dsp[:,None]*Nc,axis=1).max())
pos('da',Xc);put('da_q',Q,'<u2');put('da_d',np.round(np.clip(dsp/.010,-1,1)*127),'i1');i,w=top4(W0);put('da_si',i,'u1');put('da_sw',w,'u1');H['da']['dmax']=.010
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
# da đầu dưới tóc tô sẫm để tóc không bị lộ da
hr=a2['do']['Hair_short02'];ht=hr['v'][hr['t']].mean(1);dh,_=cKDTree(np.concatenate([ht,hr['v']])).query(X1);Nh=X1-np.array([0,1.60,-.01]);toc_=np.clip((.016-dh)/.006,0,1)*(X1[:,1]>1.52)*np.clip((X1[:,1]-1.585)/.03+np.clip((-.0-X1[:,2])/.05,0,1.2),0,1);col=col*(1-toc_[:,None])+np.array([.075,.06,.055])*toc_[:,None]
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
W=muot(gan_w(V),V,T,6);Vr=rest(V,W);_,g=np.unique(np.c_[np.round(V*1e6).astype(np.int64),I],axis=0,return_inverse=True);g=g.ravel();Vg=np.zeros((g.max()+1,3));Vg[g]=Vr;Nr=vn(Vg,g[T])[g]
pos('co',Vr);put('co_n',octa(Nr),'i1');put('co_uv',np.round(UV*65535),'<u2');put('co_t',T,'<u2');i,w=top4(W);put('co_si',i,'u1');put('co_sw',w,'u1');put('co_id',I,'u1')
z=np.load(D+'m3.npz');gm=z['gan'].astype(np.float32);Sg=gm.shape[0];px=np.clip((UV*Sg).astype(int),0,Sg-1);gv=nd.uniform_filter(gm,9)[px[:,1],px[:,0]];b=muot((1-gv)[:,None],V,T,10)[:,0];put('co_b',np.round(np.clip(b,0,1)*255),'u1');print('co',round(time.time()-t0,1),len(V),len(T))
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
# ---- quần: vùng da nới ra
Xf=X1;Nf=N1;yz=(S@k3['X'])[:,1];xz=np.abs((S@k3['X'])[:,0]);tay=W1[:,[j for j,b in enumerate(BN) if any(q in b for q in('arm','wrist','finger','clav','shoul'))]].sum(1)
trong=(yz>.665)&(yz<.985)&(tay<.2);q=Q1[trong[Q1].all(1)];u=np.unique(q);mp=np.full(n1,-1);mp[u]=np.arange(len(u));q=mp[q];E=np.unique(np.sort(np.concatenate([q[:,[a,(a+1)%4]] for a in range(4)]),1),axis=0);M=sp.coo_matrix((np.ones(len(E)*2),(np.r_[E[:,0],E[:,1]],np.r_[E[:,1],E[:,0]])),(len(u),len(u))).tocsr();M=sp.diags(1/np.asarray(M.sum(1)).ravel())@M
P=Xf[u].copy();y=yz[u];P0=P.copy()
for _ in range(60):P=P+.5*(M@P-P)
n_=vn(P,tri(q));ds=((P0-P)*n_).sum(1);ds=np.maximum(ds,0)
for _ in range(12):ds=np.maximum(ds,M@ds)*.5+.5*(M@ds)
hem=np.clip((.80-y)/.14,0,1);P=P+n_*(ds+.0065+.013*hem**1.5)[:,None]
# mép quần phẳng
P[:,1]=np.where(y<.70,P[:,1]*.55+(.668+(y-.665)*.6)*.45,P[:,1]);pos('quan',P);put('quan_q',q,'<u2');i,w=top4(W1[u]);put('quan_si',i,'u1');put('quan_sw',w,'u1');put('quan_y',np.round((y-.66)/(.99-.66)*255),'u1');put('quan_u',u,'<u2');print('quan',len(u),len(q))
# ---- áo thun: vùng da thân và nửa bắp tay nới ra
JL=np.array([J0['upperarm01.L'],J0['lowerarm01.L']]);u_=JL[1]-JL[0];tt=((np.where(X1[:,:1]>0,X1,X1*[-1,1,1])-JL[0])@u_)/(u_@u_);thanb=W1[:,[j for j,b in enumerate(BN) if any(q in b for q in('spine','clav','shoul','root','pelvis'))]].sum(1);bt=W1[:,[j for j,b in enumerate(BN) if 'upperarm' in b]].sum(1);cotay=W1[:,[j for j,b in enumerate(BN) if any(q in b for q in('lowerarm','wrist','finger'))]].sum(1);co_=W1[:,[j for j,b in enumerate(BN) if b in('neck01','neck02','neck03','head')]].sum(1)
trong=(yz>.905)&(co_<.42)&(cotay<.3)&((tt<.62)|(bt<.35))&(W1[:,[j for j,b in enumerate(BN) if 'upperleg' in b]].sum(1)<.45);q=Q1[trong[Q1].all(1)];u=np.unique(q);mp=np.full(n1,-1);mp[u]=np.arange(len(u));q=mp[q];E=np.unique(np.sort(np.concatenate([q[:,[a,(a+1)%4]] for a in range(4)]),1),axis=0);cnt=np.bincount(np.unique(np.sort(np.concatenate([q[:,[a,(a+1)%4]] for a in range(4)]),1),axis=0,return_inverse=True)[1].ravel());bd=np.zeros(len(u),bool);bd[E[cnt==1].ravel()]=True
M=sp.coo_matrix((np.ones(len(E)*2),(np.r_[E[:,0],E[:,1]],np.r_[E[:,1],E[:,0]])),(len(u),len(u))).tocsr();M=sp.diags(1/np.asarray(M.sum(1)).ravel())@M;P=X1[u].copy();P0=P.copy()
for _ in range(45):P=np.where(bd[:,None],P,P+.5*(M@P-P))
n_=vn(P,tri(q));ds=np.maximum(((P0-P)*n_).sum(1),0)
for _ in range(14):ds=np.maximum(ds,(M@ds)*.98)*.5+.5*(M@ds)
yu=yz[u];tu=tt[u];tay_=bt[u]>.5;loe=np.where(tay_,.012*np.clip((tu-.25)/.35,0,1)**1.2,.016*np.clip((1.10-yu)/.2,0,1)**1.2);P=P+n_*(ds+.0060+loe)[:,None]
low=(~tay_)&(yu<.95);P[:,1]=np.where(low,P[:,1]*.4+(.905+(yu-.905)*.7)*.6-.02,P[:,1])
pos('ao',P);put('ao_q',q,'<u2');i,w=top4(W1[u]);put('ao_si',i,'u1');put('ao_sw',w,'u1');vv=np.where(tay_,np.clip(1-(.62-tu)/.05,0,1),np.clip(1-(yu-.905)/.03,0,1));vv=np.maximum(vv,np.clip((co_[u]-.30)/.10,0,1));put('ao_v',np.round(vv*255),'u1')
che=np.zeros(n1);k_=u[~bd];che[k_]=1;tr2=np.ones(n1,bool);dl=np.zeros(len(u));dl[bd]=1
for _ in range(3):dl=np.maximum(dl,(M@dl>0)*1.)
che[u[dl>0]]=0;put('da_che',(che*255),'u1');print('ao',len(u),len(q),che.mean())
# ---- tóc, mắt, mày, mi, giày
def do(n,r,uvflip=True):
    k=np.c_[r['t'].ravel(),np.round(r['uv'].reshape(-1,2)*65535).astype(int),np.repeat(r['mi'],3)];U,inv=np.unique(k,axis=0,return_inverse=True);v=r['v'][U[:,0]];pos(n,v);N=vn(r['v'],r['t'])[U[:,0]];put(n+'_n',octa(N),'i1');put(n+'_uv',np.clip(U[:,1:3],0,65535),'<u2');put(n+'_t',inv.reshape(-1,3),'<u2');put(n+'_m',U[:,3],'u1')
    if r['w'].max(1).min()<.999:i,w=top4(r['w'][U[:,0]]);put(n+'_si',i,'u1');put(n+'_sw',w,'u1')
    H[n]['mats']=r['mats'];print(n,len(U),len(r['t']))
R_=a2['do'];do('toc',R_['Hair_short02']);do('mat',R_['Eyes']);do('may',R_['Eyebrows']);do('mi',R_['Eyelashes']);do('giay',R_['Cloth_shoes'])
json_={'xuong':BN,'cha':[BN.index(par[b]) if par[b] else -1 for b in BN],'J':{b:np.round(J0[b],5).tolist() for b in BN},'co':list(CO),'coten':[CO[k][0] for k in CO],'H':H,'mang':{}}
pickle.dump((A_,json_),open(D+'x1.pkl','wb'));print('tong KB',sum(a.nbytes for a in A_.values())//1024,{k:a.nbytes//1024 for k,a in A_.items() if a.nbytes>60000},round(time.time()-t0,1))

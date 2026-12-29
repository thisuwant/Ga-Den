# nắn da MakeHuman ôm vỏ ngoài của bộ cơ (đóng khe bằng phép đóng hình thái)
import numpy as np,pickle,time
import scipy.ndimage as nd,scipy.sparse as sp,scipy.sparse.linalg as sla
D='./';t0=time.time()
z=pickle.load(open(D+'z.pkl','rb'));k=pickle.load(open(D+'k2.pkl','rb'));rng=np.random.default_rng(1)
TZ=lambda v:np.stack([v[:,0],v[:,2],-v[:,1]],1)
pts=[]
for g in('co','xuong'):
    for n,r in z[g].items():
        if n.endswith(('.g','.j')):continue
        v=TZ(r['v']);t=r['t'];a,b,c=v[t[:,0]],v[t[:,1]],v[t[:,2]];ar=np.linalg.norm(np.cross(b-a,c-a),axis=1)/2;m=int(ar.sum()/(.0016**2))+8
        i=rng.choice(len(t),m,p=ar/ar.sum());u=rng.random((m,2));f=u.sum(1)>1;u[f]=1-u[f];p=a[i]+(b[i]-a[i])*u[:,:1]+(c[i]-a[i])*u[:,1:]
        pts+= [p,v] if not n.endswith('.l') else [p,v,p*[-1,1,1],v*[-1,1,1]]
p=np.concatenate(pts);print('diem',len(p),round(time.time()-t0,1))
h=.003;lo=p.min(0)-.05;hi=p.max(0)+.05;sh=np.ceil((hi-lo)/h).astype(int);print(sh)
o=np.zeros(sh,bool);i=((p-lo)/h).astype(int);o[tuple(i.T)]=True
d=nd.distance_transform_edt(~o,sampling=h).astype(np.float32);R=.011
free=d>R;lab,n=nd.label(free);ext=lab==lab[0,0,0];sol=~ext
din=nd.distance_transform_edt(sol,sampling=h);C=din>R-.001
phi=(nd.distance_transform_edt(~C,sampling=h)-nd.distance_transform_edt(C,sampling=h)).astype(np.float32)
phi=nd.gaussian_filter(phi,1.1);np.savez_compressed(D+'phi.npz',phi=phi,lo=lo,h=h);print('sdf',round(time.time()-t0,1))
gr=np.stack(np.gradient(phi,h),0)
def sam(x):
    q=((x-lo)/h-.5).T;return nd.map_coordinates(phi,q,order=1,mode='nearest'),np.stack([nd.map_coordinates(g,q,order=1,mode='nearest') for g in gr],1)
used=np.array(k['used']);ix={a:i for i,a in enumerate(used)};X0=k['PZ'][used];Q=np.array([[ix[a[0]] for a in f] for f in k['F']]);n=len(X0)
E=np.concatenate([Q[:,[a,(a+1)%4]] for a in range(4)]);E=np.unique(np.sort(E,1),axis=0)
A=sp.coo_matrix((np.ones(len(E)*2),(np.r_[E[:,0],E[:,1]],np.r_[E[:,1],E[:,0]])),(n,n)).tocsr();deg=np.asarray(A.sum(1)).ravel();L=sp.eye(n)-sp.diags(1/deg)@A
WM=k['WM'][used];nm=k['names'];col=lambda *s:sum(WM[:,j] for j,a in enumerate(nm) if any(q in a for q in s))
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
# vùng giữ nguyên: đầu, bàn tay, bàn chân
giu=np.clip(col('head','neck03','jaw','eye','oris','orb','oculi','lev','ris','temporalis','tongue','special')*1.2+col('wrist','finger','metac')*1.15+col('foot','toe')*1.1,0,1);giu=np.maximum(giu,ss(1.50,1.53,X0[:,1]));giu=np.maximum(giu,1-ss(.085,.115,X0[:,1]))
w=1-ss(.05,.75,giu);tau=.0028
X=X0.copy();Lt=(L.T@L).tocsr()
for it,(lam,s) in enumerate([(60,.5)]*6+[(20,.7)]*6+[(6,.8)]*6+[(2,.9)]*6+[(.7,1)]*8+[(.3,1)]*6):
    f,g=sam(X);gn=np.linalg.norm(g,axis=1,keepdims=True);g/=np.maximum(gn,.2);T=X-((f-tau)*s)[:,None]*g
    # độ trơn tính theo phần dịch chuyển, giữ chi tiết lưới gốc
    W=sp.diags(w*1.0+(1-w)*30.);Tt=T*w[:,None]+X0*(1-w)[:,None]
    B=W@Tt+lam*(Lt@X0);X=np.stack([sla.spsolve((W+lam*Lt).tocsc(),B[:,c]) for c in range(3)],1) if it%50==999 else np.stack([sla.factorized((W+lam*Lt).tocsc())(B[:,c]) for c in range(3)],1)
    X=(X+X[:, ]*1)/2
    if it%6==5:f,_=sam(X);print(it,lam,'lech tb mm',round(float(np.abs(f-tau)[w>.9].mean()*1000),2),'p95',round(float(np.percentile(np.abs(f-tau)[w>.9],95)*1000),2),round(time.time()-t0,1))
# đối xứng trái phải
from scipy.spatial import cKDTree
P0=k['P'][used];dd,mi=cKDTree(P0).query(P0*[-1,1,1]);print('doi xung max',dd.max());X=(X+X[mi]*[-1,1,1])/2
pickle.dump(dict(X=X,Q=Q,used=used,w=w,mi=mi),open(D+'k3.pkl','wb'));print('xong',round(time.time()-t0,1))

import numpy as np,pickle,time,scipy.ndimage as nd,scipy.sparse as sp,scipy.sparse.linalg as sla
from cc import cc
D='./';t0=time.time()
z=pickle.load(open(D+'z.pkl','rb'));k=pickle.load(open(D+'k3.pkl','rb'));rng=np.random.default_rng(1);TZ=lambda v:np.stack([v[:,0],v[:,2],-v[:,1]],1)
pts=[]
for g in('co','xuong'):
    for n,r in z[g].items():
        if n.endswith(('.g','.j')):continue
        v=TZ(r['v']);t=r['t'];a,b,c=v[t[:,0]],v[t[:,1]],v[t[:,2]];ar=np.linalg.norm(np.cross(b-a,c-a),axis=1)/2;m=int(ar.sum()/(.0013**2))+8
        i=rng.choice(len(t),m,p=ar/ar.sum());u=rng.random((m,2));f=u.sum(1)>1;u[f]=1-u[f];pts+=[a[i]+(b[i]-a[i])*u[:,:1]+(c[i]-a[i])*u[:,1:],v]
        if not n.endswith('.l'):pts+=[pts[-2]*[-1,1,1],v*[-1,1,1]]
p=np.concatenate(pts)
# chỉ cần nửa trái, x>-3cm; bỏ đầu
h=.002;lo=np.array([-.03,.04,p[:,2].min()-.03]);hi=np.array([p[:,0].max()+.03,1.56,p[:,2].max()+.03]);sh=np.ceil((hi-lo)/h).astype(int);i=((p-lo)/h).astype(int);ok=((i>=0)&(i<sh)).all(1);o=np.zeros(sh,bool);o[tuple(i[ok].T)]=True;print(sh,round(time.time()-t0,1))
R=.0062;d=nd.distance_transform_edt(~o,sampling=h);free=d>R;lab,n=nd.label(free);ext=lab==lab[-1,-1,-1];sol=~ext;C=nd.distance_transform_edt(sol,sampling=h)>R-.0007
# mép cắt x=-3cm coi là đặc: tính lại khoảng cách bằng cách soi gương
phi=(nd.distance_transform_edt(~C,sampling=h)-nd.distance_transform_edt(C,sampling=h)).astype(np.float32);phi=nd.gaussian_filter(phi,1.0);print('sdf',round(time.time()-t0,1))
gr=[g.astype(np.float32) for g in np.gradient(phi,h)]
def sam(x):
    q=((x-lo)/h-.5).T;return nd.map_coordinates(phi,q,order=1,mode='nearest'),np.stack([nd.map_coordinates(g,q,order=1,mode='nearest') for g in gr],1)
Q,n0=k['Q'],len(k['X']);S,Q1,U=cc(Q,n0);X0=S@k['X'];w=np.clip(S@k['w'],0,1);n=len(X0);print('luoi min',n,len(Q1))
E=np.unique(np.sort(np.concatenate([Q1[:,[a,(a+1)%4]] for a in range(4)]),1),axis=0);A=sp.coo_matrix((np.ones(len(E)*2),(np.r_[E[:,0],E[:,1]],np.r_[E[:,1],E[:,0]])),(n,n)).tocsr();L=sp.eye(n)-sp.diags(1/np.asarray(A.sum(1)).ravel())@A;Lt=(L.T@L).tocsr()
from scipy.spatial import cKDTree
dd,mi=cKDTree(X0).query(X0*[-1,1,1]);print('dx',dd.max());left=X0[:,0]>=0
tau=.0024;X=X0.copy()
for it,(lam,s) in enumerate([(3,.7)]*3+[(1,.9)]*4+[(.35,1)]*4):
    XL=np.where(left[:,None],X,X*[-1,1,1]);f,g=sam(XL);g/=np.maximum(np.linalg.norm(g,axis=1,keepdims=True),.25);g=np.where(left[:,None],g,g*[-1,1,1]);dsp=np.clip(-(f-tau)*s,-.012,.012)[:,None]*g
    W=sp.diags(w+(1-w)*30.);solve=sla.factorized((W+lam*Lt).tocsc());B=(X+dsp)*w[:,None]+X0*((1-w)*30.)[:,None]+lam*(Lt@X0);X=np.stack([solve(B[:,c]) for c in range(3)],1);X=(X+X[mi]*[-1,1,1])/2
f,_=sam(np.where(left[:,None],X,X*[-1,1,1]));print('lech tb',np.abs(f-tau)[w>.9].mean()*1000,round(time.time()-t0,1))
pickle.dump(dict(X1=X,X1s=X0,Q1=Q1,S=S,U=U,w1=w,mi1=mi,n0=n0),open(D+'k4.pkl','wb'))

# nướng pháp tuyến, gân, bóng khe từ lưới gốc sang lưới gọn
import pickle,numpy as np,time,sys,scipy.ndimage as nd
from embreex import rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
D='./';t0=time.time();sys.path.insert(0,D);from dsco import *
m0=pickle.load(open(D+'m0.pkl','rb'));m=pickle.load(open(D+'m2.pkl','rb'));V,T,UV,I,FI=m['V'],m['T'],m['UV'],m['I'],m['FI'];ids=m0['ids'];S=int(sys.argv[1]) if len(sys.argv)>1 else 2048
LOP={k:1 for k in('tram','nang_vai','tren_gai','dung_song','vuong_lung','cheo_trong','rong_giua','khep_lon','khep_ngan','luoc','xoay_hong','nguc_be','qua_canh_tay','ngua_tay','chay_sau','that_lung_chau','dui_sau_ngan')};LOP.update({k:2 for k in('ngang_bung','duoi_vai','mong_be')})
def vn(V,T):
    n=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]);N=np.zeros_like(V)
    for a in range(3):np.add.at(N,T[:,a],n)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-15)
# pháp tuyến mượt qua chỗ tách UV
_,w=np.unique(np.round(V*1e6).astype(np.int64)*1000003+0,axis=0,return_inverse=True);w=w.ravel();key=np.c_[np.round(V*1e6).astype(np.int64),I];_,w=np.unique(key,axis=0,return_inverse=True);w=w.ravel();Vw=np.zeros((w.max()+1,3));Vw[w]=V;N=vn(Vw,w[T])[w]
# tô tam giác vào lưới điểm ảnh
tri=np.full((S,S),-1,np.int32);bc=np.zeros((S,S,2),np.float32);P=UV*S-.5
for t,(a,b,c) in enumerate(T):
    A,B,C=P[a],P[b],P[c];x0,y0=np.floor(np.minimum(np.minimum(A,B),C)).astype(int);x1,y1=np.ceil(np.maximum(np.maximum(A,B),C)).astype(int);x0=max(x0,0);y0=max(y0,0);x1=min(x1,S-1);y1=min(y1,S-1)
    d=(B[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(B[1]-A[1])
    if abs(d)<1e-12 or x1<x0 or y1<y0:continue
    X,Y=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1));u=((X-A[0])*(C[1]-A[1])-(C[0]-A[0])*(Y-A[1]))/d;v=((B[0]-A[0])*(Y-A[1])-(X-A[0])*(B[1]-A[1]))/d;e=.02;k=(u>=-e)&(v>=-e)&(u+v<=1+e);tri[Y[k],X[k]]=t;bc[Y[k],X[k],0]=u[k];bc[Y[k],X[k],1]=v[k]
yy,xx=np.nonzero(tri>=0);t=tri[yy,xx];u,v=bc[yy,xx].T;print('diem anh',len(t),round(time.time()-t0,1))
w0=(1-u-v)[:,None];Pt=w0*V[T[t,0]]+u[:,None]*V[T[t,1]]+v[:,None]*V[T[t,2]];Nt=w0*N[T[t,0]]+u[:,None]*N[T[t,1]]+v[:,None]*N[T[t,2]];Nt=np.nan_to_num(Nt);nn=np.linalg.norm(Nt,axis=1,keepdims=True);fn=np.cross(V[T[t,1]]-V[T[t,0]],V[T[t,2]]-V[T[t,0]]);fn/=np.maximum(np.linalg.norm(fn,axis=1,keepdims=True),1e-15);Nt=np.where(nn>1e-6,Nt/np.maximum(nn,1e-9),fn)
hV,hT,hI,hG=m0['hi'];hN=vn(hV,hT);Mn=Nt.copy();gan=np.zeros(len(t),np.float32);miss=0
def scene(V,T):
    s=rs.EmbreeScene();TriangleMesh(s,V[T].astype(np.float32));return s
Ph=Pt.copy()
for i in np.unique(I):
    q=np.nonzero(FI[t]==i)[0];hf=np.nonzero(hI==i)[0];s=scene(hV,hT[hf]);best=np.full(len(q),.006,np.float32);hit=np.full(len(q),-1)
    for sg in(1,-1):
        o=(Pt[q]).astype(np.float32);r=s.run(o,(sg*Nt[q]).astype(np.float32),dists=best.copy(),output=1);ok=r['primID']>=0;ok&=r['tfar']<best;best[ok]=r['tfar'][ok];hit[ok]=r['primID'][ok]
        if sg==1:U1,V1=r['u'].copy(),r['v'].copy()
        else:U1=np.where(ok,r['u'],U1);V1=np.where(ok,r['v'],V1)
    k=hit>=0;miss+=(~k).sum();f=hf[hit[k]];uu,vv=U1[k][:,None],V1[k][:,None];n=(1-uu-vv)*hN[hT[f,0]]+uu*hN[hT[f,1]]+vv*hN[hT[f,2]];n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9);good=(n*Nt[q[k]]).sum(1)>.15;qq=q[k][good];Mn[qq]=n[good];gan[q[k]]=hG[f];Ph[q[k]]=(1-uu-vv)*hV[hT[f,0]]+uu*hV[hT[f,1]]+vv*hV[hT[f,2]]
print('truot',miss,round(time.time()-t0,1))
e1=V[T[t,1]]-V[T[t,0]];e2=V[T[t,2]]-V[T[t,0]];d1=UV[T[t,1]]-UV[T[t,0]];d2=UV[T[t,2]]-UV[T[t,0]];c2=np.cross(e2,Nt);c1=np.cross(e1,Nt);Ta=c2*d1[:,:1]-c1*d2[:,:1];Ba=c2*d1[:,1:]-c1*d2[:,1:];sc=np.sqrt(np.maximum((Ta**2).sum(1),(Ba**2).sum(1)))[:,None];Ta/=np.maximum(sc,1e-20);Ba/=np.maximum(sc,1e-20)
Mx=np.stack([Ta,Ba,Nt],2);dt=np.abs(np.linalg.det(Mx))<1e-4;dt|=~np.isfinite(Mx).all((1,2));Mx[dt]=np.eye(3);x=np.linalg.solve(Mx,Mn[:,:,None])[:,:,0];x[dt]=[0,0,1];x/=np.linalg.norm(x,axis=1,keepdims=True);x[x[:,2]<.05]=[0,0,1]
nor=np.zeros((S,S,3),np.float32);nor[...,2]=1;nor[yy,xx]=x;ganm=np.zeros((S,S),np.float32);ganm[yy,xx]=gan
# bóng khe (AO) ở nửa độ phân giải, theo từng lớp cơ
rng=np.random.default_rng(3);lop=np.array([LOP.get(k,0) for k in ids]);sel=((yy%2==0)&(xx%2==0));q=np.nonzero(sel)[0];ao=np.ones(len(q),np.float32);kh=np.ones(len(q),np.float32)
def dirs(n,k):
    r1=rng.random((len(n),k));r2=rng.random((len(n),k))*2*np.pi;r=np.sqrt(r1);a=np.where(np.abs(n[:,:1])>.8,[[0,1.,0]],[[1.,0,0]]);X=np.cross(n,a);X/=np.linalg.norm(X,axis=1,keepdims=True);Y=np.cross(n,X);return (r*np.cos(r2))[...,None]*X[:,None]+(r*np.sin(r2))[...,None]*Y[:,None]+np.sqrt(1-r1)[...,None]*n[:,None]
bx,bt=m0['lx'][0],m0['lx'][1]
for L in range(3):
    f=lop[FI]>=L;tt=T[f];VV=np.concatenate([V[tt].reshape(-1,3),(V*[-1,1,1])[tt[:,::-1]].reshape(-1,3),bx[bt].reshape(-1,3),(bx*[-1,1,1])[bt[:,::-1]].reshape(-1,3)]);s=scene(VV,np.arange(len(VV)).reshape(-1,3));k=np.nonzero(lop[FI[t[q]]]==L)[0];K=40
    for c in np.array_split(k,max(1,len(k)//60000)):
        n=Nt[q[c]];d=dirs(Mn[q[c]],K).reshape(-1,3).astype(np.float32);o=np.repeat(Pt[q[c]]+n*.0012,K,0).astype(np.float32);h=s.run(o,d,dists=np.full(len(o),.09,np.float32),query='OCCLUDED');ao[c]=1-(np.asarray(h)>=0).reshape(-1,K).mean(1) if np.asarray(h).min()<0 else 1-np.asarray(h).reshape(-1,K).mean(1)
print('AO',ao.min(),ao.mean(),round(time.time()-t0,1))
half=np.zeros((S//2,S//2),np.float32);wt=np.zeros_like(half);half[yy[q]//2,xx[q]//2]=ao;wt[yy[q]//2,xx[q]//2]=1
def loang(a,w,n=14):# loang ra ngoài mép
    a=a.copy();w=w.copy()
    for _ in range(n):
        s=nd.uniform_filter(a*(w[...,None] if a.ndim==3 else w),(3,3,0) if a.ndim==3 else 3);k=nd.uniform_filter(w,3);z=(w==0)&(k>0);a[z]=s[z]/(k[z][:,None] if a.ndim==3 else k[z]);w[z]=1
    return a
half=loang(half,wt);half=nd.gaussian_filter(half,.7);AO=nd.zoom(half,2,order=1)
W=(tri>=0).astype(np.float32);nor=loang(nor,W,8);nor/=np.maximum(np.linalg.norm(nor,axis=2,keepdims=True),1e-6);ganm=loang(ganm,W,8);ganm=nd.gaussian_filter(ganm,.6)
np.savez_compressed(D+'m3.npz',nor=nor.astype(np.float16),gan=ganm.astype(np.float16),ao=AO.astype(np.float16),N=N);from PIL import Image
Image.fromarray(np.uint8(np.clip(nor*.5+.5,0,1)*255)).save(D+'t_nor.png');Image.fromarray(np.uint8(np.stack([AO,ganm,W],2).clip(0,1)*255)).save(D+'t_ao.png');print('xong',round(time.time()-t0,1))

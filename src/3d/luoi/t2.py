# nướng bản đồ cơ lên da nửa trái: mã cơ, cơ sâu, hướng mặt cơ, khe
import pickle,numpy as np,time,sys,scipy.ndimage as nd
from embreex import rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
D='./';sys.path.insert(0,D);from dsco import *;from cc import cc
t0=time.time();S=int(sys.argv[1]) if len(sys.argv)>1 else 2048
k3,k4,m0,u1=[pickle.load(open(D+f,'rb')) for f in('k3.pkl','k4.pkl','m0.pkl','t1.pkl')];Q=k3['Q'];L=u1['L'];uv=u1['uv'];X=k4['X1'];Q1=k4['Q1'];m=len(Q)
KC=list(CO);a,b=KC.index('thang_tren'),KC.index('thang_duoi');KC[a],KC[b]=KC[b],KC[a]
def vn(V,T):
    n=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]);N=np.zeros_like(V)
    for a in range(3):np.add.at(N,T[:,a],n)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-15)
tri=lambda q:np.concatenate([q[:,[0,1,2]],q[:,[0,2,3]]])
N=vn(X,tri(Q1))
# lưới mịn của nửa trái: mỗi mặt thô chia bốn, UV chia thẳng
cen=uv.mean(1);sub=[];fq=[]
for a in range(4):
    sub.append(np.stack([uv[:,a],(uv[:,a]+uv[:,(a+1)%4])/2,cen,(uv[:,a]+uv[:,(a+3)%4])/2],1));fq.append(Q1[a*m+L])
sub=np.concatenate(sub);fq=np.concatenate(fq);TT=tri(fq);UT=np.concatenate([sub[:,[0,1,2]],sub[:,[0,2,3]]])
P=UT*[S,S]-.5;ti=np.full((S,S),-1,np.int32);bc=np.zeros((S,S,2),np.float32)
mn=np.floor(P.min(1)).astype(int).clip(0,S-1);mx=np.ceil(P.max(1)).astype(int).clip(0,S-1)
for t in range(len(P)):
    A,B,C=P[t];x0,y0=mn[t];x1,y1=mx[t];d=(B[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(B[1]-A[1])
    if abs(d)<1e-12:continue
    xs=np.arange(x0,x1+1);ys=np.arange(y0,y1+1)[:,None];u=((xs-A[0])*(C[1]-A[1])-(C[0]-A[0])*(ys-A[1]))/d;v=((B[0]-A[0])*(ys-A[1])-(xs-A[0])*(B[1]-A[1]))/d;k=(u>=-.02)&(v>=-.02)&(u+v<=1.02)
    if k.any():
        q=ti[y0:y1+1,x0:x1+1];q[k]=t;g=bc[y0:y1+1,x0:x1+1];g[k,0]=u[k];g[k,1]=v[k]
yy,xx=np.nonzero(ti>=0);t=ti[yy,xx];u,v=bc[yy,xx].T;w=np.stack([1-u-v,u,v],1);print('điểm ảnh',len(t),round(time.time()-t0,1))
Pt=(X[TT[t]]*w[...,None]).sum(1);Nt=(N[TT[t]]*w[...,None]).sum(1);Nt/=np.maximum(np.linalg.norm(Nt,axis=1,keepdims=True),1e-9)
hV,hT,hI,hG=m0['hi'];hN=vn(hV,hT)
# cân, dây chằng và xương: chỉ để biết chỗ nào là gân
pV,pT,pI,pG=m0['hp'];xV,xT,xI,xG=m0['hx'];nM=len(KC);ALV=np.concatenate([hV,pV,xV]);ALT=np.concatenate([hT,pT+len(hV),xT+len(hV)+len(pV)]);ALI=np.concatenate([hI,np.full(len(pT),200),np.full(len(xT),201)]);ALG=np.concatenate([hG,np.ones(len(pT),bool),np.ones(len(xT),bool)]);AN=np.concatenate([hN,vn(pV,pT),vn(xV,xT)])
sc=rs.EmbreeScene();TriangleMesh(sc,ALV[ALT].astype(np.float32))
K=12;n=len(t);HI=np.full((n,K),255,np.uint8);HD=np.full((n,K),9.,np.float32);HP=np.full((n,K),-1,np.int32);HB=np.zeros((n,K,2),np.float32);far=np.full(n,-.006);cnt=np.zeros(n,int);live=np.ones(n,bool)
dr=-Nt;GN=np.cross(ALV[ALT[:,1]]-ALV[ALT[:,0]],ALV[ALT[:,2]]-ALV[ALT[:,0]])
for it in range(34):
    k=np.nonzero(live)[0]
    if not len(k):break
    r=sc.run((Pt[k]+dr[k]*far[k][:,None]).astype(np.float32),dr[k].astype(np.float32),dists=np.full(len(k),.075,np.float32),output=1);h=r['primID'];ok=h>=0;live[k[~ok]]=False;k=k[ok];h=h[ok];dd=far[k]+r['tfar'][ok];far[k]=dd+2.5e-4
    vao=(GN[h]*dr[k]).sum(1)<0;j=k[vao];hh=h[vao];c=cnt[j];g=c<K;j=j[g];hh=hh[g];c=c[g];HI[j,c]=ALI[hh];HD[j,c]=dd[vao][g];HP[j,c]=hh;HB[j,c,0]=r['u'][ok][vao][g];HB[j,c,1]=r['v'][ok][vao][g];cnt[j]+=1;live[k[dd>.062]]=False;live[k[cnt[k]>=K]]=False
print('bắn tia',round(time.time()-t0,1),'trung bình số lớp',cnt.mean())
np.savez(D+'t2.npz',yy=yy.astype(np.int16),xx=xx.astype(np.int16),HI=HI,HD=HD,HP=HP,HB=HB,t=t,w=w.astype(np.float32),S=S);pickle.dump(dict(TT=TT,UT=UT,KC=KC,ALV=ALV,ALT=ALT,ALI=ALI,ALG=ALG,AN=AN),open(D+'t2.pkl','wb'));print('xong',round(time.time()-t0,1))

# giải góc các đốt ngón để nắm tay ôm thanh bán kính R quanh trục C trong hệ (h,n,k) của bàn tay, mm
import json,sys
import numpy as np
from scipy.optimize import minimize
P={1:([[32.4,3.5,21.2],[42.3,21.2,38.4],[64.3,36.7,54.9]],[83.3,51.3,62.7]),2:([[90,3.8,22.6],[111.4,9.8,25.9],[129,19.2,27.7]],[148.7,31.2,29.7]),3:([[89.3,0,0],[116.7,9.4,-3.9],[138.4,19.6,-5.6]],[157.9,30.1,-7.3]),4:([[84.2,-.3,-16.9],[107.8,6.9,-24.7],[126.8,16,-29.4]],[146.7,27.1,-35.6]),5:([[76,3.8,-33],[91.6,10.9,-40.4],[102,18.3,-44.9]],[116.1,26.9,-50.9])}
Th={1:[12,9.3,7.4],2:[9.8,9.0,6.0],3:[10.4,9.0,5.6],4:[9.6,8.0,5.4],5:[8.0,6.5,4.6]}
def R(ax,a):
    ax=np.asarray(ax,float);L=np.linalg.norm(ax)
    if L<1e-9:return np.eye(3)
    ax=ax/L;K=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]]);return np.eye(3)+np.sin(a)*K+(1-np.cos(a))*K@K
D=np.pi/180
# trục gập: xoay h về phía n trong hệ (h,n,k) thuận tay phải: quanh +k
def ngon(i,q):# q: khép (quanh n), gập 3 khớp, độ
    p=[np.array(x) for x in P[i][0]]+[np.array(P[i][1])];X=[p[0]];Q=R([0,0,1],q[1]*D)@R([0,1,0],q[0]*D);X.append(X[0]+Q@(p[1]-p[0]));Q=Q@R([0,0,1],q[2]*D);X.append(X[1]+Q@(p[2]-p[1]));Q=Q@R([0,0,1],q[3]*D);X.append(X[2]+Q@(p[3]-p[2]));return X
def cai(q):# ba vectơ xoay (h,n,k) độ
    p=[np.array(x) for x in P[1][0]]+[np.array(P[1][1])];X=[p[0]];Q=np.eye(3)
    for j in range(3):
        r=np.array(q[j*3:j*3+3])*D;Q=Q@R(r,np.linalg.norm(r));X.append(X[j]+Q@(p[j+1]-p[j]))
    return X
def kc(X,C):return np.hypot(X[...,0]-C[0],X[...,1]-C[1])
def mau(X,j,n=9):t=np.linspace(0,1,n)[:,None];return X[j]*(1-t)+X[j+1]*t

TAU=np.tan(12*D);C0=(83.,35.)
def quet(i,Rb):
    p=[np.array(x) for x in P[i][0]]+[np.array(P[i][1])];v=p[1]-p[0];kh=np.degrees(np.arctan2(v[2],np.hypot(v[0],v[1])));Q=R([0,1,0],kh*D);w=[Q@(p[j+1]-p[j]) for j in range(3)];km=p[0][2]+.5*sum(x[2] for x in w[:2]);C=np.array([C0[0]+TAU*km,C0[1]])
    a,b,c=np.meshgrid(np.arange(8,86,1.5),np.arange(24,108,2.),np.arange(10,72,3.),indexing='ij');t=np.linspace(0,1,8);A=0;pos=np.broadcast_to(p[0][:2],a.shape+(2,)).copy();E=np.zeros(a.shape);ho=[]
    for j,q in enumerate((a,b,c)):
        A=A+q*D;L=w[j];d=np.stack([L[0]*np.cos(A)-L[1]*np.sin(A),L[0]*np.sin(A)+L[1]*np.cos(A)],-1);m=pos[...,None,:]+d[...,None,:]*t[:,None];h=np.hypot(m[...,0]-C[0],m[...,1]-C[1]).min(-1)-Rb-Th[i][j];ho.append(h);E+=np.where(h<-.8,40*(h+.8)**2,0)+(1.6 if j else .3)*h**2;pos=pos+d
    E+=.010*(a-44)**2+.006*(b-62)**2+.010*(c-34)**2;k=np.unravel_index(E.argmin(),E.shape);q=[kh,a[k],b[k],c[k]];print(i,'C',C.round(1),np.round(q,1),'điểm',E[k].round(1),'hở',[h[k].round(1) for h in ho]);return q,C
out={};CC={}
for i in(2,3,4,5):out[i],CC[i]=quet(i,14.5)
t=Th[1];C=np.array([C0[0]+TAU*24,C0[1]])
seg=np.concatenate([mau(ngon(i,out[i]),j,7) for i in(2,3,4) for j in(0,1,2)]);ban=np.concatenate([np.full(7,Th[i][j]) for i in(2,3,4) for j in(0,1,2)])
X2=ngon(2,out[2]);T=X2[2]*.45+X2[3]*.55;v=T-np.array([C[0],C[1],T[2]]);v/=np.linalg.norm(v);T1=T+v*(Th[2][2]+t[2])
def g(q):
    X=cai(q);s=0
    for j in(1,2):
        m=mau(X,j,7);d=kc(m,C);s+=6*(np.maximum(0,Rb+t[j]*.9-d)**2).sum();e=np.linalg.norm(m[:,None]-seg[None],axis=2)-ban[None]*.85-t[j]*.85;s+=4*(np.minimum(0,e)**2).sum()
    return s+.6*((X[3]-T1)**2).sum()+.004*(np.array(q)**2).sum()+.03*(q[3]**2+q[4]**2*.2+q[6]**2)
Rb=14.5;rng=np.random.default_rng(int(sys.argv[1]) if len(sys.argv)>1 else 3);best=None
for _ in range(7):
    r=minimize(g,rng.normal(0,18,9),method='Powell',options=dict(maxiter=6000,xtol=1e-2,ftol=1e-4))
    if best is None or r.fun<best.fun:best=r
X=cai(best.x);print('cái',best.x.round(0),'f',round(best.fun,1),[x.round(0).tolist() for x in X],'đích',T1.round(0),'hở',[(kc(mau(X,j),C).min()-Rb-t[j]).round(1) for j in(1,2)]);out[1]=best.x
print(json.dumps({i:[round(float(v),1) for v in out[i]] for i in out}))

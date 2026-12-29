# khung xương chạy: gộp xương mặt, ngón; quy tắc chia xoay; tạo da theo LBS hoặc DQS
import numpy as np,pickle
D='./';A=np.array
from scipy.spatial.transform import Rotation as R
nz=lambda v:v/np.linalg.norm(v)
K2=pickle.load(open(D+'k2.pkl','rb'));B=K2['B'];ZJ=K2['Z'];nm=K2['names']
def goc(b):
    s=b[-2:] if b[-2:] in('.L','.R') else ''
    c=b[:-2] if s else b
    if c.startswith(('spine','neck','clavicle','shoulder','upperarm','lowerarm','upperleg','lowerleg','pelvis')) or c in('head','root','wrist'):return c+s
    if c=='foot':return b
    if c.startswith('toe'):return 'toe'+s
    if c.startswith('finger'):return c+s
    if c.startswith('metacarpal'):return 'wrist'+s
    if c=='breast':return 'spine01'
    return 'head'
par={'root':None,'spine05':'root','spine04':'spine05','spine03':'spine04','spine02':'spine03','spine01':'spine02','neck01':'spine01','neck02':'neck01','neck03':'neck02','head':'neck03'}
for s in('.L','.R'):
    par.update({'pelvis'+s:'root','upperleg01'+s:'pelvis'+s,'upperleg02'+s:'upperleg01'+s,'lowerleg01'+s:'upperleg02'+s,'lowerleg02'+s:'lowerleg01'+s,'foot'+s:'lowerleg02'+s,'toe'+s:'foot'+s,'clavicle'+s:'spine01','shoulder01'+s:'clavicle'+s,'upperarm01'+s:'shoulder01'+s,'upperarm02'+s:'upperarm01'+s,'lowerarm01'+s:'upperarm02'+s,'lowerarm02'+s:'lowerarm01'+s,'wrist'+s:'lowerarm02'+s})
    for i in range(1,6):
        for j in range(1,4):par[f'finger{i}-{j}{s}']='wrist'+s if j==1 else f'finger{i}-{j-1}{s}'
BN=list(par)
def weights(W):# gộp cột
    M=np.zeros((len(W),len(BN)))
    for j,n in enumerate(nm):M[:,BN.index(goc(n))]+=W[:,j]
    return M/np.maximum(M.sum(1,keepdims=True),1e-9)
# khớp ở tư thế atlas
J={}
for b in BN:
    c=b.replace('.R','.L');q=ZJ.get(c)
    if q is None:# ngón tay, ngón chân: đưa qua biến hình của bàn tay, bàn chân
        src={'toe.L':'toe3-1.L'}.get(c,c);p='wrist.L' if 'finger' in c else 'foot.L';i=nm.index(p) if p in nm else None
        AM,AT=K2['AM'][nm.index(p)],K2['AT'][nm.index(p)];q=AM@B[src]['h']+AT
    J[b]=q*[-1,1,1] if b.endswith('.R') else q
def quat(q):return np.r_[q[3],q[:3]]
def skin(X,W,Rw,Jw,J0,mode='lbs',top=4):
    # Rw: xoay thế giới của từng xương so với tư thế nghỉ; Jw vị trí mới
    o=np.argsort(-W,1)[:,:top];w=np.take_along_axis(W,o,1);w=w/w.sum(1,keepdims=True)
    M=np.stack([Rw[b].as_matrix() for b in BN]);T=np.stack([Jw[b]-Rw[b].as_matrix()@J0[b] for b in BN])
    lb=np.einsum('nk,nkij,nj->ni',w,M[o],X)+np.einsum('nk,nki->ni',w,T[o])
    if mode=='lbs':return lb
    q=np.stack([quat(Rw[b].as_quat()) for b in BN]);t=np.c_[np.zeros(len(T)),T]
    def mul(a,b):
        w1,x1,y1,z1=a[...,0],a[...,1],a[...,2],a[...,3];w2,x2,y2,z2=b[...,0],b[...,1],b[...,2],b[...,3]
        return np.stack([w1*w2-x1*x2-y1*y2-z1*z2,w1*x2+x1*w2+y1*z2-z1*y2,w1*y2-x1*z2+y1*w2+z1*x2,w1*z2+x1*y2-y1*x2+z1*w2],-1)
    d=.5*mul(t,q);qs=q[o];ds=d[o];sg=np.sign((qs*qs[:,:1]).sum(-1));sg[sg==0]=1;ww=(w*sg)[...,None];Qr=(ww*qs).sum(1);Qd=(ww*ds).sum(1);n=np.linalg.norm(Qr,axis=1,keepdims=True);Qr/=n;Qd/=n
    v=Qr[:,1:];s=Qr[:,:1];r=X+2*np.cross(v,np.cross(v,X)+s*X);tr=2*(s*Qd[:,1:]-Qd[:,:1]*v+np.cross(v,Qd[:,1:]));dq=r+tr
    return dq if mode=='dqs' else lb*(1-mode)+dq*mode
def rot(ax,deg):return R.from_rotvec(np.radians(deg)*nz(A(ax,float)))
def twist(q,ax):# phần xoay quanh trục ax
    v=q.as_quat();p=(v[:3]@ax)*ax;t=np.r_[p,v[3]];n=np.linalg.norm(t);return R.from_quat(t/n) if n>1e-9 else R.identity()
def frac(q,f):return R.from_rotvec(q.as_rotvec()*f)
def fk(L,J0,root=None):# L: xoay cục bộ (so với cha) từng xương
    Rw,Jw={},{}
    for b in BN:
        p=par[b];l=L.get(b,R.identity())
        if p is None:Rw[b]=l;Jw[b]=J0[b] if root is None else root
        else:Rw[b]=Rw[p]*l;Jw[b]=Jw[p]+Rw[p].apply(J0[b]-J0[p])
    return Rw,Jw

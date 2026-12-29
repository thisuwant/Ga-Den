# chuyển đồ sang cơ thể mới: điểm gần nhất trên da + độ lệch trong khung tại chỗ
from rig import *
import trimesh,sys
R_=pickle.load(open(D+'a1.pkl','rb'));k3=pickle.load(open(D+'k3.pkl','rb'));k4=pickle.load(open(D+'k4.pkl','rb'));k5=pickle.load(open(D+'k5.pkl','rb'));used=k3['used'];ix={a:i for i,a in enumerate(used)}
X0=(k4['S'].T@(k4['S']@np.eye(1)) if False else None)
# da mức thô ở tư thế nghỉ: lấy đỉnh gốc của lưới mịn (hàng đầu của S là đỉnh cũ)
n0=k4['n0'];Xr=k5['X'][:n0];Xz=k4['X1'][:n0];W0=k5['W0'];Q=k3['Q']
b=next(r for r in R_['base_body'] if r['name']=='Body');bv,bt,buv=b['v'],b['t'],b['uv']
VT=K2['VT'];from scipy.spatial import cKDTree
uvv=np.zeros((len(bv),2));uvv[bt.ravel()]=buv.reshape(-1,2)
# uv -> đỉnh MakeHuman
vt2v={}
for f in K2['F']:
    for a,t in f:vt2v[t]=a
tk=np.array(sorted(vt2v));tr=cKDTree(VT[tk]);dd,ii=tr.query(uvv);print('uv lech',np.percentile(dd,[50,95,99.9]).round(5));mv=np.array([ix[vt2v[tk[i]]] for i in ii])
# kiểm tra: khoảng cách hai đỉnh nối nhau
P=K2['P'][used];s=np.linalg.norm(P[mv]-bv,axis=1);print('lech hinh goc MH vs GLB',np.percentile(s,[50,95]).round(3))
def fr(V,T,N=None):
    a,b_,c=V[T[:,0]],V[T[:,1]],V[T[:,2]];n=np.cross(b_-a,c-a);n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12);t=b_-a;t/=np.maximum(np.linalg.norm(t,axis=1,keepdims=True),1e-12);return np.stack([t,np.cross(n,t),n],2)
good=dd<2e-3;okt=good[bt].all(1);bt=bt[okt]
tm=trimesh.Trimesh(bv,bt,process=False);T2=mv[bt]
def chuyen(v,Xd,scale=1.,k=6):
    # trung bình nhiều tam giác gần để mượt
    cp,ds,ti=trimesh.proximity.closest_point(tm,v);cen=cKDTree(bv[bt].mean(1));dk,ki=cen.query(v,k=k);out=np.zeros_like(v);wt=np.zeros(len(v));Wv=np.zeros((len(v),W0.shape[1]))
    F1=fr(bv,bt);F2=fr(Xd,T2)
    for j in range(k):
        t=ki[:,j];o=v-bv[bt[t]].mean(1);l=np.einsum('nij,ni->nj',F1[t],o);p=Xd[T2[t]].mean(1)+np.einsum('nij,nj->ni',F2[t],l*scale);w=1/(dk[:,j]+.004)**2;out+=p*w[:,None];wt+=w;Wv+=W0[T2[t]].mean(1)*w[:,None]
    return out/wt[:,None],Wv/wt[:,None]
out={}
for g,rs in R_.items():
    for r in rs:
        if r['name'] in('Body','Icosphere','Teeth','Tongue'):continue
        v,w=chuyen(r['v'],Xr);
        if g!='clothing_shorts' and g!='clothing_shoes':w[:]=0;w[:,BN.index('head')]=1
        out[r['name']]=dict(v=v,w=w,t=r['t'],uv=r['uv'],mats=r['mats'],mi=r['mi']);print(r['name'],v.min(0).round(3),v.max(0).round(3))
pickle.dump(dict(do=out,mv=mv),open(D+'a2.pkl','wb'))

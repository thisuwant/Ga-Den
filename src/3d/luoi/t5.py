# Dọn bản đồ cơ trong không gian 3D: làm trơn mép qua cả chỗ nối của ảnh, lấp lỗ lớp cơ sâu, bỏ mảnh vụn, sửa vài vùng sai giải phẫu. Vào t4.npz, t2.npz; ra ban.webp, nx, ny, khe và nguoi.js
import pickle,numpy as np,time,sys,io,json,base64,scipy.ndimage as nd
from PIL import Image
D='./';t0=time.time();F=np.load(D+'t4.npz');z=np.load(D+'t2.npz');P=pickle.load(open(D+'t2.pkl','rb'));X=pickle.load(open(D+'k4.pkl','rb'))['X1'];KC=P['KC'];nM=len(KC);ix=KC.index
M,D1,D2,W=F['M'].copy(),F['D1'],F['D2'],F['W'];SX,SY,AO=[F[k].astype(np.float32) for k in('SX','SY','AO')];S=M.shape[0];yy,xx=z['yy'].astype(int),z['xx'].astype(int);t,w=z['t'],z['w'];Pt=(X[P['TT'][t]]*w[...,None]).sum(1).astype(np.float32);px,py,pz=Pt.T
k=W[yy,xx];yy,xx,Pt=yy[k],xx[k],Pt[k];px,py,pz=Pt.T;m=M[yy,xx].astype(int);d1=D1[yy,xx].astype(int);d2=D2[yy,xx].astype(int);n=len(m);print('điểm',n,round(time.time()-t0,1))
H=.0025;lo=Pt.min(0)-.03;G=np.floor((Pt-lo)/H).astype(np.int32);dim=G.max(0)+14;print('lưới',dim)
from rig import BN
w1=pickle.load(open(D+'k5.pkl','rb'))['W1'];ct=np.array([b.startswith(('lowerarm','wrist','finger','upperarm02')) for b in BN]);wt_=(w1[:,ct].sum(1)[P['TT'][t]]*w).sum(1);tayp=(wt_[k]>.5)&(py<1.33);w1_=w1[:,np.array([b.startswith(('upperarm','lowerarm','wrist','finger')) for b in BN])].sum(1);del w1
def loc(q,sig,le=.02):
    a=loc1(q&~tayp,sig,le,~tayp);b=loc1(q&tayp,sig,le,tayp);return np.r_[a[0],b[0]],np.r_[a[1],b[1]]
def loc1(q,sig,le,ph):
    # tỉ lệ mặt nạ q sau khi làm nhoè trên mặt da; chỉ tính trong hộp quanh q
    if not q.any():return np.zeros(0,int),np.zeros(0,np.float32)
    g=G[q];a=np.maximum(g.min(0)-int(le/H)-6,0);b=np.minimum(g.max(0)+int(le/H)+7,dim);tr=((G>=a)&(G<b)).all(1)&ph;I=np.nonzero(tr)[0];s=tuple(b-a);f=np.ravel_multi_index((G[I]-a).T,s);N=s[0]*s[1]*s[2]
    wt=np.bincount(f,minlength=N).reshape(s).astype(np.float32);ms=np.bincount(f,weights=q[I].astype(np.float32),minlength=N).reshape(s).astype(np.float32)
    ms=nd.gaussian_filter(ms,sig,truncate=3);wt=nd.gaussian_filter(wt,sig,truncate=3);c=((Pt[I]-lo)/H-a-.5).T;return I,nd.map_coordinates(ms/np.maximum(wt,1e-6),c,order=1,mode='nearest')
# ---- luật giải phẫu trước khi làm trơn
from rig import J
go=np.array(J['lowerleg01.L']);co_=np.array(J['wrist.L']);kh=np.array(J['lowerarm01.L']);TB=ix('thang_bung')
q=np.isin(m,[ix(k) for k in('rong_trong','rong_ngoai','thang_dui','rong_giua')])&(py<go[1]+.012);print('dưới bánh chè bỏ',q.sum());m[q]=255
q=(m==ix('dung_song'))&(py>1.43);print('gáy',q.sum());m[q]=ix('co_gay')
for d in(d1,d2):q=(d==ix('dung_song'))&(py>1.40);d[q]=255
u=(kh-co_)/np.linalg.norm(kh-co_);s=((Pt-co_)@u);gan=np.linalg.norm(Pt-co_-s[:,None]*u,axis=1)<.06
q=gan&(s<.062)&(s>-.05)&np.isin(m,[ix(k) for k in('gap_co_tay','duoi_co_tay','canh_tay_quay','sap_tay')]);print('cổ tay bỏ',q.sum());m[q]=255
for d in(d1,d2):d[gan&(s<.062)&(s>-.05)]=255
cotay=(gan&(s<.050)&(s>-.06)).astype(np.float32)
wu_=(w1_[P['TT'][t]]*w).sum(1)[k];q=(m==ix('xo'))&(wu_>.5);o_=np.nonzero((wu_>.5)&(m!=ix('xo'))&(m<255)&(py>1.15))[0][::2]
from scipy.spatial import cKDTree
m[np.nonzero(q)[0]]=m[o_[cKDTree(Pt[o_]).query(Pt[q])[1]]];print('xô lẫn sang tay',q.sum())
q=(px<.026)&(pz<0)&(py>1.28)&(py<1.475)&np.isin(m,[ix('co_gay'),ix('dung_song'),ix('tram'),ix('nang_vai')]);m[q]=255;print('vệt dọc gáy',q.sum())
# hông trước: cơ căng mạc đùi từ gai chậu xuống một phần ba trên của đùi, cơ may từ gai chậu chéo vào trong, mông bé không lộ ra ngoài
ph=np.degrees(np.arctan2(px-.095,pz+.005));q=np.isin(m,[ix('ngang_bung'),ix('cheo_trong')]);m[q]=ix('cheo_ngoai')
yt=np.clip((.985-py)/.185,0,1);tr_=26+yt*30;sa_=70+yt*24;vg=(py>.80)&(py<1.0)&(px>.085)&(pz>-.07)&~tayp;trong_=vg&(ph>tr_)&(ph<sa_)&(py>.80+.030*np.abs((ph-tr_)/(sa_-tr_)*2-1)**2)&(py<.992-.0006*np.abs(ph-50))
q=trong_&np.isin(m,[255,ix('mong_be'),ix('cang_mac'),ix('mong_nho'),ix('rong_ngoai')]);m[q]=ix('cang_mac');print('căng mạc',q.sum())
A_=np.array([.126,.958]);B_=np.array([.098,.842]);dl_=B_-A_;s_=np.clip(((px-A_[0])*dl_[0]+(py-A_[1])*dl_[1])/(dl_@dl_),0,1);kc=np.hypot(px-A_[0]-s_*dl_[0],py-A_[1]-s_*dl_[1]);q=(kc<.0135)&(pz>.0)&np.isin(m,[255,ix('mong_be'),ix('cang_mac'),ix('that_lung_chau')])&~((m==ix('that_lung_chau'))&(kc>.009))&~tayp;m[q]=ix('may');print('may',q.sum())
q=(m==ix('mong_be'))&~tayp;m[q]=np.where(py[q]>.90,ix('mong_nho'),255)
# khe trống còn lại ở nếp hông: nhận mã của cơ gần nhất
from scipy.spatial import cKDTree
q=(m==255)&(py>.845)&(py<1.0)&(px>.060)&(pz>-.01)&~tayp;o=np.isin(m,[ix(k) for k in('may','thang_dui','cang_mac','that_lung_chau','mong_nho','cheo_ngoai')])&(py>.80)&(py<1.03)&(pz>-.05)&~tayp&~((m==ix('may'))&(py>.955));o_=np.nonzero(o)[0][::3];m[np.nonzero(q)[0]]=m[o_[cKDTree(Pt[o_]).query(Pt[q])[1]]];print('lấp nếp hông',q.sum())
# ---- lớp ngoài: mỗi điểm nhận mã chiếm phần lớn nhất quanh đó
giu=(px<.105)&(py>.90)&(py<1.27)&(pz>.01)&((m==TB)|(m==255))# múi bụng có khe hẹp, giữ nguyên
b1=np.zeros(n,np.float32);l1=np.full(n,255);b2=np.zeros(n,np.float32);l2=np.full(n,255)
for i in np.unique(m):
    I,f=loc(m==i,1.35);x=f>b1[I];J1=I[x];b2[J1]=b1[J1];l2[J1]=l1[J1];b1[J1]=f[x];l1[J1]=i;y=~x&(f>b2[I]);J2=I[y];b2[J2]=f[y];l2[J2]=i
m2=np.where(giu,m,l1);print('làm trơn',(m2!=m).mean().round(4),round(time.time()-t0,1))
# mảnh rời nhỏ: nối theo ô 3D
def manh(m,l2,nho):
    r=m.copy()
    for i in np.unique(m):
        if i==255:continue
        I=np.nonzero(m==i)[0];g=G[I]//2;a=g.min(0);s=g.max(0)-a+1;o=np.zeros(s,bool);o[tuple((g-a).T)]=True;lab,c=nd.label(o,np.ones((3,3,3)));
        if c<2:continue
        L=lab[tuple((g-a).T)];sz=np.bincount(L);bad=sz[L]<nho;r[I[bad]]=np.where(l2[I[bad]]==i,255,l2[I[bad]])
        if bad.any():print('  mảnh vụn',KC[i],[int(v) for v in sorted(sz[1:])[:-1]][:8])
    return r
m2=np.where(giu,m2,manh(m2,l2,1300))
I=np.nonzero((m2==255)&~giu)[0];g=G[I]//2;a=g.min(0);sz_=g.max(0)-a+1;o=np.zeros(sz_,bool);o[tuple((g-a).T)]=True;lab,c=nd.label(o);L=lab[tuple((g-a).T)];sz=np.bincount(L);bad=I[sz[L]<2600];co2=np.nonzero(m2<255)[0][::2];m2[bad]=m2[co2[cKDTree(Pt[co2]).query(Pt[bad])[1]]];print('lấp lỗ ngoài',len(bad))
I,f=loc(m2==ix('mong_lon'),4.2);o=np.zeros(n,bool);o[I[f>.5]]=True;q=(m2==ix('mong_lon'))&~o;m2[q]=255;q=o&(m2==255);m2[q]=ix('mong_lon')# mép ngoài cơ mông lớn hết răng cưa
# ---- lớp sâu: lấp lỗ dưới 1,5 cm, bỏ đốm
fs=np.zeros((n,2),np.float32);ls=np.full((n,2),255)
for d in(d1,d2):d[(d==ix('that_lung_chau'))&((py<.915)|(px>.137)|(pz<0))]=255
for i in np.unique(np.r_[d1,d2]):
    if i==255:continue
    q=(d1==i)|(d2==i)|(m2==i);I,f=loc(q,7. if KC[i] in('cheo_trong','ngang_bung','khep_lon','rong_giua','dung_song','rang_truoc') else 3.1);x=(f>.5)&(m2[I]!=i);a=I[x];f=f[x]
    o=np.zeros(n,bool);o[a]=True;I2=np.nonzero(o)[0]
    if len(I2)==0:continue
    g=G[I2]//2;c0=g.min(0);s=g.max(0)-c0+1;oc=np.zeros(s,bool);oc[tuple((g-c0).T)]=True;lab,c=nd.label(oc,np.ones((3,3,3)));L=lab[tuple((g-c0).T)];sz=np.bincount(L);ok=sz[L]>=2200;o[I2[~ok]]=False;k=o[a];a=a[k];f=f[k]
    x=f>fs[a,0];p=a[x];fs[p,1]=fs[p,0];ls[p,1]=ls[p,0];fs[p,0]=f[x];ls[p,0]=i;y=~x&(f>fs[a,1]);p=a[y];fs[p,1]=f[y];ls[p,1]=i
print('lớp sâu',round(time.time()-t0,1))
def ra(v):
    a=np.full((S,S),255,np.uint8);a[yy,xx]=v;_,(iy,ix_)=nd.distance_transform_edt(~W,return_indices=True);ngoai=nd.distance_transform_edt(~W)<9;return np.where(ngoai,a[iy,ix_],255).astype(np.uint8)
M_,A_,B_=ra(m2),ra(ls[:,0]),ra(ls[:,1])
# ---- nếp hông trước: hướng mặt và khe bị rỗ vì lưới cơ gốc hở, làm phẳng
def anh(v,fill=0.):a=np.full((S,S),fill,np.float32);a[yy,xx]=v;return a
R=anh(np.clip(1-np.maximum.reduce([np.abs(px-.128)/.064,np.abs(py-.898)/.112,(-.012-pz)/.02,tayp*2.]),0,1).astype(np.float32));R=np.clip(nd.gaussian_filter(R,6)*4,0,1);R=np.maximum(R,np.clip(nd.gaussian_filter(anh(cotay),7)*1.6,0,1))
R=np.maximum(R,.55*np.clip(nd.gaussian_filter(anh(((py>go[1]-.075)&(py<go[1]+.02)&(pz>go[2]+.01)&(px>.03)&(px<.13)&~tayp).astype(np.float32)),7)*1.4,0,1))
W8=nd.binary_dilation(W,iterations=8).astype(np.float32);bl=lambda a,s:nd.gaussian_filter(a*W8,s)/np.maximum(nd.gaussian_filter(W8,s),1e-3)
np.savez(D+'t5.npz',M=M_,D1=A_,D2=B_,R=R);SX=SX*(1-R)+bl(SX,11)*.6*R;SY=SY*(1-R)+bl(SY,11)*.6*R;AO=AO*(1-R)+np.maximum(bl(AO,11),.62)*R
MA=lambda a:np.where(a<nM,(a.astype(int)+1)*3,0).astype(np.uint8);A8=lambda a:np.uint8(np.clip(np.round(a),0,255));anhs={}
b=io.BytesIO();Image.fromarray(np.stack([MA(M_),MA(A_),MA(B_)],-1)[::-1]).save(b,'WEBP',lossless=True,quality=100,method=6);anhs['ban']=b.getvalue()
for ten,a,q_ in(('nx',(SX/1.3*.5+.5)*255,74),('ny',(SY/1.3*.5+.5)*255,74),('khe',AO*255,66)):b=io.BytesIO();Image.fromarray(A8(a)[::-1]).save(b,'WEBP',quality=q_,method=6);anhs[ten]=b.getvalue()
f='../../../web/nguoi.js';s=open(f,encoding='utf-8').read();i=s.index('window.NGUOI=')+13;N=json.loads(s[i:].rstrip().rstrip(';'));assert N['co']==KC,'thứ tự mã khác';N['anh']={k:'data:image/webp;base64,'+base64.b64encode(v).decode() for k,v in anhs.items()}
open('nguoi.js','w',encoding='utf-8').write(s[:i]+json.dumps(N,separators=(',',':'),ensure_ascii=False)+';\n');print({k:len(v)//1024 for k,v in anhs.items()},'KB, xong',round(time.time()-t0,1))

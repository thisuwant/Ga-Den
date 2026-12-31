# sửa múi bụng, lớp cơ sâu, pháp tuyến theo mặt cơ, khe tối. Ra: t4.npz
import pickle,numpy as np,time,sys,scipy.ndimage as nd
from PIL import Image
from embreex import rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
D='./';t0=time.time();z=np.load(D+'t2.npz');P=pickle.load(open(D+'t2.pkl','rb'));k4=pickle.load(open(D+'k4.pkl','rb'));KC=P['KC'];S=int(z['S']);yy,xx=z['yy'].astype(int),z['xx'].astype(int);HI,HD,HP,HB=z['HI'],z['HD'],z['HP'],z['HB'];n=len(yy);nM=len(KC);ix=KC.index;r=np.arange(n)
M=np.load(D+'t3_id.npy');W=np.load(D+'t3_w.npy');TT,UT=P['TT'],P['UT'];X=k4['X1'];t,w=z['t'],z['w'];Pt=(X[TT[t]]*w[...,None]).sum(1).astype(np.float32)
G=np.concatenate([P['ALG'],[True]])[HP];anh=lambda a,fill=0,dt=np.float32:(lambda o:(o.__setitem__((yy,xx),a),o)[1])(np.full((S,S)+a.shape[1:],fill,dt))
# ---- múi bụng: trong khung của cơ thẳng bụng, chỗ có thịt là múi, chỗ gân ngang là khe hẹp
TB=ix('thang_bung');tb=((HI==TB)&~G).any(1);tbr=((HI==TB)).any(1);py=Pt[:,1];px=Pt[:,0];pz=Pt[:,2];tr=pz>.02
yb=np.arange(py[tb&tr].min(),py[tb&tr].max(),.006);mep=np.array([np.percentile(px[tb&tr&(np.abs(py-y)<.008)],99.3) if (tb&tr&(np.abs(py-y)<.008)).sum()>50 else 0 for y in yb]);mep=nd.gaussian_filter1d(nd.median_filter(mep,7),3)
trong=tr&(py>yb[0])&(py<yb[-1])&(px<np.interp(py,yb,mep));Bm=anh(trong,0,bool);Mt=anh(tb&trong,0,bool)
thit=nd.binary_opening(nd.binary_closing(Mt,iterations=5),iterations=4)&Bm;khe=Bm&~thit
# ba khe gân ngang của cơ thẳng bụng: lấy các điểm trúng phần gân của chính cơ này, khớp đường cong trơn, vẽ rộng khoảng 4,5 mm
gan_=((HI==TB)&G).any(1)&trong;PY=anh(py,0);PX=anh(px,0);mong=np.zeros_like(W)
for lo_,hi_ in((1.018,1.040),(1.070,1.104),(1.128,1.168)):
    q_=gan_&(py>lo_)&(py<hi_)&(px>.006);cf=np.polyfit(px[q_],py[q_],2)
    for _ in range(4):e_=np.abs(np.polyval(cf,px[q_])-py[q_]);u_=e_<max(np.median(e_)*2,.002);cf=np.polyfit(px[q_][u_],py[q_][u_],2)
    mong|=Bm&(np.abs(PY-np.polyval(cf,np.clip(PX,.008,.075)))<.00225);print('khe múi',np.polyval(cf,[.01,.035,.06]).round(4))
M=np.where(Bm,TB,M);M=np.where(mong,255,M)
# đường trắng giữa bụng rộng khoảng 4 mm mỗi bên
gi=anh(trong&(px<.0042),0,bool);M=np.where(gi,255,M);print('múi',thit.sum(),'khe',mong.sum(),round(time.time()-t0,1))
# hõm trước hông (giữa cơ căng mạc và cơ may): lấp bằng cơ kề bên
PZ=anh(pz,0);ho_=W&(M==255)&(PX>.080)&(PX<.19)&(PY>.88)&(PY<1.045)&(PZ>-.045);_,(iy,ix_)=nd.distance_transform_edt((M==255)|~W,return_indices=True);M=np.where(ho_,M[iy,ix_],M);HOM=nd.gaussian_filter(nd.binary_dilation(ho_,iterations=7).astype(np.float32),6);print('lấp hông',ho_.sum())
# ---- cơ sâu: hai cơ sâu gần da nhất nằm dưới cơ hiện ra ngoài
SAU=['nguc_be','qua_canh_tay','ngua_tay','tron_be','duoi_vai','nang_vai','vuong_lung','cheo_trong','ngang_bung','xoay_hong','rong_giua','khep_ngan','khep_lon','that_lung_chau','tram','tren_gai','dung_song','duoi_gai','tron_lon','mong_be','chay_sau','dep','canh_tay','thang_duoi','thang_giua','rang_truoc','mong_nho']
la=np.isin(HI,[ix(k) for k in SAU])&~G&(HD<.058);m0=M[yy,xx];la&=HI!=m0[:,None];k1=np.where(la.any(1),la.argmax(1),-1);d1=np.where(k1>=0,HI[r,k1],255);la2=la&(HI!=d1[:,None]);k2=np.where(la2.any(1),la2.argmax(1),-1);d2=np.where(k2>=0,HI[r,k2],255)
D1=anh(d1.astype(np.uint8),255,np.uint8);D2=anh(d2.astype(np.uint8),255,np.uint8)
def don(M,W,co=9):
    best=np.zeros(M.shape,np.float32);out=M.copy()
    for i in np.unique(M[W]):
        f=nd.uniform_filter((M==i).astype(np.float32),co);g=f>best;best[g]=f[g];out[g]=i
    return np.where(W,out,255)
D1=don(D1,W);D2=don(D2,W);print('sâu',round(time.time()-t0,1))
# ---- mặt được chọn để lấy pháp tuyến: cơ hiện ngoài, không có thì lớp gân hoặc xương nông nhất
khop=(HI==m0[:,None])&(m0[:,None]<255);kk=np.where(khop.any(1),khop.argmax(1),0);co=HI[r,kk]<255;dd=HD[r,kk];co&=dd<.03
hp=HP[r,kk];hb=HB[r,kk];AN,ALT,ALV=P['AN'],P['ALT'],P['ALV'];f=ALT[np.maximum(hp,0)];b0=(1-hb.sum(1))[:,None];Nh=b0*AN[f[:,0]]+hb[:,:1]*AN[f[:,1]]+hb[:,1:]*AN[f[:,2]];Nh/=np.maximum(np.linalg.norm(Nh,axis=1,keepdims=True),1e-9);Ph=b0*ALV[f[:,0]]+hb[:,:1]*ALV[f[:,1]]+hb[:,1:]*ALV[f[:,2]]
def vn(V,T):
    c=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]);N=np.zeros_like(V)
    for a in range(3):np.add.at(N,T[:,a],c)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-15)
Q1=k4['Q1'];N=vn(X,np.concatenate([Q1[:,[0,1,2]],Q1[:,[0,2,3]]]));Nt=(N[TT[t]]*w[...,None]).sum(1);Nt/=np.linalg.norm(Nt,axis=1,keepdims=True)
co&=(Nh*Nt).sum(1)>.12
e1=X[TT[:,1]]-X[TT[:,0]];e2=X[TT[:,2]]-X[TT[:,0]];q1=UT[:,1]-UT[:,0];q2=UT[:,2]-UT[:,0]
c2=np.cross(e2[t],Nt);c1=np.cross(e1[t],Nt);Ta=c2*q1[t][:,:1]-c1*q2[t][:,:1];Ba=c2*q1[t][:,1:]-c1*q2[t][:,1:];sc=np.sqrt(np.maximum((Ta**2).sum(1),(Ba**2).sum(1)))[:,None];Ta/=np.maximum(sc,1e-20);Ba/=np.maximum(sc,1e-20)
# giải hệ 2x2 trong mặt tiếp tuyến (nhanh hơn 3x3)
tt=(Ta*Ta).sum(1);bb=(Ba*Ba).sum(1);tb_=(Ta*Ba).sum(1);nt=(Nh*Ta).sum(1);nb=(Nh*Ba).sum(1);de=np.maximum(tt*bb-tb_**2,1e-6);nx=(nt*bb-nb*tb_)/de;ny=(nb*tt-nt*tb_)/de;nz=(Nh*Nt).sum(1);nx=np.where(co,nx/np.maximum(nz,.35),0);ny=np.where(co,ny/np.maximum(nz,.35),0)# độ dốc
print('pháp tuyến',co.mean(),round(time.time()-t0,1))
def loang(a,W,k):
    a=a.copy();W=W.copy()
    for _ in range(k):
        s=nd.uniform_filter(np.where(W,a,0),3);c=nd.uniform_filter(W.astype(np.float32),3);g=~W&(c>0);a[g]=s[g]/c[g];W|=g
    return a
SX,SY=[loang(anh(np.clip(v,-1.6,1.6).astype(np.float32)),W,10) for v in(nx,ny)]
# ---- khe: che khuất gần trên mặt cơ, tính ở nửa độ phân giải
f0=ALT[np.maximum(HP[:,0],0)];h0=HB[:,0];b1=(1-h0.sum(1))[:,None];N0h=b1*AN[f0[:,0]]+h0[:,:1]*AN[f0[:,1]]+h0[:,1:]*AN[f0[:,2]];N0h/=np.maximum(np.linalg.norm(N0h,axis=1,keepdims=True),1e-9);P0h=b1*ALV[f0[:,0]]+h0[:,:1]*ALV[f0[:,1]]+h0[:,1:]*ALV[f0[:,2]]
sel=np.nonzero((yy%2==0)&(xx%2==0)&co&(HP[:,0]>=0)&(HD[:,0]<.03)&((N0h*Nt).sum(1)>.1))[0];V=np.concatenate([ALV,ALV*[-1,1,1]]);T=np.concatenate([ALT,ALT[:,::-1]+len(ALV)]);s=rs.EmbreeScene();TriangleMesh(s,V[T].astype(np.float32));rng=np.random.default_rng(3);K=36;ao=np.ones(len(sel),np.float32)
for c in np.array_split(np.arange(len(sel)),max(1,len(sel)//70000)):
    q=sel[c];nn=N0h[q];r1=rng.random((len(q),K));a2=rng.random((len(q),K))*2*np.pi;ra=np.sqrt(r1);h=np.where(np.abs(nn[:,:1])>.8,[[0,1.,0]],[[1.,0,0]]);A=np.cross(nn,h);A/=np.linalg.norm(A,axis=1,keepdims=True);B=np.cross(nn,A);d=(ra*np.cos(a2))[...,None]*A[:,None]+(ra*np.sin(a2))[...,None]*B[:,None]+np.sqrt(1-r1)[...,None]*nn[:,None]
    hh=s.run(np.repeat(P0h[q]+nn*.0009,K,0).astype(np.float32),d.reshape(-1,3).astype(np.float32),dists=np.full(len(q)*K,.022,np.float32),query='OCCLUDED');ao[c]=1-(np.asarray(hh)>=0).reshape(-1,K).mean(1)
half=np.ones((S//2,S//2),np.float32);wh=np.zeros((S//2,S//2),bool);half[yy[sel]//2,xx[sel]//2]=ao;wh[yy[sel]//2,xx[sel]//2]=True;half=loang(half,wh,4);half=nd.gaussian_filter(half,.8);AO=np.clip(nd.zoom(half,2,order=1),0,1);AO=np.where(nd.binary_dilation(W,iterations=8),AO,1);print('khe',ao.mean(),round(time.time()-t0,1))
k5=pickle.load(open(D+'k5.pkl','rb'));from rig import BN
bt=np.array([any(q in b for q in('finger','wrist')) for b in BN]);bc_=np.array([any(q in b for q in('foot','toe')) for b in BN]);wt=(k5['W1'][:,bt].sum(1)[TT[t]]*w).sum(1);wc=(k5['W1'][:,bc_].sum(1)[TT[t]]*w).sum(1);gy=(1.4995-.573*pz)-py;co_=np.where((np.abs(px)<.1)&(py>1.40),np.clip((gy-.006)/.022,0,1),1.);tron=np.clip((.55-wt)/.3,0,1)*np.clip((.6-wc)/.3,0,1)*co_;tron=np.where(py>1.56,0,tron);sau_=np.where(HP[:,0]>=0,HD[:,0],.03);tron=tron*np.clip((.021-sau_)/.011,.12,1);Tr=loang(anh(tron.astype(np.float32)),W,10)*(1-.9*np.clip(HOM*1.15,0,1));SX*=Tr;SY*=Tr;AO=1-(1-AO)*Tr
cat=anh((wt>.42)|(wc>.5)|((np.abs(px)<.1)&(py>1.40)&(gy<.010))|(py>1.56),0,bool);cat=nd.gaussian_filter(cat.astype(np.float32),5)>.5;M=np.where(cat,255,M);D1=np.where(cat,255,D1);D2=np.where(cat,255,D2)
M,D1,D2=[np.where(W,a,255) for a in(M,D1,D2)]
# loang mã ra ngoài mép vài điểm ảnh để không hở ở chỗ nối
_,(iy,ix_)=nd.distance_transform_edt(~W,return_indices=True);ngoai=nd.distance_transform_edt(~W)<9;M,D1,D2=[np.where(ngoai,a[iy,ix_],255).astype(np.uint8) for a in(M,D1,D2)]
np.savez(D+'t4.npz',M=M,D1=D1,D2=D2,SX=SX.astype(np.float16),SY=SY.astype(np.float16),AO=AO.astype(np.float16),W=W)

import io
MA_=lambda a:np.where(a<nM,(a.astype(int)+1)*3,0).astype(np.uint8);assert (nM+1)*3<=255
b=io.BytesIO();Image.fromarray(np.stack([MA_(M),MA_(D1),MA_(D2)],-1)[::-1]).save(b,'WEBP',lossless=True,quality=100,method=6);open(D+'ban.webp','wb').write(b.getvalue());print('ban',len(b.getvalue())//1024,'KB')
G8=lambda a:np.uint8(np.clip(np.round(a),0,255))
for ten,a,q_ in(('nx',(SX/1.3*.5+.5)*255,74),('ny',(SY/1.3*.5+.5)*255,74),('khe',AO*255,66)):
    b=io.BytesIO();Image.fromarray(G8(a)[::-1]).save(b,'WEBP',quality=q_,method=6);open(D+ten+'.webp','wb').write(b.getvalue());print(ten,len(b.getvalue())//1024,'KB')
print('xong',round(time.time()-t0,1))

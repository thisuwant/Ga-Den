# chọn cơ hiện ra ngoài và cơ sâu ở từng điểm da, dọn hạt, tính pháp tuyến và khe
import pickle,numpy as np,time,sys,scipy.ndimage as nd,colorsys
from PIL import Image
D='./';t0=time.time();z=np.load(D+'t2.npz');P=pickle.load(open(D+'t2.pkl','rb'));KC=P['KC'];S=int(z['S']);yy,xx=z['yy'].astype(int),z['xx'].astype(int);HI,HD,HP=z['HI'],z['HD'],z['HP'];n=len(yy);nM=len(KC);ix=KC.index
G=np.concatenate([P['ALG'],[True]])[HP]# lớp này là gân?
muc=(HI<nM)&~G
BUNG=[ix('cheo_ngoai'),ix('cheo_trong'),ix('ngang_bung')];TB=ix('thang_bung')
# lớp thịt đầu tiên
def dau(mask):k=mask.argmax(1);return np.where(mask.any(1),k,-1)
k0=dau(muc);d_first=HD[:,0];r=np.arange(n)
# thẳng bụng nằm dưới cân của cơ bụng bên
la_tb=(HI==TB)&~G;kt=dau(la_tb);tren=np.where(k0>=0,HI[r,k0],255);q=(kt>=0)&np.isin(tren,BUNG);q&=HD[r,kt]-HD[r,k0]<.016;k0=np.where(q,kt,k0)
d0=np.where(k0>=0,HD[r,k0],9);i0=np.where((k0>=0)&(d0<.034)&(d0-np.minimum(d_first,d0)<.014),HI[r,np.maximum(k0,0)],255)
M=np.full((S,S),255,np.uint8);M[yy,xx]=i0;KQ=np.full((S,S),-1,np.int8);KQ[yy,xx]=np.where(i0<255,k0,-1)
W=np.zeros((S,S),bool);W[yy,xx]=True
print('có cơ',(i0<255).mean(),round(time.time()-t0,1))
# dọn: bỏ mảnh vụn, lấy ý kiến đa số quanh đó
def don(M,W,vong=2,co=7):
    for _ in range(vong):
        ids=np.unique(M[W]);best=np.zeros(M.shape,np.float32);out=M.copy()
        for i in ids:
            f=nd.uniform_filter((M==i).astype(np.float32),co);g=f>best;best[g]=f[g];out[g]=i
        M=np.where(W,out,M)
    return M
M=don(M,W)
for i in np.unique(M[W]):
    lab,k=nd.label((M==i)&W)
    if k<2:continue
    sz=np.bincount(lab.ravel());bad=np.isin(lab,np.nonzero(sz<(420 if i<255 else 160))[0])&(lab>0);M[bad]=254
if (M==254).any():
    _,(iy,ixx)=nd.distance_transform_edt(M==254,return_indices=True);M=M[iy,ixx]
M=don(M,W,1,5);print('dọn',round(time.time()-t0,1));dt={KC[i]:int((M[W]==i).sum()) for i in np.unique(M[W]) if i<255};print(dt);print('không hiện ngoài da:',[k for k in KC if k not in dt])
np.save(D+'t3_id.npy',M);np.save(D+'t3_w.npy',W)
rng=np.random.default_rng(2);pal=np.array([[int(255*c) for c in colorsys.hsv_to_rgb((i*.618)%1,.55+.3*(i%2),.95-.25*(i%3)/2)] for i in range(256)],np.uint8);pal[255]=[225,228,232];im=pal[M];im[~W]=255
Image.fromarray(im[::-1]).resize((1400,1400),Image.LANCZOS).save(D+'id0.png')

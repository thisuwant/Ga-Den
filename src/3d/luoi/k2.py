# biến hình MakeHuman sang tư thế và tỉ lệ của atlas
import numpy as np,pickle,json
from mh import *
P,VT,F,G,B,W=nap(TG);JZ=pickle.load(open(D+'jz.pkl','rb'))
used=sorted({a[0] for f in F for a in f});y0=P[used][:,1].min();P[:,1]-=y0
for b in B.values():b['h']=b['h']-[0,y0,0];b['t']=b['t']-[0,y0,0]
nz=lambda v:v/np.linalg.norm(v);le=lambda a,b,t:a+(b-a)*t;A=np.array
h=lambda k:B[k]['h']
# đích của từng khớp trong không gian atlas (bên trái)
Z={}
hip,kn,an,sh,el,wr=[JZ[k] for k in('hip','knee','ankle','shoulder','elbow','wrist')]
Z['root']=A([0,.848,-.070]);Z['spine05']=A([0,.861,-.010]);Z['spine04']=A([0,.962,-.034]);Z['spine03']=A([0,1.035,-.030]);Z['spine02']=A([0,1.100,-.033]);Z['spine01']=A([0,1.243,-.066]);Z['neck01']=A([0,1.462,-.026]);Z['neck02']=A([0,1.486,-.019]);Z['neck03']=A([0,1.516,-.011]);Z['head']=A([0,1.553,.004])
Z['pelvis.L']=Z['spine05'];Z['upperleg01.L']=hip;Z['upperleg02.L']=le(hip,kn,.2);Z['lowerleg01.L']=kn;Z['lowerleg02.L']=le(kn,an,.5);Z['foot.L']=an
Z['clavicle.L']=JZ['clav0'];Z['shoulder01.L']=le(JZ['clav0'],JZ['clav1'],.55);Z['upperarm01.L']=sh;Z['upperarm02.L']=le(sh,el,.255);Z['lowerarm01.L']=el;Z['lowerarm02.L']=le(el,wr,.5);Z['wrist.L']=wr
E_={'root':'spine05','spine05':'spine04','spine04':'spine03','spine03':'spine02','spine02':'spine01','spine01':'neck01','neck01':'neck02','neck02':'neck03','neck03':'head','pelvis.L':'upperleg01.L','upperleg01.L':'upperleg02.L','upperleg02.L':'lowerleg01.L','lowerleg01.L':'lowerleg02.L','lowerleg02.L':'foot.L','clavicle.L':'shoulder01.L','shoulder01.L':'upperarm01.L','upperarm01.L':'upperarm02.L','upperarm02.L':'lowerarm01.L','lowerarm01.L':'lowerarm02.L','lowerarm02.L':'wrist.L'}
def fr(y,z):y=nz(y);z=nz(z-(z@y)*y);return np.stack([np.cross(y,z),y,z],1)
fg={k:h(k) for k in B if 'finger' in k or 'metac' in k}
mcp=lambda i:h('finger%d-1.L'%i)
T={}
def dat(k,a,zr,za,s=(1,1,1),hz=None):# khung MH (trục y a, trục z zr) -> khung Z
    T[k]=(za@np.diag(s)@a.T,h(k),Z[k] if hz is None else hz)
fwd=A([0,0,1.])
cre=nz((h('wrist.L')-h('lowerarm01.L'))-((h('wrist.L')-h('lowerarm01.L'))@nz(h('lowerarm01.L')-h('upperarm01.L')))*nz(h('lowerarm01.L')-h('upperarm01.L')))
rad=nz(mcp(2)-mcp(5));ruz=nz(JZ['ru']*[1,0,0]+[0,0,.0])
hin=np.cross(nz(h('lowerarm01.L')-h('upperarm01.L')),cre);hiz=np.cross(nz(el-sh),fwd)
gw={'spine05':1.0,'spine04':1.0,'spine03':1.0,'spine02':1.04,'spine01':1.06}
for k,e in E_.items():
    a,b=h(k),h(e);za,zb=Z[k],Z[e];L=np.linalg.norm(zb-za)/np.linalg.norm(b-a);g=1.03
    if k in('upperarm01.L','upperarm02.L','clavicle.L','shoulder01.L'):zr,zz=cre,fwd
    elif k in('lowerarm01.L','lowerarm02.L'):
        w=.35 if '01' in k else .85;ax=nz(b-a);azz=nz(zb-za);zr=nz(np.cross(hin,ax)*-1);zr=np.cross(ax,hin)*0+hin;zz=nz(hiz*(1-w)+ruz*w)
        # trục quay: ở khuỷu theo bản lề, ở cổ tay theo xương quay-trụ
        zr=nz(hin*(1-w)+(-rad if (hin@rad)<0 else rad)*w);zz=nz((hiz if (hin@rad)*(hiz@ruz)>=0 or 1 else hiz)*(1-w)+(-ruz if (hin@rad)<0 else ruz)*w)
    else:zr,zz=fwd,fwd
    if k in gw:g=gw[k]
    dat(k,fr(b-a,zr),None,fr(zb-za,zz),(g,L,g))
s=np.linalg.norm(JZ['mc3']-wr)/np.linalg.norm(mcp(3)-h('wrist.L'));print('ban tay scale',s)
dat('wrist.L',fr(mcp(3)-h('wrist.L'),rad),None,fr(JZ['mc3']-wr,ruz),(s,s,s))
body=P[used];hd=np.array([v for v in used]);foot=P[[i for i in used if P[i,1]<.09 and P[i,0]>0]];print('ban chan MH dai',np.ptp(foot[:,2]),'Z got',JZ['heel'],JZ['mt2'])
fmh=fr(h('toe2-1.L')-h('foot.L'),A([0,1.,0]));fz=fr(JZ['mt2']-an,A([0,1.,0]));s=np.linalg.norm(JZ['mt2']-an)/np.linalg.norm(h('toe2-1.L')-h('foot.L'));print('ban chan scale',s)
dat('foot.L',fmh,None,fz,(s,s,s))
top=body[:,1].max();print('dau MH',h('head'),top);s=(1.722-Z['head'][1])/(top-h('head')[1]);print('dau scale',s);T['head']=(np.eye(3)*s,h('head'),Z['head'])
def of(k):
    while k not in T and k.replace('.R','.L') not in T:k=B[k]['p']
    if k in T:return T[k]
    M,a,b=T[k.replace('.R','.L')];X=np.diag([-1,1,1]);return X@M@X,a*[-1,1,1],b*[-1,1,1]
names=[k for k in B if W.get(k)]
WM=np.zeros((len(P),len(names)))
for j,k in enumerate(names):
    for i,w in W[k]:WM[i,j]=w
WM/=np.maximum(WM.sum(1,keepdims=True),1e-9)
AM=np.stack([of(k)[0] for k in names]);AT=np.stack([of(k)[2]-of(k)[0]@of(k)[1] for k in names])
PZ=np.einsum('ij,jkl,il->ik',WM,AM,P)+WM@AT
print('Z pose cao',PZ[used][:,1].min(),PZ[used][:,1].max())
pickle.dump(dict(P=P,PZ=PZ,VT=VT,F=F,G=G,B=B,WM=WM,names=names,AM=AM,AT=AT,Z=Z,used=used),open(D+'k2.pkl','wb'))

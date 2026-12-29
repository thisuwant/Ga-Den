import numpy as np,json,base64
S='/tmp/claude-0/s/121665068013/scratchpad/m3d/';d=np.load(S+'b.npz');names=json.load(open(S+'names.json'));par=json.load(open(S+'par.json'))
P=d['P'];T=d['tri'];dom=np.array(names)[d['dom']];J={k[2:]:d[k] for k in d.files if k.startswith('J_')}
N=np.zeros_like(P);fn=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]])
for i in range(3):np.add.at(N,T[:,i],fn)
N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
def ss(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def bump(a,b,c,e,x):return ss(a,b,x)*(1-ss(c,e,x))
nz=lambda v:v/np.linalg.norm(v)
x=np.abs(P[:,0]);y=P[:,1];z=P[:,2]
A=np.array([[-1,1,1]]);Q=np.where((P[:,0]<0)[:,None],P*A,P);QN=np.where((P[:,0]<0)[:,None],N*A,N)
sh,el,ha,hi,kn,an=[J[k] for k in('upperarm_l','lowerarm_l','hand_l','thigh_l','calf_l','foot_l')]
def limb(a,b):
  u=nz(b-a);r=Q-a;t=r@u/np.linalg.norm(b-a);q=r-np.outer(r@u,u);return t,q/np.maximum(np.linalg.norm(q,axis=1,keepdims=True),1e-9),u
isin=lambda *k:np.isin(dom,[a+s for a in k for s in('','_l','_r')]).astype(float)
arm=isin('upperarm','lowerarm','hand')+np.array([any(s in k for s in('index','middle','ring','pinky','thumb')) for k in dom]);tor=isin('pelvis','spine_01','spine_02','spine_03','clavicle','neck_01');leg=isin('thigh','calf','foot','ball')
t,q,u=limb(sh,el);cr=nz((ha-el)-((ha-el)@u)*u);fz=nz(np.array([0,0,1])-u[2]*u);up=nz(np.array([0,1,0])-u[1]*u)
cz=q@cr;ff=q@fz;uu=q@up
ua=isin('upperarm');cap=np.clip(ua+isin('clavicle')*ss(.12,.17,x),0,1)
# cơ delta: ba bó
dl=cap*(1-ss(.36,.56,t+.10*np.abs(ff)))*ss(-.42,-.12,t)*ss(-.45,-.05,uu)
M={}
M['vaitruoc']=dl*ss(.15,.6,ff);M['vaisau']=dl*ss(.15,.6,-ff);M['vaigiua']=dl*(1-ss(.3,.75,np.abs(ff)))
nd=1-np.clip(dl,0,1)
M['taytruoc']=ua*bump(.28,.42,.88,1.0,t)*ss(0,.35,cz)*nd
M['taysau']=ua*bump(.16,.32,.84,.97,t)*ss(.0,.35,-cz)*nd
ft,fq,fu=limb(el,ha);la=isin('lowerarm');pn=nz(np.cross(fu,J['index_01_l']-J['pinky_01_l']));
if pn@(cr)<0:pn=-pn
fl=fq@pn
M['camtaytrong']=la*bump(-.02,.12,.62,.9,ft)*ss(.0,.35,fl);M['camtayngoai']=la*bump(-.05,.1,.62,.9,ft)*ss(.0,.35,-fl)
fr=ss(.05,.4,QN[:,2]);bk=ss(.0,.35,-QN[:,2]);T1=np.clip(tor+ua*(1-ss(.0,.25,t)),0,1)
bot=1.125+.12*ss(.08,.2,x)
M['nguctren']=T1*fr*bump(1.215,1.25,1.30,1.325,y)*(1-ss(.155,.185,x))*ss(.004,.014,x)
M['nguc']=T1*fr*ss(-.012,.012,y-bot)*(1-ss(1.215,1.25,y))*(1-ss(.165,.195,x))*ss(.004,.014,x)
nc=1-np.clip(M['nguc']+M['nguctren'],0,1)
M['bung']=tor*fr*bump(.86,.90,1.11,1.14,y)*(1-ss(.062,.082,x))*ss(.001,.008,x)*nc
M['lienSuon']=tor*bump(.89,.93,1.06,1.11,y)*ss(.075,.10,x)*ss(-.55,-.2,QN[:,2])*nc
M['xo']=T1*ss(-.25,.2,-QN[:,2]+.5*ss(.10,.15,x))*bump(.95,1.0,1.17,1.225,y+.25*(x-.1)*0)*ss(.035,.07,x+.45*(y-1.0)*0+.03*ss(1.0,.95,y))*(1-ss(.9,1,fr))
M['luunggiua']=T1*bk*bump(1.10,1.16,1.27,1.31,y)*(1-ss(.055,.085,x))
M['chop']=T1*bk*bump(1.155,1.185,1.245,1.275,y)*bump(.07,.095,.15,.175,x)
M['cauvai']=T1*(1-M['nguctren'])*bump(1.285,1.31,1.39,1.43,y)*ss(.5,.05,QN[:,2])*(1-ss(.115,.15,x))
M['lungduoi']=tor*bk*bump(.90,.94,1.08,1.14,y)*(1-ss(.045,.07,x))
gl=np.clip(isin('pelvis','spine_01','thigh'),0,1)
M['mong']=gl*ss(-.1,.3,-QN[:,2]+.25*ss(.12,.17,x))*bump(.735,.785,.89,.935,y)
tt,tq,_=limb(hi,kn);th=isin('thigh','pelvis')*ss(.02,.1,tt);out=tq[:,0]
M['duitruoc']=th*bump(.10,.25,.90,1.0,tt)*ss(-.15,.25,tq[:,2]+.25*out)
M['duisau']=th*bump(.26,.36,.92,1.02,tt)*ss(.1,.45,-tq[:,2])
M['duitrong']=th*bump(.06,.16,.55,.72,tt)*ss(.45,.8,-out)*(1-ss(.5,.8,np.abs(tq[:,2])))
ct,cq,_=limb(kn,an);ca=isin('calf')
M['bapchan']=ca*bump(-.02,.1,.52,.72,ct)*ss(-.1,.3,-cq[:,2])
M['ongquyen']=ca*bump(.06,.15,.7,.9,ct)*ss(.3,.6,cq[:,2])
keys=list(M);W=np.stack([np.clip(M[k],0,1) for k in keys],1);print({k:int((W[:,i]>.5).sum()) for i,k in enumerate(keys)})
o=np.argsort(-W,1)[:,:2];w=np.take_along_axis(W,o,1)
qmin,qmax=P.min(0),P.max(0);qp=np.round((P-qmin)/(qmax-qmin)*65535).astype('<u2')
sw=np.round(d['wv']*255).astype('u1')
b=lambda a:base64.b64encode(a.tobytes()).decode()
out={'n':len(P),'min':qmin.tolist(),'max':qmax.tolist(),'p':b(qp),'t':b(T.astype('<u2')),'si':b(d['o'].astype('u1')),'sw':b(sw),'mi':b(o.astype('u1')),'mw':b(np.round(w*255).astype('u1')),'arm':b(np.round(np.clip(arm,0,1)*255).astype('u1')),'keys':keys,'bones':names,'par':[names.index(par[k]) if par[k] in names else -1 for k in names],'J':{k:[round(float(a),4) for a in v] for k,v in J.items()}}
open(S+'nguoi.js','w').write('window.NGUOI='+json.dumps(out,separators=(',',':'))+';\n');import os;print(os.path.getsize(S+'nguoi.js'))

import json,numpy as np,base64
S='/tmp/claude-0/s/121665068013/scratchpad/m3d/';M=S+'mh/makehuman/data/'
V=[];F=[];g='';G={}
for l in open(M+'3dobjs/base.obj'):
  p=l.split()
  if not p:continue
  if p[0]=='v':V.append([float(a) for a in p[1:4]])
  elif p[0]=='g':g=p[1]
  elif p[0]=='f':
    f=[int(a.split('/')[0])-1 for a in p[1:]]
    G.setdefault(g,set()).update(f)
    if g in('body','helper-l-eye','helper-r-eye'):F.append(f)
V=np.array(V)
def tgt(n,w):
  for l in open(M+'targets/macrodetails/'+n+'.target'):
    p=l.split()
    if len(p)==4 and p[0].isdigit():V[int(p[0])]+=w*np.array([float(a) for a in p[1:]])
tgt('asian-male-young',1);tgt('universal-male-young-maxmuscle-averageweight',.8);tgt('universal-male-young-averagemuscle-averageweight',.2)
V/=10
R=S+'x/anny/data/mpfb2/rigs/standard/'
rig=json.load(open(R+'rig.game_engine.json'));W=json.load(open(R+'weights.game_engine.json'))['weights']
names=[b for b in rig if b!='Root'];J={}
def jp(d):
  if d['strategy']=='CUBE':return V[sorted(G[d['cube_name']])].mean(0)
  return V[d['vertex_indices']].mean(0)
for b in names:J[b]=jp(rig[b]['head'])
J['toe_l']=jp(rig['ball_l']['tail']);J['toe_r']=jp(rig['ball_r']['tail']);J['top']=jp(rig['head']['tail'])
used=sorted({i for f in F for i in f});ix={v:i for i,v in enumerate(used)};P=V[used]
y0=P[:,1].min();P[:,1]-=y0
for k in J:J[k]=J[k]-np.array([0,y0,0])
tri=[]
for f in F:
  a=[ix[i] for i in f];tri.append([a[0],a[1],a[2]])
  if len(a)==4:tri.append([a[0],a[2],a[3]])
n=len(P);wm=np.zeros((n,len(names)))
for bi,b in enumerate(names):
  for i,w in W.get(b,[]):
    if i in ix:wm[ix[i],bi]=w
eye=[ix[i] for k in('helper-l-eye','helper-r-eye') for i in G[k] if i in ix];wm[eye]=0;wm[eye,names.index('head')]=1
o=np.argsort(-wm,1)[:,:4];wv=np.take_along_axis(wm,o,1);wv/=np.maximum(wv.sum(1,keepdims=True),1e-9)
print(n,len(tri),'height',P[:,1].max(),'no weight',(wm.sum(1)==0).sum())
for k in J:
  if not k.endswith('_r') and not any(s in k for s in('index_0','middle_0','ring','pinky_02','pinky_03')):print(k,J[k].round(3))
np.savez(S+'b.npz',P=P,tri=np.array(tri),o=o,wv=wv,dom=o[:,0],**{'J_'+k:v for k,v in J.items()});json.dump(names,open(S+'names.json','w'));json.dump({b:rig[b]['parent'] for b in names},open(S+'par.json','w'))

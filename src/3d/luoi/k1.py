# khớp xương của atlas (Z) và của MakeHuman (MH)
import pickle,numpy as np,json
from scipy.optimize import least_squares
D='./'
d=pickle.load(open(D+'z.pkl','rb'));B=d['xuong']
# đổi trục atlas: x trái, y trước(-) , z lên -> x trái, y lên, z trước
T=lambda v:np.stack([v[:,0],v[:,2],-v[:,1]],1)
V=lambda n:T(B[n]['v'])
def cau(p):
    f=lambda q:np.linalg.norm(p-q[:3],axis=1)-q[3];q=least_squares(f,[*p.mean(0),.022],loss='soft_l1',f_scale=.002).x;return q[:3],q[3]
J={}
f=V('Femur.l');top=f[(f[:,1]>f[:,1].max()-.05)&(f[:,0]<np.percentile(f[f[:,1]>f[:,1].max()-.05][:,0],35))];J['hip'],r=cau(top);print('chom dui r',r)
h=V('Humerus.l');print('humerus',h.min(0),h.max(0));up=h[h[:,1]>h[:,1].max()-.045];med=up[up[:,0]<np.median(up[:,0])+.004];J['shoulder'],r=cau(med);print('chom canh tay r',r)
lo=f[f[:,1]<f[:,1].min()+.035];t=V('Tibia.l');tt=t[t[:,1]>t[:,1].max()-.012];J['knee']=np.array([(lo[:,0].min()+lo[:,0].max())/2,lo[:,1].min()+.022,(lo[:,2].min()+lo[:,2].max())/2]);print('mam chay',tt.mean(0))
ta=V('Talus.l');J['ankle']=np.array([ta[:,0].mean(),ta[:,1].max()-.012,ta[ta[:,1]>ta[:,1].max()-.012][:,2].mean()])
lo=h[h[:,1]<h[:,1].min()+.028];J['elbow']=np.array([(lo[:,0].min()+lo[:,0].max())/2,lo[:,1].min()+.014,(lo[:,2].min()+lo[:,2].max())/2]);J['epi']=lo[lo[:,0].argmax()]-lo[lo[:,0].argmin()]
ra,ul=V('Radius.l'),V('Ulna.l');a=ra[ra[:,1]<ra[:,1].min()+.012].mean(0);b=ul[ul[:,1]<ul[:,1].min()+.012].mean(0);lu=V('Lunate bone.l').mean(0);J['wrist']=(a+lu)/2;J['ru']=a-b
for i,n in enumerate(('First','Second','Third','Fourth','Fifth')):
    m=V(n+' metacarpal bone.l');J['mc%d'%(i+1)]=m[m[:,1]<m[:,1].min()+.006].mean(0)
    m=V(n+' metatarsal bone.l');J['mt%d'%(i+1)]=m[m[:,2]>m[:,2].max()-.008].mean(0)
ca=V('Calcaneus.l');J['heel']=ca[ca[:,2]<ca[:,2].min()+.006].mean(0)
c=V('Clavicle.l');J['clav0']=c[c[:,0]<c[:,0].min()+.008].mean(0);J['clav1']=c[c[:,0]>c[:,0].max()-.008].mean(0)
for n in('C7','T2','T5','T8','T10','T12','L2','L4','L5'):J[n]=V('Vertebra '+n).mean(0)
J['C1']=V('Atlas (C1)').mean(0);J['sac']=V('Sacrum').mean(0);sk=np.concatenate([V('Occipital bone'),V('Frontal bone'),V('Parietal bone.l')]);J['skull_top']=np.array([0,sk[:,1].max(),0]);J['chin']=V('Mandible')[V('Mandible')[:,1].argmin()]
J['manu']=V('Manubrium of sternum').mean(0);J['xiph']=V('Xiphoid process').mean(0);hb=V('Hip bone.l');J['asis_h']=np.array([hb[:,0].max(),hb[:,1].max(),0]);J['pub']=np.array([0,hb[hb[:,0]<.012][:,1].mean(),hb[:,2].max()])
for k,v in J.items():print(k,np.round(v,3))
n=lambda a,b:round(float(np.linalg.norm(J[a]-J[b])),3)
print('Z canh tay',n('shoulder','elbow'),'cang tay',n('elbow','wrist'),'dui',n('hip','knee'),'cang chan',n('knee','ankle'),'vai rong',J['shoulder'][0],'hong',J['hip'][0],'cao',sk[:,1].max())
pickle.dump(J,open(D+'jz.pkl','wb'))
r=json.load(open(D+'../m3d/mh/makehuman/data/rigs/default.mhskel'))
print('spine',[(k,v['head'],v['parent']) for k,v in r['bones'].items() if any(s in k for s in('spine','neck','root','pelvis','head','clav','shoulder','breast'))])

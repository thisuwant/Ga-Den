# mở da nửa trái, xếp lại UV của MakeHuman cho đầy ảnh
import bpy,pickle,numpy as np,time,sys
from PIL import Image,ImageDraw
D='./';t0=time.time()
K2=pickle.load(open(D+'k2.pkl','rb'));k3=pickle.load(open(D+'k3.pkl','rb'));Q=k3['Q'];X=k3['X'];VT=np.array(K2['VT']);cq=np.array([[t for a,t in f] for f in K2['F']]);mi=k3['mi']
L=np.nonzero(X[Q].mean(1)[:,0]>0)[0];ql=Q[L];uv=VT[cq[L]];used,inv=np.unique(ql,return_inverse=True);inv=inv.reshape(ql.shape)
bpy.ops.wm.read_factory_settings(use_empty=True);me=bpy.data.meshes.new('m');me.from_pydata(X[used].tolist(),[],inv.tolist());ob=bpy.data.objects.new('m',me);bpy.context.scene.collection.objects.link(ob);bpy.context.view_layer.objects.active=ob;ob.select_set(True)
lay=me.uv_layers.new(name='uv');lay.data.foreach_set('uv',uv.astype(np.float32).ravel())
def sel():bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.select_all(action='SELECT')
sel();bpy.ops.uv.minimize_stretch(fill_holes=False,blend=0.35,iterations=40) if hasattr(bpy.ops.uv,'minimize_stretch') else 0
sel();bpy.ops.uv.average_islands_scale();bpy.ops.object.mode_set(mode='OBJECT')
# tách thân thành hai mảnh ở ngang hông, thu nhỏ đầu, bàn tay, bàn chân vì không có cơ cần tô
import scipy.sparse as sp;from scipy.sparse.csgraph import connected_components as ccmp
u=np.empty(len(L)*8,np.float32);lay=me.uv_layers[0].data;lay.foreach_get('uv',u);u=u.reshape(-1,4,2);k=np.unique(np.round(u.reshape(-1,2)*1e6).astype(np.int64),axis=0,return_inverse=True)[1].ravel().reshape(-1,4)
M=sp.coo_matrix((np.ones(len(L)*3),(k[:,[0,0,0]].ravel(),k[:,1:].ravel())),(k.max()+1,)*2);nc,lab=ccmp(M,False);lab=lab[k[:,0]];sz=np.bincount(lab);than=lab==sz.argmax() if False else None
cen=X[ql].mean(1);info=[(i,(lab==i).sum(),cen[lab==i].mean(0).round(2)) for i in range(nc)];print(info)
big=max(range(nc),key=lambda i:np.abs(np.ptp(u[lab==i].reshape(-1,2),axis=0)).prod());chan=(lab==big)&(cen[:,1]<.905);u[chan]+=[3,0]
for i in range(nc):
    if i==big:continue
    q=lab==i;f=.80 if cen[q][:,1].mean()>1.45 and np.abs(cen[q][:,0]).mean()<.12 else .42;m=u[q].reshape(-1,2).mean(0);u[q]=(u[q]-m)*f+m
lay.foreach_set('uv',u.ravel());bpy.context.scene.tool_settings.use_uv_select_sync=False
sel();bpy.ops.uv.pack_islands(rotate=True,scale=True,margin_method='ADD',margin=.003,shape_method='CONCAVE');bpy.ops.object.mode_set(mode='OBJECT')
u=np.empty(len(L)*8,np.float32);me.uv_layers[0].data.foreach_get('uv',u);uv=u.reshape(-1,4,2).astype(float);print('xếp',round(time.time()-t0,1),uv.min(),uv.max())
def ar2(a,b,c):return ((b[:,0]-a[:,0])*(c[:,1]-a[:,1])-(b[:,1]-a[:,1])*(c[:,0]-a[:,0]))/2
s1=ar2(uv[:,0],uv[:,1],uv[:,2]);s2=ar2(uv[:,0],uv[:,2],uv[:,3]);P=X[ql];a3=np.linalg.norm(np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]),axis=1)/2+np.linalg.norm(np.cross(P[:,2]-P[:,0],P[:,3]-P[:,0]),axis=1)/2
r=np.sqrt(np.abs(s1+s2)/np.maximum(a3,1e-12));print('phủ',np.abs(s1+s2).sum(),'lật',(s1<0).sum(),(s2<0).sum(),'điểm ảnh/mm ở 2048',np.percentile(r,[1,10,50,90])*2048/1000)
pickle.dump(dict(L=L,uv=uv),open(D+'t1.pkl','wb'))
S=1400;im=Image.new('RGB',(S,S),'white');d=ImageDraw.Draw(im);y=P.mean(1);
for p,c in zip(uv,y):
    g=int(255*np.clip((c[1])/1.75,0,1));d.polygon([(a*S,(1-b)*S) for a,b in p],fill=(g,120,255-g) if c[2]>0 else (g,200,120),outline=(60,60,60))
im.save(D+'uv0.png');print(round(time.time()-t0,1))

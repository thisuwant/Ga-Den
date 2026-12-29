# mở UV: mỗi cơ cắt thành mặt ngoài và mặt trong (theo hướng ra da), rồi trải bằng Blender
import bpy,bmesh,pickle,numpy as np,time,sys,scipy.ndimage as nd,scipy.sparse as sp
from scipy.sparse.csgraph import connected_components as ccmp
D='./';t0=time.time();m=pickle.load(open(D+'m0.pkl','rb'));V,T,I=m['lo'];V=V.copy()
f=np.load(D+'phi.npz');phi=nd.gaussian_filter(f['phi'],3);lo=f['lo'];h=float(f['h']);gr=np.stack(np.gradient(phi,h),0)
sam=lambda x:np.stack([nd.map_coordinates(g,((x-lo)/h-.5).T,order=1,mode='nearest') for g in gr],1)
ar=np.linalg.norm(np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]),axis=1);ok=ar>1e-9;T=T[ok];I=I[ok]
c=V[T].mean(1);N=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]);N/=np.linalg.norm(N,axis=1,keepdims=True);g=sam(c);g/=np.maximum(np.linalg.norm(g,axis=1,keepdims=True),1e-6);s=(N*g).sum(1)
E=np.sort(np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]),1);fi=np.tile(np.arange(len(T)),3);o=np.lexsort((E[:,1],E[:,0]));E=E[o];fi=fi[o];same=(E[1:]==E[:-1]).all(1);a,b=fi[:-1][same],fi[1:][same];n=len(T)
A=sp.coo_matrix((np.ones(len(a)*2),(np.r_[a,b],np.r_[b,a])),(n,n)).tocsr();A.data[:]=1
x=s+.0
for _ in range(14):x=.45*x+.55*(A@x)/np.maximum(np.asarray(A.sum(1)).ravel(),1)
lab=(x>0).astype(int)
for _ in range(6):# gộp mảnh nhỏ
    same=lab[a]==lab[b];Q=sp.coo_matrix((np.ones(same.sum()),(a[same],b[same])),(n,n));k,l=ccmp(Q,False);sz=np.bincount(l);small=sz[l]<40
    if not small.any():break
    nb=(A@np.where(lab==1,1.,-1.));flip=small&(nb*np.where(lab==1,1,-1)<np.asarray(A.sum(1)).ravel()*.99);cs=np.zeros(k,bool);cs[np.unique(l[flip])]=True;lab=np.where(cs[l],1-lab,lab)
same=lab[a]==lab[b];print('manh sau khi cat',ccmp(sp.coo_matrix((np.ones(same.sum()),(a[same],b[same])),(n,n)),False)[0],'mat ngoai',(lab==1).mean())
bpy.ops.wm.read_factory_settings(use_empty=True)
me=bpy.data.meshes.new('m');me.from_pydata(V.tolist(),[],T.tolist());ob=bpy.data.objects.new('m',me);bpy.context.scene.collection.objects.link(ob);bpy.context.view_layer.objects.active=ob;ob.select_set(True)
bm=bmesh.new();bm.from_mesh(me);bm.faces.ensure_lookup_table()
for e in bm.edges:
    q=[p.index for p in e.link_faces];e.seam=len(q)!=2 or lab[q[0]]!=lab[q[1]] or I[q[0]]!=I[q[1]]
bm.to_mesh(me);bm.free();me.uv_layers.new(name='uv')
bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.select_all(action='SELECT');bpy.ops.uv.unwrap(method='ANGLE_BASED',fill_holes=True,margin=0);print('trai',round(time.time()-t0,1))
bpy.ops.object.mode_set(mode='OBJECT')
same=(lab[a]==lab[b])&(I[a]==I[b]);k,l=ccmp(sp.coo_matrix((np.ones(same.sum()),(a[same],b[same])),(n,n)),False)
def do():
    uv=np.empty(len(T)*6,np.float32);me.uv_layers[0].data.foreach_get('uv',uv);uv=uv.reshape(-1,3,2);d1=uv[:,1]-uv[:,0];d2=uv[:,2]-uv[:,0];sa=(d1[:,0]*d2[:,1]-d1[:,1]*d2[:,0])/2;A3=np.linalg.norm(np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]),axis=1)/2;return uv,sa,A3
uv,sa,A3=do();tot=np.bincount(l,np.abs(sa),k);neg=np.bincount(l,np.where(sa<0,-sa,0),k);a3=np.bincount(l,A3,k);r=tot/a3;xau=(np.minimum(neg,tot-neg)/np.maximum(tot,1e-12)>.02)|(r<np.median(r)*.02)|~np.isfinite(r);print('mieng xau',xau.sum(),'tam giac',np.isin(l,np.where(xau)[0]).sum())
me.polygons.foreach_set('select',np.isin(l,np.where(xau)[0]));bpy.context.tool_settings.mesh_select_mode=(False,False,True)
bpy.ops.object.mode_set(mode='EDIT');bpy.ops.uv.smart_project(angle_limit=1.25,island_margin=0,area_weight=.2);bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.select_all(action='SELECT');bpy.ops.uv.average_islands_scale();bpy.ops.object.mode_set(mode='OBJECT')
uv,sa,A3=do();print('lat sau sua',(sa<0).sum())
# mặt trong thu còn 55%
uv=np.where((lab==1)[:,None,None],uv,uv*.55);me.uv_layers[0].data.foreach_set('uv',uv.ravel())
bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.select_all(action='SELECT');bpy.ops.uv.pack_islands(rotate=True,scale=True,margin_method='ADD',margin=.0012,shape_method='CONCAVE');bpy.ops.object.mode_set(mode='OBJECT')
me.uv_layers[0].data.foreach_get('uv',u:=np.empty(len(T)*6,np.float32));uv=u.reshape(-1,3,2);print('xep',round(time.time()-t0,1),uv.min(),uv.max())
d1=uv[:,1]-uv[:,0];d2=uv[:,2]-uv[:,0];sa=(d1[:,0]*d2[:,1]-d1[:,1]*d2[:,0])/2;print('phu kin',np.abs(sa).sum(),'lat',(sa<0).sum())
key=np.c_[T.ravel(),np.round(uv.reshape(-1,2)*65535).astype(int),np.repeat(I,3)];U,inv=np.unique(key,axis=0,return_inverse=True);inv=inv.ravel()
pickle.dump(dict(V=V[U[:,0]],T=inv.reshape(-1,3),UV=U[:,1:3]/65535.,I=U[:,3],ngoai=lab,FI=I),open(D+'m2.pkl','wb'));print('dinh',len(U),'tam giac',len(T))

# lấy thêm cơ căng mạc đùi, rồi rút gọn lưới toàn bộ cơ bằng Blender
import bpy,pickle,numpy as np,time,sys
D='./';sys.path.insert(0,D);from dsco import *;t0=time.time()
d=pickle.load(open(D+'z.pkl','rb'))
if 'Tensor fasciae latae.l' not in d['co']:
    bpy.ops.wm.open_mainfile(filepath=D+'z/Z-Anatomy/Startup.blend',load_ui=False);dg=bpy.context.evaluated_depsgraph_get()
    o=next(o for o in bpy.data.objects if o.type=='MESH' and o.name.lower().startswith('tensor fasc') and o.name.endswith('.l'));print(o.name,[s.material.name for s in o.material_slots if s.material])
    e=o.evaluated_get(dg);m=e.to_mesh();v=np.empty(len(m.vertices)*3,np.float32);m.vertices.foreach_get('co',v);v=v.reshape(-1,3);M=np.array(e.matrix_world);v=v@M[:3,:3].T+M[:3,3];m.calc_loop_triangles();t=np.empty(len(m.loop_triangles)*3,np.int32);m.loop_triangles.foreach_get('vertices',t);mi=np.empty(len(m.loop_triangles),np.int32);m.loop_triangles.foreach_get('material_index',mi)
    d['co']['Tensor fasciae latae.l']=dict(v=v.astype(np.float32),t=t.reshape(-1,3).copy(),mats=[s.material.name if s.material else '' for s in o.material_slots],mi=mi,mod=[]);pickle.dump(d,open(D+'z.pkl','wb'))
bpy.ops.wm.read_factory_settings(use_empty=True);TZ=lambda v:np.stack([v[:,0],v[:,2],-v[:,1]],1)
DAO=[]
def gop(L):
    V=[];T=[];I=[];G=[];n=0
    for i,r in L:
        v=TZ(r['v']).astype(np.float64);t=r['t'];c=v-v.mean(0);vol=np.einsum('ij,ij->i',c[t[:,0]],np.cross(c[t[:,1]],c[t[:,2]])).sum()/6;dao=vol<0;DAO.append(dao);V.append(v);T.append((t[:,::-1] if dao else t)+n);n+=len(r['v']);I.append(np.full(len(r['t']),i));g=np.array(['endon' in m for m in r['mats']]+[False]);G.append(g[np.minimum(r['mi'],len(g)-1)] if len(r['mats']) else np.zeros(len(r['t']),bool))
    return np.concatenate(V),np.concatenate(T),np.concatenate(I),np.concatenate(G)
def rut(V,T,I,dich,ten):
    m=bpy.data.meshes.new(ten);m.from_pydata(V.tolist(),[],T.tolist());m.update();a=m.attributes.new('mid','INT','FACE');a.data.foreach_set('value',I.astype(np.int32));o=bpy.data.objects.new(ten,m);bpy.context.scene.collection.objects.link(o)
    x=o.modifiers.new('w','WELD');x.merge_threshold=1e-5;x=o.modifiers.new('d','DECIMATE');x.ratio=dich/len(T);x.use_collapse_triangulate=True
    dg=bpy.context.evaluated_depsgraph_get();e=o.evaluated_get(dg);q=e.to_mesh();v=np.empty(len(q.vertices)*3,np.float32);q.vertices.foreach_get('co',v);q.calc_loop_triangles();t=np.empty(len(q.loop_triangles)*3,np.int32);q.loop_triangles.foreach_get('vertices',t);pi=np.empty(len(q.loop_triangles),np.int32);q.loop_triangles.foreach_get('polygon_index',pi);i=np.empty(len(q.polygons),np.int32);q.attributes['mid'].data.foreach_get('value',i);return v.reshape(-1,3).astype(np.float64),t.reshape(-1,3).copy(),i[pi]
ids=list(CO);L=[(i,d['co'][n]) for i,k in enumerate(ids) for n in CO[k][1]];hi=gop(L)
LP=[(len(ids)+j,d['co'][n]) for j,n in enumerate(PHU)];hp=gop(LP);LX=[(len(ids)+len(PHU),d['xuong'][n]) for n in XU];hx=gop(LX)
print('dao chieu',sum(DAO),'/',len(DAO));print('cao',len(hi[1]),len(hp[1]),len(hx[1]),round(time.time()-t0,1))
nd=int(sys.argv[1]) if len(sys.argv)>1 else 52000
lo=rut(*hi[:3],nd,'co');print('co',len(lo[0]),len(lo[1]),round(time.time()-t0,1));lp=rut(*hp[:3],2600,'phu');lx=rut(*hx[:3],9000,'xuong');print('phu',len(lp[1]),'xuong',len(lx[1]),round(time.time()-t0,1))
print('it nhat',sorted((int((lo[2]==i).sum()),k) for i,k in enumerate(ids))[:12])
pickle.dump(dict(ids=ids,hi=hi,hp=hp,hx=hx,lo=lo,lp=lp,lx=lx),open(D+'m0.pkl','wb'))

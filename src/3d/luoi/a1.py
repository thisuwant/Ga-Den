# đọc các món đồ trong GLB, gắn vào cơ thể mới theo khung tại chỗ của mặt da gần nhất
import bpy,pickle,numpy as np,sys,os,io
D='./';sys.path.insert(0,D)
def doc(f):
    bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath=f);out=[]
    for o in bpy.data.objects:
        if o.type!='MESH':continue
        m=o.data
        if m.shape_keys:
            v=np.empty(len(m.vertices)*3,np.float32);m.shape_keys.key_blocks[0].data.foreach_get('co',v)
        else:v=np.empty(len(m.vertices)*3,np.float32);m.vertices.foreach_get('co',v)
        M=np.array(o.matrix_world);v=v.reshape(-1,3)@M[:3,:3].T+M[:3,3];v=np.stack([v[:,0],v[:,2],-v[:,1]],1)
        m.calc_loop_triangles();n=len(m.loop_triangles);t=np.empty(n*3,np.int32);m.loop_triangles.foreach_get('vertices',t);l=np.empty(n*3,np.int32);m.loop_triangles.foreach_get('loops',l);uv=np.empty(len(m.loops)*2,np.float32);m.uv_layers[0].data.foreach_get('uv',uv);uv=uv.reshape(-1,2)[l];mi=np.empty(n,np.int32);m.loop_triangles.foreach_get('material_index',mi)
        out.append(dict(name=o.name,v=v,t=t.reshape(-1,3),uv=uv.reshape(-1,3,2),mats=[s.material.name if s.material else '' for s in o.material_slots],mi=mi))
    for i in bpy.data.images:
        if i.size[0]:
            i.filepath_raw=D+'img/'+os.path.basename(f)[:-4]+'_'+i.name.replace(' ','_')+'.png';i.file_format='PNG';i.save();print('anh',i.name,i.size[:])
    return out
os.makedirs(D+'img',exist_ok=True);R={}
for f in('base_body','hair_short02','hair_short04','clothing_shoes','clothing_shorts'):
    R[f]=doc(D+f'as/cc/{f}.glb');print(f,[(r['name'],len(r['v']),len(r['t']),r['mats'],r['v'].min(0).round(3).tolist(),r['v'].max(0).round(3).tolist()) for r in R[f]])
pickle.dump(R,open(D+'a1.pkl','wb'))

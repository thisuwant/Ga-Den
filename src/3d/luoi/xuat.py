import bpy,json,numpy as np,pickle,time
D='./'
bpy.ops.wm.open_mainfile(filepath=D+'z/Z-Anatomy/Startup.blend',load_ui=False)
sc=bpy.context.scene;dg=bpy.context.evaluated_depsgraph_get()
def col(n): return next(c for c in sc.collection.children if c.name.startswith(n))
skip=('fascia','aponeur','bursa','sheath','retinac','septum','vincul','ligament')
def grab(o):
    e=o.evaluated_get(dg);m=e.to_mesh()
    if m is None or len(m.polygons)==0: return None
    v=np.empty(len(m.vertices)*3,np.float32);m.vertices.foreach_get('co',v);v=v.reshape(-1,3)
    M=np.array(e.matrix_world);v=v@M[:3,:3].T+M[:3,3]
    m.calc_loop_triangles();t=np.empty(len(m.loop_triangles)*3,np.int32);m.loop_triangles.foreach_get('vertices',t)
    mats=[s.material.name if s.material else '' for s in o.material_slots]
    mi=np.empty(len(m.loop_triangles),np.int32);m.loop_triangles.foreach_get('material_index',mi)
    e.to_mesh_clear();return dict(v=v.astype(np.float32),t=t.reshape(-1,3),mats=mats,mi=mi,mod=[x.type for x in o.modifiers])
out={'co':{},'da':{},'xuong':{}}
for key,n in(('co','4:'),('da','9:'),('xuong','1:')):
    for o in col(n).all_objects:
        if o.type!='MESH' or o.name.endswith('.r'): continue
        if key!='da' and any(s in o.name.lower() for s in skip) and 'thoracolumbar' not in o.name.lower() and 'calcaneal' not in o.name.lower(): continue
        r=grab(o)
        if r: out[key][o.name]=r
for k in out: print(k,len(out[k]),sum(len(r['t']) for r in out[k].values()))
pickle.dump(out,open(D+'z.pkl','wb'))
from collections import Counter
print(Counter(x for r in out['co'].values() for x in r['mod']).most_common(8));print(Counter(m for r in out['co'].values() for m in r['mats']).most_common(12))
for n in('Acromial part of deltoid muscle.l','Clavicular head of pectoralis major muscle.l','Rectus abdominis muscle.l','Vastus medialis muscle.l','Latissimus dorsi muscle.l'):
    r=out['co'].get(n);print(n,r and (len(r['v']),r['v'].min(0).round(3),r['v'].max(0).round(3),r['mats']))
print([ (k,len(r['v'])) for k,r in out['da'].items() if len(r['v'])>2500][:30])

# chữ và nhãn của app Bài tập trên đồng hồ: màn chọn bài, bốn nút góc, màn thêm bài
R=$(xcrun simctl list runtimes -j | python3 -c "import json,sys;L=[r for r in json.load(sys.stdin)['runtimes'] if r['platform']=='watchOS' and r['isAvailable']];print(L[-1]['runtimeRoot'])"); echo "$R" | sed 's#.*/##'
python3 - "$R" <<'P'
import os,sys,plistlib,re
R=sys.argv[1]
def doc(p):
    try: return plistlib.load(open(p,'rb'))
    except Exception: return {}
def chu(d,goc):
    r={}
    for f in os.listdir(d):
        if f.endswith(('.strings','.stringsdict')): r.update({k:v for k,v in doc(d+'/'+f).items() if isinstance(v,str)})
    return r
for d,_,fs in os.walk(R):
    if d.endswith('/vi.lproj') and re.search(r'SessionTrackerApp|WorkoutUI\.framework|WorkoutCore\.framework',d):
        ten=re.search(r'([A-Za-z]+)\.(axbundle|app|framework)',d).group(0);v=chu(d,'vi');en={}
        for e in('en.lproj','en_GB.lproj','en_AU.lproj','Base.lproj'):
            p=d.replace('vi.lproj',e)
            if os.path.isdir(p): en.update({k:x for k,x in chu(p,e).items() if k not in en})
        for f in fs:
            pass
        for k in sorted(v):
            if 'axbundle' in ten or re.search(r'ADD_|EDIT|REMOVE|DELETE|FILTER|GOAL_PICK|GOALS|CUSTOM|_AX_|^AX_.*(BUTTON|CORNER|GOAL|MEDIA|VIEWS|BUDDY)|WORKOUT_LIST|YOUR_WORKOUT|MEDIA|BUDDY|START|EMPTY|MIRROR|ALL\b',k): print(ten,'|',k[:80].replace('\n',' '),'|',str(en.get(k,''))[:110].replace('\n',' '),'=>',v[k][:150].replace('\n',' '))
for d,_,fs in os.walk(R):
    if re.search(r'SessionTrackerApp|WorkoutUI\.framework',d):
        for f in fs:
            if f.endswith('.loctable'):
                t=doc(d+'/'+f);v=t.get('vi',{});en=t.get('en',{})
                for k,x in v.items():
                    if isinstance(x,str) and re.search(r'ADD_|EDIT|FILTER|GOALS|CUSTOM|AX_|MEDIA|BUDDY|YOUR',k): print('LOC',f,'|',k[:80],'|',str(en.get(k,''))[:110],'=>',x[:150])
P

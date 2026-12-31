# tìm tên các loại số đo sức khỏe mà app Phím tắt dùng, trong bộ iOS giả lập: tên gốc và tên tiếng Việt
import plistlib,sys,os,glob
G=[g for g in glob.glob('/Library/Developer/CoreSimulator/Volumes/iOS_*/Library/Developer/CoreSimulator/Profiles/Runtimes/*.simruntime/Contents/Resources/RuntimeRoot')+glob.glob('/Library/Developer/CoreSimulator/Profiles/Runtimes/iOS*.simruntime/Contents/Resources/RuntimeRoot')]
print('GOC',[g.split('/')[-4] for g in G]);
def doc(p):
    try: return plistlib.load(open(p,'rb'))
    except Exception as e: return None
def di(o,duong=''):
    if isinstance(o,dict):
        for k,v in o.items(): yield from di(v,duong+'/'+str(k))
    elif isinstance(o,list):
        for i,v in enumerate(o): yield from di(v,duong+'/'+str(i))
    elif isinstance(o,str): yield duong,o
for g in sorted(G)[-1:]:
    F=[]
    for n in ('ActionKit','WorkflowKit','ContentKit','WorkflowUI','HealthKit','HealthKitUI','HealthUI','VoiceShortcutsUI','WorkflowEditor','ActionKitUI'):
        for r in ('System/Library/PrivateFrameworks','System/Library/Frameworks'): F+=glob.glob(f'{g}/{r}/{n}.framework/**/*.plist',recursive=True)+glob.glob(f'{g}/{r}/{n}.framework/**/*.loctable',recursive=True)+glob.glob(f'{g}/{r}/{n}.framework/**/*.strings',recursive=True)
    print('SO FILE',len(F))
    KHOA=('Heart Rate','Active Calories','Active Energy','Exercise Time','Oxygen Saturation','Blood Oxygen','Resting Heart Rate','Workouts','Find Health Samples','Is in the last')
    for p in F:
        d=doc(p)
        if not isinstance(d,dict): continue
        t=p.split('RuntimeRoot/')[1]
        if p.endswith('.loctable'):
            en=d.get('en') or {};vi=d.get('vi') or {}
            for k,v in en.items():
                if isinstance(v,str) and (v in KHOA or k in KHOA or 'HeartRate' in k and len(v)<40): print('L',t.split('/')[-1],t.split('/')[3],'|',k,'|',v,'|',vi.get(k))
        else:
            for a,v in di(d):
                if v in KHOA or any(a.endswith('/'+k) for k in KHOA): print('P',t[-70:],a[:120],'|',v[:90])

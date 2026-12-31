R=$(xcrun simctl list runtimes -j | python3 -c "import json,sys;L=[r for r in json.load(sys.stdin)['runtimes'] if r['platform']=='watchOS' and r['isAvailable']];print(L[-1]['runtimeRoot'])")
python3 - "$R" <<'P'
import os,sys,plistlib,re
R=sys.argv[1];seen=set()
def doc(p):
    try: return plistlib.load(open(p,'rb'))
    except Exception: return {}
for d,_,fs in os.walk(R):
    if d.endswith('/vi.lproj') and re.search(r'Workout|Fitness|HealthKit|HealthUI|ActivityUI|FitnessUI',d):
        for f in fs:
            if f.endswith('.strings'):
                for k,x in doc(d+'/'+f).items():
                    if isinstance(x,str) and re.search(r'TENNIS|BADMINTON|PICKLE|TABLE_TENNIS|SOCCER|BASKETBALL|TRADITIONAL_STRENGTH|_OTHER$|OTHER_WORKOUT',k,re.I) and len(x)<60 and (k,x) not in seen: seen.add((k,x));print('TEN',d.split('/')[-2][:28],'|',k[:70],'=>',x)
P

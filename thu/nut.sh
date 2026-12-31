R=$(xcrun simctl list runtimes -j | python3 -c "import json,sys;L=[r for r in json.load(sys.stdin)['runtimes'] if r['platform']=='watchOS' and r['isAvailable']];print(L[-1]['runtimeRoot'])")
A="$R/Applications/SessionTrackerApp.app"; ls "$A" | tr '\n' ' ' | cut -c1-1500; echo
python3 - "$A" "$R" <<'E2'
import os,sys,plistlib,re
A,R=sys.argv[1:3]
def doc(p):
    try: return plistlib.load(open(p,'rb'))
    except Exception: return {}
for goc,ten in((A,'APP'),(R+'/System/Library/PrivateFrameworks/WorkoutUI.framework','UI'),(R+'/System/Library/PrivateFrameworks/WorkoutCore.framework','CORE')):
    for d,_,fs in os.walk(goc):
        if d.endswith('vi.lproj'):
            for f in fs:
                if not f.endswith(('.strings','.stringsdict','.loctable')): continue
                v=doc(d+'/'+f)
                for e in('en.lproj','English.lproj','Base.lproj'):
                    en=doc(d.replace('vi.lproj',e)+'/'+f)
                    if en: break
                for k,x in v.items():
                    if isinstance(x,str) and re.search(r'ADVANCE|NEXT|SKIP|INTERVAL_|_STEP|STEP_|SEGMENT|LAP|CUSTOM|CONFIGUR.*(GOAL|LIST|TITLE)|GOALS?_|TIP|HINT|SWIPE|TAP_',k) and len(x)>1: print(ten,'|',k[:70],'|',str(en.get(k,''))[:150].replace('\n',' '),'=>',x[:170].replace('\n',' '))
E2
strings - "$A/SessionTrackerApp" 2>/dev/null | grep -iE "advance|nextStep|skipStep|nextInterval|doubleTap|markSegment|goToNext" | sort -u | head -60

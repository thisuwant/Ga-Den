# tìm bản dịch tiếng Việt trong toàn bộ iOS và watchOS giả lập
for P in iOS watchOS; do
R=$(xcrun simctl list runtimes -j | python3 -c "import json,sys;L=[r for r in json.load(sys.stdin)['runtimes'] if r['platform']=='$P' and r['isAvailable']];print(L[-1]['runtimeRoot'] if L else '')"); [ -z "$R" ] && { echo "không có $P"; continue; }
echo "== $P $R"; python3 - "$R" "$P" <<'E2'
import os,sys,plistlib,re
R,P=sys.argv[1:];want={'Traditional Strength Training','Workout','Workouts','Shortcut Input','Shortcuts','Health','Fitness','Done','Rename','Show More','Create Shortcut','New Shortcut','Search Actions','Add Action','min','Weight','Get Latest','Copy to Clipboard','Turn On All','Turn All On','Allow','Functional Strength Training','Tennis','Add to Home Screen','More','Share','Open','Continue','Log Workout'};n=0;seen={}
def doc(f):
    try: return plistlib.load(open(f,'rb'))
    except Exception: return None
for d,_,fs in os.walk(R):
    for f in fs:
        p=os.path.join(d,f)
        if d.endswith('vi.lproj') and f.endswith('.strings'):
            v=doc(p); 
            if not v: continue
            e=None
            for l in('en.lproj','Base.lproj','English.lproj','en_AU.lproj','en_GB.lproj'):
                q=os.path.join(d[:-len('vi.lproj')],l,f)
                if os.path.exists(q): e=doc(q) or {}; break
            for k,x in v.items():
                if not isinstance(x,str): continue
                en=(e or {}).get(k,k)
                if en in want or k in want: seen.setdefault(en if en in want else k,{}).setdefault(x,set()).add('/'.join(d.split('/')[-3:-1])[:60])
            if f=='InfoPlist.strings' and re.search(r'Workout|Fitness|Shortcuts|Health\.app|NanoWork',d) and v.get('CFBundleDisplayName'): print('TÊN APP',d.split('/')[-2],'=>',v['CFBundleDisplayName'])
        elif f.endswith('.loctable'):
            v=doc(p); 
            if not v or 'vi' not in v: continue
            e=v.get('en',{})
            for k,x in v['vi'].items():
                if isinstance(x,str) and (e.get(k,k) in want or k in want): seen.setdefault(e.get(k,k) if e.get(k,k) in want else k,{}).setdefault(x,set()).add('/'.join(d.split('/')[-2:])[:60])
            if f=='InfoPlist.loctable' and re.search(r'Workout|Fitness|Shortcuts|Health\.app|NanoWork',d) and v['vi'].get('CFBundleDisplayName'): print('TÊN APP',d.split('/')[-1],'=>',v['vi']['CFBundleDisplayName'])
for k in sorted(seen): print(k,'=>',' | '.join(f'{x} ({", ".join(sorted(s)[:3])})' for x,s in sorted(seen[k].items(),key=lambda a:-len(a[1]))[:4])[:420])
E2
done

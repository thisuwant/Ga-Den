# tìm chữ hướng dẫn chuyển bước trên đồng hồ
for P in watchOS iOS; do
R=$(xcrun simctl list runtimes -j | python3 -c "import json,sys;L=[r for r in json.load(sys.stdin)['runtimes'] if r['platform']=='$P' and r['isAvailable']];print(L[-1]['runtimeRoot'])"); echo "== $P"; ls "$R/Applications" | grep -i "session\|workout\|fitness\|nano.*work" | tr '\n' ' '; echo
python3 - "$R" <<'E2'
import os,sys,plistlib,re
R=sys.argv[1];n=0;seen=set()
for d,_,fs in os.walk(R):
    if 'vi.lproj' in d and re.search('Workout|Fitness|SessionTracker|Seymour|ActivityUI',d):
        for f in fs:
            if f.endswith('.strings'):
                try: v=plistlib.load(open(d+'/'+f,'rb'))
                except Exception: continue
                for k,x in v.items():
                    if isinstance(x,str) and (re.search(r'side.?button|double.?(press|tap|click)|action.?button|manual|SEGMENT|NEXT_STEP|SKIP_|ADVANCE|end.?interval|OPEN_GOAL|DOUBLE_TAP|IMPORT|ADDED|ADD_TO|SAVE_TO|DUPLICATE|ALREADY|REPLACE|UNSUPPORTED|REQUIRES|UPDATE_YOUR',k,re.I) or re.search(r'nút sườn|nút bên|nhấn hai lần|chạm hai lần|nhấn đúp|chạm đúp|bấm hai lần|nút Tác vụ',x,re.I)) and (k,x) not in seen and n<120:
                        seen.add((k,x));n+=1;print('CHU',d.split('/')[-2][:26],'|',k[:80].replace('\n',' '),'=>',x[:260].replace('\n',' '))
E2
done

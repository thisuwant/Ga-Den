# tìm chữ tiếng Việt của các lệnh Phím tắt trong hệ điều hành giả lập, không cần bật máy
R=$(xcrun simctl list runtimes -j | python3 -c "import json,sys;L=[r for r in json.load(sys.stdin)['runtimes'] if r['platform']=='iOS' and r['isAvailable']];print(L[-1]['runtimeRoot'])"); echo "$R"
ls "$R/Applications" | tr '\n' ' '; echo; ls "$R/System/Library/PrivateFrameworks" | grep -i "shortcut\|workflow\|ActionKit" | tr '\n' ' '; echo
find "$R/System/Library/PrivateFrameworks" "$R/Applications" -path "*ActionKit*" \( -name "*.loctable" -o -path "*vi.lproj*" \) 2>/dev/null | head -20
find "$R/System/Library/PrivateFrameworks" "$R/Applications" \( -ipath "*workflow*" -o -ipath "*shortcut*" -o -ipath "*ActionKit*" \) \( -name "*.loctable" -o -name "*.strings" -path "*vi.lproj*" \) 2>/dev/null > /tmp/ds.txt; wc -l /tmp/ds.txt
python3 - <<'P'
import subprocess,json,plistlib,re
want=re.compile(r'^(Log Workout|Log Health Sample|Find Health Samples|Find Health Samples.*|Get Details of Health Sample|Health Sample|Traditional Strength Training|Weight|Duration|Shortcut Input|Copy to Clipboard|Get Clipboard|Calories|Tennis|Start Timer|Add Action|Search Actions|Type|Date|Current Date|Ask Each Time|Log .*workout.*|Add .*)$',re.I)
seen=set()
for f in open('/tmp/ds.txt').read().split('\n'):
    if not f: continue
    try: d=plistlib.load(open(f,'rb'))
    except Exception:
        try: d=plistlib.loads(subprocess.run(['plutil','-convert','xml1','-o','-',f],capture_output=True).stdout)
        except Exception as e: continue
    vi=d.get('vi') if isinstance(d.get('vi'),dict) else (d if 'vi.lproj' in f else None); en=d.get('en') if isinstance(d.get('en'),dict) else {}
    if not vi: continue
    for k,v in vi.items():
        e=en.get(k,k); e=e if isinstance(e,str) else k
        if isinstance(v,str) and (want.match(e) or want.match(k) or re.search(r'health|workout',e,re.I)) and (e,v) not in seen:
            seen.add((e,v)); print(f.split('/')[-1][:28],'|',e[:110].replace('\n',' '),'=>',v[:130].replace('\n',' '))
P

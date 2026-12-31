R=$(xcrun simctl list runtimes -j | python3 -c "import json,sys;L=[r for r in json.load(sys.stdin)['runtimes'] if r['platform']=='iOS' and r['isAvailable']];print(L[-1]['runtimeRoot'])"); echo "$R" | sed 's#.*/##'
python3 - "$R" <<'P'
import os,sys,plistlib,re,json
R=sys.argv[1]
def doc(p):
    try: return plistlib.load(open(p,'rb'))
    except Exception: return {}
VI={};EN={}
for d,_,fs in os.walk(R):
    if 'WorkflowKit' in d or 'WorkflowUI' in d or 'Shortcuts' in d or 'VoiceShortcut' in d or 'ActionKit' in d:
        for f in fs:
            p=d+'/'+f
            if 'vi.lproj' in d and f.endswith('.strings'): VI.update({k:v for k,v in doc(p).items() if isinstance(v,str)})
            if f.endswith('.loctable'):
                t=doc(p);VI.update({k:v for k,v in t.get('vi',{}).items() if isinstance(v,str)})
            if f.endswith('.actions') or f=='WFActions.plist' or 'Actions' in f and f.endswith('.plist'): print('TEP',p.replace(R,'')[:150])
            if f.endswith('.plist') and ('Action' in f):
                D=doc(p)
                for k,v in (D.items() if isinstance(D,dict) else []):
                    if re.search('health',k,re.I) or k in('is.workflow.actions.setclipboard','is.workflow.actions.gettext'): print('ACT',k,json.dumps(v,default=str,ensure_ascii=False)[:3500])
print('VI',len(VI))
for k,v in sorted(VI.items()):
    if re.search(r'health sample|find .*health|fill missing|group by|^minute$|heart rate|active energy|blood oxygen|oxygen sat|start date|is in the last|^is today|copy to clipboard|^text$|add filter|add variable|select variable|shortcut input|allow access|^value$|automation|workout ends|run immediately|when .*workout',k,re.I) and len(k)<90: print('CHU',k[:88],'=>',v[:110])
P

R=$(xcrun simctl list runtimes -j | python3 -c "import json,sys;L=[r for r in json.load(sys.stdin)['runtimes'] if r['platform']=='iOS' and r['isAvailable']];print(L[-1]['runtimeRoot'])")
python3 - "$R" <<'P'
import os,sys,plistlib
R=sys.argv[1]
for d,_,fs in os.walk(R):
    if 'Info.plist' in fs:
        try: i=plistlib.load(open(d+'/Info.plist','rb'))
        except Exception: continue
        for K in('UTExportedTypeDeclarations','UTImportedTypeDeclarations'):
            for t in i.get(K,[]) or []:
                e=str(t.get('UTTypeTagSpecification',{}))+t.get('UTTypeIdentifier','')
                if 'workout' in e.lower(): print('UTI',d.replace(R,'')[:120],K[2:10],t.get('UTTypeIdentifier'),t.get('UTTypeTagSpecification'),t.get('UTTypeConformsTo'))
        for t in i.get('CFBundleDocumentTypes',[]) or []:
            if 'workout' in str(t).lower(): print('MỞ BẰNG',d.replace(R,'')[:120],t)
        a=i.get('NSExtension',{}) or i.get('EXAppExtensionAttributes',{})
        if 'workout' in str(a).lower() and 'QL' in str(a): print('XEM TRƯỚC',d.replace(R,'')[:120],str(a)[:500])
P
grep -rl "WorkoutKit\|workout" "$R/System/Library/Frameworks/WorkoutKit.framework" 2>/dev/null | head -5; ls "$R/System/Library/Frameworks/WorkoutKit.framework" "$R/System/Library/PrivateFrameworks" | grep -i workout
python3 - "$R" <<'P'
import os,sys,plistlib,re
R=sys.argv[1];n=0
for d,_,fs in os.walk(R):
    if 'vi.lproj' in d and re.search('Workout|Fitness',d):
        for f in fs:
            if f.endswith('.strings'):
                try: v=plistlib.load(open(d+'/'+f,'rb'))
                except Exception: continue
                for k,x in v.items():
                    if isinstance(x,str) and re.search(r'add.*watch|add.*workout|open.*workout|import|next|skip|interval',k,re.I) and n<70: n+=1;print('VI',d.split('/')[-2][:30],'|',k[:90],'=>',x[:120])
P

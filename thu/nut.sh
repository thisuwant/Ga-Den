# app Thể dục nhận file và đường dẫn nào
R=$(xcrun simctl list runtimes -j | python3 -c "import json,sys;L=[r for r in json.load(sys.stdin)['runtimes'] if r['platform']=='iOS' and r['isAvailable']];print(L[-1]['runtimeRoot'])"); echo "$R" | sed 's#.*/##'
A="$R/Applications/Fitness.app"; python3 - "$A" <<'P'
import plistlib,sys,json
i=plistlib.load(open(sys.argv[1]+'/Info.plist','rb'))
for k in('CFBundleURLTypes','CFBundleDocumentTypes','LSSupportsOpeningDocumentsInPlace','UISupportsDocumentBrowser','NSUserActivityTypes','UTExportedTypeDeclarations','UTImportedTypeDeclarations'): print(k,json.dumps(i.get(k),default=str)[:1500])
P
for f in "$A/Fitness" "$A"/Frameworks/*/* "$R/System/Library/PrivateFrameworks/FitnessWorkoutPlan.framework/FitnessWorkoutPlan" "$R/System/Library/PrivateFrameworks/WorkoutKitUI.framework/WorkoutKitUI"; do [ -f "$f" ] && strings - "$f" 2>/dev/null | grep -iE "://|\.workout|workoutplan|openURL|incomingFile|universal" | sort -u | head -40 | sed "s#^#$(basename "$f") | #"; done | head -120
for a in "$R"/Applications/*.app; do python3 - "$a" <<'P'
import plistlib,sys,os
try: i=plistlib.load(open(sys.argv[1]+'/Info.plist','rb'))
except Exception: raise SystemExit
u=[s for t in i.get('CFBundleURLTypes') or [] for s in t.get('CFBundleURLSchemes',[])]
if any(x in str(u).lower() for x in('workout','fitness','activity','health')): print('SCHEME',os.path.basename(sys.argv[1]),u)
P
done

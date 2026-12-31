# máy giả lập: nếu chưa tạo được phím tắt bằng tay thì chép thẳng vào kho của app Phím tắt để thử lúc chạy
import sqlite3,sys,glob,plistlib,uuid,time
f=[x for x in glob.glob(sys.argv[1]+'/data/**/Shortcuts.sqlite',recursive=True)];print('kho',f)
if not f: sys.exit()
c=sqlite3.connect(f[0]);c.row_factory=sqlite3.Row
print('bảng',[r[0] for r in c.execute("select name from sqlite_master where type='table'")])
R=[dict(r) for r in c.execute('select * from ZSHORTCUT')]
for r in R: print('có',{k:(v if not isinstance(v,bytes) else len(v)) for k,v in r.items() if v is not None})
for r in c.execute('select * from ZSHORTCUTACTIONS'):
    d=dict(r);print('lệnh',{k:(v if not isinstance(v,bytes) else v[:40]) for k,v in d.items()})
    try: print('  =>',str(plistlib.loads(d['ZDATA']))[:900])
    except Exception as e: print('  =>',e)
if any(r.get('ZNAME')=='Ga Den' and (r.get('ZACTIONCOUNT') or 0)>0 for r in R): print('đã có phím tắt tạo bằng tay');sys.exit()
q=lambda m:{'Value':{'Magnitude':m,'Unit':'min'},'WFSerializationType':'WFQuantityFieldValue'}
A=[{'WFWorkflowActionIdentifier':'is.workflow.actions.health.workout.log','WFWorkflowActionParameters':{'UUID':str(uuid.uuid4()).upper(),'WFWorkoutReadableActivityType':'Traditional Strength Training','WFWorkoutDuration':q({'Value':{'Type':'ExtensionInput'},'WFSerializationType':'WFTextTokenAttachment'})}}]
D=plistlib.dumps(A,fmt=plistlib.FMT_BINARY)
if not R: print('chưa có phím tắt nào để sửa');sys.exit()
pk=R[-1]['Z_PK'];n=c.execute('update ZSHORTCUTACTIONS set ZDATA=? where ZSHORTCUT=?',(D,pk)).rowcount;c.execute('update ZSHORTCUT set ZNAME=?,ZACTIONCOUNT=1 where Z_PK=?',('Ga Den',pk))
for k in('ZHASSHORTCUTINPUTVARIABLES',):
    if k in R[-1]: c.execute(f'update ZSHORTCUT set {k}=1 where Z_PK=?',(pk,))
c.commit();print('đã chép, dòng',n)

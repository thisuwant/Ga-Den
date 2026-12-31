# chép năm lệnh đọc nhịp tim, kcal, ôxy vào phím tắt Ga Den đã tạo bằng tay
import sqlite3,plistlib,uuid,sys
F=sys.argv[1]
U=lambda:str(uuid.uuid4()).upper()
def loc(loai,u,ngay=('1001',1,16)):
    return {'WFWorkflowActionIdentifier':'is.workflow.actions.filter.health.quantity','WFWorkflowActionParameters':{'UUID':u,'WFContentItemFilter':{'Value':{'WFActionParameterFilterPrefix':1,'WFContentPredicateBoundedDate':False,'WFActionParameterFilterTemplates':[{'Property':'Type','Operator':4,'Removable':False,'Bounded':True,'Values':{'Enumeration':{'Value':loai,'WFSerializationType':'WFStringSubstitutableState'}}},{'Property':'Start Date','Operator':1001,'Removable':False,'Bounded':True,'Values':{'Number':'1','Unit':16}}]},'WFSerializationType':'WFContentPredicateTableTemplate'}}}
def bien(u,ten='Health Samples',tt=None):
    d={'OutputUUID':u,'Type':'ActionOutput','OutputName':ten}
    if tt: d['Aggrandizements']=[{'Type':'WFPropertyVariableAggrandizement','PropertyName':tt}]
    return d
def chu(manh,u):
    s='';a={}
    for m in manh:
        if isinstance(m,str): s+=m
        else: a['{%d, 1}'%len(s)]=m;s+='\ufffc'
    return {'WFWorkflowActionIdentifier':'is.workflow.actions.gettext','WFWorkflowActionParameters':{'UUID':u,'WFTextActionText':{'Value':{'string':s,'attachmentsByRange':a},'WFSerializationType':'WFTextTokenString'}}}
def chep(u,ten='Text'): return {'WFWorkflowActionIdentifier':'is.workflow.actions.setclipboard','WFWorkflowActionParameters':{'UUID':U(),'WFInput':{'Value':{'OutputUUID':u,'Type':'ActionOutput','OutputName':ten},'WFSerializationType':'WFTextTokenAttachment'}}}
a,b,o,t=U(),U(),U(),U()
V1=[loc('Heart Rate',a),loc('Active Energy',b),loc('Blood Oxygen',o),chu(['NHIP\n',bien(a,tt='Value'),'\nGIO\n',bien(a,tt='Start Date'),'\nKCAL\n',bien(b,tt='Value'),'\nGIOK\n',bien(b,tt='Start Date'),'\nOXY\n',bien(o,tt='Value'),'\nTHO\n',bien(a)],t),chep(t)]

c=sqlite3.connect(F);TR=[tuple(r) for r in c.execute("select name,sql from sqlite_master where type='trigger'")];print('co',[tuple(r) for r in c.execute('select Z_PK,ZNAME,ZACTIONCOUNT from ZSHORTCUT')],'trigger',len(TR))
if len(sys.argv)<3:
    for n,_ in TR: c.execute(f'drop trigger "{n}"')
    pk=c.execute('select Z_PK from ZSHORTCUT order by Z_PK desc').fetchone()[0];n=c.execute('update ZSHORTCUTACTIONS set ZDATA=? where ZSHORTCUT=?',(plistlib.dumps(V1,fmt=plistlib.FMT_BINARY),pk)).rowcount;c.execute("update ZSHORTCUT set ZACTIONCOUNT=5,ZNAME='Ga Den' where Z_PK=?",(pk,))
    for _,q in TR: c.execute(q)
    c.commit();c.execute('pragma wal_checkpoint(TRUNCATE)');print('da chep',n)

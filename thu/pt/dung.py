# dựng kho của app Phím tắt có sẵn phím tắt cần thử: python3 dung.py <bản> <file ra>
import sqlite3,plistlib,uuid,sys,shutil,os
BAN,RA=sys.argv[1:3];U=lambda:str(uuid.uuid4()).upper();G='is.workflow.actions.'
act=lambda i,p:{'WFWorkflowActionIdentifier':G+i,'WFWorkflowActionParameters':p}
def loc(loai,u,moi=False,gioihan=0):
    p={'UUID':u,'WFContentItemFilter':{'Value':{'WFActionParameterFilterPrefix':1,'WFContentPredicateBoundedDate':False,'WFActionParameterFilterTemplates':[{'Operator':4,'Property':'Type','Removable':False,'Values':{'Enumeration':{'Value':loai,'WFSerializationType':'WFStringSubstitutableState'}}},{'Operator':1001,'Property':'Start Date','Removable':True,'Values':{'Number':'1','Unit':16}}]},'WFSerializationType':'WFContentPredicateTableTemplate'},'WFContentItemSortProperty':'Start Date','WFContentItemSortOrder':'Latest First' if moi else 'Oldest First'}
    if gioihan: p.update({'WFContentItemLimitEnabled':True,'WFContentItemLimitNumber':gioihan})
    return act('filter.health.quantity',p)
def bien(u,tt=None,iso=False,ten='Health Samples'):
    d={'OutputUUID':u,'Type':'ActionOutput','OutputName':ten};A=[]
    if tt: A.append({'Type':'WFPropertyVariableAggrandizement','PropertyName':tt})
    if iso: A.append({'Type':'WFDateFormatVariableAggrandizement','WFDateFormatStyle':'ISO 8601','WFISO8601IncludeTime':True})
    if A: d['Aggrandizements']=A
    return d
def chu(manh,u):
    s='';a={}
    for m in manh:
        if isinstance(m,str): s+=m
        else: a['{%d, 1}'%len(s)]=m;s+='\ufffc'
    return act('gettext',{'UUID':u,'WFTextActionText':{'Value':{'string':s,'attachmentsByRange':a},'WFSerializationType':'WFTextTokenString'}})
chep=lambda u:act('setclipboard',{'UUID':U(),'WFInput':{'Value':{'OutputUUID':u,'Type':'ActionOutput','OutputName':'Text'},'WFSerializationType':'WFTextTokenAttachment'}})
bao=act('notification',{'UUID':U(),'WFNotificationActionTitle':'Gà Đen','WFNotificationActionBody':'Đã lấy số. Quay lại Gà Đen rồi bấm Dán số vừa lấy.','WFNotificationActionSound':False})
a,b,o,t=U(),U(),U(),U()
if BAN=='chinh': V=[loc('Heart Rate',a),loc('Active Calories',b),loc('Oxygen Saturation',o,True,1),chu(['NHIP\n',bien(a,'Value'),'\nGIO\n',bien(a,'Start Date',True),'\nKCAL\n',bien(b,'Value'),'\nGIOK\n',bien(b,'Start Date',True),'\nNGUONK\n',bien(b,'Source'),'\nOXY\n',bien(o,'Value')],t),chep(t),bao]
if BAN=='tay': V=[loc('Heart Rate',a),loc('Active Calories',b),chu(['NHIP\n',bien(a,'Value'),'\nGIO\n',bien(a,'Start Date'),'\nKCAL\n',bien(b,'Value'),'\nGIOK\n',bien(b,'Start Date'),'\nTHO\n',bien(a)],t),chep(t)]
if BAN=='khac': V=[loc('Heart Rate',a),loc('Active Energy',b),loc('Blood Oxygen',o),chu(['NHIP\n',bien(a,'Value'),'\nKCAL\n',bien(b,'Value'),'\nOXY\n',bien(o,'Value')],t),chep(t)]
os.makedirs(os.path.dirname(RA) or '.',exist_ok=True);shutil.copy(os.path.join(os.path.dirname(os.path.abspath(__file__)),'kho/goc.sqlite'),RA)
c=sqlite3.connect(RA);TR=[tuple(r) for r in c.execute("select name,sql from sqlite_master where type='trigger'")]
for n,_ in TR: c.execute(f'drop trigger "{n}"')
c.execute('update ZSHORTCUTACTIONS set ZDATA=? where ZSHORTCUT=1',(plistlib.dumps(V,fmt=plistlib.FMT_BINARY),));c.execute("update ZSHORTCUT set ZACTIONCOUNT=?,ZNAME='Ga Den',ZWORKFLOWSUBTITLE=? where Z_PK=1",(len(V),f'{len(V)} actions'))
for _,q in TR: c.execute(q)
c.commit();c.execute('pragma journal_mode=delete');c.close();print('da dung',BAN,len(V),'lenh ->',os.path.getsize(RA))

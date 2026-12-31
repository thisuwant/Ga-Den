# dựng kho của app Phím tắt có sẵn phím tắt cần thử: python3 dung.py <bản> <file ra>
import sqlite3,plistlib,uuid,sys,shutil,os
BAN,RA=sys.argv[1:3];U=lambda:str(uuid.uuid4()).upper();G='is.workflow.actions.'
act=lambda i,p:{'WFWorkflowActionIdentifier':G+i,'WFWorkflowActionParameters':p}
gan=lambda v:{'Value':v,'WFSerializationType':'WFTextTokenAttachment'}
ra=lambda u,ten:{'OutputUUID':u,'Type':'ActionOutput','OutputName':ten}
VAO={'Type':'ExtensionInput'}
def loc(loai,u,ngay,**them):
    return act('filter.health.quantity',{'UUID':u,'WFContentItemFilter':{'Value':{'WFActionParameterFilterPrefix':1,'WFContentPredicateBoundedDate':False,'WFActionParameterFilterTemplates':[{'Operator':4,'Property':'Type','Removable':False,'Values':{'Enumeration':{'Value':loai,'WFSerializationType':'WFStringSubstitutableState'}}}]+ngay},'WFSerializationType':'WFContentPredicateTableTemplate'},**them})
trong=lambda so,dv,op=1001:{'Operator':op,'Property':'Start Date','Removable':True,'Values':{'Number':so,'Unit':dv}}
def bien(u,tt=None,iso=False,ten='Health Samples'):
    d=ra(u,ten);A=[]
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
chep=lambda u:act('setclipboard',{'UUID':U(),'WFInput':gan(ra(u,'Text'))})
tach=lambda s,x,y,dau:[act('text.split',{'UUID':s,'text':gan(VAO),'WFTextSeparator':'Custom','WFTextCustomSeparator':dau}),act('getitemfromlist',{'UUID':x,'WFInput':gan(ra(s,'Split Text')),'WFItemSpecifier':'First Item'}),act('getitemfromlist',{'UUID':y,'WFInput':gan(ra(s,'Split Text')),'WFItemSpecifier':'Last Item'})]
a,m1,m2,m3,k,o,t,s,x,y,d1,d2=[U() for _ in range(12)]
LON=lambda thu:{'WFContentItemSortProperty':'Value','WFContentItemSortOrder':thu,'WFContentItemLimitEnabled':True,'WFContentItemLimitNumber':1}
def bo(ngay,dau=(),duoi=()):
    return list(dau)+[loc('Heart Rate',a,ngay,WFHKSampleFilteringGroupBy='Day'),loc('Heart Rate',m1,ngay,**LON('Biggest First')),loc('Heart Rate',m2,ngay,**LON('Largest First')),loc('Heart Rate',m3,ngay,**LON('Highest First')),loc('Active Calories',k,ngay,WFHKSampleFilteringGroupBy='Day'),loc('Oxygen Saturation',o,[trong('1',16)],WFContentItemSortProperty='Start Date',WFContentItemSortOrder='Latest First',WFContentItemLimitEnabled=True,WFContentItemLimitNumber=1),chu(['TB\n',bien(a,'Value'),'\nCAO\n',bien(m1,'Value'),'\nCAO2\n',bien(m2,'Value'),'\nCAO3\n',bien(m3,'Value'),'\nKCAL\n',bien(k,'Value'),'\nOXY\n',bien(o,'Value')]+list(duoi),t),chep(t)]
if BAN=='gio3': V=bo([trong('3',32)])
if BAN=='phut': V=bo([trong(gan(ra(x,'Item from List')),64),trong(gan(ra(y,'Item from List')),64,1000)],tach(s,x,y,','),['\nVAO\n',ra(x,'Item from List'),' ',ra(y,'Item from List')])
if BAN=='ngay': V=bo([{'Operator':1003,'Property':'Start Date','Removable':True,'Values':{'Date':gan(ra(d1,'Dates')),'AnotherDate':gan(ra(d2,'Dates')),'Number':7,'Unit':16}}],tach(s,x,y,'|')+[act('detect.date',{'UUID':d1,'WFInput':gan(ra(x,'Item from List'))}),act('detect.date',{'UUID':d2,'WFInput':gan(ra(y,'Item from List'))})],['\nVAO\n',{**ra(d1,'Dates'),'Aggrandizements':[{'Type':'WFDateFormatVariableAggrandizement','WFDateFormatStyle':'ISO 8601','WFISO8601IncludeTime':True}]},' ',{**ra(d2,'Dates'),'Aggrandizements':[{'Type':'WFDateFormatVariableAggrandizement','WFDateFormatStyle':'ISO 8601','WFISO8601IncludeTime':True}]}])
if BAN=='thongke':
    tk=lambda u,v,op:act('statistics',{'UUID':u,'Input':gan(ra(v,'Health Samples')),'WFStatisticsOperation':op});n=[trong('3',32)]
    V=[loc('Heart Rate',a,n),tk(m1,a,'Average'),tk(m2,a,'Maximum'),loc('Active Calories',k,n),tk(m3,k,'Sum'),chu(['TB\n',ra(m1,'Statistics'),'\nCAO\n',ra(m2,'Statistics'),'\nKCAL\n',ra(m3,'Statistics')],t),chep(t)]
os.makedirs(os.path.dirname(RA) or '.',exist_ok=True);shutil.copy(os.path.join(os.path.dirname(os.path.abspath(__file__)),'kho/goc.sqlite'),RA)
c=sqlite3.connect(RA);TR=[tuple(r) for r in c.execute("select name,sql from sqlite_master where type='trigger'")]
for n,_ in TR: c.execute(f'drop trigger "{n}"')
c.execute('update ZSHORTCUTACTIONS set ZDATA=? where ZSHORTCUT=1',(plistlib.dumps(V,fmt=plistlib.FMT_BINARY),));c.execute("update ZSHORTCUT set ZACTIONCOUNT=?,ZHASSHORTCUTINPUTVARIABLES=?,ZNAME='Ga Den',ZWORKFLOWSUBTITLE=? where Z_PK=1",(len(V),int(BAN in('phut','ngay')),f'{len(V)} actions'))
for _,q in TR: c.execute(q)
c.commit();c.execute('pragma journal_mode=delete');c.close();print('da dung',BAN,len(V),'lenh ->',os.path.getsize(RA))

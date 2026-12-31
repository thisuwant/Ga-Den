# tạo phím tắt thử, chưa ký
import plistlib,uuid
def pt(ten,A,vao=('WFStringContentItem',)):
    return {'WFWorkflowClientVersion':'2607.1.3','WFWorkflowMinimumClientVersion':900,'WFWorkflowMinimumClientVersionString':'900','WFWorkflowIcon':{'WFWorkflowIconGlyphNumber':59511,'WFWorkflowIconStartColor':463140863},'WFWorkflowImportQuestions':[],'WFWorkflowInputContentItemClasses':list(vao),'WFWorkflowTypes':[],'WFWorkflowHasShortcutInputVariables':False,'WFWorkflowOutputContentItemClasses':[],'WFWorkflowHasOutputFallback':False,'WFWorkflowActions':A}
A=[{'WFWorkflowActionIdentifier':'is.workflow.actions.gettext','WFWorkflowActionParameters':{'WFTextActionText':'xin chao','UUID':str(uuid.uuid4()).upper()}}]
plistlib.dump(pt('thu',A),open('thu/thu.shortcut','wb'),fmt=plistlib.FMT_BINARY)

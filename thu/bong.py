# so bóng đổ của nhiều bản trong Safari iPhone giả lập: python3 bong.py UD ban1 ban2 ...
import json,time,base64,urllib.request,sys,os
P='http://localhost:5555';os.makedirs('ra',exist_ok=True);S=None
def g(m,p,b=None,cho=90):
    r=urllib.request.Request(P+p,method=m,data=None if b is None else json.dumps(b).encode(),headers={'content-type':'application/json'})
    try: return json.load(urllib.request.urlopen(r,timeout=cho))['value']
    except urllib.error.HTTPError as e: raise RuntimeError(e.read().decode()[:300])
def js(s,*a): return g('POST',f'/session/{S}/execute/sync',{'script':s,'args':list(a)})
def anh(n): open(f'ra/{n}.png','wb').write(base64.b64decode(g('GET',f'/session/{S}/screenshot')))
def cho(s,giay=60):
    t=time.time()
    while time.time()-t<giay:
        try:
            if js('return !!('+s+')'): return round(time.time()-t,1)
        except RuntimeError: pass
        time.sleep(.3)
for lan in range(5):
  try:
    v=g('POST','/session',{'capabilities':{'alwaysMatch':{'platformName':'iOS','browserName':'Safari','safari:useSimulator':True,'safari:deviceUDID':sys.argv[1]}}},300);S=v['sessionId'];break
  except Exception as e: print('thử lại',lan,str(e)[:120],flush=True);time.sleep(15)
print('đạt  GPU',js("const g=document.createElement('canvas').getContext('webgl2');const e=g&&g.getExtension('WEBGL_debug_renderer_info');return g?[g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER),g.getParameter(g.VERSION)]:'không có webgl2'"),flush=True)
may=lambda n:os.system('xcrun simctl io '+sys.argv[1]+' screenshot ra/m-'+n+'.png >/dev/null 2>&1')
U='http://localhost:8000/moi/index.html';di=lambda h:(g('POST',f'/session/{S}/url',{'url':U+h}),g('POST',f'/session/{S}/refresh',{}))
H={'ten':'','gt':'nam','tuoi':30,'cao':170,'nang':65,'mt':'tang','di':1.4,'kn':'cu','g':5,'dur':60,'gio':'s','sport':'tennis','sh':2,'t':['c','c','c','c','c','n','n'],'nghi':['5','6'],'nhau':[],'dau':[],'kieng':[],'benh':False,'cd':'vua','tran':2500}
di('#t5');cho("document.querySelector('.hero .go')");js("localStorage.setItem('gym60-hoso',JSON.stringify(arguments[0]));localStorage.setItem('gym60-ban','4')",H)
di('#t5');cho("document.querySelector('.san canvas')");time.sleep(4);may('nha');js('scrollTo(0,900)');time.sleep(1.2);may('nha-keo');js('scrollTo(0,99999)');time.sleep(1);may('nha-cuoi')
di('#hoso');time.sleep(1.5);js("scrollTo(0,document.querySelector('#nen').getBoundingClientRect().top+scrollY-300)");time.sleep(1.2);may('hoso');js("document.querySelector('.hang')?.click()")
di('#tennis');time.sleep(2);js("document.querySelector('[data-dan=truoc]').click()");s=cho("document.querySelector('#dkhung canvas')");time.sleep(9);may('theo');print('đạt  tập theo hình',s,flush=True)
di('#nay');cho("document.querySelector('.hang')");js("document.querySelector('.hang').click()");time.sleep(1.5);may('thu-vien')
g('DELETE',f'/session/{S}')

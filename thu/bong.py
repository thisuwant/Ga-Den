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
for b in sys.argv[2:]:
    try:
        g('POST',f'/session/{S}/url',{'url':f'http://localhost:8000/{b}/index.html#t5'});cho("document.querySelector('.hero .go')");js("document.querySelector('.hero .go').click();document.querySelector('#sau').click()");s=cho("document.querySelector('#than .co canvas')");time.sleep(6);anh('b-'+b);os.system('xcrun simctl io '+sys.argv[1]+' screenshot ra/m-'+b+'.png >/dev/null 2>&1');print('đạt ',b,'hình sau',s,'kiểu bóng',js('return window.GA3D&&GA3D.bong?GA3D.bong():null'),flush=True)
        if b=='moi':
            g('POST',f'/session/{S}/url',{'url':f'http://localhost:8000/{b}/index.html#t4'});g('POST',f'/session/{S}/refresh',{});cho("document.querySelector('.san canvas')");time.sleep(5);os.system('xcrun simctl io '+sys.argv[1]+' screenshot ra/m-nha.png >/dev/null 2>&1');js('scrollTo(0,99999)');time.sleep(1);os.system('xcrun simctl io '+sys.argv[1]+' screenshot ra/m-nha-cuoi.png >/dev/null 2>&1')
    except Exception as e: print('HỎNG',b,str(e)[:200],flush=True)
g('DELETE',f'/session/{S}')

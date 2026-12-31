# Kiểm app trong Safari thật trên iPhone giả lập (WebDriver). Chạy bằng .github/workflows/safari.yml: python3 kiem-safari.py UDID địa-chỉ
import json,time,base64,urllib.request,subprocess,sys,os
P='http://localhost:5555';U=sys.argv[2];os.makedirs('ra',exist_ok=True);S=None;t0=time.time()
def g(m,p,b=None,cho=60):
    r=urllib.request.Request(P+p,method=m,data=None if b is None else json.dumps(b).encode(),headers={'content-type':'application/json'})
    try: return json.load(urllib.request.urlopen(r,timeout=cho))['value']
    except urllib.error.HTTPError as e: raise RuntimeError(e.read().decode()[:400])
def js(s,*a): return g('POST',f'/session/{S}/execute/sync',{'script':s,'args':list(a)})
def di(u): g('POST',f'/session/{S}/url',{'url':u})
def anh(n): open(f'ra/{n}.png','wb').write(base64.b64decode(g('GET',f'/session/{S}/screenshot')))
def cho(s,giay=40):
    t=time.time()
    while time.time()-t<giay:
        try:
            if js('return !!('+s+')'): return round(time.time()-t,1)
        except RuntimeError: pass
        time.sleep(.25)
    return None
HONG=[]
def ok(n,v,x=''):
    print('đạt ' if v else 'HỎNG',n,x,flush=True)
    if not v: HONG.append(n)
UD=sys.argv[1]
for lan in range(5):
    try:
        v=g('POST','/session',{'capabilities':{'alwaysMatch':{'platformName':'iOS','browserName':'Safari','safari:useSimulator':True,'safari:deviceUDID':UD}}},300);S=v['sessionId'];break
    except Exception as e: print('thử lại',str(e)[:120],flush=True);time.sleep(15)
print('phiên',v['capabilities'].get('browserVersion'),v['capabilities'].get('safari:platformVersion') or '',round(time.time()-t0),'giây',flush=True)
di(U);ok('mở trang',cho("document.querySelector('.hero .go')"),js('return [innerWidth,innerHeight,devicePixelRatio,window.BAN]'));anh('1-nha')
H={'ten':'','gt':'nam','tuoi':30,'cao':170,'nang':65,'mt':'tang','di':1.4,'kn':'cu','g':5,'dur':60,'gio':'s','sport':'tennis','sh':2,'t':['c','c','c','c','c','n','n'],'nghi':['5','6'],'nhau':[],'dau':[],'kieng':[],'benh':False,'cd':'vua','tran':2500}
js("localStorage.setItem('gym60-hoso',JSON.stringify(arguments[0]));localStorage.setItem('gym60-ban','4');const d=n=>{const x=new Date();x.setDate(x.getDate()-n);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};localStorage.setItem('gym60-nhatky',JSON.stringify({flat:[{d:d(14),s:[[40,8]]},{d:d(7),s:[[40,10],[40,10],[40,10]]}]}))",H)
di(U+'#t5');g('POST',f'/session/{S}/refresh',{});cho("document.querySelector('.hero .go')");js("window.LOI=[];addEventListener('error',e=>LOI.push(e.message));addEventListener('unhandledrejection',e=>LOI.push('hứa: '+(e.reason&&e.reason.message||e.reason)))");s=cho("document.querySelector('.san canvas')",60);ok('hình 3D hiện',s is not None,f'{s} giây');time.sleep(4);anh('2-nha-3d')
js("document.querySelector('.hero .go').click()");js("document.querySelector('#sau').click()");s=cho("document.querySelector('#than .co canvas')",40);ok('mở bài đầu',s is not None,f'{s} giây');time.sleep(3);anh('3-lam-nong')
js("document.querySelector('[data-nong=all]').click()");time.sleep(.6);anh('4-set')
r=js("const o=document.querySelector('#ghi').getBoundingClientRect(),c=document.querySelector('.chan').getBoundingClientRect();return[Math.round(o.top),Math.round(c.bottom),innerHeight,document.querySelector('#g0').value,document.querySelector('#g1').value]");ok('thanh ghi nằm gọn trong màn',r[1]<=r[2]+1,r)
js("document.querySelector('[data-nac=\"1,1\"]').click();document.querySelector('[data-xong]').click()");time.sleep(.8);js("document.querySelector('[data-cam=\"1\"]').click()");time.sleep(.5);anh('5-nghi');ok('màn nghỉ',js("return document.querySelector('#nghi').open"),js("return document.querySelector('#tiep').innerText.replace(/\\n+/g,' | ')"))
r=js("const o=Date.now;Date.now=()=>o()+152e3;return 1");time.sleep(1);anh('6-het-gio');js("document.querySelector('#bo').click()");time.sleep(.5)
T=[]
for i in range(4):
    js("window.KH=[];let a=performance.now();const f=t=>{KH.push(t-a);a=t;window.KHID=requestAnimationFrame(f)};window.KHID=requestAnimationFrame(f);document.querySelector('#sau').click()");s=cho("document.querySelector('#than .co canvas')",30);time.sleep(2.5);k=js("cancelAnimationFrame(KHID);return KH");T.append((js("return document.querySelector('#than h2').innerText"),round(max(k)) if k else None,round(sum(k)/len(k)) if k else None))
print('chuyển bài [khung dài nhất, trung bình ms]:',T,flush=True);anh('7-bai-khac')
js("document.querySelector('#dong').click()");time.sleep(.5);js("document.querySelector('.hang').click()");time.sleep(1);anh('8-thu-vien');js("document.querySelector('#tvx').click()")
for h in ('an','nhatky','hoso','tennis'): di(U+'#'+h);time.sleep(1.2);anh('9-'+h)
di(U+'#hoso');time.sleep(8);js("document.querySelector('#banapp').scrollIntoView()");time.sleep(.5);anh('10-ban');ok('mục phiên bản',True,js("return document.querySelector('#banapp').innerText.replace(/\\n+/g,' | ')"))
ok('chạy nền đã bật',js("return !!navigator.serviceWorker.controller"));L=js('return window.LOI||[]');ok('không lỗi trang',not L,L)
g('DELETE',f'/session/{S}')
sys.exit(1 if HONG else 0)

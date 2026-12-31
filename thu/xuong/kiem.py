# Kiểm app trong Safari thật trên iPhone giả lập (WebDriver). Chạy bằng .github/workflows/safari.yml: python3 kiem-safari.py UDID địa-chỉ
import json,time,base64,urllib.request,subprocess,sys,os
_p=print
def print(*a,**k):
    _p(*a,**k);k.pop('flush',None);os.makedirs('ra',exist_ok=True);_p(*a,file=open('ra/kq.txt','a'))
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
H={'ten':'','gt':'nam','tuoi':30,'cao':170,'nang':65,'mt':'tang','di':1.4,'kn':'cu','g':5,'dur':60,'gio':'s','sport':'tennis','sh':2,'t':['c','c','c','c','c','n','n'],'nghi':['5','6'],'nhau':[],'dau':[],'kieng':[],'benh':False,'cd':'vua','tran':2500}
di(U);cho("document.querySelector('nav')");js("localStorage.setItem('gym60-hoso',JSON.stringify(arguments[0]));localStorage.setItem('gym60-ban','4')",H);di(U+'?x=1#nay');cho("document.querySelector('.hero .go')")
js("window.LOI=[];addEventListener('error',e=>LOI.push(e.message));for(const k of['error','warn']){const o=console[k];console[k]=(...a)=>{LOI.push(k+': '+a.map(String).join(' ').slice(0,600));o.apply(console,a)}}")
mo="const n=document.createElement('button');n.dataset.xembai=arguments[0];document.body.append(n);n.click();n.remove()"
js(mo,'wpd');s=cho("document.querySelector('#xem .chu [data-vt]')",60);ok('mở bài 3D',s is not None,f'{s} giây');time.sleep(5);anh('1-dac')
dem="window.KH=0;window.T0=performance.now();const f=()=>{KH++;window.KK=requestAnimationFrame(f)};cancelAnimationFrame(window.KK);f()"
js(dem);time.sleep(3);print('khung/giây thân đặc',js("return Math.round(KH/((performance.now()-T0)/1000))"),flush=True)
def bam(css):
    e=g('POST',f'/session/{S}/element',{'using':'css selector','value':css});e=list(e.values())[0];g('POST',f'/session/{S}/element/{e}/click',{})
js("document.querySelector('#xem [data-xg]').click()");s=cho("document.querySelector('#xem [data-xg]').getAttribute('aria-pressed')==='true'",30);ok('bật xương',s is not None,f'{s} giây');time.sleep(3);anh('2-xuong')
js(dem);time.sleep(3);print('khung/giây xương',js("return Math.round(KH/((performance.now()-T0)/1000))"),flush=True)
r=js("const a=document.querySelector('.m3.co').api,k=document.querySelector('#xem .khung'),S=new Set();for(let i=2;i<18;i++)for(let j=3;j<18;j++){const m=a.chon(k.clientWidth*j/20,k.clientHeight*i/20);if(m)S.add(m[0]+':'+a.vai(m[0],m[1]))}return [...S]");ok('chạm vào cơ ra tên',len(r)>5 and any('chinh' in x for x in r),r)
js("document.querySelector('#xem [data-vt=doi]').click()");time.sleep(1.5);anh('3-doi');js("document.querySelector('#xem [data-vt=doi]').click()")
print('giọng Việt',js("return speechSynthesis.getVoices().filter(v=>/^vi/i.test(v.lang)).map(v=>v.name+' '+v.lang)"),'tổng số giọng',js("return speechSynthesis.getVoices().length"),flush=True)
js("window.SU=[];const o=SpeechSynthesisUtterance;const s=speechSynthesis.speak.bind(speechSynthesis);speechSynthesis.speak=u=>{for(const e of['start','end','error'])u.addEventListener(e,x=>SU.push([e,Math.round(performance.now()),x.error||'',u.text.slice(0,24)]));s(u)}")
bam('#xem .loa');L=[]
for i in range(9): time.sleep(2);L.append(js("return document.querySelector('#xem .phude').textContent.slice(0,40)"))
anh('4-nghe');print('chữ chạy',L,flush=True);print('sự kiện',js('return SU'),flush=True);ok('chữ có chạy',len(set(L))>=2);bam('#xem .loa')
js("document.querySelector('#xx').click()");time.sleep(.6)
for k,n in (('a_bodyweight-squat','5-squat'),('a_cable-rotation','6-xoay'),('a_single-leg-rdl','7-rdl1'),('a_step-up','7b-buc')):
    js(mo,k);cho("document.querySelector('#xem .chu [data-vt]')",40);time.sleep(3.2);anh(n);js("document.querySelector('#xx').click()");time.sleep(.5)
js("const n=document.createElement('button');n.dataset.tv='7';document.body.append(n);n.click();n.remove()");time.sleep(1.2);anh('8-thu-vien');ok('mở thư viện không bật bàn phím',js("return document.activeElement.tagName")!='INPUT',js("return document.activeElement.id"))
L=js('return window.LOI');ok('không lỗi trang',not [x for x in L if 'KHR_parallel' not in x],L[:6])
g('DELETE',f'/session/{S}')
sys.exit(1 if HONG else 0)

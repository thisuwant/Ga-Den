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

dat="const a=document.querySelector('.m3.co').api;a.chay(false);GA3D.gocten.x=arguments[0];a.goc('x');a.da_().u.uVt.value=1;a.keo(arguments[1]);if(arguments[2])a.toighim(arguments[2],arguments[3]);else a.vetam&&0;return 1"
def soi(ten,bai,goc,t,diem=None,z=1,xuong=False):
    js(mo,bai);cho("document.querySelector('#xem .chu [data-vt]')",40);time.sleep(.6)
    if xuong: js("document.querySelector('#xem [data-xg]').click()");time.sleep(2)
    js(dat,goc,t,diem,z);time.sleep(2.6);anh(ten)
    if xuong: js("document.querySelector('#xem [data-xg]').click()");time.sleep(.5)
    js("document.querySelector('#xx').click()");time.sleep(.4)
soi('1-rdl','rdl',[.5,.1],1);soi('2-rdl-mat','rdl',[.4,.05],1,'dau',4.2);soi('3-rdl-hong','rdl',[.45,.08],1,'hong',3.2);soi('4-hip','a_hip-thrust',[1.5,.06],0);soi('5-day-keo','a_band-pull-apart',[.4,.2],1);soi('6-cap','a_cable-chest-press',[1.0,.3],.63);soi('7-dau-ohp','ohp',[.2,.02],.3,'dau',4.2);soi('8-xuong','rdl',[.5,.1],1,None,1,True)
L=js('return window.LOI');ok('không lỗi trang',not [x for x in L if 'KHR_parallel' not in x],L[:6]);print(js("return document.querySelector('#banapp')?.innerText||window.BAN||''"))
g('DELETE',f'/session/{S}')
sys.exit(1 if HONG else 0)

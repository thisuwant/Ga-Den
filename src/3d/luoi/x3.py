# ghi ra tệp js: nguoi.js (người, quần áo) và co.js (cơ, xương, ảnh vân)
import pickle,base64,json,io,sys
from PIL import Image
D='./';A,H=pickle.load(open(D+'x1.pkl','rb'))
def goi(ks,anh,ten,extra):
    b=b'';m={}
    for k in ks:
        a=A[k]
        while len(b)%4:b+=b'\0'
        m[k]=[{'<u2':'u2','u1':'u1','i1':'i1'}.get(a.dtype.str.replace('|','') if a.dtype.itemsize==1 else a.dtype.str),len(b),a.size];b+=a.tobytes()
    o=dict(extra,mang=m,anh={k:'data:image/webp;base64,'+base64.b64encode(v).decode() for k,v in anh.items()},b=base64.b64encode(b).decode());GP='/* Gà Đen: '+('cơ và xương' if ten=='CO3D' else 'da, tóc, giày')+' 3D. Hình khối cơ xương từ Z-Anatomy (z-anatomy.com), dựa trên BodyParts3D (c) The Database Center for Life Science; đã giản lược, gắn khung xương và nướng vân. Giấy phép tệp này: CC BY-SA 4.0. Da từ MakeHuman (CC0); tóc, mắt, giày từ CharacterCreator (CC0). */\n';s=GP+f'window.{ten}='+json.dumps(o,separators=(',',':'),ensure_ascii=False)+';\n';open(D+'w/'+ten.lower().replace('_','')+'.js','w').write(s);print(ten,len(s)//1024,'KB')
def webp(f,s,q=80):
    b=io.BytesIO();Image.open(D+'img/'+f+'.png').resize((s,s),Image.LANCZOS).save(b,'WEBP',quality=q,method=6);return b.getvalue()
AO='ao' in sys.argv # thêm 'ao' để kèm áo thun
nguoi=[k for k in A if not k.startswith(('co_','xg_')) and(AO or not k.startswith('ao_') and k!='da_che')];co=[k for k in A if k.startswith(('co_','xg_'))]
goi(nguoi,{'toc':webp('hair_short02_hair_short02',1024),'mat':webp('base_body_eye',384,88),'may':webp('base_body_eyebrow',384),'mi':webp('base_body_eyelash',256),'giay':webp('clothing_shoes_cloth_shoes_albedo',512)},'NGUOI',{k:H[k] for k in('xuong','cha','J','co','coten','H')})
goi(co,{'nor':open(D+'nor2048_75.webp','rb').read(),'ao':open(D+'ao1024.webp','rb').read()},'CO3D',{})

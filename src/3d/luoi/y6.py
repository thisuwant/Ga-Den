# ghi nguoi.js: lưới tượng, ảnh nướng, giày
import pickle,base64,json
D='./';A,H=pickle.load(open(D+'y5.pkl','rb'));b=b'';m={}
for k,a in A.items():
    if k in('giay_uv','giay_m'):continue
    while len(b)%4:b+=b'\0'
    m[k]=[{'<u2':'u2','|u1':'u1','|i1':'i1'}[a.dtype.str],len(b),a.size];b+=a.tobytes()
anh={k:'data:image/webp;base64,'+base64.b64encode(open(D+k+'.webp','rb').read()).decode() for k in('ban','nx','ny','khe')}
H['xuyen']=['tram','tren_gai','dung_song','nguc_be','duoi_vai','tron_be','nang_vai','vuong_lung','cheo_trong','ngang_bung','xoay_hong','rong_giua','khep_ngan','khep_lon','that_lung_chau','ngua_tay','mong_be','qua_canh_tay'];H['sau']=[k for k in H['xuyen'] if k not in('dung_song','tram','khep_lon')]
o=dict(H,mang=m,anh=anh,b=base64.b64encode(b).decode())
s='/* Gà Đen: tượng giải phẫu 3D. Bản đồ cơ nướng từ Z-Anatomy (z-anatomy.com), dựa trên BodyParts3D (c) The Database Center for Life Science; đã giản lược và chiếu lên mặt da. Giấy phép tệp này: CC BY-SA 4.0. Khối người từ MakeHuman (CC0), đầu dựng lại; giày từ CharacterCreator (CC0). */\n'+'window.NGUOI='+json.dumps(o,separators=(',',':'),ensure_ascii=False)+';\n'
open(D+'w/nguoi.js','w').write(s);print('nguoi.js',len(s)//1024,'KB')

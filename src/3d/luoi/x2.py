import numpy as np,io
from PIL import Image,ImageFilter
D='./';z=np.load(D+'m3.npz');n=z['nor'].astype(np.float32);ao=z['ao'].astype(np.float32);g=z['gan'].astype(np.float32);n=np.nan_to_num(n,nan=0);n[np.abs(n).sum(2)<.1]=[0,0,1];ao=np.nan_to_num(ao,nan=1);g=np.nan_to_num(g)
def luu(a,f,q,**k):
    im=Image.fromarray(np.uint8(np.clip(a,0,1)*255+.5));b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6,**k);open(D+f,'wb').write(b.getvalue());print(f,q,len(b.getvalue())//1024,'KB')
N=n*.5+.5
for s in(2048,1536):
    A=N if s==2048 else np.asarray(Image.fromarray(np.uint8(np.clip(N,0,1)*255)).resize((s,s),Image.LANCZOS))/255.
    for q in(75,88):luu(A,f'nor{s}_{q}.webp',q)
M=np.stack([ao,g,ao*0+.5],2);luu(M,'ao2048.webp',72);luu(np.asarray(Image.fromarray(np.uint8(M.clip(0,1)*255)).resize((1024,1024),Image.LANCZOS))/255.,'ao1024.webp',80)
h=Image.open(D+'img/hair_short02_hair_short02.png');print(h.mode,h.size)
for s in(1024,640):
    b=io.BytesIO();h.resize((s,s),Image.LANCZOS).save(b,'WEBP',quality=80,method=6,alpha_quality=80);print('toc',s,len(b.getvalue())//1024)
for f,s in(('base_body_eye',384),('base_body_eyebrow',384),('base_body_eyelash',256),('clothing_shoes_cloth_shoes_albedo',512)):
    b=io.BytesIO();Image.open(D+f'img/{f}.png').resize((s,s),Image.LANCZOS).save(b,'WEBP',quality=80,method=6);print(f,len(b.getvalue())//1024)

# dựng lưới MakeHuman (nam châu Á, vạm vỡ) với khung xương mặc định 163 xương
import json,numpy as np,pickle
D='./';M=D+'../m3d/mh/makehuman/data/'
def nap(tg,scale=.1):
    Vv=[];VT=[];F=[];g='';G={}
    for l in open(M+'3dobjs/base.obj'):
        p=l.split()
        if not p:continue
        if p[0]=='v':Vv.append([float(a) for a in p[1:4]])
        elif p[0]=='vt':VT.append([float(a) for a in p[1:3]])
        elif p[0]=='g':g=p[1]
        elif p[0]=='f':
            f=[tuple(int(b)-1 for b in a.split('/')[:2]) for a in p[1:]]
            G.setdefault(g,set()).update(a[0] for a in f)
            if g=='body':F.append(f)
    P=np.array(Vv)
    for n,w in tg:
        for l in open(M+'targets/'+n+'.target'):
            q=l.split()
            if len(q)==4 and q[0].isdigit():P[int(q[0])]+=w*np.array([float(a) for a in q[1:]])
    P*=scale
    r=json.load(open(M+'rigs/default.mhskel'));J={k:P[v].mean(0) for k,v in r['joints'].items()}
    B={k:dict(h=J[v['head']],t=J[v['tail']],p=v['parent']) for k,v in r['bones'].items()}
    W=json.load(open(M+'rigs/default_weights.mhw'))['weights']
    return P,np.array(VT),F,G,B,W
TG=[('macrodetails/asian-male-young',1),('macrodetails/universal-male-young-maxmuscle-averageweight',.55),('macrodetails/universal-male-young-averagemuscle-averageweight',.45)]
if __name__=='__main__':
    P,VT,F,G,B,W=nap(TG);y0=P[list({a[0] for f in F for a in f})][:,1].min()
    for k,b in B.items():
        if any(s in k for s in('toe','finger','metac','orb','oculi','lev','ris','temp','tong','special','eye','jaw')) or k.endswith('.R'):continue
        print(k,'<',b['p'],(b['h']-[0,y0,0]).round(3),(b['t']-[0,y0,0]).round(3),len(W.get(k,[])))
    print(len(F),len(VT),sorted(set(len(f) for f in F)),sum(1 for k in B if len(W.get(k,[]))))

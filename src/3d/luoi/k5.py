# tư thế nghỉ mới: tay dang ~45 độ, cẳng tay trung tính. Xuất J0, X0 cho da
from rig import *
k4=pickle.load(open(D+'k4.pkl','rb'));k3=pickle.load(open(D+'k3.pkl','rb'));W0=weights(K2['WM'][k3['used']]);W1=np.asarray(k4['S']@W0)
L={}
for s,sg in(('.L',1),('.R',-1)):
    sh,el,wr=J['upperarm01'+s],J['lowerarm01'+s],J['wrist'+s];u=nz(el-sh)
    ab=rot((0,0,1),sg*32)# dang tay
    L['clavicle'+s]=rot((0,0,1),sg*2);L['shoulder01'+s]=frac(ab,.3);L['upperarm01'+s]=frac(ab,.7)
    f=nz(wr-el);tw=sg*84;L['lowerarm01'+s]=rot(f,tw*.3);L['lowerarm02'+s]=rot(f,tw*.42);L['wrist'+s]=rot(f,tw*.28)
Rw,Jw=fk(L,J);X=skin(k4['X1'],W1,Rw,Jw,J,'lbs',8);Xs=skin(k4['X1s'],W1,Rw,Jw,J,'lbs',8)
pickle.dump(dict(X=X,W0=W0,W1=W1,J0=Jw,Rrest=Rw,Q1=k4['Q1'],L=L),open(D+'k5.pkl','wb'))
print('so trong so >4:',(np.sort(W1,1)[:,:-4].sum(1)>.02).mean());print({b:np.round(Jw[b],3).tolist() for b in('upperarm01.L','lowerarm01.L','wrist.L','upperleg01.L','lowerleg01.L','foot.L','toe.L')})

# chia mịn Catmull-Clark một cấp (lưới tứ giác). Trả về ma trận thưa S và mặt mới, thứ tự: đỉnh, cạnh, mặt
import numpy as np,scipy.sparse as sp
def cc(Q,n):
    m=len(Q);e=np.concatenate([Q[:,[a,(a+1)%4]] for a in range(4)]);es=np.sort(e,1);U,inv=np.unique(es,axis=0,return_inverse=True);inv=inv.ravel();ne=len(U)
    Fm=sp.csr_matrix((np.full(m*4,.25),(np.repeat(np.arange(m),4),Q.ravel())),(m,n))
    cnt=np.bincount(inv,minlength=ne);bd=cnt==1;fi=np.tile(np.arange(m),4)
    EF=sp.csr_matrix((np.ones(len(inv)),(inv,fi)),(ne,m));Em=sp.csr_matrix((np.full(ne*2,.5),(np.repeat(np.arange(ne),2),U.ravel())),(ne,n))
    I=sp.diags((~bd)*.5);Es=I@Em+sp.diags((~bd)*.25)@EF@Fm+sp.diags(bd*1.)@Em
    val=np.zeros(n);np.add.at(val,U.ravel(),1);vf=np.zeros(n);np.add.at(vf,Q.ravel(),1);bv=np.zeros(n,bool);bv[U[bd].ravel()]=True
    VF=sp.csr_matrix((np.ones(m*4),(Q.ravel(),np.repeat(np.arange(m),4))),(n,m));VE=sp.csr_matrix((np.ones(ne*2),(U.ravel(),np.repeat(np.arange(ne),2))),(n,ne))
    k=np.maximum(val,1);Vi=sp.diags(1/k/np.maximum(vf,1))@VF@Fm+sp.diags(2/k/k)@VE@Em+sp.diags((k-3)/k)
    be=sp.diags(bd*1.);Vb=sp.diags(np.full(n,.75))+sp.diags(np.full(n,.25/1))@sp.diags(1/np.maximum(np.asarray((VE@be).sum(1)).ravel(),1))@VE@be@(Em*2-0*Em) if bd.any() else None
    V=sp.diags((~bv)*1.)@Vi
    if bd.any():
        # đỉnh biên: 3/4 chính nó + 1/8 mỗi hàng xóm biên
        a=U[bd];Nb=sp.csr_matrix((np.ones(len(a)*2),(np.r_[a[:,0],a[:,1]],np.r_[a[:,1],a[:,0]])),(n,n));V=V+sp.diags(bv*.75)+sp.diags(bv*.125)@Nb
    S=sp.vstack([V,Es,Fm]).tocsr();ei=inv.reshape(4,m).T
    q=np.concatenate([np.stack([Q[:,a],n+ei[:,a],np.full(m,0)+n+ne+np.arange(m),n+ei[:,(a+3)%4]],1) for a in range(4)])
    return S,q,U

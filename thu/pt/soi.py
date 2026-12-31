# lấy ruột file đã ký ra so với bản gốc: trang ký không được sửa gì
import plistlib,subprocess,sys,os,base64,re
F,G=sys.argv[1:3];b=open(F,'rb').read();assert b[:4]==b'AEA1';n=int.from_bytes(b[8:12],'little');auth=plistlib.loads(b[12:12+n]);c=auth['SigningCertificateChain'];print('chung thu',len(c))
pem=b'-----BEGIN CERTIFICATE-----\n'+base64.encodebytes(c[0])+b'-----END CERTIFICATE-----\n';open('/tmp/c.pem','wb').write(pem);pub=subprocess.run(['openssl','x509','-in','/tmp/c.pem','-pubkey','-noout'],capture_output=True).stdout;open('/tmp/p.pem','wb').write(pub)
print(subprocess.run(['openssl','x509','-in','/tmp/c.pem','-noout','-dates','-issuer'],capture_output=True,text=True).stdout)
os.makedirs('/tmp/ruot',exist_ok=True);r=subprocess.run(['aea','decrypt','-i',F,'-o','/tmp/r.aar','-sign-pub','/tmp/p.pem'],capture_output=True,text=True);print('aea',r.returncode,r.stderr[:300]);r=subprocess.run(['aa','extract','-i','/tmp/r.aar','-d','/tmp/ruot'],capture_output=True,text=True);print('aa',r.returncode,r.stderr[:200],os.listdir('/tmp/ruot'))
w=[f for f in os.listdir('/tmp/ruot') if f.endswith('.wflow')];x=plistlib.load(open('/tmp/ruot/'+w[0],'rb'));g=plistlib.load(open(G,'rb'));print('GIONG CAC LENH:',x['WFWorkflowActions']==g['WFWorkflowActions'],'| khac o:',[k for k in set(x)|set(g) if x.get(k)!=g.get(k)])

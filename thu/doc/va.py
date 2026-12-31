import re
p='thu/doc/web/Ga-Den/index.html';s=open(p,encoding='utf-8').read()
s=s.replace('</head>','''<script>{const bao=(...a)=>{new Image().src='/ketqua?'+encodeURIComponent(a.join(' ~ '))};addEventListener('error',e=>bao('LOI',e.message));const S=window.speechSynthesis,o=S.speak.bind(S);S.speak=u=>{bao('speak',Math.round(performance.now()),u.voice&&u.voice.name,S.getVoices().length,u.text.slice(0,50));for(const e of['start','end','error'])u.addEventListener(e,x=>bao(e,Math.round(performance.now()),x.error||'',u.text.slice(0,24)));o(u)};addEventListener('load',()=>setTimeout(()=>{const n=document.createElement('button');n.dataset.xembai='flat';document.body.append(n);n.click();n.remove()},1500))}</script></head>''',1)
open(p,'w',encoding='utf-8').write(s)

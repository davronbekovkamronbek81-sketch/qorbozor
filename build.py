# python3 build.py: index.html (namuna) va public/index.html (server bilan ishlaydigan doʻkon)
import os,re
r=lambda f:open(f,encoding='utf-8').read()
def page(live):
    js=['const LIVE=%s;'%('true' if live else 'false')]+[r(f) for f in ['data.js','app.js']+(['live.js'] if live else [])+['start.js']]
    h=r('shell.html')
    if live: h=re.sub(r'<p class="note">.*?</p>','<p class="note" id="contact"></p>',h); h=re.sub(r'<meta name="claude:search"[^>]*>','<meta name="description" content="Qorbozor: onlayn doʻkon, punktga bepul yetkazish.">',h)
    return h.replace('/*CSS*/',r('style.css')).replace('/*JS*/','\n'.join(js))
os.makedirs('public',exist_ok=True)
# namuna sahifa ildizda turadi, suratlar esa public/img ichida
open('index.html','w',encoding='utf-8').write(page(False).replace('img/','public/img/')); open('public/index.html','w',encoding='utf-8').write(page(True))

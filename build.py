# python3 build.py: index.html (namuna) va public/index.html (server bilan ishlaydigan doʻkon)
import os,re,glob,json,base64
r=lambda f:open(f,encoding='utf-8').read()
def page(live):
    js=['const LIVE=%s;'%('true' if live else 'false'),'const IMGS=%s;'%('{}' if live else json.dumps({os.path.basename(f)[:-4]:base64.b64encode(open(f,'rb').read()).decode() for f in sorted(glob.glob('public/img/*.jpg'))},indent=0))]+[r(f) for f in ['data.js','app.js']+(['live.js'] if live else [])+['start.js']]
    h=r('shell.html')
    if live: h=re.sub(r'<p class="note">.*?</p>','<p class="note" id="contact"></p>',h); h=re.sub(r'<meta name="claude:search"[^>]*>','<meta name="description" content="Qorbozor: onlayn doʻkon, punktga bepul yetkazish.">',h)
    css=r('style.css')
    if live: css=':root{--manzara:url(img/manzara.jpg)}\n'+css
    return h.replace('/*CSS*/',css).replace('/*JS*/','\n'.join(js))
os.makedirs('public',exist_ok=True)
# namuna sahifa bitta fayl: suratlar ham ichida
open('index.html','w',encoding='utf-8').write(page(False)); open('public/index.html','w',encoding='utf-8').write(page(True))

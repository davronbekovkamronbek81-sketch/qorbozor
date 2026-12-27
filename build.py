# python3 build.py: index.html (sinov sayti, bitta fayl), mini/index.html (oʻsha sinov, suratlar alohida, GitHub Pages va Telegram uchun)
# va public/index.html (server bilan ishlaydigan doʻkon)
import re,os,glob,json,base64
r=lambda f:open(f,encoding='utf-8').read()
core=re.sub(r'^export ','',r('server/core.js'),flags=re.M)
def page(demo,mini=False):
    if demo:
        imgs={} if mini else {os.path.basename(f)[:-5]:base64.b64encode(open(f,'rb').read()).decode() for f in sorted(glob.glob('public/img/*.webp'))}
        js=['const DEMO=true,PICS="%s",IMGS=%s;'%('../public/' if mini else '',json.dumps(imgs,indent=0)),r('data.js'),core]
    else:
        js=['const DEMO=false,PICS="",IMGS={};',re.search(r'const CREDITS=.*?;\nconst CITY=.*?;\n',r('data.js'),re.S)[0],*[re.search(r'^const %s=.*;$'%k,core,re.M)[0] for k in('SLOTS','STATUS','REASONS')]]
    js+=[r('client/%s.js'%f) for f in ['ui','shop','account','admin','tg']+(['demo'] if demo else [])+['snow','fx','music','intro','start']]
    h=r('shell.html')
    if mini:
        h=h.replace('<!--KUT-->','<div class="wrap page"><h1>PRO MARKET</h1><p>Yuklanmoqda…</p></div>').replace('<!--LIB-->','<script src="../vendor/sql-asm.js"></script>')
    if demo:
        h=h.replace('<!--DEMO-->','<div id="demo"></div>').replace('<!--NOTE-->','Sinov sayti: mahsulotlar, narxlar, baholar va savdo oʻylab topilgan. Yozganlaringiz faqat shu brauzerda saqlanadi. ').replace('<!--KUT-->','<div class="wrap kut"><div class="white"><h1>Sayt toʻliq ochilmadi</h1><p>Bu oyna katta faylning faqat boshini koʻrsatyapti, shuning uchun mahsulotlar chiqmadi. Sayt havolasini oching yoki index.html faylini yuklab olib, brauzerda oching.</p></div></div>').replace('<!--LIB-->','<script>'+r('vendor/sql-asm.js').replace('</script','<\\/script')+'</script>')
    else:
        h=re.sub(r'<meta name="claude:search"[^>]*>','<meta name="description" content="PRO MARKET: onlayn doʻkon, punktga bepul yetkazish."><link rel="manifest" href="/manifest.webmanifest"><link rel="icon" href="/icon.svg">',h)
        h=h.replace('<!--KUT-->','').replace('<!--DEMO-->','').replace('<!--NOTE-->','').replace('<!--LIB-->','')
    return h.replace('/*CSS*/',r('style.css')).replace('/*JS*/','\n'.join(js))
open('index.html','w',encoding='utf-8').write(page(True)); os.makedirs('mini',exist_ok=True); open('mini/index.html','w',encoding='utf-8').write(page(True,True)); open('public/index.html','w',encoding='utf-8').write(page(False))

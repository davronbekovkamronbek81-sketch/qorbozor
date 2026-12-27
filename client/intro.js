
/* ---- kirish: 8 ta sahna. 1-si (ProSkill logotipi) shell.html ichida, qolganlari doʻkon yuklangach shu yerda yasaladi ---- */
const kir=$('#kirish');let tayyor=false,kirT=0,jim=null,eshik=null; // jim: musiqani toʻxtatadi, eshik: “Musiqa bilan boshlash” kutilayotgan payt
const boshla=()=>{document.body.classList.remove('intro');clearTimeout(kirT);fxDraw(true)};
function ochil(){if(!document.body.classList.contains('intro'))return;jim?.();jim=null;boshla();kir.classList.add('och');setTimeout(()=>kir.remove(),700)}
kir.addEventListener('click',e=>{if(!tayyor||e.target.closest('.ovz'))return;if(eshik&&!e.target.closest('.otk'))eshik();else ochil()});
document.addEventListener('keydown',e=>{if(tayyor&&e.key!='Tab'&&!e.target.closest?.('#kirish button'))ochil()});document.addEventListener('visibilitychange',()=>{if(document.hidden){jim?.();jim=null}});
const SAHNA=[
// 2: logotip ichidan qor boʻroniga uchib kirish
[()=>'<canvas></canvas>',e=>{$('.s0',kir).classList.add('ichiga');const c=$('canvas',e),g=c.getContext('2d'),w=c.width=innerWidth,h=c.height=innerHeight,P=Array.from({length:170},(_,i)=>({a:Math.random()*6.3,r:.15+Math.random(),z:Math.random(),s:i%3?DOT:STAR}));let t0=performance.now();(function f(t){if(!e.isConnected||e.dataset.tugadi)return;const dt=Math.min(.05,Math.max(0,(t-t0)/1e3));t0=t;g.clearRect(0,0,w,h);for(const p of P){p.z-=dt*1.15;if(p.z<=.03)p.z=1;const k=.16/p.z,x=w/2+Math.cos(p.a)*p.r*w*k*1.6,y=h/2+Math.sin(p.a)*p.r*h*k*1.6,s=Math.min(90,7*k*4);g.globalAlpha=Math.min(1,(1-p.z)*1.8);g.drawImage(p.s,x-s/2,y-s/2,s,s)}requestAnimationFrame(f)})(t0)}],
// 3: harflar aylanib ochiladi
[()=>`<div class="harf">${[...'PRO MARKET'].map((c,i)=>c==' '?'<b></b>':`<i data-l="${c}" style="--i:${i}"></i>`).join('')}</div><p>Qish bozori</p>`],
// 4: mahsulotlar savatga tushadi
[l=>`<div class="sav">${l.slice(0,6).map((p,i)=>`<span style="--i:${i};--x:${[-150,120,-60,170,-110,50][i]}px;--r:${[-30,25,14,-18,32,-12][i]}deg">${img(p.imgs[0])}</span>`).join('')}${$('.logo svg').outerHTML}</div><p>Hammasi bitta savatda</p>`],
// 5: mahsulotlar davra boʻylab aylanadi
[l=>`<div class="dav"><div>${l.map((p,i)=>`<span style="--i:${i};--n:${l.length}">${img(p.imgs[0])}</span>`).join('')}</div></div><p>${all().length} ta mahsulot</p>`],
// 6: eng katta chegirma sanab chiqadi
[()=>{const m=Math.max(0,...all().map(off));return`<div class="nurlar"></div><div class="foiz">${m?`<b data-m="${m}">−0%</b>`:'<b>Aksiya</b>'}</div><p>${m?'Kun aksiyalarida chegirma':'Yangi takliflar'}</p>`},e=>{const b=$('[data-m]',e);if(!b)return;const t0=performance.now();(function f(){const k=Math.min(1,(performance.now()-t0)/750);b.textContent=`−${Math.round(b.dataset.m*(1-(1-k)**3))}%`;if(k<1)requestAnimationFrame(f)})()}],
// 7: yuk mashinasi qorli yoʻldan oʻtadi
[()=>`<div class="yol">${[8,24,41,60,78,94].map((x,i)=>`<svg class="ar" style="left:${x}%;--k:${[1,.7,1.15,.8,1.05,.75][i]}" viewBox="0 0 60 90"><path d="M30 0 52 34H42L58 62H2L18 34H8Z" fill="#2c6a5b"/><path d="M30 0 41 17Q30 24 19 17ZM12 45Q30 52 48 45L58 62Q30 70 2 62Z" fill="#fff"/><path d="M26 64h8v18h-8z" fill="#6b4a36"/></svg>`).join('')}<div class="mash"><svg viewBox="0 0 260 130"><rect x="4" y="10" width="164" height="92" rx="10" fill="#c81e3c"/><path d="M4 22Q4 8 18 6q38-9 72-1 40-7 66 2 14 3 12 17-12 8-26 1-14 9-32 1-18 8-36 0-18 9-34 1-22 7-36-5z" fill="#fff"/><path d="M174 38h42q8 0 12 8l22 30q4 5 4 12v14h-80z" fill="#0f3349"/><path d="M190 48h24q4 0 6 4l13 20h-43z" fill="#8fe9f5"/><g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M58 60h54M85 38v44M66 44l38 32M104 44L66 76"/></g><g class="gil"><circle cx="52" cy="106" r="20" fill="#11293a"/><path d="M52 94v24M40 106h24" stroke="#fff" stroke-width="5"/></g><g class="gil"><circle cx="206" cy="106" r="20" fill="#11293a"/><path d="M206 94v24M194 106h24" stroke="#fff" stroke-width="5"/></g></svg></div></div><p>Punktga yetkazish bepul</p>`],
// 8: parda yopilib ochiladi, mushaklar otiladi
[()=>'<div class="par"></div><div class="par o"></div><h2>Xush kelibsiz!</h2>',()=>{const w=innerWidth,h=innerHeight,r=Math.min(w*.3,230);[[.5,.3,450],[.22,.38,650],[.78,.36,820],[.5,.68,1000]].forEach(([x,y,t],i)=>setTimeout(()=>{if(kir.isConnected&&!kir.classList.contains('och'))spray(w*x,h*y,i?18:26,r)},t))}]];
// toʻliq kirish faqat bosh sahifada; mahsulot havolasi, toʻlovdan qaytish va animatsiyasi oʻchiq qurilmada faqat logotip chiqadi
// doʻkonning oʻz sahifasidan qayta yuklanib oʻtilganda kirish takrorlanmaydi
function kirEnd(){if(document.referrer.startsWith(location.origin+'/'))return ochil();const BIR=TAKT*2000,kut=Math.max(0,(calm?1200:BIR)-performance.now());if(calm||!main.querySelector('.hero')||!all().length){kirT=setTimeout(ochil,kut);return}
kir.style.animation='none';const l=[],c=new Set;for(const p of all())if(p.imgs[0]&&!c.has(p.cat)){c.add(p.cat);l.push(p)}for(const p of all())if(l.length<8&&p.imgs[0]&&!l.includes(p))l.push(p);l.length=Math.min(8,l.length);l.forEach(p=>new Image().src=src(p.imgs[0]));
const el=(t,c,h)=>{const e=document.createElement(t);e.className=c;e.innerHTML=h;return e},b=el('button','otk','Oʻtkazib yuborish'),n=el('div','nuq','<i class="on"></i>'+'<i></i>'.repeat(7)),v=el('button','ovz','<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6L8 10z"/><path class="bor" d="M16.500 9q2 3 0 6M19 6.500q4 5.500 0 11"/><path class="yoq" d="M17 10l4 4M21 10l-4 4"/></svg>');kir.append(n,v,b);let k=0,eski=null,A=null,t1=0;
const belgi=()=>{v.setAttribute('aria-pressed',!!jim);v.setAttribute('aria-label',jim?'Musiqani oʻchirish':'Musiqani yoqish')},chal=()=>{try{jim=musiqa(A,Math.max(0,(performance.now()-t1)/1e3))}catch(e){console.error(e)}belgi()};belgi();
const keyin=()=>{if(!document.body.classList.contains('intro'))return;if(k==SAHNA.length){boshla();const a=A;jim=null;setTimeout(()=>a?.close().catch(()=>{}),4500);kir.classList.add('parda');[...kir.children].forEach(x=>x!=eski&&x.remove());setTimeout(()=>kir.remove(),850);return}
const[h,f]=SAHNA[k++],e=el('div','sh sh'+(k+1),h(l));e.setAttribute('aria-hidden','true');n.before(e);n.children[k].className='on';f?.(e);const o=eski;eski=e;if(o)setTimeout(()=>{o.dataset.tugadi=1;o.remove()},480);
kirT=setTimeout(keyin,t1+BIR+TAKT*1e3*k-performance.now())}; // vaqt kuy boshidan sanaladi, shuning uchun sahna va musiqa ajralib qolmaydi
const yur=(ms,ovoz)=>{t1=performance.now()+ms-BIR;if(ovoz)chal();kirT=setTimeout(keyin,ms)};
const yoq=async()=>{A??=new(window.AudioContext||window.webkitAudioContext);if(A.state!='running')await Promise.race([A.resume(),new Promise(r=>setTimeout(r,350))]);return A.state=='running'};
v.onclick=async()=>{if(eshik)return eshik();if(jim){jim();jim=A=null;S.ovoz=false;save();belgi()}else if(await yoq().catch(()=>false)){S.ovoz=true;save();if(document.body.classList.contains('intro'))chal()}};
// brauzer ovozga ruxsat bersa, musiqa oʻzi boshlanadi; bermasa, 7 soniya bosishni kutadi, keyin ovozsiz davom etadi
if(S.ovoz===false)return yur(kut);yoq().catch(()=>null).then(ok=>{if(!document.body.classList.contains('intro'))return;if(ok)return yur(Math.max(600,BIR-performance.now()),true);if(ok===null)return yur(kut);
const g=el('button','bosh','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>Musiqa bilan boshlash');kir.append(g);kir.classList.add('kutish');const yop=()=>{eshik=null;g.remove();kir.classList.remove('kutish')};kirT=setTimeout(()=>{yop();yur(300)},7000);
eshik=()=>{clearTimeout(kirT);yop();const s=$('.s0',kir);s.replaceWith(s.cloneNode(true));yoq().catch(()=>false).then(ok=>yur(BIR,ok))}})}

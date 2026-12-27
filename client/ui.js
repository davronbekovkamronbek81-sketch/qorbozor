/* ---- umumiy boʻlaklar: rasm, pul, kartochka, soʻrov ---- */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const $=(q,e=document)=>e.querySelector(q),main=$('main');
// sinov saytida suratlar faylning oʻzida (IMGS), serverda esa public/img papkasida
const SRC={};const src=u=>{const n=/^img\/([\w-]+)\.webp$/.exec(u)?.[1];if(!n||!IMGS[n])return u?(n?PICS:'')+u:'';if(!SRC[n]){const b=atob(IMGS[n]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);SRC[n]=URL.createObjectURL(new Blob([a],{type:'image/webp'}))}return SRC[n]};
document.documentElement.style.setProperty('--manzara',`url("${src('img/manzara.webp')}")`);
const NOPIC='<svg viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" fill="#e7edf0"/><path d="M60 72h20l8-12h24l8 12h20v62H60z" fill="none" stroke="#526b7a" stroke-width="6" stroke-linejoin="round"/><circle cx="100" cy="102" r="17" fill="none" stroke="#526b7a" stroke-width="6"/></svg>';
const img=(u,x='')=>u?`<img src="${esc(src(u))}" alt="" width="640" height="640" loading="${DEMO&&!PICS?'eager':'lazy'}" ${x}>`:NOPIC,pic=p=>img(p.imgs[0]);

// S: shu qurilmada saqlanadigan holat; bazadagi maʼlumotlar D ichida
const KEY=DEMO?'qorbozor-sinov':'qorbozor',S={cart:[],fav:[],cmp:[],seen:[],hist:[],city:'Toshkent',point:0,promo:null,cyr:false,snow:null,ovoz:null};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
let D={me:null,products:[],cats:[],points:[],banners:[],shops:[],follow:[],watch:[],online:{},set:{plans:{}}},ME=null;
let syT,syL='';const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}if(ME){clearTimeout(syT);syT=setTimeout(()=>{const s={cart:S.cart,fav:S.fav,cmp:S.cmp},j=JSON.stringify(s);if(j!=syL&&ME){syL=j;api('state',s).catch(()=>syL='')}},900)}};
const http=async(p,b)=>{let r;try{r=await fetch('/api/'+p,b?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}:{})}catch{throw Error('Internet aloqasi yoʻq. Qayta urining.')}const j=await r.json().catch(()=>({error:'Server javob bermadi. Qayta urining.'}));if(!r.ok)throw Object.assign(Error(j.error),{code:r.status});return j};
const api=async(p,b)=>{try{return await(DEMO?local(p,b):http(p,b))}catch(e){if(e.code==401&&ME&&p!='login'){setMe(null);draw()}throw e}};
// use: sahifa kerakli maʼlumotni soʻraydi, kelgach sahifa qayta chiziladi
const Q={};function use(p){const c=Q[p]??={};if(!c.ok&&!c.busy){c.busy=true;api(p).then(d=>{const j=JSON.stringify(d),n=j!=c.j||!!c.err;c.d=d;c.j=j;c.err='';return n},e=>{c.err=e.message;return true}).then(n=>{c.ok=true;c.busy=false;if(n)draw()})}return c.d}
const stale=()=>{for(const k in Q)Q[k].ok=false},waiting=p=>`<p role="status">${Q[p]?.err&&Q[p].ok?esc(Q[p].err):'Yuklanmoqda…'}</p>`;
let busy=false;const task=async(f,errId)=>{if(busy)return;busy=true;try{await f()}catch(e){errId&&$('#'+errId)?fail(errId,e.message):toast(e.message)}finally{busy=false}};
// amal: soʻrov yuboradi, doʻkon maʼlumotini yangilaydi, xabar chiqaradi
const act=(p,b,msg,errId,clear)=>task(async()=>{const r=await api(p,b);if(clear)clean(clear);await load();stale();draw();if(msg)toast(typeof msg=='function'?msg(r):msg)},errId);
async function load(){setBoot(await api('boot'))}
function setBoot(b){D=b;setMe(b.me);const ids=new Map(D.products.map(p=>[p.id,p]));get=i=>ids.get(+i);S.cart=S.cart.filter(x=>get(x.i)?.vars.some(v=>v.id==x.v));for(const k of['fav','cmp','seen'])S[k]=S[k].filter(i=>get(i));buildMenu();$('#contact').textContent=D.set.contact||'';$('#contact').hidden=!D.set.contact}
function setMe(m){const fresh=m&&ME?.id!=m.id;ME=m;if(!fresh)return;S.city=m.city;for(const x of m.state.cart||[])if(!S.cart.some(y=>y.v==x.v))S.cart.push(x);for(const k of['fav','cmp'])S[k]=[...new Set([...S[k],...(m.state[k]||[])])];S.cmp=S.cmp.slice(0,4)}

let get=()=>null;const all=()=>D.products,CAT=i=>D.cats.find(c=>c.id==i),isDeal=p=>p.deal&&p.until>Date.now();
const price=p=>isDeal(p)?p.deal:p.price,was=p=>isDeal(p)?Math.max(p.old,p.price):p.old,off=p=>was(p)>price(p)?Math.round((1-price(p)/was(p))*100):0;
const num=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'\u00a0'),som=n=>num(n)+'\u00a0soʻm';
const monthly=(n,m)=>Math.ceil(n*(1+(D.set.plans[m]||0)/100)/m/100)*100,longest=()=>Math.max(...Object.keys(D.set.plans).map(Number));
const OY=['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentabr','oktabr','noyabr','dekabr'];
const day=(t,k=0)=>{const d=new Date(t);d.setDate(d.getDate()+k);return d.getDate()+'-'+OY[d.getMonth()]},z2=x=>String(x).padStart(2,'0'),at=t=>{const d=new Date(t);return day(t)+', '+z2(d.getHours())+':'+z2(d.getMinutes())},iso=t=>{const d=new Date(t);return`${d.getFullYear()}-${z2(d.getMonth()+1)}-${z2(d.getDate())}`};
const IC={heart:'<path d="M12 20S4 15 4 9.200A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.200C20 15 12 20 12 20z"/>',cart:'<path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21q1-7 8-7t8 7"/>',search:'<circle cx="11" cy="11" r="6"/><path d="M16 16l5 5"/>',menu:'<path d="M4 6h16M4 12h16M4 18h10"/>',scale:'<path d="M5 20V10M12 20V4M19 20v-7"/>',pin:'<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>',snow:'<path d="M12 3v18M4 7.500l16 9M20 7.500l-16 9M9.500 4.500L12 7l2.500-2.500M9.500 19.500L12 17l2.500 2.500"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',left:'<path d="M15 5l-7 7 7 7"/>',right:'<path d="M9 5l7 7-7 7"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',trash:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',home:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',truck:'<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',back:'<path d="M9 6L4 11l5 5M4 11h11a5 5 0 0 1 0 10h-3"/>',link:'<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',img:'<path d="M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 5"/><circle cx="15" cy="9" r="1.500"/>',bell:'<path d="M6 17V11a6 6 0 0 1 12 0v6l2 1H4zM10 21h4"/>',chat:'<path d="M4 5h16v11H11l-5 4v-4H4z"/>',gift:'<path d="M4 9h16v4H4zM6 13v7h12v-7M12 9v11M12 9C8 9 7 4 10 4s2 5 2 5 0-5 3-5 1 5-3 5"/>',shop:'<path d="M4 9l2-5h12l2 5M4 9a3 3 0 0 0 5 1 4 4 0 0 0 6 0 3 3 0 0 0 5-1M6 12v8h12v-8"/>',box:'<path d="M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9"/>',cog:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2 2M16.400 16.400l2 2M5.600 18.400l2-2M16.400 7.600l2-2"/>',check:'<path d="M5 13l4 4L19 7"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>'};
const I=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const ST='<svg class="st" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 7 7 .500-5.500 4.600L18.500 21 12 17l-6.500 4 2-6.900L2 9.500 9 9z"/></svg>';
const LAT={а:'a',б:'b',в:'v',г:'g',ғ:'g',д:'d',е:'e',ё:'yo',ж:'j',з:'z',и:'i',й:'y',к:'k',қ:'q',л:'l',м:'m',н:'n',о:'o',ў:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'x',ҳ:'h',ч:'ch',ш:'sh',э:'e',ю:'yu',я:'ya',ъ:'',ь:''};
const norm=s=>s.toLowerCase().replace(/[а-яёғқўҳ]/g,c=>LAT[c]??c).replace(/[ʻʼ'‘’`]/g,'');
const stars=p=>p.rn?`${ST}${p.r.toFixed(1).replace('.',',')} (${num(p.rn)} baho)`:'Hali baho yoʻq';
const card=p=>{const o=off(p),f=S.fav.includes(p.id);return`<article class="card"><a class="pic" href="#mahsulot-${p.id}" aria-label="${esc(p.nm)}">${pic(p)}${o?`<span class="tag">−${o}%</span>`:''}${p.stock?'':'<span class="tag out">Tugagan</span>'}</a><button class="heart" data-a="fav" data-i="${p.id}" aria-pressed="${f}" aria-label="Sevimlilar: ${esc(p.nm)}">${I('heart')}</button><div class="in"><a class="nm" href="#mahsulot-${p.id}">${esc(p.nm)}</a><div class="rate">${stars(p)}</div>${D.set.plan?`<span class="mon">${num(monthly(price(p),longest()))} soʻm/oy</span>`:''}<div class="bot"><div>${o?`<s>${som(was(p))}</s>`:''}<span class="pr ${o?'s':''}">${som(price(p))}</span></div>${p.stock?`<button class="add" data-a="quick" data-i="${p.id}" aria-label="Savatga qoʻshish: ${esc(p.nm)}">${I('cart')}</button>`:''}</div></div></article>`};
const grid=l=>`<div class="grid">${l.map(card).join('')}</div>`;
const strip=(id,l)=>`<div class="scr" id="${id}" tabindex="0" aria-label="Mahsulotlar qatori">${l.map(card).join('')}</div>`;
const arrows=id=>`<div class="end"><button class="rnd" data-a="slide" data-i="${id}" data-v="-1" aria-label="Oldingi">${I('left')}</button><button class="rnd" data-a="slide" data-i="${id}" data-v="1" aria-label="Keyingi">${I('right')}</button></div>`;
const row=(id,t,l,x='')=>l.length?`<section class="band wrap"><div class="head"><h2>${t}</h2>${x}${arrows(id)}</div>${strip(id,l)}</section>`:'';
const empty=(n,t,s,b)=>`<div class="white empty">${img(`img/${n}.webp`)}<h2>${t}</h2><p class="mute">${s}</p>${b||'<a class="btn" href="#qidiruv">Katalogni ochish</a>'}</div>`;
const fld=(id,l,v='',x='')=>`<label class="fld" for="${id}">${l}<input id="${id}" value="${esc(v)}" ${x}></label>`;
const area=(id,l,x='',v='')=>`<label class="fld" for="${id}">${l}<textarea id="${id}" rows="3" ${x}>${esc(v)}</textarea></label>`;
const opts=(l,v)=>l.map(([k,t])=>`<option value="${esc(k)}"${String(k)==String(v)?' selected':''}>${esc(t)}</option>`).join('');
const pick=(id,l,o,v,x='')=>`<label class="fld" for="${id}">${l}<select id="${id}" ${x}>${opts(o,v)}</select></label>`;
const chip=(a,i,t,on,x='')=>`<button type="button" class="chip" data-a="${a}" data-i="${esc(i)}" aria-pressed="${!!on}" ${x}>${t}</button>`;
const btn=(a,i,t,g,x='')=>`<button type="button" class="btn${g?' ghost':''}" data-a="${a}" data-i="${esc(i)}" ${x}>${t}</button>`;
const cityOpt=()=>CITY.map(c=>[c,c]),err=i=>`<p class="err" id="${i}" role="alert" hidden></p>`;
const page=(t,b)=>`<div class="wrap page"><h1>${t}</h1>${b}</div>`;
const val=i=>$('#'+i)?.value.trim()??'',fail=(i,t)=>{const e=$('#'+i);e.textContent=t;e.hidden=false},clean=p=>{for(const k in draft)if(k.startsWith(p))delete draft[k]};
let tt;function toast(t,h,l){const e=$('#toast');e.innerHTML=`<span>${esc(t)}</span>${h?`<a href="#${h}">${l}</a>`:''}`;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,4600)}
// rasmni kichraytirib JPG qiladi
const shrink=(file,max=900)=>new Promise((ok,no)=>{const u=URL.createObjectURL(file),im=new Image;im.onload=()=>{const c=document.createElement('canvas'),k=Math.min(im.width,im.height),z=Math.min(max,k);c.width=c.height=z;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,z,z);g.drawImage(im,(im.width-k)/2,(im.height-k)/2,k,k,0,0,z,z);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.82))};im.onerror=()=>{URL.revokeObjectURL(u);no(Error('Bu rasm ochilmadi. JPG yoki PNG tanlang.'))};im.src=u});
let draft={},pop=null; // draft: yozib tugatilmagan maydonlar, pop: oynadagi rasmlar roʻyxati

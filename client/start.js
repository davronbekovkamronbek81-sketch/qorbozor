/* ---- yoʻnaltirish ---- */
const VIEW={bosh:home,qidiruv:shop,turkum:shop,mahsulot:x=>product(+x),dokonlar:shopsPage,dokon:x=>shopPage(+x),savat:cart,rasmiylashtirish:checkout,tolov:need(x=>DEMO?demoPay(+x):lost()),buyurtmalar:need(orders,'Buyurtmalarni koʻrish uchun kiring'),chek:need(x=>receipt(+x)),xabarlar:need(notesPage),bonus:need(bonusPage,'Bonuslar uchun kiring'),manzillar:need(addrPage),chat:need(chatPage,'Chatga yozish uchun kiring'),profil:need(profile),sevimli:favs,taqqoslash:compare,punktlar:points,sotuvchi:need(seller,'Sotuvchi boʻlish uchun kiring'),boshqaruv:need(admin),yordam:help,qoidalar:rules,maxfiylik:privacy,suratlar:credits};
let last='',keep=false;
function draw(){const h=location.hash.slice(1)||main.dataset.open||'bosh',i=h.indexOf('-'),k=i<0?h:h.slice(0,i),id=i<0?'':h.slice(i+1),nav=h!=last,a=document.activeElement,key=!nav&&a&&main.contains(a)?(a.id?'#'+CSS.escape(a.id):a.dataset.a?`[data-a="${a.dataset.a}"]`+(a.dataset.i?`[data-i="${CSS.escape(a.dataset.i)}"]`:'')+(a.dataset.v?`[data-v="${CSS.escape(a.dataset.v)}"]`:''):''):'',car=key&&a.selectionStart,pos=[...main.querySelectorAll('.scr,.gsc,.tall')].map((e,n)=>[e.id,n,e.scrollLeft,e.scrollTop]),open=[...main.querySelectorAll('details')].map(e=>e.open);
if(nav){stale();show=24;ret=null;if(!/^(sotuvchi|boshqaruv)-mahsulotlar$/.test(h))ed=null;if(k=='turkum'){F=freshF();F.cat=id}else if(k=='qidiruv'&&!keep)F=freshF();keep=false;if(k!='qidiruv'||!F.q)$('#q').value='';if(k=='mahsulot'&&get(id)){S.seen=[+id,...S.seen.filter(x=>x!=id)].slice(0,12);save()}}
main.innerHTML=(VIEW[k]||lost)(id).replace(/<h[12][\s\S]*?<\/h[12]>/g,m=>m.replace(/ʻ/g,'‘'));
for(const i in draft){const e=document.getElementById(i);if(e&&main.contains(e)){if(e.type=='checkbox')e.checked=draft[i];else e.value=draft[i]}}
if(!nav){const l=main.querySelectorAll('.scr,.gsc,.tall');for(const[i,n,x,y]of pos){const e=i?document.getElementById(i):l[n];if(e){e.scrollLeft=x;e.scrollTop=y}}main.querySelectorAll('details').forEach((e,n)=>{if(n in open&&e.id!='filt')e.open=open[n]})}
tgNav(h,nav,!last);if(nav){scrollTo(0,0);if(last)main.focus({preventScroll:true})}else if(key){const e=$(key,main);e?.focus({preventScroll:true});try{if(car!=null)e?.setSelectionRange(car,car)}catch{}}
last=h;const log=$('#chatlog');if(log)log.scrollTop=log.scrollHeight;document.body.classList.toggle('home',k=='bosh');document.title=(k=='mahsulot'&&get(id)?get(id).nm+' | ':'')+'PRO MARKET';badges(k);fit();tick();fxDraw(nav)}
const fit=()=>{const e=$('.hero');if(e)$('#scene').style.height=e.getBoundingClientRect().bottom+scrollY+'px'};addEventListener('resize',fit);document.fonts?.ready.then(fit);
function badges(k){for(const[n,v]of[['savat',S.cart.reduce((a,x)=>a+x.q,0)],['sevimli',S.fav.length],['xabarlar',ME?.unread],['profil',ME?.chat]])document.querySelectorAll(`[data-n="${n}"]`).forEach(e=>e.textContent=v||'');$('#city').textContent=S.city;$('#staffl').hidden=!isStaff();document.querySelectorAll('.nav a,.tab a').forEach(a=>a.hash=='#'+k?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(DEMO)$('#demo').innerHTML=`<div class="wrap"><span>Sinov sayti. Kim boʻlib koʻrasiz?</span>${roles()}<a href="#${ME&&DEMOROLE()=='admin'?'boshqaruv':ME&&DEMOROLE()=='seller'?'sotuvchi':'profil'}">${ME&&DEMOROLE()=='admin'?'Boshqaruv paneli':ME&&DEMOROLE()=='seller'?'Sotuvchi kabineti':'Mening hisobim'}</a></div>`}
const go=h=>{if((location.hash.slice(1)||'bosh')==h)draw();else if(main.dataset.open&&location.pathname!='/')location.href='/#'+h;else location.hash=h};
function tick(){const e=$('#clock');if(!e)return;const s=Math.max(0,Math.floor((e.dataset.t-Date.now())/1e3)),d=s/86400|0;e.textContent=(d?d+' kun ':'')+`${z2((s/3600|0)%24)}:${z2((s/60|0)%60)}:${z2(s%60)}`;if(!s){e.id='';draw()}}

/* ---- tugmalar ---- */
function put(p,v,q=1){const vr=p.vars.find(x=>x.id==v),l=S.cart.find(x=>x.v==v);if(!vr||!vr.n)return false;if(l){if(l.q+q>vr.n){toast(`Omborda faqat ${vr.n} dona bor`);return false}l.q+=q;l.on=true}else S.cart.push({i:p.id,v:vr.id,q:Math.min(q,vr.n),on:true});return true}
const flip=(a,i,max)=>{const k=a.indexOf(i);if(k>=0)a.splice(k,1);else if(max&&a.length>=max)return null;else a.push(i);return k<0};
const sized=p=>{if(sel.v)return true;fail('sizerr','Avval oʻlchamni tanlang');return false};
const login1=t=>{if(ME)return false;toast(t,'profil','Kirish');return true};
const zoomAt=(l,i)=>{pop={l,i};const d=$('#zoom');$('.big1',d).innerHTML=img(l[i]);d.querySelectorAll('.zn').forEach(b=>b.hidden=l.length<2);if(!d.open)d.showModal()};
const kill2=new Map; // oʻchirish tugmasi ikkinchi bosishda ishlaydi
const sure=(k,t,b)=>{if(Date.now()-(kill2.get(k)||0)<5e3){kill2.delete(k);return true}kill2.set(k,Date.now());if(b?.classList.contains('btn')){const o=b.textContent;b.textContent='Ha, tasdiqlayman';setTimeout(()=>b.textContent=o,5e3)}toast(t+' Tasdiqlash uchun yana bir marta bosing.');return false};
const ACT={
fav(i){const on=flip(S.fav,+i);toast(on?'Sevimlilarga qoʻshildi':'Sevimlilardan olindi',on&&'sevimli','Koʻrish')},
cmp(i){const r=flip(S.cmp,+i,4);toast(r==null?'Toʻrttagacha mahsulotni taqqoslash mumkin':r?'Taqqoslashga qoʻshildi':'Taqqoslashdan olindi','taqqoslash','Koʻrish')},
quick(i){const p=get(i);if(p.vars.length>1){go('mahsulot-'+i);toast('Oʻlchamni tanlang');return false}if(put(p,p.vars[0].id))toast('Savatga qoʻshildi','savat','Savatga oʻtish')},
add(i){if(!sized(get(i)))return false;if(put(get(i),sel.v))toast('Savatga qoʻshildi','savat','Savatga oʻtish')},
buy(i){const p=get(i);if(!sized(p))return false;S.cart.forEach(x=>x.on=false);const l=S.cart.find(x=>x.v==sel.v);if(l)l.on=true;else put(p,sel.v);save();go('rasmiylashtirish');return false},
siz(i){sel.v=+i},plan(i){plan=+i},star(i){star=+i},com(i){co.m=+i},cday(i){co.d=+i},cslot(i){co.s=+i},cbonus(){co.bonus=!co.bonus},useaddr(a){draft['o-addr']=a},
shot(i){sel.k=+i;const g=$('#gal');g.scrollTo({left:i*g.clientWidth});document.querySelectorAll('.thumbs button').forEach((b,n)=>b.setAttribute('aria-pressed',n==i));return false},
zoom(i){const p=get(sel.id);if(p.imgs.length)zoomAt(p.imgs,+i);return false},rzoom(k,i){zoomAt(Q['product?id='+sel.id].d.reviews[k].imgs,i);return false},znav(i,v){pop.i=(pop.i+v+pop.l.length)%pop.l.length;zoomAt(pop.l,pop.i);return false},
sizes(){const t=SIZES[get(sel.id).cat];$('#info .menu1').innerHTML=`<h2>Oʻlchamlar jadvali</h2><div class="scroll"><table class="due">${t.map((r,i)=>`<tr>${r.map(c=>i?`<td>${c}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('')}</table></div><p class="mute">Taxminiy oʻlchamlar, ishlab chiqaruvchiga qarab farq qilishi mumkin.</p>`;$('#info').showModal();return false},
watch(k){if(login1('Xabar olish uchun hisobingizga kiring'))return false;const m=/^(stock|price)(\d+)$/.exec(k);act('watch',{id:m[2],kind:m[1]},r=>r.on?(m[1]=='stock'?'Sotuvga chiqsa xabar beramiz':'Arzonlasa xabar beramiz'):'Xabar oʻchirildi');return false},
follow(i){if(login1('Obuna boʻlish uchun hisobingizga kiring'))return false;act('follow',{id:i},r=>r.on?'Yangi mahsulotlar haqida xabar beramiz':'Obuna bekor qilindi');return false},
copy(t){navigator.clipboard?.writeText(t).then(()=>toast('Nusxalandi'),()=>toast('Nusxalanmadi, qoʻlda belgilang'));return false},
tglogin(){tgLogin();return false},
share(i){if(TG&&D.bot){TG.openTelegramLink('https://t.me/share/url?url='+encodeURIComponent(`https://t.me/${D.bot}?start=mahsulot-${i}`));return false}return ACT.copy(DEMO?location.href.split('#')[0]+'#mahsulot-'+i:location.origin+'/p/'+i)},
sub(i){F.sub=F.sub==i?'':i},fsiz(i){F.siz=F.siz==i?'':i},reset(){const c=last.startsWith('turkum')?F.cat:'';F=freshF();F.cat=c;$('#q').value=''},more(){show+=24},
slide(i,v){const e=document.getElementById(i);e.scrollBy({left:v*e.clientWidth*.8,behavior:calm?'auto':'smooth'});return false},
inc(k){const l=S.cart[k],n=get(l.i).vars.find(v=>v.id==l.v).n;if(l.q<n)l.q++;else toast(`Omborda faqat ${n} dona bor`)},dec(k){if(S.cart[k].q>1)S.cart[k].q--;else return ACT.del(k)},
del(k){S.cart.splice(k,1);toast('Savatdan olib tashlandi')},on(k){S.cart[k].on=!S.cart[k].on},all(){const v=!S.cart.every(x=>x.on);S.cart.forEach(x=>x.on=v)},clear(){S.cart=S.cart.filter(x=>!x.on)},
again(n){const o=Q.orders.d.find(x=>x.no==n),k=o.l.filter(x=>get(x.i)&&put(get(x.i),x.v,x.q)).length;if(k<o.l.length)toast('Ayrim mahsulotlar hozir sotuvda yoʻq');save();go('savat');return false},
cancel(n,v,b){if(sure('c'+n,'Buyurtma bekor boʻladi.',b))act('order-cancel',{id:n},'Buyurtma bekor qilindi');return false},refund(n){ret={no:n}},noret(){ret=null},print(){print();return false},
demopaid(n){task(async()=>{await api('demo-paid',{id:n});await load();stale();go('buyurtmalar');bayram();toast('Toʻlov qabul qilindi (sinov)')});return false},
point(i){S.point=+i;toast('Punkt saqlandi')},auth(i){auth=i},addrdel(i){act('address',{del:i},'Manzil oʻchirildi');return false},
logout(){task(async()=>{await api('logout',{});setMe(null);Object.assign(S,{cart:[],fav:[],cmp:[],seen:[],promo:null});draft={};for(const k in Q)delete Q[k];save();await load();go('bosh')});return false},
role(k){if(!DEMO)return false;task(async()=>{await api('demo-role',{role:k});for(const q in Q)delete Q[q];ME=null;draft={};ed=null;ch=0;await load();go({user:'bosh',seller:'sotuvchi',admin:'boshqaruv'}[k]);toast({user:'Endi xaridorsiz',seller:'Endi sotuvchisiz',admin:'Endi administratorsiz'}[k])});return false},
unpic(k,i){picList(k).splice(i,1)},
ednew(){openEd(null,last)},edopen(i){const l=last.startsWith('boshqaruv')?Q['admin-products'].d:Q.seller.d.products,p=l.find(p=>p.id==i);if(last.startsWith('sotuvchi')&&last!='sotuvchi-mahsulotlar'){location.hash='sotuvchi-mahsulotlar';setTimeout(()=>{openEd(p,last);draw()},60);return false}openEd(p,last);scrollTo(0,0)},edclose(){ed=null},edadd(k){ed[k].push(k=='sp'?['','']:{s:'',n:10})},edrm(k,i){ed[k].splice(i,1);if(k=='sp'&&!ed.sp.length)ed.sp.push(['',''])},
pdel(i){if(sure('p'+i,'Mahsulot oʻchiriladi.'))act('product-del',{id:i},'Mahsulot oʻchirildi');return false},ready(i){act('item-ready',{id:i},'Belgilandi');return false},
ast(n,v,b){if(b.dataset.s!='cancelled'||sure('a'+n,'Buyurtma bekor boʻladi.',b))act('admin-order',{id:n,status:b.dataset.s},'Holat yangilandi');return false},arf(n,v,b){if(sure('r'+n,'Pul xaridorga qaytganini tekshiring.',b))act('admin-order',{id:n,refunded:true},'Belgilandi');return false},due(i){act('admin-due',{id:i},'Toʻlov belgilandi');return false},
pst(i,v,b){act('admin-product',{id:i,status:b.dataset.s},'Holat yangilandi');return false},rej(i){rej=rej==i?0:i},
ublock(i,v,b){if(!v||sure('u'+i,'Mijoz hisobiga kira olmaydi.',b))act('admin-user',{id:i,blocked:v},v?'Hisob yopildi':'Hisob ochildi');return false},
upass(i,v,b){if(sure('w'+i,'Eski parol ishlamay qoladi.',b))task(async()=>{const r=await api('admin-user',{id:i,pass:true});$('#info .menu1').innerHTML=`<h2>Yangi parol</h2><p class="code">${esc(r.pass)}</p><p>Mijozga ayting, u qayta koʻrsatilmaydi. Kirgach oʻzi almashtirsin.</p>`;$('#info').showModal()});return false},
ashop(i,v,b){act('admin-shop',{id:i,status:b.dataset.s},'Holat yangilandi');return false},apay(i,v,b){if(sure('y'+i,b.dataset.s=='paid'?'Pul oʻtkazilganini tekshiring.':'Soʻrov rad etiladi.',b))act('admin-payout',{id:i,status:b.dataset.s},'Holat yangilandi');return false},
chatto(i){ch=+i;if(last!='boshqaruv-chat'){go('boshqaruv-chat');return false}},cat(i,v){act('admin-cat',{id:i,active:v},'Turkum yangilandi');return false},
prdel(i){act('admin-promo',{del:i},'Promokod oʻchirildi');return false},ptdel(i){act('admin-point',{del:i},'Punkt oʻchirildi');return false},bndel(i){act('admin-banner',{del:i},'Banner oʻchirildi');return false},
csv(){const l=Q[`admin-orders?st=${ast}&q=${encodeURIComponent(aq)}`].d,c=s=>{s=String(s);if(/^[=+\-@\t]/.test(s))s="'"+s;return`"${s.replace(/"/g,'""')}"`},t=[['Raqam','Sana','Holati','Ism','Telefon','Manzil','Mahsulotlar','Toʻlov','Summa'],...l.map(o=>[o.no,at(o.t),STATUS[o.status],o.name,o.phone,o.to,o.l.map(x=>`${x.nm} ${x.s} x${x.q}`).join('; '),payTxt(o),o.sum])].map(r=>r.map(c).join(',')).join('\n');if(DEMO||TG)return ACT.copy(t);const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+t],{type:'text/csv'}));a.download=`buyurtmalar-${iso(Date.now())}.csv`;a.click();return false},
menu(){$('#menu').showModal();return false},cityopen(){$('#cities').showModal();return false},setcity(c){S.city=c;$('#cities').close()},close(){document.querySelectorAll('dialog[open]').forEach(d=>d.close());return false},
snow(){snowOn=!snowOn;S.snow=snowOn;$('#snowb').setAttribute('aria-pressed',snowOn);save();if(snowOn)run();return false},lang(){S.cyr=!S.cyr;save();script();return false},find(q){search(q);return false}};
const picList=k=>k=='rev'?shots:k=='ed'?ed.imgs:upc[k];
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(e.target.closest('dialog a'))ACT.close();if(e.target.tagName=='DIALOG')e.target.close();if(!e.target.closest('.search'))sug.hidden=true;if(!b)return;if(ACT[b.dataset.a](b.dataset.i,+b.dataset.v,b)!==false){save();draw()}});
document.addEventListener('keydown',e=>{if($('#zoom').open&&/Arrow(Left|Right)/.test(e.key)&&pop.l.length>1)ACT.znav(0,e.key=='ArrowLeft'?-1:1);else if(document.activeElement?.id=='gal'&&/Arrow(Left|Right)/.test(e.key)){e.preventDefault();const n=get(sel.id).imgs.length;ACT.shot(Math.max(0,Math.min(n-1,sel.k+(e.key=='ArrowLeft'?-1:1))))}});
main.addEventListener('scroll',e=>{if(e.target.id=='gal'){const k=Math.round(e.target.scrollLeft/e.target.clientWidth);if(k!=sel.k){sel.k=k;document.querySelectorAll('.thumbs button').forEach((b,n)=>b.setAttribute('aria-pressed',n==k))}}},true);

document.addEventListener('pointerdown',e=>{const l=e.target.closest?.('.big i');if(l){l.classList.remove('hop');void l.offsetWidth;l.classList.add('hop')}});

/* ---- maydonlar va shakllar ---- */
const setE=(k,v)=>{const p=k.split('.'),l=p.pop();p.reduce((o,i)=>o[i],ed)[l]=v};
document.addEventListener('input',e=>{const t=e.target,f=t.dataset.f;if(t.id=='q')return suggest();if(t.dataset.e)return setE(t.dataset.e,t.value);if(f&&t.tagName=='INPUT'&&t.type!='checkbox'){F[f]=t.value=t.value.replace(/\D/g,'');$('#res').innerHTML=results();$('#cnt').textContent=found().length+' ta mahsulot'}else if(t.id&&!f&&main.contains(t)&&!/radio|file/.test(t.type)&&!/^(c-|r-\d|o-(city|point|bonus))/.test(t.id))draft[t.id]=t.type=='checkbox'?t.checked:t.value});
document.addEventListener('change',e=>{const t=e.target,f=t.dataset.f;if(f&&(t.tagName=='SELECT'||t.type=='checkbox')){F[f]=t.type=='checkbox'?t.checked:t.value;if(f=='cat'){F.sub='';F.siz=''}draw()}
else if(t.name=='way'||t.name=='pay'){co[t.name]=t.value;draw()}else if(/^[op]-city$/.test(t.id)){S.city=t.value;save();draw()}else if(t.id=='o-point'){S.point=+t.value;save()}
else if(t.classList.contains('ur'))act('admin-user',{id:t.dataset.i,role:t.value},'Huquq oʻzgardi').then(()=>{stale();draw()})
else if(t.dataset.up){const l=picList(t.dataset.up),max=+t.dataset.max,fs=[...t.files].slice(0,max-l.length);task(async()=>{for(const x of fs)l.push(await shrink(x));draw()})}});
document.addEventListener('toggle',e=>{if(e.target.id=='filt'&&innerWidth<=1020)filtOpen=e.target.open},true);
const n0=i=>val(i).replace(/\s/g,'')||0;
const SUB={
sf:()=>search($('#q').value),
auth:()=>task(async()=>{const m=await api(auth=='reg'?'register':'login',{name:val('a-name'),phone:val('a-phone'),pass:$('#a-pass').value,ref:val('a-ref')});clean('a-');setMe(m);await load();stale();save();draw()},'autherr'),
me:()=>act('me',{name:val('m-name'),city:val('m-city')},'Maʼlumotlar saqlandi','meerr','m-').then(()=>{S.city=ME.city}),
pw:()=>act('password',{pass:$('#w-old').value,next:$('#w-new').value},'Parol almashtirildi','pwerr','w-'),
promoform:()=>task(async()=>{const c=val('c-promo');S.promo=c?await api('promo',{code:c,sum:totals().sum}):null;save();draw();toast(c?'Promokod qoʻllandi':'Promokod olib tashlandi')},'promoerr'),
order:()=>task(async()=>{const t=totals();try{const o=await api('orders',{items:t.l.map(x=>({v:x.v,q:x.q})),promo:t.pr?S.promo.code:'',way:co.way,point:val('o-point'),city:S.city,addr:val('o-addr'),slot:co.way=='door'?iso(Date.now()+(co.d+1)*864e5)+' '+SLOTS[co.s]:'',name:val('o-name'),phone:val('o-phone'),pay:co.pay,months:co.m,bonus:co.bonus,note:val('o-note'),expect:t.pay});S.cart=S.cart.filter(x=>!x.on);S.promo=null;co.bonus=false;clean('o-');save();if(!DEMO&&o.url){if(TG)TG.openLink(o.url);else{location.href=o.url;return}}await load();stale();go(DEMO&&o.url?'tolov-'+o.no:'buyurtmalar');if(!(DEMO&&o.url))bayram();toast(o.status=='review'?'Ariza yuborildi':'Buyurtma qabul qilindi')}catch(e){if(e.code==409){await load();draw()}throw e}},'sendErr'),
retform:()=>act('order-return',{id:ret.no,reason:val('t-reason'),text:val('t-text')},()=>{ret=null;setTimeout(draw);return'Qaytarish soʻrovi yuborildi'},'reterr','t-'),
askform:f=>{if(login1('Savol berish uchun hisobingizga kiring'))return;act('ask',{id:f.dataset.i,text:val('q-text')},'Savol sotuvchiga yuborildi','askerr','q-')},
revform:f=>act('reviews',{id:f.dataset.i,stars:star,text:val('r-text'),imgs:shots},()=>{shots=[];setTimeout(draw);return'Sharhingiz joylandi'},'reverr','r-'),
giftform:()=>act('gift',{code:val('g-code')},r=>som(r.sum)+' bonus qoʻshildi','gifterr','g-'),
addrform:()=>act('address',{title:val('d-title'),city:val('d-city'),addr:val('d-addr')},'Manzil saqlandi','addrerr','d-'),
chatform:()=>act('chat',{text:val('h-text')},'','chaterr','h-'),
shopform:()=>act('shop',{name:val('n-name'),about:val('n-about')},'Doʻkon saqlandi','shoperr','n-'),
prodform:()=>act('product',{...ed,until:ed.deal?ed.until:''},r=>{ed=null;setTimeout(draw);return r.status=='active'?'Mahsulot saqlandi':'Mahsulot tekshiruvga yuborildi'},'proderr'),
payform:()=>act('payout',{sum:n0('y-sum'),acc:val('y-acc')},'Soʻrov yuborildi','payerr','y-'),
aosearch:()=>{aq=val('z-q');ast=val('z-st');clean('z-');draw()},ausearch:()=>{uq=val('u-q');clean('u-');draw()},
areply:()=>act('chat-reply',{u:ch,text:val('x-text')},'',0,'x-'),
setform:()=>act('admin-set',{...Object.fromEntries(['ship','free','cash','bonusMax','comm','ref','hold','plans','contact'].map(k=>[k,k=='plans'||k=='contact'?val('s-'+k):n0('s-'+k)])),plan:$('#s-plan').checked?1:0},'Sozlamalar saqlandi','seterr','s-'),
prform:()=>act('admin-promo',{code:val('p-code'),pct:n0('p-pct'),min:n0('p-min'),lim:n0('p-lim'),until:val('p-until'),once:$('#p-once').checked},'Promokod qoʻshildi','prerr','p-'),
gfform:()=>act('admin-gift',{sum:n0('g-sum')},r=>'Karta kodi: '+r.code,'gferr','g-'),
ptform:()=>act('admin-point',{city:val('l-city'),name:val('l-name'),hours:val('l-hours')},'Punkt qoʻshildi','pterr','l-'),
ctform:()=>act('admin-cat',{n:val('c-n'),pic:upc.cat[0]},()=>{upc.cat=[];setTimeout(draw);return'Turkum qoʻshildi'},'cterr'),
bnform:()=>act('admin-banner',{title:val('b-title'),text:val('b-text'),btn:val('b-btn'),href:val('b-href'),bg:val('b-bg'),pic:upc.ban[0]},()=>{upc.ban=[];setTimeout(draw);return'Banner qoʻshildi'},'bnerr','b-')};
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;if(SUB[f.id])return SUB[f.id](f);const i=f.dataset.i;if(f.classList.contains('cf'))return act('admin-order',{id:i,status:'done',code:val('k-'+i)},'Buyurtma topshirildi',0,'k-'+i);
if(f.classList.contains('af')){const k=f.dataset.k,v=val(`v-${k}-${i}`),c=`v-${k}-${i}`;if(k=='bonus')act('admin-user',{id:i,bonus:v.replace(/\s/g,'')},'Bonus yozildi',0,c);else if(k=='reject')act('admin-product',{id:i,status:'rejected',reason:v},()=>{rej=0;setTimeout(draw);return'Rad etildi'},0,c);else act(k,{id:i,text:v},'Javob yuborildi',0,c)}});

/* ---- qidiruv ---- */
const sug=$('#sug');
function search(q){q=q.trim();$('#q').value=q;sug.hidden=true;if(q)S.hist=[q,...S.hist.filter(x=>x!=q)].slice(0,6);F=freshF();F.q=q;save();last='';keep=true;go('qidiruv')}
function suggest(){const q=$('#q').value.trim();let h;if(q){const l=all().filter(p=>match(p,q)).sort(popular).slice(0,6),c=D.cats.filter(c=>norm(c.n).includes(norm(q))),s=D.shops.filter(s=>norm(s.name).includes(norm(q))).slice(0,2);h=c.map(c=>`<a href="#turkum-${esc(c.id)}">${I('menu')}${esc(c.n)}<small>turkum</small></a>`).join('')+s.map(s=>`<a href="#dokon-${s.id}">${I('shop')}${esc(s.name)}<small>doʻkon</small></a>`).join('')+l.map(p=>`<a href="#mahsulot-${p.id}">${pic(p)}${esc(p.nm)}<small>${som(price(p))}</small></a>`).join('')||'<p style="padding:10px">Mos mahsulot topilmadi</p>'}else h=(S.hist.length?S.hist:['Qalpoq','Archa','Quloqchin','Choynak']).map(x=>`<button type="button" data-a="find" data-i="${esc(x)}">${I('search')}${esc(x)}</button>`).join('');sug.innerHTML=h;sug.hidden=false}
$('#q').addEventListener('focus',suggest);$('#q').addEventListener('click',suggest);$('.search').addEventListener('keydown',e=>{if(e.key=='Escape')sug.hidden=true;if(/Arrow(Down|Up)/.test(e.key)){const l=[$('#q'),...sug.children],k=l.indexOf(document.activeElement)+(e.key=='ArrowDown'?1:-1);l[k]?.focus?.();e.preventDefault()}});
sug.addEventListener('click',e=>{if(e.target.closest('a')){sug.hidden=true;$('#q').value=''}});
function buildMenu(){$('#menu .menu').innerHTML=D.cats.map(c=>`<div><a href="#turkum-${esc(c.id)}">${esc(c.n)}</a>${[...new Set(all().filter(p=>p.cat==c.id).map(p=>p.sub))].map(s=>`<a href="#turkum-${esc(c.id)}" data-sub="${esc(s)}">${esc(s)}</a>`).join('')}</div>`).join('')}
$('#menu').addEventListener('click',e=>{const a=e.target.closest('[data-sub]');if(a){e.preventDefault();const s=a.dataset.sub;go(a.hash.slice(1));setTimeout(()=>{F.sub=s;draw()},30)}});

/* ---- ishga tushirish ---- */
$('#cities .cities').innerHTML=CITY.map(c=>`<button class="chip" data-a="setcity" data-i="${c}">${c}</button>`).join('');
document.querySelectorAll('[data-ic]').forEach(e=>e.insertAdjacentHTML('afterbegin',I(e.dataset.ic)));
addEventListener('hashchange',()=>{delete main.dataset.open;draw()});setInterval(tick,1000);
// ochiq turgan sahifa oʻzi yangilanadi
const poll=(p,t)=>setInterval(()=>{const k=p();if(k&&ME&&!document.hidden&&!busy&&Q[k]?.ok){Q[k].ok=false;use(k)}},t);
poll(()=>last=='chat'&&'chat',4e3);poll(()=>last=='boshqaruv-chat'&&'chats',5e3);poll(()=>last=='boshqaruv-chat'&&ch&&'chat-one?u='+ch,4e3);poll(()=>last=='buyurtmalar'&&!ret&&'orders',12e3);poll(()=>/^boshqaruv/.test(last)&&'admin',15e3);
setInterval(()=>{if(ME&&!document.hidden)api('pulse').then(p=>{if(ME&&(p.unread!=ME.unread||p.chat!=ME.chat)){Object.assign(ME,p);draw()}}).catch(()=>{})},2e4);
// kirish ekrani logotip chizilib boʻlguncha turadi, bosilsa darhol ochiladi
const kir=$('#kirish');function ochil(){if(!document.body.classList.contains('intro'))return;document.body.classList.remove('intro');fxDraw(true);kir.classList.add('och');setTimeout(()=>kir.remove(),700)}
const kirEnd=()=>setTimeout(ochil,Math.max(0,(calm?1200:2500)-performance.now()));let tayyor=false;
kir.addEventListener('click',()=>tayyor&&ochil());document.addEventListener('keydown',()=>tayyor&&ochil(),{once:false});
async function begin(d){if(d?.F){draft=d.draft;Object.assign(F,d.F);Object.assign(co,d.co);sel=d.sel;ed=d.ed;edBack=d.edBack;shots=d.shots;last=location.hash.slice(1)}main.innerHTML=page('PRO MARKET','<p role="status">Yuklanmoqda…</p>');
try{if(DEMO)await demoStart();await tgStart();await load();draw()}catch(e){console.error(e);main.innerHTML=page('Doʻkon ochilmadi',`<div class="white"><p>${esc(e.message)}</p></div>`)}if(S.cyr)script();tayyor=true;kirEnd()}
{const hot=window.claude?.hot;hot?.snapshot(()=>({draft:Object.fromEntries(Object.entries(draft).filter(([k])=>!/^(a-pass|w-)/.test(k))),F,co,sel,ed,edBack,shots}));hot?.ready?hot.ready(begin):begin(hot?.data)}

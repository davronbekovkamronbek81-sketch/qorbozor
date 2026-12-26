/* ---- Telegram Mini App ---- */
let TG=null,trail=0,backing=false;
const tgHash=/tgWebApp/.test(location.hash);
const inTg=()=>{try{return tgHash||!!sessionStorage.getItem('__telegram__initParams')}catch{return tgHash}};
const ROUTE=/^[a-z]{2,20}(-[\w-]{1,40})?$/;
async function tgStart(){if(!inTg())return;const q=new URLSearchParams(location.search).get('go')||'',h=location.hash.slice(1).split(/[?&]?tgWebApp/)[0];
await new Promise(ok=>{const s=document.createElement('script');s.src='https://telegram.org/js/telegram-web-app.js';s.onload=s.onerror=ok;setTimeout(ok,6e3);document.head.append(s)});
const w=window.Telegram?.WebApp,p=w?.initDataUnsafe?.start_param||'',to=[p,q,h].find(x=>ROUTE.test(x))||'';if(tgHash)history.replaceState(null,'',location.pathname+(to&&to!='bosh'?'#'+to:''));
if(!w||w.platform=='unknown')return;TG=w;document.body.classList.add('tg');const go1=(f,...a)=>{try{TG[f]?.(...a)}catch{}}; // eski ilovalarda ayrim imkoniyat yoʻq
go1('ready');go1('expand');go1('disableVerticalSwipes');go1('setHeaderColor','#0a2638');go1('setBackgroundColor','#0f3349');go1('setBottomBarColor','#ffffff');
TG.BackButton?.onClick(()=>{if($('dialog[open]'))return ACT.close();if(trail>0){trail--;backing=true;history.back()}else go('bosh')});
if(!DEMO)await api('tg',{init:TG.initData}).catch(e=>toast(e.message))}
function tgNav(h,nav,first){if(!TG)return;if(nav){if(!first&&!backing)trail++;backing=false;if(h=='bosh')trail=0;TG.BackButton?.[h=='bosh'?'hide':'show']();if(TG.isVersionAtLeast?.('6.2'))TG[h=='rasmiylashtirish'?'enableClosingConfirmation':'disableClosingConfirmation']()}}
// Raqam botga boradi, server uni tekshirib hisobni ulaydi
function tgLogin(){if(!TG.isVersionAtLeast?.('6.9'))return toast('Telegramni yangilang yoki botga /start yozib, raqamingizni yuboring');TG.requestContact(ok=>{if(!ok)return toast('Raqam yuborilmadi');task(async()=>{for(let i=0;i<15;i++){const r=await api('tg',{init:TG.initData});if(r.me){await load();stale();save();draw();return toast('Xush kelibsiz, '+r.me.name)}await new Promise(r=>setTimeout(r,1e3))}throw Error('Bot javob bermadi. Botga /start yozib koʻring.')})})}
const tgAuth=t=>page(t,`<div class="white form" style="max-width:480px"><h2>Telegram orqali kirish</h2><p>Telefon raqamingizni bir marta yuborasiz, parol kerak emas. Buyurtma holati ham botga keladi.</p>${btn('tglogin','','Raqamimni yuborish')}</div>`);
document.addEventListener('click',e=>{const a=TG&&e.target.closest('a[href^="http"]');if(a){e.preventDefault();TG.openLink(a.href)}});

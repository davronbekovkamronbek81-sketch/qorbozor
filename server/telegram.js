// Telegram bot va Mini App: imzoni tekshirish, raqam bilan kirish, xabarlar, chat
import {createHmac,timingSafeEqual} from 'node:crypto';
import {all,later} from './db.js';
import {Bad} from './core.js';
import {shop,S,BASE,HTTPS} from './shop.js';
const E=process.env,T=E.TELEGRAM_BOT_TOKEN,HOST=E.TELEGRAM_API||'https://api.telegram.org';
export const bot={on:!!T};
// Token xato matniga tushib qolmasligi uchun faqat usul nomi yoziladi
async function call(m,b={},ms=15e3){const r=await fetch(`${HOST}/bot${T}/${m}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b),signal:AbortSignal.timeout(ms)}).then(r=>r.json(),e=>{throw Error(`Telegram ${m}: ${e.name}`)});if(!r.ok)throw Object.assign(Error(`Telegram ${m}: ${r.error_code} ${r.description}`),{code:r.error_code,wait:r.parameters?.retry_after});return r.result}
const nap=ms=>new Promise(r=>setTimeout(r,ms)),link=h=>BASE+'/'+(h?'?go='+encodeURIComponent(h):'');
const open=(t,h)=>HTTPS?{reply_markup:{inline_keyboard:[[{text:t,web_app:{url:link(h)}}]]}}:{};
// Telegram soniyasiga 30 tacha xabar qabul qiladi, shuning uchun navbat bilan ketadi
let line=Promise.resolve();
const say=(chat_id,text,x={})=>line=line.then(async()=>{for(let i=0;i<3;i++)try{await call('sendMessage',{chat_id,text:text.slice(0,4000),...x});break}catch(e){if(e.code==429){await nap((e.wait||1)*1e3);continue}if(e.code!=403)console.error(e.message);break}await nap(40)});
if(T){
S.bot=()=>bot.name||'';
S.push=(uid,text,href)=>{const t=shop.tgOf(uid);if(t)later(()=>say(t,text,open('Ochish',href)))};
S.tell=(text,href='boshqaruv')=>{const l=all("SELECT t.id FROM tg t JOIN users u ON u.id=t.user_id WHERE u.role IN('admin','staff') AND u.blocked=0").map(x=>String(x.id)),own=E.TELEGRAM_CHAT_ID;later(()=>{for(const i of l)say(i,text,open('Ochish',href));if(own&&!l.includes(String(own)))say(own,text)})};
// initData imzosi: https://core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app
S.tg=init=>{const p=new URLSearchParams(String(init??'').slice(0,8000)),h=p.get('hash')||'';p.delete('hash');const s=[...p].map(([k,v])=>k+'='+v).sort().join('\n'),a=createHmac('sha256',createHmac('sha256','WebAppData').update(T).digest()).update(s).digest(),b=Buffer.from(h,'hex'),t=+p.get('auth_date')*1e3;
if(b.length!=a.length||!timingSafeEqual(a,b))throw new Bad('Telegram imzosi mos kelmadi',403);if(!(t>Date.now()-864e5&&t<Date.now()+3e5))throw new Bad('Oyna eskirgan. Doʻkonni yopib, botdan qayta oching.',403);const u=JSON.parse(p.get('user')||'null');if(!Number.isSafeInteger(u?.id))throw new Bad('Telegram hisobi topilmadi',403);return u}}
const ask={reply_markup:{keyboard:[[{text:'Raqamimni yuborish',request_contact:true}]],resize_keyboard:true,one_time_keyboard:true}};
async function onMessage(m){const f=m.from,i=m.chat?.id;if(!f||f.is_bot||m.chat.type!='private')return;
if(m.contact){if(m.contact.user_id!==f.id)return say(i,'Faqat oʻzingizning raqamingizni yuboring: pastdagi tugmani bosing.',ask);
try{const fresh=await shop.linkTg(f.id,m.contact.phone_number,[f.first_name,f.last_name].filter(Boolean).join(' '));say(i,fresh?'Hisobingiz ochildi.':'Shu raqamdagi hisobingiz ulandi. Uni siz ochmagan boʻlsangiz, /parol buyrugʻini yuboring: eski parol ishlamay qoladi.',{reply_markup:{remove_keyboard:true}});return say(i,'Buyurtma holati haqida shu yerga yozamiz.',open('Doʻkonni ochish'))}catch(e){if(!(e instanceof Bad))throw e;return say(i,'Hozircha faqat Oʻzbekiston raqamlari (+998) bilan hisob ochiladi.')}}
const t=(m.text||'').trim(),u=shop.byTg(f.id),c=/^\/(\w+)(?:@\w+)?(?:\s+(\S+))?/.exec(t);
if(c?.[1]=='start'){const h=/^[a-z]{2,20}(-\d{1,9})?$/.test(c[2]||'')?c[2]:'';say(i,'Assalomu alaykum! PRO MARKET doʻkoniga xush kelibsiz.'+(HTTPS?'':' Doʻkon manzili hali ulanmagan.'),open(h.startsWith('mahsulot')?'Mahsulotni ochish':'Doʻkonni ochish',h));if(!u)say(i,'Buyurtma berish uchun raqamingizni bir marta yuboring. Parol kerak boʻlmaydi.',ask);return}
if(c?.[1]=='id')return say(i,'Chat raqami: '+i);
if(!u)return say(i,'Avval raqamingizni yuboring, keyin yozishamiz.',ask);
if(u.blocked)return say(i,'Bu hisob yopilgan. Doʻkon bilan bogʻlaning.');
if(c?.[1]=='parol')return say(i,`Yangi parol: ${await shop.newPass(u.id)}\n\nSaytga telefon raqamingiz va shu parol bilan kiring. Kirgach, uni almashtiring va bu xabarni oʻchiring.`);
if(!t||c)return say(i,'Savolingizni shu yerga matn qilib yozing, xodimlar javob beradi.',open('Doʻkonni ochish'));
try{shop.API['POST chat']({text:t},u);say(i,'Xabaringiz xodimlarga yetdi. Javob shu yerga keladi.')}catch(e){if(!(e instanceof Bad))throw e;say(i,e.message)}}
let stop=false;export const stopBot=()=>{stop=true};
export async function startBot(){if(!T)return;for(let set=false,off=0;!stop;)try{
if(!set){bot.name=(await call('getMe')).username;await call('setMyCommands',{commands:[{command:'start',description:'Doʻkonni ochish'},{command:'parol',description:'Sayt uchun yangi parol'}]});if(HTTPS)await call('setChatMenuButton',{menu_button:{type:'web_app',text:'Doʻkon',web_app:{url:BASE+'/'}}});set=true;console.log(`Telegram bot: @${bot.name}`)}
for(const x of await call('getUpdates',{offset:off,timeout:25,allowed_updates:['message']},35e3)){off=x.update_id+1;if(x.message)try{await onMessage(x.message)}catch(e){console.error('bot',e.message)}}}
catch(e){if(stop)break;console.error(e.code==409?'Bu bot boshqa dasturda ham ishlayapti (409). Bittasini toʻxtating.':e.code==401?'TELEGRAM_BOT_TOKEN notoʻgʻri yoki almashtirilgan.':e.message);await nap((e.wait||5)*1e3)}}

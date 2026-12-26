// Yadroni serverga ulaydi: parol, sessiya, rasm fayllari, Telegram xabari
import {randomBytes,randomInt,createHash,scrypt,timingSafeEqual} from 'node:crypto';
import {promisify} from 'node:util';
import {writeFileSync,readFileSync} from 'node:fs';
import {join} from 'node:path';
import {DATA,get,all,run,tx} from './db.js';
import {makeShop,Bad} from './core.js';
const E=process.env;
export const PORT=+(E.PORT||3000),BASE=(E.BASE_URL||`http://localhost:${PORT}`).replace(/\/+$/,''),HTTPS=BASE.startsWith('https:'),MONTH=30*864e5;
const kdf=promisify(scrypt);
export const tok=t=>createHash('sha256').update(t).digest('hex'),hash=async(p,s=randomBytes(16).toString('hex'))=>s+':'+(await kdf(p,s,64)).toString('hex');
let dummy;const good=async(p,h)=>{dummy??=await hash('yoʻq');const w=h||dummy,a=Buffer.from(await hash(p,w.split(':')[0])),b=Buffer.from(w);return a.length==b.length&&timingSafeEqual(a,b)&&!!h};
const AZ='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
// bir manzildan juda koʻp urinishni toʻxtatadi
const hits=new Map,limit=(k,n,ms)=>{const now=Date.now(),h=hits.get(k);if(!h||h.t<now)hits.set(k,{n:1,t:now+ms});else if(++h.n>n)throw new Bad('Urinishlar koʻpayib ketdi. Birozdan keyin qayta urining.',429)};
export const clean=()=>{const n=Date.now();for(const[k,h]of hits)if(h.t<n)hits.delete(k)};
export const S={get,all,run,tx,hash,good,limit,online:{},payUrl:()=>'',digits:n=>String(randomInt(10**(n-1),10**n)),id:n=>Array.from({length:n},()=>AZ[randomInt(AZ.length)]).join(''),midnight:()=>Date.now()+864e5,
saveImg(x){const f=Buffer.from(x.split(',')[1],'base64');if(f[0]!=0xff||f[1]!=0xd8||f.length>9e5)throw new Bad('Rasm JPG formatida emas yoki juda katta');const p='/uploads/'+randomBytes(12).toString('hex')+'.jpg';writeFileSync(join(DATA,p),f);return p},
login(x,u){const t=randomBytes(32).toString('base64url');run('INSERT INTO sessions VALUES(?,?,?)',tok(t),u.id,Date.now()+MONTH);x.res.setHeader('Set-Cookie',`sid=${t}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${MONTH/1e3}${HTTPS?'; Secure':''}`)},
logout(x){if(x.sid)run('DELETE FROM sessions WHERE token=?',tok(x.sid));x.res.setHeader('Set-Cookie','sid=; Path=/; Max-Age=0')},
// Doʻkon egasiga Telegram xabari (ixtiyoriy). Mijoz ismi va telefoni yuborilmaydi
tell(text){if(!E.TELEGRAM_BOT_TOKEN||!E.TELEGRAM_CHAT_ID)return;fetch(`${E.TELEGRAM_API||'https://api.telegram.org'}/bot${E.TELEGRAM_BOT_TOKEN}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:E.TELEGRAM_CHAT_ID,text}),signal:AbortSignal.timeout(8000)}).then(r=>r.ok||console.error('Telegram xabari ketmadi:',r.status)).catch(e=>console.error('Telegram xabari ketmadi:',e.name))}};
export const shop=makeShop(S);
export const DATAJS=()=>new Function(readFileSync(new URL('../data.js',import.meta.url),'utf8')+';return{ITEMS,POINTS,CATS,BANNERS}')();
shop.base(DATAJS());

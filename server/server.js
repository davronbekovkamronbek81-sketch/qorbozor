import {createServer} from 'node:http';
import {randomBytes,createHash,scrypt,timingSafeEqual} from 'node:crypto';
import {promisify} from 'node:util';
import {readFileSync,createReadStream,existsSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {db,DATA,get,all,run,tx} from './db.js';
import {Bad,create,cancel,refunded,setStatus,askReturn,sweep,order,payable,str,tel,SHIP,FREE} from './orders.js';
import {online,payUrl,payme,click} from './payments.js';

const E=process.env,PORT=+(E.PORT||3000),BASE=(E.BASE_URL||`http://localhost:${PORT}`).replace(/\/+$/,''),ORIGIN=new URL(BASE).origin,HTTPS=BASE.startsWith('https:'),PAGE=readFileSync(new URL('../public/index.html',import.meta.url),'utf8');
const CATS=['bayram','elektronika','texnika','kiyim','poyabzal','gozallik','uy','bolalar','sport','oziq','kitob','avto'];
const kdf=promisify(scrypt),hash=async(p,s=randomBytes(16).toString('hex'))=>s+':'+(await kdf(p,s,64)).toString('hex'),good=async(p,h)=>{const a=Buffer.from(await hash(p,h.split(':')[0])),b=Buffer.from(h);return a.length==b.length&&timingSafeEqual(a,b)};
const DUMMY=await hash('yoʻq'),tok=t=>createHash('sha256').update(t).digest('hex'),MONTH=30*864e5;

// bir manzildan juda koʻp urinishni toʻxtatadi
const hits=new Map,limit=(k,n,ms)=>{const now=Date.now(),h=hits.get(k);if(!h||h.t<now)hits.set(k,{n:1,t:now+ms});else if(++h.n>n)throw new Bad('Urinishlar koʻpayib ketdi. Birozdan keyin qayta urining.',429)};
setInterval(()=>{const n=Date.now();for(const[k,h]of hits)if(h.t<n)hits.delete(k);try{sweep()}catch(e){console.error(e)}},6e4).unref();sweep();

const prod=p=>({id:p.id,nm:p.nm,cat:p.cat,sub:p.sub,price:p.price,old:p.old,stock:p.stock,by:p.seller,col:JSON.parse(p.col),siz:JSON.parse(p.siz),art:p.art,d:p.d,sp:JSON.parse(p.sp),img:p.img,status:p.status,r:p.r||0,rn:p.rn||0});
const PQ='SELECT p.*,(SELECT avg(stars) FROM reviews WHERE product_id=p.id) r,(SELECT count(*) FROM reviews WHERE product_id=p.id) rn FROM products p ';
const me=u=>u&&{name:u.name,phone:'+'+u.phone,city:u.city,addr:u.addr,admin:u.role=='admin',state:JSON.parse(u.state)};
const view=o=>({no:o.id,t:o.created,status:o.status,pay:o.pay,ps:o.pay_state,sum:o.sum,way:o.way,to:o.dest,code:o.code,name:o.name,phone:'+'+o.phone,note:o.note,l:all('SELECT product_id i,nm,c,s,q,price pr FROM items WHERE order_id=?',o.id),urls:payable(o)?Object.fromEntries(Object.keys(online).filter(k=>online[k]).map(k=>[k,payUrl(o,k,BASE)])):null});
const user=u=>{if(!u)throw new Bad('Avval hisobingizga kiring',401);return u},admin=u=>{if(u?.role!='admin')throw new Bad('Bu boʻlim faqat administrator uchun',403);return u};
const own=(u,id)=>{const o=order(+id||0);if(!o||o.user_id!=user(u).id)throw new Bad('Buyurtma topilmadi',404);return o};
const int=(v,a,b,t)=>{v=+v;if(!Number.isInteger(v)||v<a||v>b)throw new Bad(t);return v};
function login(res,u){const t=randomBytes(32).toString('base64url');run('INSERT INTO sessions VALUES(?,?,?)',tok(t),u.id,Date.now()+MONTH);res.setHeader('Set-Cookie',`sid=${t}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${MONTH/1e3}${HTTPS?'; Secure':''}`);return me(u)}

const API={
'GET boot':(b,u)=>({me:me(u)||null,products:all(PQ+"WHERE p.status='active' ORDER BY p.id DESC").map(prod),points:all('SELECT id,city c,name n,hours h FROM points WHERE active=1'),online,ship:SHIP,free:FREE,contact:E.SHOP_CONTACT||'',
mine:u?all(PQ+"WHERE p.user_id=? AND p.status!='deleted' ORDER BY p.id DESC",u.id).map(prod):[],sold:u?get("SELECT coalesce(sum(i.q),0) q,coalesce(sum(i.q*i.price),0) s FROM items i JOIN products p ON p.id=i.product_id JOIN orders o ON o.id=i.order_id WHERE p.user_id=? AND o.status IN('new','packed','shipped','done')",u.id):null}),
async'POST register'(b,u,{res,ip}){limit('reg'+ip,10,36e5);const phone=tel(b.phone),name=str(b.name,80),p=String(b.pass??'');if(!name)throw new Bad('Ismingizni yozing');if(p.length<8||p.length>200)throw new Bad('Parol kamida 8 belgidan iborat boʻlsin');const h=await hash(p);if(get('SELECT 1 FROM users WHERE phone=?',phone))throw new Bad('Bu raqam roʻyxatdan oʻtgan. «Kirish»ni bosing.',409);run('INSERT INTO users(phone,name,pass,created)VALUES(?,?,?,?)',phone,name,h,Date.now());return login(res,get('SELECT * FROM users WHERE phone=?',phone))},
async'POST login'(b,_,{res,ip}){const phone=tel(b.phone);limit('ip'+ip,40,9e5);limit('ph'+phone,10,9e5);const u=get('SELECT * FROM users WHERE phone=?',phone),ok=await good(String(b.pass??'').slice(0,200),u?.pass||DUMMY);if(!u||!ok)throw new Bad('Telefon yoki parol notoʻgʻri',401);return login(res,u)},
'POST logout'(b,u,{res,sid}){if(sid)run('DELETE FROM sessions WHERE token=?',tok(sid));res.setHeader('Set-Cookie','sid=; Path=/; Max-Age=0');return{}},
'POST me'(b,u){user(u);const n=str(b.name,80);if(!n)throw new Bad('Ismingizni yozing');run('UPDATE users SET name=?,city=?,addr=? WHERE id=?',n,str(b.city,40),str(b.addr,200),u.id);return{}},
'POST state'(b,u){const s=JSON.stringify({cart:b.cart||[],fav:b.fav||[],cmp:b.cmp||[]});if(s.length>2e4)throw new Bad('Savat juda katta');run('UPDATE users SET state=? WHERE id=?',s,user(u).id);return{}},
'GET orders':(b,u)=>all('SELECT * FROM orders WHERE user_id=? ORDER BY id DESC LIMIT 100',user(u).id).map(view),
'POST orders'(b,u){limit('ord'+user(u).id,30,36e5);const o=view(create(u,b,online));return{...o,url:o.urls?.[o.pay]||''}},
'POST order-cancel':(b,u)=>(cancel(own(u,b.id)),{}),
'POST order-return':(b,u)=>(askReturn(own(u,b.id)),{}),
'GET reviews':(b,u)=>({list:all('SELECT u.name n,r.stars s,r.text t,r.created d FROM reviews r JOIN users u ON u.id=r.user_id WHERE product_id=? ORDER BY r.created DESC LIMIT 100',+b.id||0),can:!!u&&bought(u,+b.id||0)}),
'POST reviews'(b,u){const id=+b.id||0,t=str(b.text,600);if(!bought(user(u),id))throw new Bad('Sharhni mahsulotni sotib olganlar yozadi',403);if(!t)throw new Bad('Sharh matnini yozing');run('INSERT INTO reviews VALUES(?,?,?,?,?) ON CONFLICT DO UPDATE SET stars=excluded.stars,text=excluded.text,created=excluded.created',id,u.id,int(b.stars,1,5,'Bahoni tanlang'),t,Date.now());return{}},
'POST promo'(b,u,{ip}){limit('pr'+ip,30,9e5);const p=get('SELECT * FROM promos WHERE code=?',str(b.code,30).toUpperCase());if(!p)throw new Bad('Bunday promokod yoʻq');return{...p}},
'POST products'(b,u){limit('sell'+user(u).id,60,36e5);if(!CATS.includes(b.cat))throw new Bad('Turkumni tanlang');const nm=str(b.nm,80),by=str(b.by,40);if(!nm||!by)throw new Bad('Nomi va doʻkon nomini yozing');const price=int(b.price,1000,1e9,'Narx 1 000 soʻmdan boshlanadi'),stock=int(b.stock,1,1e5,'Sonini yozing');let img='';if(b.img){const m=/^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(b.img),f=m&&Buffer.from(m[1],'base64');if(!f||f[0]!=0xff||f[1]!=0xd8)throw new Bad('Rasm JPG formatida emas');img='/uploads/'+randomBytes(12).toString('hex')+'.jpg';writeFileSync(join(DATA,img),f)}
const st=u.role=='admin'?'active':'pending';run('INSERT INTO products(user_id,nm,cat,sub,price,stock,seller,col,siz,art,d,sp,img,status,created)VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',u.id,nm,b.cat,str(b.sub,40)||'Boshqalar',price,stock,by,'["asl"]',JSON.stringify(str(b.siz,120).split(',').map(x=>x.trim()).filter(Boolean)),'',str(b.d,600),'[]',img,st,Date.now());return{status:st}},
'POST product'(b,u){const p=get('SELECT * FROM products WHERE id=?',+b.id||0),a=user(u).role=='admin';if(!p||!a&&p.user_id!=u.id)throw new Bad('Mahsulot topilmadi',404);if(b.del)run("UPDATE products SET status='deleted' WHERE id=?",p.id);else{if(b.status){admin(u);if(!['active','hidden'].includes(b.status))throw new Bad('Holat notoʻgʻri');run('UPDATE products SET status=? WHERE id=?',b.status,p.id)}
if(b.price!==undefined){const pr=int(b.price,1000,1e9,'Narx 1 000 soʻmdan boshlanadi'),old=int(b.old||0,0,1e9,'Eski narx notoʻgʻri');run('UPDATE products SET price=?,old=?,stock=? WHERE id=?',pr,old>pr?old:0,int(b.stock,0,1e5,'Soni notoʻgʻri'),p.id)}}return{}},
'GET admin'(b,u){admin(u);return{orders:all('SELECT * FROM orders ORDER BY id DESC LIMIT 300').map(view),products:all(PQ+"WHERE p.status!='deleted' ORDER BY p.status='pending' DESC,p.id DESC").map(prod),promos:all('SELECT * FROM promos'),stat:get("SELECT count(*) n,coalesce(sum(CASE WHEN pay_state='paid' OR(pay='cash' AND status='done') THEN sum END),0) s,coalesce(sum(pay_state='refund'),0) r FROM orders WHERE status!='unpaid'")}},
'POST admin-order'(b,u){admin(u);const o=order(+b.id||0);if(!o)throw new Bad('Buyurtma topilmadi',404);if(b.refunded){if(o.pay_state!='refund')throw new Bad('Qaytariladigan pul yoʻq',409);refunded(o)}else setStatus(o,b.status);return{}},
'POST admin-point'(b,u){admin(u);if(b.del)run('UPDATE points SET active=0 WHERE id=?',+b.del);else{const n=str(b.name,120),h=str(b.hours,40);if(!n||!h)throw new Bad('Manzil va ish vaqtini yozing');run('INSERT INTO points(city,name,hours)VALUES(?,?,?)',str(b.city,40),n,h)}return{}},
'POST admin-promo'(b,u){admin(u);if(b.del)run('DELETE FROM promos WHERE code=?',String(b.del));else{const c=str(b.code,20).toUpperCase();if(!/^[A-Z0-9]{3,20}$/.test(c))throw new Bad('Kod 3 tadan 20 tagacha lotin harfi yoki raqam boʻlsin');run('INSERT OR REPLACE INTO promos VALUES(?,?)',c,int(b.pct,1,90,'Chegirma 1 dan 90 foizgacha'))}return{}}};
const bought=(u,id)=>!!get("SELECT 1 FROM orders o JOIN items i ON i.order_id=o.id WHERE o.user_id=? AND i.product_id=? AND o.status='done'",u.id,id);

const body=(q,max)=>new Promise((ok,no)=>{const l=[];let n=0;q.on('data',c=>{n+=c.length;if(n>max){no(new Bad('Fayl juda katta',413));q.pause()}else l.push(c)});q.on('end',()=>ok(Buffer.concat(l).toString()));q.on('error',no)});
const send=(r,code,o)=>{r.writeHead(code,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});r.end(JSON.stringify(o))};
export const server=createServer(async(q,res)=>{const u=new URL(q.url,'http://x'),path=u.pathname;res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');if(HTTPS)res.setHeader('Strict-Transport-Security','max-age=31536000');try{
if(path=='/pay/payme'&&q.method=='POST')return send(res,200,payme(q.headers.authorization,await body(q,1e5)));
if(/^\/pay\/click(\/prepare|\/complete)?$/.test(path)&&q.method=='POST')return send(res,200,click(Object.fromEntries(new URLSearchParams(await body(q,1e5)))));
if(path.startsWith('/api/')){const h=Object.hasOwn(API,q.method+' '+path.slice(5))&&API[q.method+' '+path.slice(5)];if(!h)throw new Bad('Topilmadi',404);
let b=Object.fromEntries(u.searchParams);if(q.method=='POST'){if(q.headers.origin&&q.headers.origin!=ORIGIN||!/^application\/json/.test(q.headers['content-type']||''))throw new Bad('Soʻrov boshqa saytdan keldi',403);try{b=JSON.parse(await body(q,2e6))}catch(e){throw e instanceof Bad?e:new Bad('Soʻrov notoʻgʻri')}if(!b||typeof b!='object')throw new Bad('Soʻrov notoʻgʻri')}
const sid=/(?:^|; )sid=([\w-]+)/.exec(q.headers.cookie||'')?.[1],usr=sid&&get('SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token=? AND s.expires>?',tok(sid),Date.now()),ip=E.TRUST_PROXY=='1'&&q.headers['x-forwarded-for']?.split(',').pop().trim()||q.socket.remoteAddress;return send(res,200,await h(b,usr,{res,sid,ip}))}
if(q.method!='GET'&&q.method!='HEAD')throw new Bad('Topilmadi',404);
if(/^\/uploads\/[a-f0-9]{24}\.jpg$/.test(path)&&existsSync(join(DATA,path))){res.writeHead(200,{'Content-Type':'image/jpeg','Cache-Control':'public,max-age=31536000,immutable'});return createReadStream(join(DATA,path)).pipe(res)}
if(/^\/img\/[a-z-]+\.jpg$/.test(path)&&existsSync(new URL('../public'+path,import.meta.url))){res.writeHead(200,{'Content-Type':'image/jpeg','Cache-Control':'public,max-age=86400'});return createReadStream(new URL('../public'+path,import.meta.url)).pipe(res)}
if(path=='/healthz')return send(res,200,{ok:!!get('SELECT 1 x')});
if(path=='/'){const n=randomBytes(16).toString('base64');res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache','Content-Security-Policy':`default-src 'self';script-src 'nonce-${n}';style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;font-src https://fonts.gstatic.com;img-src 'self' data: blob:;frame-ancestors 'none';base-uri 'none';form-action 'self'`});return res.end(PAGE.replace('<script>',()=>`<script nonce="${n}">`))}
throw new Bad('Topilmadi',404)}catch(e){if(!(e instanceof Bad))console.error(e);if(!res.headersSent)send(res,e instanceof Bad?e.code:500,{error:e instanceof Bad?e.message:'Serverda xato yuz berdi. Birozdan keyin qayta urining.'})}});
server.listen(PORT,()=>console.log(`Qorbozor: ${BASE}\nPayme: ${online.payme?'ulangan'+(E.PAYME_TEST=='1'?' (sinov)':''):'kalit yoʻq'}, Click: ${online.click?'ulangan':'kalit yoʻq'}`));
for(const s of['SIGINT','SIGTERM'])process.on(s,()=>{server.close();server.closeAllConnections();db.close();process.exit(0)});

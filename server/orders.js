import {randomInt} from 'node:crypto';
import {get,all,run,tx} from './db.js';
export class Bad extends Error{constructor(m,code=400){super(m);this.code=code}}
export const SHIP=+(process.env.SHIP_PRICE||25000),FREE=+(process.env.SHIP_FREE_FROM||500000),HOLD=+(process.env.UNPAID_MINUTES||60)*6e4,PAYME_TTL=43200000;

const restock=o=>{if(!o.held)return;for(const i of all('SELECT * FROM items WHERE order_id=?',o.id))run('UPDATE products SET stock=stock+? WHERE id=?',i.q,i.product_id);run('UPDATE orders SET held=0 WHERE id=?',o.id)};
export const order=id=>get('SELECT * FROM orders WHERE id=?',id);
export const payable=o=>o&&o.status=='unpaid'&&o.pay_state=='waiting';

// Narx, chegirma va qoldiq faqat bazadan olinadi, brauzer yuborgan narxga ishonilmaydi
export function create(user,b,online){return tx(()=>{
if(!Array.isArray(b.items)||!b.items.length||b.items.length>50)throw new Bad('Savat boʻsh');
let sum=0;const l=b.items.map(x=>{const p=get("SELECT * FROM products WHERE id=? AND status='active'",+x.i||0),q=+x.q;if(!p)throw new Bad('Savatdagi mahsulotlardan biri sotuvdan olingan',409);if(!Number.isInteger(q)||q<1||q>1000)throw new Bad('Soni notoʻgʻri');const siz=JSON.parse(p.siz),col=JSON.parse(p.col),c=+x.c||0,s=String(x.s||'');if(siz.length?!siz.includes(s):s)throw new Bad(`«${p.nm}» uchun oʻlchamni tanlang`);if(!(c in col))throw new Bad('Rang notoʻgʻri');
if(!run('UPDATE products SET stock=stock-? WHERE id=? AND stock>=?',q,p.id,q).changes)throw new Bad(`«${p.nm}» omborda ${p.stock} dona qoldi`,409);sum+=p.price*q;return{p,q,c,s}});
let promo='';if(b.promo){const r=get('SELECT * FROM promos WHERE code=?',String(b.promo).toUpperCase());if(!r)throw new Bad('Bu promokod ishlamaydi');promo=r.code;sum-=Math.round(sum*r.pct/100)}
let way,dest;if(b.way=='point'){const p=get('SELECT * FROM points WHERE id=? AND active=1',+b.point||0);if(!p)throw new Bad('Punktni tanlang');way='point';dest=p.city+', '+p.name}else{const a=str(b.addr,200);if(!a)throw new Bad('Manzilni yozing');way='door';dest=str(b.city,40)+', '+a}
const ship=way=='point'||sum>=FREE?0:SHIP,pay=b.pay;if(pay!='cash'&&!online[pay])throw new Bad('Bu toʻlov usuli ulanmagan');
const name=str(b.name,80),phone=tel(b.phone),now=Date.now(),on=pay!='cash';if(!name)throw new Bad('Ismingizni yozing');
const id=Number(run('INSERT INTO orders(user_id,status,pay,pay_state,sum,ship,promo,way,dest,name,phone,note,code,created,expires)VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',user.id,on?'unpaid':'new',pay,on?'waiting':'none',sum+ship,ship,promo,way,dest,name,phone,str(b.note,400),String(randomInt(1000,10000)),now,on?now+HOLD:0).lastInsertRowid);
for(const x of l)run('INSERT INTO items VALUES(?,?,?,?,?,?,?)',id,x.p.id,x.p.nm,x.c,x.s,x.q,x.p.price);return order(id)})}
export const str=(s,n)=>String(s??'').trim().slice(0,n);
export function tel(s){let d=String(s??'').replace(/\D/g,'');if(d.length==9)d='998'+d;if(!/^998\d{9}$/.test(d))throw new Bad('Telefon raqamini toʻliq yozing, masalan +998 90 555 00 00');return d}

export function paid(o,via){run("UPDATE orders SET status='new',pay_state='paid',pay=?,expires=0 WHERE id=?",via,o.id)}
// Toʻlangan buyurtma bekor boʻlsa pul_state='refund': pulni Payme yoki Click kabinetidan qaytarish kerak
export const cancel=o=>tx(()=>{if(!['unpaid','new'].includes(o.status))throw new Bad('Buyurtma yigʻib boʻlingan, endi bekor qilib boʻlmaydi',409);restock(o);run("UPDATE orders SET status='cancelled',pay_state=CASE pay_state WHEN 'paid' THEN 'refund' WHEN 'waiting' THEN 'none' ELSE pay_state END WHERE id=?",o.id)});
export function refunded(o){tx(()=>{restock(o);run("UPDATE orders SET status='cancelled',pay_state='refunded' WHERE id=?",o.id)})}
const NEXT={new:['packed','cancelled'],packed:['shipped','cancelled'],shipped:['done','cancelled'],done:[],return:['cancelled','done'],unpaid:['cancelled'],cancelled:[]};
export const setStatus=(o,s)=>tx(()=>{if(!NEXT[o.status].includes(s))throw new Bad('Bu holatga oʻtkazib boʻlmaydi',409);if(s=='cancelled')restock(o);if(s=='done')run('UPDATE orders SET held=0 WHERE id=?',o.id);run("UPDATE orders SET status=?,pay_state=CASE WHEN ?='cancelled' AND pay_state='paid' THEN 'refund' WHEN ?='cancelled' AND pay_state='waiting' THEN 'none' ELSE pay_state END WHERE id=?",s,s,s,o.id)});
export const askReturn=o=>{if(o.status!='done')throw new Bad('Faqat topshirilgan buyurtmani qaytarish mumkin',409);run("UPDATE orders SET status='return' WHERE id=?",o.id)};

// Muddati oʻtgan toʻlovlar yopiladi, mahsulot omborga qaytadi
export function sweep(now=Date.now()){tx(()=>{run('UPDATE payme SET state=-1,reason=4,cancelled=? WHERE state=1 AND created<?',now,now-PAYME_TTL);
for(const o of all("SELECT * FROM orders WHERE status='unpaid' AND expires<? AND NOT EXISTS(SELECT 1 FROM payme WHERE order_id=orders.id AND state=1)",now))cancel(o);run('DELETE FROM sessions WHERE expires<?',now)})}

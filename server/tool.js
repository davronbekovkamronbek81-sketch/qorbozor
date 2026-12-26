// npm run admin -- +998901234567   administrator yaratadi yoki parolini yangilaydi
// npm run seed                     namuna mahsulot, punkt va promokod qoʻshadi
// npm run unseed                   namunalarni yashiradi
// npm run backup                   bazaning nusxasini data/ ichiga yozadi
import {randomBytes,scryptSync} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {db,DATA,get,run,tx} from './db.js';
import {tel} from './orders.js';
const[,,cmd,arg]=process.argv;
if(cmd=='admin'){const p=tel(arg),pass=randomBytes(9).toString('base64url'),s=randomBytes(16).toString('hex'),h=s+':'+scryptSync(pass,s,64).toString('hex');run("INSERT INTO users(phone,name,pass,role,created)VALUES(?,'Administrator',?,'admin',?) ON CONFLICT(phone) DO UPDATE SET role='admin',pass=excluded.pass",p,h,Date.now());run('DELETE FROM sessions WHERE user_id=(SELECT id FROM users WHERE phone=?)',p);console.log(`Administrator: +${p}\nParol: ${pass}\nParolni saqlab qoʻying, u qayta koʻrsatilmaydi.`)}
else if(cmd=='seed'){if(get('SELECT 1 FROM products'))throw Error('Bazada mahsulot bor, namuna qoʻshilmadi');const{BASE,POINTS}=new Function(readFileSync(new URL('../data.js',import.meta.url),'utf8')+';return{BASE,POINTS}')();tx(()=>{for(const p of[...BASE].reverse())run("INSERT INTO products(nm,cat,sub,price,old,stock,seller,col,siz,art,d,sp,img,status,created)VALUES(?,?,?,?,?,?,?,?,?,'',?,?,?,'active',?)",p.nm,p.cat,p.sub,p.price,p.old,p.stock,p.by,JSON.stringify(p.col),JSON.stringify(p.siz),p.d,JSON.stringify(p.sp),p.img,Date.now());for(const p of POINTS)run('INSERT INTO points(city,name,hours)VALUES(?,?,?)',p.c,p.n,p.h);run("INSERT OR IGNORE INTO promos VALUES('QOR10',10)")});console.log(`${BASE.length} ta namuna mahsulot qoʻshildi. Haqiqiy savdodan oldin: npm run unseed`)}
else if(cmd=='unseed'){tx(()=>{run("UPDATE products SET status='deleted' WHERE user_id IS NULL");run("UPDATE points SET active=0 WHERE name IN('Markaziy punkt','Bozor yonidagi punkt','Vokzal yonidagi punkt')");run("DELETE FROM promos WHERE code='QOR10'")});console.log('Namunalar olib tashlandi')}
else if(cmd=='backup'){const f=join(DATA,`nusxa-${new Date().toISOString().replace(/[:.]/g,'-')}.db`);run('VACUUM INTO ?',f);console.log(f)}
else console.log('Buyruqlar: admin, seed, unseed, backup');
db.close();

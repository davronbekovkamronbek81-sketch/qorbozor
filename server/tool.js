// npm run admin -- +998901234567   administrator yaratadi yoki parolini yangilaydi
// npm run seed                     namuna mahsulot, punkt va promokod qoʻshadi
// npm run unseed                   namunalarni yashiradi
// npm run backup                   bazaning nusxasini data/ ichiga yozadi
import {randomBytes} from 'node:crypto';
import {join} from 'node:path';
import {db,DATA,run} from './db.js';
import {shop,hash,S,DATAJS} from './shop.js';
const[,,cmd,arg]=process.argv;
if(cmd=='admin'){const p=shop.tel(arg),pass=randomBytes(9).toString('base64url');run("INSERT INTO users(phone,name,pass,role,ref,created)VALUES(?,'Administrator',?,'admin',?,?) ON CONFLICT(phone) DO UPDATE SET role='admin',blocked=0,pass=excluded.pass",p,await hash(pass),S.id(6),Date.now());run('DELETE FROM sessions WHERE user_id=(SELECT id FROM users WHERE phone=?)',p);console.log(`Administrator: +${p}\nParol: ${pass}\nParolni saqlab qoʻying, u qayta koʻrsatilmaydi.`)}
else if(cmd=='seed'){const D=DATAJS();shop.seed(D);console.log(`${D.ITEMS.length} ta namuna mahsulot qoʻshildi. Haqiqiy savdodan oldin: npm run unseed`)}
else if(cmd=='unseed'){shop.unseed();console.log('Namunalar olib tashlandi')}
else if(cmd=='backup'){const f=join(DATA,`nusxa-${new Date().toISOString().replace(/[:.]/g,'-')}.db`);run('VACUUM INTO ?',f);console.log(f)}
else console.log('Buyruqlar: admin, seed, unseed, backup');
db.close();

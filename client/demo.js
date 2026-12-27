/* ---- sinov sayti: server oʻrniga shu yadro brauzer ichidagi SQLite bilan ishlaydi ---- */
let DB,SHOP,memo=new Map,DS={online:{payme:true,click:true}},sess=0,svT;
const DEMOROLE=()=>ME.role=='admin'?'admin':ME.shop?'seller':'user';
const idb=(m,f)=>new Promise((ok,no)=>{const r=indexedDB.open('qorbozor-sinov-3',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onerror=()=>no(r.error);r.onsuccess=()=>{const q=f(r.result.transaction('f',m).objectStore('f'));q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)}});
const keepDb=()=>{clearTimeout(svT);svT=setTimeout(()=>{const db=DB.export();memo.clear();DB.run('PRAGMA foreign_keys=ON');idb('readwrite',s=>s.put({db,sess},'baza')).catch(()=>{})},400)};
async function demoStart(){const SQL=await initSqlJs();let old=null;try{old=await idb('readonly',s=>s.get('baza'))}catch{}
DB=new SQL.Database(old?.db);const st=q=>{let s=memo.get(q);if(!s)memo.set(q,s=DB.prepare(q));return s},rows=(q,a,one)=>{const s=st(q),l=[];try{s.bind(a);while(s.step()){l.push(s.getAsObject());if(one)break}}finally{s.reset()}return l};let depth=0;
const run=(q,...a)=>{const s=st(q);try{s.bind(a);while(s.step());}finally{s.reset()}return{changes:DB.getRowsModified(),lastInsertRowid:DB.exec('SELECT last_insert_rowid()')[0].values[0][0]}};
const rnd=n=>crypto.getRandomValues(new Uint32Array(1))[0]%n,AZ='ABCDEFGHJKMNPQRSTUVWXYZ23456789',hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const hash=async(p,s=hex(crypto.getRandomValues(new Uint8Array(16))))=>s+':'+(crypto.subtle?hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode(s),iterations:6e4},await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveBits']),256)):'0');
Object.assign(DS,{get:(q,...a)=>rows(q,a,1)[0],all:(q,...a)=>rows(q,a),run,tx(f){if(depth)return f();DB.run('BEGIN');depth=1;try{const r=f();DB.run('COMMIT');return r}catch(e){DB.run('ROLLBACK');throw e}finally{depth=0}},hash,good:async(p,h)=>!!h&&h==await hash(p,h.split(':')[0]),limit(){},payUrl:()=>'#tolov',digits:n=>String(10**(n-1)+rnd(9*10**(n-1))),id:n=>Array.from({length:n},()=>AZ[rnd(AZ.length)]).join(''),saveImg:x=>x,tell(){},login(x,u){sess=u.id},logout(){sess=0},midnight:()=>new Date().setHours(24,0,0,0)});
DB.run('PRAGMA foreign_keys=ON;'+SCHEMA);SHOP=makeShop(DS);sess=old?.sess||0;
if(!DS.get('SELECT 1 FROM products'))await demoSeed();
// sotuvdan olingan namuna, avval ochgan qurilmalarda ham yoʻqolsin
run("UPDATE products SET status='deleted',imgs='[]' WHERE sample=1 AND nm='Shisha archa shari'");
// namuna aksiyalar har kuni yangilanadi, eskirgan toʻlovlar yopiladi
run('UPDATE products SET until=? WHERE sample=1 AND deal>0 AND until<?',DS.midnight(),Date.now());SHOP.sweep();keepDb();setInterval(()=>SHOP.sweep(),6e4)}
const who=()=>sess?DS.get('SELECT * FROM users WHERE id=? AND blocked=0',sess):undefined;
async function local(p,b){const[path,qs]=p.split('?'),q=b?JSON.parse(JSON.stringify(b)):Object.fromEntries(new URLSearchParams(qs)),x={ip:'',sid:''};
if(path=='demo-role'){sess=DS.get('SELECT id FROM users WHERE phone=?',{user:'998900000001',seller:'998900000002',admin:'998900000003'}[b.role]).id;keepDb();return{}}
if(path=='demo-paid'){const o=SHOP.order(+b.id);if(o?.user_id!=sess||!SHOP.payable(o))throw new Bad('Bu buyurtma toʻlovni kutmayapti',409);DS.tx(()=>SHOP.paid(o,o.pay));keepDb();return{}}
const r=JSON.parse(JSON.stringify(await SHOP.API[(b?'POST ':'GET ')+path](q,who(),x)));if(b||path=='notes'||/^chat/.test(path))keepDb();return r}
// namuna hisoblar va 60 kunlik oʻylab topilgan savdo
async function demoSeed(){const{run,get,all}=DS,day=864e5,now=Date.now();SHOP.seed({ITEMS,POINTS,CATS,BANNERS},true);const h=await DS.hash('sinov12345');
const mk=(phone,name,role='user',ago=70)=>{run('INSERT INTO users(phone,name,pass,role,ref,created)VALUES(?,?,?,?,?,?)',phone,name,h,role,DS.id(6),now-ago*day);return get('SELECT * FROM users WHERE phone=?',phone)};
const me=mk('998900000001','Namuna Xaridor'),sl=mk('998900000002','Namuna Sotuvchi');mk('998900000003','Namuna Administrator','admin');const cl=Array.from({length:14},(_,i)=>mk('9989011100'+z2(i),'Mijoz '+(i+1),'user',5+i*4));
run("UPDATE shops SET user_id=?,about='Uy va oshxona uchun idish, yostiq va savatlar.' WHERE name='Rishton uyi'",sl.id);run("INSERT INTO settings VALUES('plan','1')");
const S0=seed=>()=>(seed=(seed*16807)%2147483647)/2147483647,r=S0(20261226),vs=all('SELECT v.id v,p.id p,p.n0 n,p.price c FROM variants v JOIN products p ON p.id=v.product_id WHERE v.stock>12 AND p.price<700000');
const place=(u,ago,items,pay,to)=>{const o=SHOP.create(u,{items,way:'point',point:1+Math.floor(r()*3),pay,name:u.name,phone:u.phone}),t=Math.round(now-ago*day);run('UPDATE orders SET created=? WHERE id=?',t,o.id);if(pay!='cash'&&to.length)SHOP.paid(SHOP.order(o.id),pay);for(const s of to)SHOP.setStatus(SHOP.order(o.id),s,o.code);all('SELECT rowid k FROM history WHERE order_id=? ORDER BY rowid',o.id).forEach((x,i)=>run('UPDATE history SET t=? WHERE rowid=?',Math.min(now,t+i*7*36e5),x.k));return o};
DS.tx(()=>{for(let d=59;d>=0;d--)for(let k=0;k<1+Math.floor(r()*(d<30?3.4:2.6));k++){const items=[...new Set(Array.from({length:1+Math.floor(r()*3)},()=>vs[Math.floor(r()*vs.length)].v))].map(v=>({v,q:1}));try{place(cl[Math.floor(r()*cl.length)],d+r()*.4,items,r()<.45?'payme':r()<.4?'click':'cash',d>2?['packed','shipped','ready','done']:d==2?['packed','shipped']:[])}catch(e){if(!(e instanceof Bad))throw e}}
const of=n=>get('SELECT v.id FROM variants v JOIN products p ON p.id=v.product_id WHERE p.nm=? ORDER BY v.id LIMIT 1',n).id;place(me,6,[{v:of('Gulli chinni choynak'),q:1},{v:of('Mandarin, 1 kg'),q:2}],'payme',['packed','shipped','ready','done']);place(me,1,[{v:of('Jun sharf'),q:1}],'cash',['packed','shipped','ready']);
run('DELETE FROM notes');SHOP.note(me.id,'Jun sharf punktga yetib keldi','buyurtmalar');SHOP.bonus(me.id,50000,'Sinov uchun sovgʻa');
const pr=get("SELECT id FROM products WHERE nm='Oq kosalar, 4 dona'").id;run('INSERT INTO questions(product_id,user_id,text,created)VALUES(?,?,?,?)',pr,cl[0].id,'Mikrotoʻlqinli pechga qoʻysa boʻladimi?',now-day);run('INSERT INTO messages(user_id,staff,text,created)VALUES(?,0,?,?)',cl[1].id,'Buyurtmamni boshqa punktga oʻtkazsa boʻladimi?',now-36e5);
const s2=get("SELECT id FROM shops WHERE name='Rishton uyi'").id;run("INSERT INTO products(shop_id,nm,cat,sub,price,d,sp,imgs,created)VALUES(?,'Chinni kosa toʻplami','uy','Idishlar',210000,'Tekshiruvni sinash uchun namuna mahsulot.','[]','[\"img/kosa-oq-3.webp\"]',?)",s2,now);run('INSERT INTO variants(product_id,stock)VALUES(last_insert_rowid(),15)')})}

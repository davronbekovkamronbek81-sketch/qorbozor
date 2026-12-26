// Payme Merchant API va Click SHOP API
import {createHash,timingSafeEqual} from 'node:crypto';
import {get,all,run,tx} from './db.js';
import {shop,S,BASE} from './shop.js';
import {PAYME_TTL} from './core.js';
const{order,payable,paid,refunded}=shop;
const E=process.env,sha=s=>createHash('sha256').update(String(s)).digest(),same=(a,b)=>timingSafeEqual(sha(a),sha(b));
export const online={payme:!!(E.PAYME_MERCHANT_ID&&E.PAYME_KEY),click:!!(E.CLICK_MERCHANT_ID&&E.CLICK_SERVICE_ID&&E.CLICK_SECRET_KEY)};
function payUrl(o,via){const back=BASE+'/#buyurtmalar';
if(via=='payme')return(E.PAYME_TEST=='1'?'https://checkout.test.paycom.uz/':'https://checkout.paycom.uz/')+Buffer.from(`m=${E.PAYME_MERCHANT_ID};ac.order_id=${o.id};a=${o.sum*100};c=${back}`).toString('base64');
return'https://my.click.uz/services/pay?'+new URLSearchParams({service_id:E.CLICK_SERVICE_ID,merchant_id:E.CLICK_MERCHANT_ID,amount:o.sum.toFixed(2),transaction_param:String(o.id),return_url:back})}
S.online=online;S.payUrl=payUrl;

/* ---- Payme ---- */
class Rpc extends Error{constructor(code,uz,ru,en,data){super(en);this.e={code,message:{uz,ru,en},...(data?{data}:{})}}}
const noOrder=()=>new Rpc(-31050,'Buyurtma topilmadi','Заказ не найден','Order not found','order_id'),
busy=()=>new Rpc(-31051,'Buyurtma toʻlovni kutmayapti','Заказ не ожидает оплаты','Order is not awaiting payment','order_id'),
noTx=()=>new Rpc(-31003,'Tranzaksiya topilmadi','Транзакция не найдена','Transaction not found'),
cant=()=>new Rpc(-31008,'Amalni bajarib boʻlmaydi','Невозможно выполнить операцию','Cannot perform operation');
const find=p=>{const t=typeof p.id=='string'&&get('SELECT * FROM payme WHERE id=?',p.id);if(!t)throw noTx();return t};
const drop=(t,reason,state=-1)=>{const now=Date.now();run('UPDATE payme SET state=?,reason=?,cancelled=? WHERE n=?',state,reason,now,t.n);return{transaction:String(t.n),cancel_time:now,state}};
function check(p){const id=String(p.account?.order_id??''),o=/^\d{1,12}$/.test(id)&&order(+id);if(!o)throw noOrder();if(p.amount!==o.sum*100)throw new Rpc(-31001,'Summa notoʻgʻri','Неверная сумма','Incorrect amount');if(!payable(o))throw busy();return o}
const M={
CheckPerformTransaction(p){check(p);return{allow:true}},
CreateTransaction(p){const now=Date.now(),t=get('SELECT * FROM payme WHERE id=?',String(p.id));
if(t){if(t.state!=1)throw cant();if(now-t.created>PAYME_TTL){drop(t,4);return cant()}return{create_time:t.created,transaction:String(t.n),state:1}}
const o=check(p);if(get('SELECT 1 FROM payme WHERE order_id=? AND state=1',o.id))throw busy();if(!Number.isInteger(p.time)||now-p.time>PAYME_TTL)throw cant();
const n=run('INSERT INTO payme(id,order_id,amount,time,state,created)VALUES(?,?,?,?,1,?)',String(p.id),o.id,p.amount,p.time,now).lastInsertRowid;return{create_time:now,transaction:String(n),state:1}},
PerformTransaction(p){const t=find(p);if(t.state==2)return{transaction:String(t.n),perform_time:t.performed,state:2};if(t.state!=1)throw cant();const now=Date.now(),o=order(t.order_id);
if(now-t.created>PAYME_TTL){drop(t,4);return cant()}if(!payable(o)){drop(t,10);return cant()}
run('UPDATE payme SET state=2,performed=? WHERE n=?',now,t.n);paid(o,'payme');return{transaction:String(t.n),perform_time:now,state:2}},
CancelTransaction(p){const t=find(p);if(t.state<0)return{transaction:String(t.n),cancel_time:t.cancelled,state:t.state};const r=Number.isInteger(p.reason)?p.reason:10;if(t.state==1)return drop(t,r);
const o=order(t.order_id);if(o.status=='done')throw new Rpc(-31007,'Buyurtma topshirilgan, bekor qilib boʻlmaydi','Заказ выполнен, отмена невозможна','Order is completed, cannot cancel');refunded(o);return drop(t,r,-2)},
CheckTransaction(p){const t=find(p);return{create_time:t.created,perform_time:t.performed,cancel_time:t.cancelled,transaction:String(t.n),state:t.state,reason:t.reason}},
GetStatement(p){return{transactions:all('SELECT * FROM payme WHERE time>=? AND time<=? ORDER BY time',+p.from||0,+p.to||0).map(t=>({id:t.id,time:t.time,amount:t.amount,account:{order_id:String(t.order_id)},create_time:t.created,perform_time:t.performed,cancel_time:t.cancelled,transaction:String(t.n),state:t.state,reason:t.reason}))}}};
export function payme(auth,raw){let id=null;try{
if(!online.payme||!/^Basic /.test(auth||'')||!same(Buffer.from(auth.slice(6),'base64').toString(),'Paycom:'+E.PAYME_KEY))throw new Rpc(-32504,'Ruxsat yoʻq','Недостаточно привилегий','Insufficient privilege');
let b;try{b=JSON.parse(raw)}catch{throw new Rpc(-32700,'JSON xato','Ошибка JSON','Parse error')}id=b?.id??null;
if(!b||!Object.hasOwn(M,b.method))throw new Rpc(-32601,'Usul topilmadi','Метод не найден','Method not found',String(b?.method));
// drop() saqlanib qolishi uchun ayrim xatolar return bilan qaytadi
const r=tx(()=>M[b.method](b.params||{}));if(r instanceof Rpc)throw r;return{jsonrpc:'2.0',id,result:r}
}catch(e){if(e instanceof Rpc)return{jsonrpc:'2.0',id,error:e.e};console.error('payme',e);return{jsonrpc:'2.0',id,error:{code:-32400,message:{uz:'Tizim xatosi',ru:'Системная ошибка',en:'Internal error'}}}}}

/* ---- Click ---- */
export function click(b){const out=(error,error_note,x={})=>({click_trans_id:b.click_trans_id,merchant_trans_id:b.merchant_trans_id,...x,error,error_note});
try{return tx(()=>{const act=b.action,need=['click_trans_id','service_id','click_paydoc_id','merchant_trans_id','amount','action','error','sign_time','sign_string',...(act=='1'?['merchant_prepare_id']:[])];
if(!online.click||need.some(k=>b[k]===undefined))return out(-8,'Error in request from click');
const sign=createHash('md5').update(b.click_trans_id+b.service_id+E.CLICK_SECRET_KEY+b.merchant_trans_id+(act=='1'?b.merchant_prepare_id:'')+b.amount+act+b.sign_time).digest('hex');
if(!same(sign,b.sign_string)||b.service_id!=E.CLICK_SERVICE_ID)return out(-1,'SIGN CHECK FAILED!');if(act!='0'&&act!='1')return out(-3,'Action not found');
const o=/^\d{1,12}$/.test(b.merchant_trans_id)&&order(+b.merchant_trans_id);if(!o)return out(-5,'Order does not exist');
if(!(Math.abs(+b.amount-o.sum)<.01))return out(-2,'Incorrect parameter amount');
let t=get('SELECT * FROM click WHERE trans=?',b.click_trans_id);
if(act=='1'){if(!t||t.order_id!=o.id||String(t.id)!=b.merchant_prepare_id)return out(-6,'Transaction does not exist');const x={merchant_confirm_id:t.id};if(t.state==2)return out(-4,'Already paid',x);if(t.state<0)return out(-9,'Transaction cancelled',x);
if(+b.error<0){run('UPDATE click SET state=-1 WHERE id=?',t.id);return out(-9,'Transaction cancelled',x)}if(o.pay_state=='paid')return out(-4,'Already paid',x);if(!payable(o)){run('UPDATE click SET state=-1 WHERE id=?',t.id);return out(-9,'Transaction cancelled',x)}
run('UPDATE click SET state=2 WHERE id=?',t.id);paid(o,'click');return out(0,'Success',x)}
if(o.pay_state=='paid')return out(-4,'Already paid');if(!payable(o)||t?.state<0)return out(-9,'Transaction cancelled');if(t&&t.order_id!=o.id)return out(-8,'Error in request from click');
if(!t){run('INSERT INTO click(trans,paydoc,order_id,state,created)VALUES(?,?,?,1,?)',b.click_trans_id,b.click_paydoc_id,o.id,Date.now());t=get('SELECT * FROM click WHERE trans=?',b.click_trans_id);run('UPDATE orders SET expires=max(expires,?) WHERE id=?',Date.now()+18e5,o.id)}
return out(0,'Success',{merchant_prepare_id:t.id})})}catch(e){console.error('click',e);return out(-7,'Failed to update order')}}

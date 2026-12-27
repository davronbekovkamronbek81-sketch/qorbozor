import {createServer} from 'node:http';
import {randomBytes} from 'node:crypto';
import {readFileSync,createReadStream,existsSync} from 'node:fs';
import {join} from 'node:path';
import {db,DATA,get} from './db.js';
import {Bad} from './core.js';
import {shop,PORT,BASE,HTTPS,tok,clean} from './shop.js';
import {online,payme,click} from './payments.js';
import {bot,startBot,stopBot} from './telegram.js';
const E=process.env,ORIGIN=new URL(BASE).origin,PAGE=readFileSync(new URL('../public/index.html',import.meta.url),'utf8'),{API}=shop;
const tidy=()=>{clean();try{shop.sweep()}catch(e){console.error(e)}};setInterval(tidy,6e4).unref();tidy();
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const body=(q,max)=>new Promise((ok,no)=>{const l=[];let n=0;q.on('data',c=>{n+=c.length;if(n>max){no(new Bad('Fayl juda katta',413));q.pause()}else l.push(c)});q.on('end',()=>ok(Buffer.concat(l).toString()));q.on('error',no)});
const send=(r,code,o)=>{r.writeHead(code,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});r.end(JSON.stringify(o))};
const text=(r,type,t)=>{r.writeHead(200,{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-cache'});r.end(t)};
// Mahsulot sahifasi qidiruv tizimlari va ulashilgan havolalar uchun oʻz sarlavhasi bilan chiqadi
function page(res,p){const n=randomBytes(16).toString('base64');let h=PAGE.replace('<script>',()=>`<script nonce="${n}">`);if(p){const img=p.imgs[0]?BASE+'/'+p.imgs[0].replace(/^\//,''):'',cost=p.deal&&p.until>Date.now()?p.deal:p.price,ld=JSON.stringify({'@context':'https://schema.org','@type':'Product',name:p.nm,description:p.d,image:img,offers:{'@type':'Offer',price:cost,priceCurrency:'UZS',availability:'https://schema.org/'+(p.stock?'InStock':'OutOfStock')},...(p.rn?{aggregateRating:{'@type':'AggregateRating',ratingValue:p.r.toFixed(1),reviewCount:p.rn}}:{})}).replace(/</g,'\\u003c');
h=h.replace(/<title>.*?<\/title>/,()=>`<title>${esc(p.nm)} | PRO MARKET</title><link rel="canonical" href="${BASE}/p/${p.id}"><meta property="og:type" content="product"><meta property="og:title" content="${esc(p.nm)}"><meta property="og:image" content="${esc(img)}"><meta property="og:description" content="${esc(p.d.slice(0,160))}"><script type="application/ld+json" nonce="${n}">${ld}</script>`).replace(/<meta name="description"[^>]*>/,()=>`<meta name="description" content="${esc(p.d.slice(0,160))}">`).replace('<main',()=>`<main data-open="mahsulot-${p.id}"`)}
res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache','Content-Security-Policy':`default-src 'self';script-src 'nonce-${n}'${bot.on?' https://telegram.org':''};style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;font-src https://fonts.gstatic.com;img-src 'self' data: blob:;frame-ancestors ${bot.on?'https://web.telegram.org':"'none'"};base-uri 'self';form-action 'self'`});res.end(h.replace('<head>','<head><base href="/">'))}
const file=(res,f,type)=>{res.writeHead(200,{'Content-Type':type,'Cache-Control':'public,max-age=604800'});createReadStream(f).pipe(res)};
export const server=createServer(async(q,res)=>{const u=new URL(q.url,'http://x'),path=u.pathname;res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');if(HTTPS)res.setHeader('Strict-Transport-Security','max-age=31536000');try{
if(path=='/pay/payme'&&q.method=='POST')return send(res,200,payme(q.headers.authorization,await body(q,1e5)));
if(/^\/pay\/click(\/prepare|\/complete)?$/.test(path)&&q.method=='POST')return send(res,200,click(Object.fromEntries(new URLSearchParams(await body(q,1e5)))));
if(path.startsWith('/api/')){const k=q.method+' '+path.slice(5),h=Object.hasOwn(API,k)&&API[k];if(!h)throw new Bad('Topilmadi',404);
let b=Object.fromEntries(u.searchParams);if(q.method=='POST'){if(q.headers.origin&&q.headers.origin!=ORIGIN||!/^application\/json/.test(q.headers['content-type']||''))throw new Bad('Soʻrov boshqa saytdan keldi',403);try{b=JSON.parse(await body(q,4e6))}catch(e){throw e instanceof Bad?e:new Bad('Soʻrov notoʻgʻri')}if(!b||typeof b!='object')throw new Bad('Soʻrov notoʻgʻri')}
const sid=/(?:^|; )sid=([\w-]+)/.exec(q.headers.cookie||'')?.[1],usr=sid&&get('SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token=? AND s.expires>? AND u.blocked=0',tok(sid),Date.now()),ip=E.TRUST_PROXY=='1'&&q.headers['x-forwarded-for']?.split(',').pop().trim()||q.socket.remoteAddress;return send(res,200,await h(b,usr,{res,sid,ip}))}
if(q.method!='GET'&&q.method!='HEAD')throw new Bad('Topilmadi',404);
if(/^\/uploads\/[a-f0-9]{24}\.jpg$/.test(path)&&existsSync(join(DATA,path)))return file(res,join(DATA,path),'image/jpeg');
if(/^\/img\/[\w-]+\.webp$/.test(path)){const f=new URL('../public'+path,import.meta.url);if(existsSync(f))return file(res,f,'image/webp')}
if(path=='/healthz')return send(res,200,{ok:!!get('SELECT 1 x')});
if(path=='/robots.txt')return text(res,'text/plain',`User-agent: *\nDisallow: /api/\nSitemap: ${BASE}/sitemap.xml\n`);
if(path=='/sitemap.xml')return text(res,'application/xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${esc(BASE)}/</loc></url>${shop.prods(shop.ACTIVE).map(p=>`<url><loc>${esc(BASE)}/p/${p.id}</loc></url>`).join('')}</urlset>`);
if(path=='/manifest.webmanifest')return text(res,'application/manifest+json',JSON.stringify({name:'PRO MARKET',short_name:'PRO MARKET',start_url:'/',display:'standalone',background_color:'#0f3349',theme_color:'#0a2638',icons:[{src:'/icon.svg',sizes:'any',type:'image/svg+xml'}]}));
if(path=='/icon.svg')return text(res,'image/svg+xml',readFileSync(new URL('../public/icon.svg',import.meta.url)));
if(path=='/')return page(res);
const m=/^\/p\/(\d{1,9})$/.exec(path),p=m&&shop.prods(`p.id=? AND ${shop.ACTIVE}`,+m[1])[0];if(p)return page(res,p);
throw new Bad('Topilmadi',404)}catch(e){if(!(e instanceof Bad))console.error(e);if(!res.headersSent)send(res,e instanceof Bad?e.code:500,{error:e instanceof Bad?e.message:'Serverda xato yuz berdi. Birozdan keyin qayta urining.'})}});
server.listen(PORT,()=>console.log(`PRO MARKET: ${BASE}\nPayme: ${online.payme?'ulangan'+(E.PAYME_TEST=='1'?' (sinov)':''):'kalit yoʻq'}, Click: ${online.click?'ulangan':'kalit yoʻq'}, Telegram: ${bot.on?'token bor':'yoʻq'}`));
startBot();
for(const s of['SIGINT','SIGTERM'])process.on(s,()=>{stopBot();server.close();server.closeAllConnections();db.close();process.exit(0)});

/* ---- kirill yozuvi: matn tugunlarini oʻgiradi ---- */
const ORIG=new WeakMap,PAIR=[['ryer','рьер'],['yoʻ','йў'],['oʻ','ў'],['gʻ','ғ'],['sh','ш'],['ch','ч'],['yo','ё'],['yu','ю'],['ya','я'],['ye','е'],...'aаbбdдfфgгhҳiиjжkкlлmмnнoоpпqқrрsсtтuуvвxхyйzзʼъ'.match(/../gu).map(x=>[...x])];
const cyr=s=>s.replace(/‘/g,'ʻ').replace(/[A-Za-zʻʼ0-9]+/g,w=>{if(/\d|w/i.test(w)||/^([A-Z]{2,}|Bluetooth|IPX|sm|kg|mm)$/.test(w)&&!/^(sm|kg|mm)$/.test(w))return w;let o='';for(let i=0;i<w.length;){const r=w.slice(i).toLowerCase();if(r[0]=='e'){const c=i==0||/[aeiou]/i.test(w[i-1])?'э':'е';o+=w[i]=='E'?c.toUpperCase():c;i++;continue}const p=PAIR.find(p=>r.startsWith(p[0]));if(!p){o+=w[i++];continue}o+=w[i]!=w[i].toLowerCase()?p[1][0].toUpperCase()+p[1].slice(1):p[1];i+=p[0].length}return o});
function conv(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n=root.nodeType==3?root:w.nextNode();for(;n;n=w.nextNode()){if(!n.data.trim()||n.parentElement?.closest('script,style,textarea,#lang'))continue;if(S.cyr){if(!ORIG.has(n)){ORIG.set(n,n.data);n.data=cyr(n.data)}}else if(ORIG.has(n)){n.data=ORIG.get(n);ORIG.delete(n)}}}
function script(){conv(document.body);$('#q').placeholder=S.cyr?'Маҳсулот ёки туркум':'Mahsulot yoki turkum';$('#lang').textContent=S.cyr?'Oʻzbekcha':'Ўзбекча';document.documentElement.lang=S.cyr?'uz-Cyrl':'uz'}
const mo=new MutationObserver(m=>{if(S.cyr)for(const r of m)r.addedNodes.forEach(conv)});mo.observe(document.body,{childList:true,subtree:true});

/* ---- qor ---- */
const cv=$('#sky'),cx=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let snowOn=S.snow??!calm,fl=[],W,H,raf=0,pt=0,wind=0;
const sprite=star=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.translate(32,32);if(star){g.strokeStyle='#fff';g.lineWidth=3.5;g.lineCap='round';for(let i=0;i<6;i++){g.rotate(Math.PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,-27);g.moveTo(-8,-23);g.lineTo(0,-14);g.lineTo(8,-23);g.stroke()}}else{const r=g.createRadialGradient(0,0,2,0,0,30);r.addColorStop(0,'#fff');r.addColorStop(.45,'#fffd');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(-32,-32,64,64)}return c};
const DOT=sprite(0),STAR=sprite(1);
function size(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);const n=Math.min(260,Math.round(W*H/5200));fl=Array.from({length:n},(_,i)=>{const z=Math.random();return{x:Math.random()*W,y:Math.random()*H,z,s:i%7==0?9+z*13:3+z*8,star:i%7==0,p:Math.random()*6.3}});paint(0)}
function paint(dt){cx.clearRect(0,0,W,H);for(const f of fl){f.y+=(22+f.z*62)*dt;f.p+=dt*(.5+f.z);f.x+=(Math.sin(f.p)*16+wind*f.z*40+8)*dt;if(f.y>H+20){f.y=-20;f.x=Math.random()*W}if(f.y<-24)f.y=H+16;if(f.x>W+20)f.x=-20;if(f.x<-20)f.x=W+20;cx.globalAlpha=.4+f.z*.6;if(f.star){cx.save();cx.translate(f.x,f.y);cx.rotate(f.p*.5);cx.drawImage(STAR,-f.s/2,-f.s/2,f.s,f.s);cx.restore()}else cx.drawImage(DOT,f.x-f.s/2,f.y-f.s/2,f.s,f.s)}cx.globalAlpha=1}
function frame(t){raf=0;if(!snowOn||document.hidden)return;const dt=Math.min(.05,(t-pt)/1e3||0);pt=t;wind=Math.sin(t/7000)*1.2;paint(dt);raf=requestAnimationFrame(frame)}
const run=()=>{if(!raf)raf=requestAnimationFrame(frame)};
addEventListener('resize',size);document.addEventListener('visibilitychange',run);$('#snowb').setAttribute('aria-pressed',snowOn);size();run();


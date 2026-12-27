
/* ---- kirish musiqasi: fayl emas, shu yerda yozilgan kuy, brauzer oʻzi chaladi. Har sahnaga bitta takt, 1-sahnaga ikkita ---- */
const TAKT=1.43;
// a: AudioContext, boshi: kuyning nechanchi soniyasidan chalinsin. Toʻxtatadigan funksiya qaytaradi
function musiqa(a,boshi=0){const t0=a.currentTime+.06-boshi,B=TAKT/4,out=a.createGain(),cmp=a.createDynamicsCompressor(),rev=a.createConvolver(),wet=a.createGain();out.gain.value=.66;wet.gain.value=.3;cmp.threshold.value=-20;cmp.ratio.value=9;out.connect(cmp);rev.connect(wet);wet.connect(cmp);cmp.connect(a.destination);
const R=a.sampleRate,ir=a.createBuffer(2,R*1.2,R),nz=a.createBuffer(1,R*2,R),nd=nz.getChannelData(0);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**3}for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;rev.buffer=ir;
const hz=m=>440*2**((m-69)/12),env=(t,v,at,d,w=0)=>{const g=a.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+at+d);g.connect(out);if(w){const s=a.createGain();s.gain.value=w;g.connect(s);s.connect(rev)}return g};
const osc=(t,f,v,d,type='sine',w=0,at=.005,to)=>{t+=t0;if(t<a.currentTime)return;const o=a.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);o.connect(env(t,v,at,d,w));o.start(t);o.stop(t+at+d+.05)};
const nois=(t,v,d,type,f,q=1,w=0,at=.003,to)=>{t+=t0;if(t<a.currentTime)return;const s=a.createBufferSource(),b=a.createBiquadFilter();s.buffer=nz;s.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,t);if(to)b.frequency.exponentialRampToValueAtTime(to,t+at+d);s.connect(b);b.connect(env(t,v,at,d,w));s.start(t,Math.random());s.stop(t+at+d+.05)};
const bell=(t,m,v=.16,d=1.1)=>{const f=hz(m);osc(t,f,v,d,'sine',.7);osc(t,f*2.76,v*.3,d*.45,'sine',.5);osc(t,f*5.4,v*.12,d*.2)},pad=(t,l,d,v=.045)=>l.forEach(m=>{osc(t,hz(m),v,d,'triangle',.6,.12);osc(t,hz(m)*1.004,v*.6,d,'sawtooth',.4,.2)}),pluck=(t,l,v=.05)=>l.forEach(m=>osc(t,hz(m+12),v,.22,'triangle',.4));
const kick=(t,v=.75)=>osc(t,140,v,.24,'sine',0,.003,42),snare=(t,v=.26)=>{nois(t,v,.13,'highpass',1700,.7,.25);osc(t,210,v*.6,.09,'triangle',0,.002,140)},jing=(t,v)=>{nois(t,v,.07,'highpass',7800,.8,.15);nois(t,v*.8,.05,'bandpass',5200,9)},boom=(t,v=.5)=>{osc(t,95,v,.5,'sine',.3,.004,34);nois(t,v*.45,.7,'lowpass',2600,.6,.7,.004,300);for(let i=0;i<6;i++)nois(t+.12+i*.05,.05,.04,'highpass',6500,1,.4)};
const T=(k,b=0)=>(k*4+b)*B;
const AK=[[57,60,64,71],[53,57,60,64],[55,59,62,67],[60,64,67,72],[57,60,64,69],[53,57,60,65],[55,59,62,65],[52,60,64,67]],BAS=[33,29,31,36,33,29,31,40];
const KUY=[[76,0,81,0,83,0,84,0],[88,0,84,0,81,0,84,0],[79,81,83,84,86,88,89,91],[91,0,88,84,0,86,88,0],[84,0,81,84,0,83,81,0],[81,84,89,88,84,81,84,0],[83,86,91,89,86,83,86,91],[88,0,91,88,0,86,84,0],[81,84,89,84,83,86,91,95]];
KUY.forEach((l,k)=>l.forEach((m,i)=>m&&bell(T(k,i/2),m,k<2?.2:.18,k<2?1.6:.8)));AK.forEach((l,k)=>pad(T(k),l,TAKT*.95,k<3?.05:.034));pad(T(8),[53,57,60,65],TAKT*.45);pad(T(8,2),[55,59,62,67],TAKT*.45);
for(let k=0;k<9;k++)for(let i=0;i<8;i++)jing(T(k,i/2),(k<2?.03:.07)*(i%2?.6:1));
for(let k=3;k<8;k++){for(const b of[0,2])kick(T(k,b));kick(T(k,2.5),.4);for(const b of[1,3])snare(T(k,b));for(let i=0;i<8;i++){osc(T(k,i/2),hz(BAS[k]+(i%4==3?12:0)),.26,.17,'triangle');if(i%2)pluck(T(k,i/2),AK[k].slice(1))}}
// sahnalarning oʻz tovushlari
for(let k=2;k<9;k++)nois(T(k)-.12,.09,.32,'bandpass',700,.8,.3,.12,3600); // sahna almashishi
nois(T(2),.3,.35,'bandpass',300,.9,.4,TAKT*.72,5200);osc(T(2),70,.2,.3,'sawtooth',.3,TAKT*.7,190); // boʻron
for(let i=0;i<6;i++)osc(T(4)+.62+i*.14,420+i*70,.2,.09,'sine',.3,.003,900+i*90); // savatga tushish
for(let i=0;i<13;i++)nois(T(6)+i*.057,.06+.005*i,.02,'bandpass',2600+i*130,6); // foiz sanogʻi
kick(T(6)+.76,.8);for(const f of[392,494])for(const[b,d]of[[1.5,.12],[2,.3]])osc(T(7,b),f,.075,d,'square',.2,.01); // mashina signali
for(let i=0;i<8;i++)snare(T(8,2+i/4),.05+i*.022);kick(T(8));[.45,.65,.82,1].forEach((t,i)=>boom(T(8)+t,.3+i*.05)); // parda va mushaklar
// parda ochilganda yakuniy akkord
kick(T(9),.9);boom(T(9),.5);nois(T(9),.16,1.6,'highpass',5000,.5,.6);pad(T(9),[48,55,60,64,67,72],2.4,.06);osc(T(9),hz(36),.34,1.6,'triangle');[84,88,91,96,100,103].forEach((m,i)=>bell(T(9)+i*.075,m,.13,2));
return()=>{out.gain.setTargetAtTime(0,a.currentTime,.09);wet.gain.setTargetAtTime(0,a.currentTime,.09);setTimeout(()=>a.close?.().catch(()=>{}),700)}}

/* ---- ishga tushirish ---- */
const buildMenu=()=>$('#menu .menu').innerHTML=Object.entries(CATS).map(([k,c])=>`<div><a href="#turkum-${k}">${c.n}</a>${[...new Set(BASE.filter(p=>p.cat==k).map(p=>p.sub))].map(s=>`<a href="#turkum-${k}" data-sub="${s}">${s}</a>`).join('')}</div>`).join('');
$('#menu').addEventListener('click',e=>{const a=e.target.closest('[data-sub]');if(a){e.preventDefault();F=freshF();F.cat=a.hash.split('-')[1];F.sub=a.dataset.sub;last=a.hash.slice(1);go(last)}});
$('#cities .cities').innerHTML=CITY.map(c=>`<button class="chip" data-a="setcity" data-i="${c}">${c}</button>`).join('');
document.querySelectorAll('[data-ic]').forEach(e=>e.insertAdjacentHTML('afterbegin',I(e.dataset.ic)));
addEventListener('hashchange',draw);setInterval(tick,1000);setInterval(()=>{if(last=='buyurtmalar'&&S.orders.some(o=>!o.x&&Date.now()-o.t<36e4))draw()},15e3);
if(LIVE)liveStart();else{buildMenu();const hot=window.claude?.hot,start=d=>{if(d?.draft){draft=d.draft;Object.assign(F,d.F);Object.assign(co,d.co);sel=d.sel;newImg=d.img||'';star=d.star||5;last=location.hash.slice(1)}draw();if(S.cyr)script()};
hot?.snapshot(()=>({draft,F,co,sel,star,img:newImg}));hot?.ready?hot.ready(start):start(hot?.data);}

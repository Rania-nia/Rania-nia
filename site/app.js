{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem('rv-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('rv-'+k,JSON.stringify(v))}catch{}}};
const FREE=69,byId=id=>P.find(p=>p.id===id),qty=id=>cart[id]||0;
T.fr=Object.fromEntries($$('[data-t]').map(e=>[e.dataset.t,e.textContent]));
const descFr=$('meta[name=description]').content;
let lang=store.get('lang',null),cart=store.get('cart',{}),tally=store.get('tally',[0,0]);
if(!T[lang]){const n=(navigator.language||'fr').slice(0,2);lang=T[n]?n:'en'}
const t=k=>T[lang][k],m=()=>M[lang],L=p=>p.l[lang];
const eur=n=>new Intl.NumberFormat({fr:'fr-FR',en:'en-IE',de:'de-DE',es:'es-ES'}[lang],{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n);
const card=p=>`<article class="card"><a class="im" href="#${p.id}"><img src="img/${p.img[0]}.webp" width="1200" height="1200" loading="lazy" alt="Revanche, ${L(p)[0]}"></a><h3><a href="#${p.id}">${L(p)[0]}</a><span>${eur(p.price)}</span></h3><p>${L(p)[1]}</p><button class="ghost" data-add="${p.id}" aria-label="${t('add')}, ${L(p)[0]}">${t('add')}</button></article>`;

// Textes, prix et données structurées de la langue choisie
function paint(){
  document.documentElement.lang=lang;$('#lang').value=lang;
  $$('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
  $('#grid').innerHTML=P.slice(0,3).map(card).join('');
  $('#fnav').innerHTML=P.map(p=>`<a href="#${p.id}">${L(p)[0]}</a>`).join('');
  $('#faq').innerHTML=m().faq.map(([q,a],i)=>`<details ${i?'':'open'}><summary>${q}</summary><p>${a}</p></details>`).join('');
  $('#tNew').textContent=eur(129);$('#tOld').textContent=eur(157);
  route(false);drawCart();drawGame();
}
function product(p){
  const l=L(p),price=`<b>${eur(p.price)}</b>${p.old?` <s>${eur(p.old)}</s>`:''}`,trio=byId('coffret');
  $('#product').innerHTML=`<div class="pdp"><div class="gal"><div class="rail" tabindex="0" aria-label="Photos">${p.img.map((i,n)=>`<img src="img/${i}.webp" width="1200" height="1200" alt="Revanche, ${l[0]}, ${n+1}/${p.img.length}">`).join('')}</div><div><button data-go="-1" aria-label="${m().prev}">←</button><button data-go="1" aria-label="${m().next}">→</button></div></div>
  <div class="info"><h1>${l[0]}</h1><p><b>${l[1]}</b> ${l[2]}</p><p class="price">${price}</p><button class="btn" data-add="${p.id}">${t('add')}</button>
  ${p.old?'':`<a class="up" href="#coffret"><img src="img/coffret.webp" width="76" height="76" alt=""><span><b>${m().up}</b>${eur(trio.price)}, ${m().upp(eur(trio.old-trio.price))}</span></a>`}
  <ul>${l.slice(3).map(x=>`<li>${x}</li>`).join('')}</ul><p>${t('bar')}</p></div></div>
  <section class="band more"><h2>${m().also}</h2><div class="grid">${P.filter(x=>x!==p).slice(0,3).map(card).join('')}</div></section>
  <div class="sticky"><span class="price">${price}</span><button class="btn" data-add="${p.id}">${t('add')}</button></div>`;
}
function route(move=true){
  const id=location.hash.slice(1),p=byId(id);
  $('#home').hidden=!!p;$('#product').hidden=!p;
  if(p)product(p);
  document.title=p?`${L(p)[0]} Revanche`:m().title;
  $('meta[name=description]').content=p?L(p)[2]:lang==='fr'?descFr:t('hp');
  $('#ld').textContent=JSON.stringify((p?[p]:P).map(x=>({'@context':'https://schema.org','@type':'Product',name:'Revanche '+L(x)[0],description:L(x)[2],brand:{'@type':'Brand',name:'Revanche'},offers:{'@type':'Offer',price:x.price,priceCurrency:'EUR'}})));
  if(move){if(p||!id)scrollTo({top:0,behavior:'instant'});else document.getElementById(id)?.scrollIntoView()}
}

// Panier
function drawCart(){
  const ids=P.filter(p=>qty(p.id)),sum=ids.reduce((s,p)=>s+p.price*qty(p.id),0);
  $('#count').textContent=ids.reduce((s,p)=>s+qty(p.id),0);$('#total').textContent=eur(sum);$('#pay').hidden=!sum;$('#paid').textContent='';
  $('#free').innerHTML=(sum>=FREE?m().free:m().left(eur(FREE-sum)))+`<i><u style="width:${Math.min(100,sum/FREE*100)}%"></u></i>`;
  $('#lines').innerHTML=ids.map(p=>`<div class="line"><img src="img/${p.img[0]}.webp" width="88" height="88" alt=""><div><b>${L(p)[0]}</b><br><button data-q="-1" data-id="${p.id}" aria-label="${m().less}, ${L(p)[0]}">−</button><span>${qty(p.id)}</span><button data-q="1" data-id="${p.id}" aria-label="${m().plus}, ${L(p)[0]}">+</button></div><b>${eur(p.price*qty(p.id))}</b></div>`).join('')||`<p style="padding:24px 0">${m().empty}</p>`;
}
const change=(id,d)=>{cart[id]=Math.max(0,qty(id)+d);store.set('cart',cart);drawCart()};
const dlg=$('#cart');

// Morpion : la maison joue bien, mais se trompe une fois sur quatre
const X='<svg viewBox="0 0 40 40"><path d="M9 9 31 31M31 9 9 31" stroke="#c98d95" stroke-width="11.5" stroke-linecap="round" transform="translate(1 2)"/><path d="M9 9 31 31M31 9 9 31" stroke="#f9d9dc" stroke-width="11" stroke-linecap="round"/></svg>',
O='<svg viewBox="0 0 40 40"><circle cx="21" cy="22" r="13" fill="none" stroke="#8f1d0d" stroke-width="10"/><circle cx="20" cy="20" r="13" fill="none" stroke="#e23c22" stroke-width="10"/></svg>',
W=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let g=Array(9).fill(''),over='',busy=false,first=true;
const line=b=>W.find(w=>b[w[0]]&&w.every(i=>b[i]===b[w[0]])),open=b=>b.flatMap((v,i)=>v?[]:[i]);
function best(b,who){const w=line(b);if(w)return{s:b[w[0]]==='o'?1:-1};const e=open(b);if(!e.length)return{s:0};
  let r=null;for(const i of e){b[i]=who;const s=best(b,who==='o'?'x':'o').s;b[i]='';if(!r||(who==='o'?s>r.s:s<r.s))r={s,i}}return r}
function check(){const w=line(g);if(w)over=g[w[0]]==='x'?'win':'lose';else if(!open(g).length)over='tie';
  if(over==='win')tally[0]++;if(over==='lose')tally[1]++;if(over)store.set('tally',tally)}
function house(){busy=true;drawGame();setTimeout(()=>{const e=open(g);g[Math.random()<.25||e.length>8?e[Math.floor(Math.random()*e.length)]:best(g,'o').i]='o';busy=false;check();drawGame()},420)}
const marks=n=>{let s='';for(let k=n;k>0;k-=5){const c=Math.min(k,5);s+=`<svg viewBox="0 0 34 30">${[0,1,2,3].slice(0,c).map(i=>`<path d="M${6+i*7} 4 ${5+i*7} 26"/>`).join('')}${c===5?'<path d="M1 22 33 8"/>':''}</svg>`}return s};
function drawGame(){
  const w=line(g)||[],had=document.activeElement?.dataset?.c;
  $('#board').innerHTML=g.map((v,i)=>`<button data-c="${i}" class="${w.includes(i)?'win':''}" ${over||busy?'disabled':''} aria-label="${m().cell} ${i+1}${v?', '+v.toUpperCase():''}">${v==='x'?X:v==='o'?O:''}</button>`).join('');
  if(had)$(`[data-c="${had}"]`)?.focus();
  $('#sY').innerHTML=marks(tally[0]%26);$('#sH').innerHTML=marks(tally[1]%26);
  $('#sY').ariaLabel=tally[0];$('#sH').ariaLabel=tally[1];
  $('#say').textContent=over?m()[over]:m().turn;$('#again').textContent=over?m().re:m().new;
}

document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.add){change(d.add,1);dlg.showModal()}
  if(d.q)change(d.id,+d.q);
  if(d.go){const r=$('.rail');r.scrollBy({left:d.go*r.clientWidth})}
  if(d.c&&!g[d.c]&&!over&&!busy){g[d.c]='x';check();over?drawGame():house()}
  if(b.id==='again'){first=over?over!=='win':true;g=Array(9).fill('');over='';first?drawGame():house()}
  if(b.id==='openCart')dlg.showModal();
  if(b.id==='closeCart')dlg.close();
  if(b.id==='pay')$('#paid').textContent=m().pay;
});
document.addEventListener('keydown',e=>{if(e.target.className==='rail'&&/Arrow(Left|Right)/.test(e.key)){e.preventDefault();e.target.scrollBy({left:(e.key==='ArrowLeft'?-1:1)*e.target.clientWidth})}});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
$('#lang').addEventListener('change',e=>{lang=e.target.value;store.set('lang',lang);paint()});
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#ok').textContent=m().ok;e.target.reset()});
addEventListener('hashchange',()=>route());
paint();if(location.hash)route();
const hot=window.claude?.hot;hot?.snapshot?.(()=>({mail:$('#mail').value,g,over}));
hot?.ready?.(d=>{if(d?.mail)$('#mail').value=d.mail;if(d?.g){g=d.g;over=d.over;drawGame()}});
}

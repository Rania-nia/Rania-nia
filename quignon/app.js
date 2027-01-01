{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem('qg-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('qg-'+k,JSON.stringify(v))}catch{}}};
const FREE=49,PAIR=13; // deux sacs à baguette : 78 - 13 = 65 €
T.fr=Object.fromEntries($$('[data-t]').map(e=>[e.dataset.t,e.textContent]));
const descFr=$('meta[name=description]').content;
let lang=store.get('lang',null),cart=store.get('cart',{}),bake=0,extra=1;
if(!T[lang])lang=(navigator.language||'fr').startsWith('fr')?'fr':'en';
const t=k=>T[lang][k],m=()=>M[lang],L=p=>p.l[lang],byId=id=>P.find(p=>p.id===id),qty=id=>cart[id]||0;
const eur=n=>new Intl.NumberFormat(lang==='fr'?'fr-FR':'en-IE',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n);
const card=p=>`<article class="card"><a class="im" href="#${p.id}"><img src="img/${p.img[0]}.webp" width="1200" height="1200" loading="lazy" alt="${L(p)[0]}"></a><h3><a href="#${p.id}">${L(p)[0]}</a><span>${eur(p.price)}</span></h3><p>${L(p)[1]}</p><button class="ghost" data-add="${p.id}" aria-label="${t('add')}, ${L(p)[0]}">${t('add')}</button></article>`;

function paint(){
  document.documentElement.lang=lang;$('#lang').value=lang;
  $$('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
  $('#grid').innerHTML=P.slice(0,3).map(card).join('');
  $('#fnav').innerHTML=P.map(p=>`<a href="#${p.id}">${L(p)[0]}</a>`).join('');
  $('#faq').innerHTML=m().faq.map(([q,a],i)=>`<details ${i?'':'open'}><summary>${q}</summary><p>${a}</p></details>`).join('');
  const c=byId('coffret');$('#tNew').textContent=eur(c.price);$('#tOld').textContent=eur(c.old);
  drawOrder();drawCart();route(false);
}

// Commande à la boulangerie
const phrase=()=>`Bonjour ! ${BAKE[bake][1][0].toUpperCase()+BAKE[bake][1].slice(1)}${extra?' et '+EXTRA[extra][1]:''}, s'il vous plaît.`;
function drawOrder(){
  const radios=(name,list,cur)=>list.map((x,i)=>`<label><input type="radio" name="${name}" id="${name}${i}" value="${i}" ${i===cur?'checked':''}><span>${x}</span></label>`).join('');
  $('#bake').innerHTML=radios('bk',m().bake,bake);$('#extra').innerHTML=radios('ex',m().extra,extra);say();
}
function say(){
  const p=byId(BAKE[bake][0]);
  $('#phrase').textContent=phrase();
  $('#phon').hidden=lang==='fr';$('#phon').textContent=`bohn-ZHOOR! ${BAKE[bake][2]}${extra?' ay '+EXTRA[extra][2]:''}, seel voo PLEH.`;
  $('#reply').textContent=m().reply[extra];
  $('#oimg').src=`img/${p.img[0]}.webp`;$('#oimg').alt=L(p)[0];
  $('#oadd').textContent=m().take(L(p)[0]);$('#oadd').dataset.add=p.id;
}
const voice=window.speechSynthesis;$('#speak').hidden=!voice;

// Page produit
function product(p){
  const l=L(p),price=`<b>${eur(p.price)}</b>${p.old?` <s>${eur(p.old)}</s>`:''}`;
  $('#product').innerHTML=`<div class="pdp"><div class="gal"><div class="rail" tabindex="0" aria-label="Photos">${p.img.map((i,n)=>`<img src="img/${i}.webp" width="1200" height="1200" alt="${l[0]}, ${n+1}/${p.img.length}">`).join('')}</div><div><button data-go="-1" aria-label="${m().prev}">←</button><button data-go="1" aria-label="${m().next}">→</button></div></div>
  <div class="info"><h1>${l[0]}</h1><p><b>${l[1]}</b> ${l[2]}</p><p class="price">${price}</p><button class="btn" data-add="${p.id}">${t('add')}</button>
  ${p.bag?`<div class="up"><b>${m().up}</b> ${m().upp} <a href="#boutique">${m().upb}</a></div>`:''}
  <ul>${l.slice(3).map(x=>`<li>${x}</li>`).join('')}</ul></div></div>
  <section class="band more"><h2>${m().also}</h2><div class="grid">${P.filter(x=>x!==p).sort((a,b)=>(a.bag||0)-(b.bag||0)).slice(0,3).map(card).join('')}</div></section>
  <div class="sticky"><span class="price">${price}</span><button class="btn" data-add="${p.id}">${t('add')}</button></div>`;
}
function route(move=true){
  const id=location.hash.slice(1),p=byId(id);
  $('#home').hidden=!!p;$('#product').hidden=!p;if(p)product(p);
  document.title=p?`${L(p)[0]}, Quignon`:m().title;
  $('meta[name=description]').content=p?L(p)[2]:lang==='fr'?descFr:t('hp');
  $('#ld').textContent=JSON.stringify((p?[p]:P).map(x=>({'@context':'https://schema.org','@type':'Product',name:L(x)[0],description:L(x)[2],brand:{'@type':'Brand',name:'Quignon'},offers:{'@type':'Offer',price:x.price,priceCurrency:'EUR'}})));
  if(move){if(p||!id)scrollTo({top:0,behavior:'instant'});else document.getElementById(id)?.scrollIntoView()}
}

// Panier
function drawCart(){
  const ids=P.filter(p=>qty(p.id)),off=PAIR*Math.floor(ids.filter(p=>p.bag).reduce((s,p)=>s+qty(p.id),0)/2),sum=ids.reduce((s,p)=>s+p.price*qty(p.id),0)-off;
  $('#count').textContent=ids.reduce((s,p)=>s+qty(p.id),0);$('#total').textContent=eur(sum);$('#pay').hidden=!sum;$('#paid').textContent='';
  $('#deal').hidden=!off;$('#off').textContent='− '+eur(off);
  $('#free').innerHTML=(sum>=FREE?m().free:m().left(eur(FREE-sum)))+`<i><u style="width:${Math.min(100,sum/FREE*100)}%"></u></i>`;
  $('#lines').innerHTML=ids.map(p=>`<div class="line"><img src="img/${p.img[0]}.webp" width="88" height="88" alt=""><div><b>${L(p)[0]}</b><br><button data-q="-1" data-id="${p.id}" aria-label="${m().less}, ${L(p)[0]}">−</button><span>${qty(p.id)}</span><button data-q="1" data-id="${p.id}" aria-label="${m().plus}, ${L(p)[0]}">+</button></div><b>${eur(p.price*qty(p.id))}</b></div>`).join('')||`<p class="empty">${m().empty}</p>`;
}
const change=(id,d)=>{cart[id]=Math.max(0,qty(id)+d);store.set('cart',cart);drawCart()};
const dlg=$('#cart');

document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.add){change(d.add,1);dlg.showModal()}
  if(d.q)change(d.id,+d.q);
  if(d.go){const r=$('.rail');r.scrollBy({left:d.go*r.clientWidth})}
  if(b.id==='speak'){voice.cancel();const u=new SpeechSynthesisUtterance(phrase());u.lang='fr-FR';u.rate=.9;voice.speak(u)}
  if(b.id==='openCart')dlg.showModal();
  if(b.id==='closeCart')dlg.close();
  if(b.id==='pay')$('#paid').textContent=m().pay;
});
document.addEventListener('change',e=>{const n=e.target.name;if(n==='bk')bake=+e.target.value;if(n==='ex')extra=+e.target.value;if(n==='bk'||n==='ex')say()});
document.addEventListener('keydown',e=>{if(e.target.className==='rail'&&/Arrow(Left|Right)/.test(e.key)){e.preventDefault();e.target.scrollBy({left:(e.key==='ArrowLeft'?-1:1)*e.target.clientWidth})}});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
$('#lang').addEventListener('change',e=>{lang=e.target.value;store.set('lang',lang);paint()});
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#ok').textContent=m().ok;e.target.reset()});
addEventListener('hashchange',()=>route());
paint();if(location.hash)route();
const hot=window.claude?.hot;hot?.snapshot?.(()=>({mail:$('#mail').value,bake,extra}));
hot?.ready?.(d=>{if(!d)return;if(d.mail)$('#mail').value=d.mail;if(d.bake>=0){bake=d.bake;extra=d.extra;drawOrder()}});
}

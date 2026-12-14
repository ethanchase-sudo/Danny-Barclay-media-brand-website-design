(function(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const PAGES=['home','media','coaching','podcast','shop','ministry','about','contact'];
const TITLES={home:'Danny Barclay Media — Stories That Move People',media:'Media Services — Danny Barclay Media',coaching:'Mental Performance Coaching — Danny Barclay Media',podcast:'The Danny Barclay Podcast',shop:'Shop — Danny Barclay Media',ministry:'Ministry — Danny Barclay Media',about:'About Danny Barclay',contact:'Contact & Partnerships — Danny Barclay Media'};
const nav=$('.nav'), curtain=$('.curtain');
let current=null;

/* ---------- reveal ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
function observe(root){$$('.rv',root).forEach(el=>{el.classList.remove('in');io.observe(el)})}

/* ---------- router ---------- */
function route(){
  const h=(location.hash||'#home').slice(1); const [p,sub]=h.split('/');
  const page=PAGES.includes(p)?p:'home';
  const go=()=>{
    $$('.page').forEach(s=>s.classList.toggle('on',s.dataset.page===page));
    $$('.nav-links a, .mnav a.ml').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+page));
    document.title=TITLES[page];
    document.body.classList.remove('menu-open');
    observe($(`.page[data-page="${page}"]`));
    if(sub){const t=document.getElementById(page+'-'+sub); if(t) setTimeout(()=>window.scrollTo({top:t.getBoundingClientRect().top+scrollY-80,behavior:current===page?'smooth':'auto'}),current===page?0:60); }
    else window.scrollTo(0,0);
    current=page; try{localStorage.setItem('dbm-page',h)}catch(e){}
    onScroll();
  };
  if(current && current!==page){curtain.classList.remove('go');void curtain.offsetWidth;curtain.classList.add('go');setTimeout(go,420)}
  else go();
}
window.addEventListener('hashchange',route);
if(!location.hash){try{const s=localStorage.getItem('dbm-page');if(s)history.replaceState(null,'','#'+s)}catch(e){}}

/* ---------- nav ---------- */
function onScroll(){nav.classList.toggle('solid',scrollY>40)}
addEventListener('scroll',onScroll,{passive:true});
$('.burger').addEventListener('click',()=>document.body.classList.toggle('menu-open'));
$$('[data-top]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();scrollTo({top:0,behavior:'smooth'})}));

/* ---------- toast ---------- */
const toast=$('.toast');let tt;
function say(m){toast.textContent=m;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),2600)}

/* ---------- lightbox ---------- */
const lb=$('.lb'),lbImg=$('.lb img'),lbCap=$('.lb-cap');let lbList=[],lbI=0;
function lbShow(){const el=lbList[lbI];const img=$('img',el);lbImg.src=img.src;lbImg.alt=img.alt;lbCap.textContent=(lbI+1)+' / '+lbList.length+(img.alt?'  ·  '+img.alt:'')}
document.addEventListener('click',e=>{
  const it=e.target.closest('.m-item:not(.proj), .reel .lbx');
  if(it){const scope=it.closest('#pf-grid,.reel');lbList=$$(scope.id==='pf-grid'?'.m-item:not(.hide)':'.lbx',scope);lbI=lbList.indexOf(it);lbShow();lb.classList.add('on');document.body.style.overflow='hidden'}
});
const lbClose=()=>{lb.classList.remove('on');document.body.style.overflow=''};
$('.lb-x').onclick=lbClose;$('.lb-p').onclick=()=>{lbI=(lbI-1+lbList.length)%lbList.length;lbShow()};$('.lb-n').onclick=()=>{lbI=(lbI+1)%lbList.length;lbShow()};
lb.addEventListener('click',e=>{if(e.target===lb)lbClose()});

/* ---------- modal ---------- */
const modal=$('.modal'),mBody=$('.modal-body');
function openModal(html){mBody.innerHTML=html;modal.classList.add('on');modal.scrollTop=0;document.body.style.overflow='hidden';bindPlayers(mBody)}
function closeModal(){modal.classList.remove('on');document.body.style.overflow=''}
$('.modal .lb-x').onclick=closeModal;modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
addEventListener('keydown',e=>{if(e.key==='Escape'){lbClose();closeModal();closeCart()}if(lb.classList.contains('on')){if(e.key==='ArrowLeft')$('.lb-p').click();if(e.key==='ArrowRight')$('.lb-n').click()}});

/* video placeholders */
document.addEventListener('click',e=>{const v=e.target.closest('[data-video]');if(!v)return;const img=$('img',v);
  openModal(`<div style="aspect-ratio:16/9;position:relative;background:#000"><img src="${img.src}" style="width:100%;height:100%;object-fit:cover;opacity:.35"><div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:30px"><div><div class="eyebrow plain" style="justify-content:center;color:var(--accent)">Video embed</div><div class="d d-l" style="margin:14px 0">${v.dataset.video}</div><p class="mute">Vimeo / YouTube player embeds here — managed in the CMS.</p></div></div></div>`)});

/* projects */
const PROJ=[
  {t:'Mud Season',c:'Race Day · Event Coverage',img:'img/hero-mud.jpg',g:['img/rider-mud.jpg','img/mud-wide.jpg','img/track-wide.jpg','img/rider-corner.jpg']},
  {t:'Gear Story',c:'Brand · Product Storytelling',img:'img/gloves.jpg',g:['img/helmet-close.jpg','img/helmet-full.jpg','img/rider-dirt.jpg','img/rider-jump.jpg']}
];
document.addEventListener('click',e=>{const p=e.target.closest('[data-proj]');if(!p)return;const d=PROJ[+p.dataset.proj];
  openModal(`<div class="proj-hero"><img src="${d.img}" alt=""></div><div class="proj-body"><div class="proj-meta"><div class="tag acc">Case study</div><h2 class="d d-l" style="margin:18px 0 30px">${d.t}</h2><dl><div><dt>Category</dt><dd>${d.c}</dd></div><div><dt>Client</dt><dd>Client name — placeholder</dd></div><div><dt>Deliverables</dt><dd>Stills · Edit · Social cutdowns</dd></div></dl></div><div><p class="lede">Project overview layout: the brief, the approach and the result — written per project in the CMS.</p><p class="body" style="margin-top:18px">This template shows how individual portfolio projects are presented: a hero image, project facts, narrative and a supporting gallery. Content shown is placeholder.</p><div class="proj-gal">${d.g.map(s=>`<img src="${s}" alt="">`).join('')}</div><a href="#media/inquire" class="btn btn-acc" style="margin-top:30px" onclick="document.querySelector('.modal .lb-x').click()">Let's Tell Your Story <i class="arr"></i></a></div></div>`)});

/* portfolio filters */
$$('#pf-filters .chip').forEach(b=>b.addEventListener('click',()=>{$$('#pf-filters .chip').forEach(x=>x.classList.toggle('on',x===b));const f=b.dataset.f;$$('#pf-grid .m-item').forEach(m=>m.classList.toggle('hide',f!=='all'&&m.dataset.c!==f))}));

/* ---------- podcast ---------- */
const EPS={
  3:{n:'03',t:'Building the Future of Arenacross',g:'Bobby Snyder',img:'img/night-jump.jpg',tags:['Arenacross','Entrepreneurship','Rider safety'],d:"In just four years, Bobby Snyder has taken Partzilla Arenacross from a local amateur racing series to a national championship broadcast live on FOX Sports. Danny sits down with Bobby on the weekend of the series' first live FOX Sports broadcast to talk about how it all started, the vision behind it, and where he hopes to take Arenacross in the years to come.",d2:"They get into his entrepreneurial journey, rider safety, making racing more financially accessible, the $50,000 championship finale at Lincoln Trail, and creating opportunities for both amateur and professional riders — and Bobby's heart for the moto community and his desire to give back to the riders and families who make it what it is."},
  2:{n:'02',t:"Inside the Mind of a 14-Year-Old 2X Loretta Lynn's Champion",g:'Mason Murdy',img:'img/young-rider.jpg',tags:['Athlete mindset','Rider development','Amateur racing'],d:"A conversation with Mason Murdy, a 14-year-old two-time Loretta Lynn's champion, about the mental side of winning at one of the biggest stages in amateur motocross.",d2:"Full episode description to be pulled from the podcast feed."},
  1:{n:'01',t:'The Physical Side of Motocross Nobody Talks About',g:'Drew Whitehead',img:'img/rider-mud.jpg',tags:['Performance','Rider development'],d:"Danny and Drew Whitehead dig into the physical side of motocross — the demands of the sport that rarely get talked about.",d2:"Full episode description to be pulled from the podcast feed."}
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-ep-open],[data-ep]');if(!el||e.target.closest('[data-video]'))return;const ep=EPS[el.dataset.epOpen||el.dataset.ep];if(!ep)return;
  openModal(`<div class="ep-page-hero"><img src="${ep.img}" alt=""><div class="eyebrow">The Danny Barclay Podcast · Episode ${ep.n}</div><h2 class="d d-xl" style="margin:20px 0 14px;max-width:18ch">${ep.t}</h2><div class="lede mute">with ${ep.g}</div></div>
  <div class="ep-page-body"><div><div class="player" data-player><button class="pp" aria-label="Play"></button><div class="bar"><b></b></div><div class="tm">0:00 / preview</div></div><p class="note" style="margin-top:10px">Audio/video player embed — Spotify, Apple or YouTube</p><p class="body" style="margin-top:30px;font-size:18px">${ep.d}</p><p class="body" style="margin-top:16px">${ep.d2}</p></div>
  <div><div class="eyebrow">Topics</div><div class="chips" style="margin:14px 0 30px">${ep.tags.map(t=>`<span class="chip">${t}</span>`).join('')}</div><div class="eyebrow">Listen on</div><div class="socials" style="margin-top:14px"><a class="soc" target="_blank" rel="noopener" href="https://podcasts.apple.com/us/search?term=the%20danny%20barclay%20podcast">Apple</a><a class="soc" target="_blank" rel="noopener" href="https://open.spotify.com/episode/5Yb7b30bm45dNpWcWQx6AU">Spotify</a><a class="soc" target="_blank" rel="noopener" href="https://music.amazon.com/search/the%20danny%20barclay%20podcast">Amazon</a></div></div></div>`)});
function bindPlayers(root){$$('[data-player]',root).forEach(p=>{if(p._b)return;p._b=1;let t=0,iv;const b=$('.bar b',p),tm=$('.tm',p),D=90;
  $('.pp',p).onclick=()=>{p.classList.toggle('playing');if(p.classList.contains('playing')){iv=setInterval(()=>{t=Math.min(D,t+1);b.style.width=(t/D*100)+'%';tm.textContent=`${Math.floor(t/60)}:${String(t%60).padStart(2,'0')} / preview`;if(t>=D){clearInterval(iv);p.classList.remove('playing')}},1000)}else clearInterval(iv)};
  $('.bar',p).onclick=e=>{const r=e.currentTarget.getBoundingClientRect();t=Math.round((e.clientX-r.left)/r.width*D);b.style.width=(t/D*100)+'%'}})}
bindPlayers(document);
const wave=$('#wave');if(wave){for(let i=0;i<64;i++){const s=document.createElement('i');s.style.animationDelay=(-Math.random()*1.2)+'s';s.style.animationDuration=(0.8+Math.random()*0.9)+'s';wave.appendChild(s)}}

/* ---------- shop ---------- */
const PROD={
  book:{t:'Book Title',c:'Books',v:['Paperback','Hardcover','eBook'],vl:'Format'},
  journal:{t:'Mental Performance Journal',c:'Journals',v:['Standard','Rider edition'],vl:'Edition'},
  tee:{t:'DBM Tee',c:'Apparel',v:['S','M','L','XL','XXL'],vl:'Size'},
  hoodie:{t:'DBM Hoodie',c:'Apparel',v:['S','M','L','XL','XXL'],vl:'Size'},
  hat:{t:'Branded Hat',c:'Merch',v:['One size'],vl:'Size'},
  sticker:{t:'Sticker Pack',c:'Merch',v:['Standard'],vl:'Pack'},
  digital:{t:'Digital Resource',c:'Digital',v:['PDF download'],vl:'Format',dig:1},
  course:{t:'Online Course',c:'Courses',v:['Waitlist'],vl:'Access',dig:1}
};
let cart=[];try{cart=JSON.parse(localStorage.getItem('dbm-cart')||'[]')}catch(e){}
const drawer=$('.drawer'),scrim=$('.scrim');
function openCart(){renderCart();drawer.classList.add('on');scrim.classList.add('on')}
function closeCart(){drawer.classList.remove('on');scrim.classList.remove('on')}
$('.cart-btn').onclick=openCart;scrim.onclick=closeCart;$('.drawer .lb-x').onclick=closeCart;
function renderCart(){const n=cart.reduce((a,b)=>a+b.q,0);const c=$('.cart-count');c.textContent=n;c.classList.toggle('show',n>0);
  try{localStorage.setItem('dbm-cart',JSON.stringify(cart))}catch(e){}
  $('.cart-items').innerHTML=cart.length?cart.map((it,i)=>`<div class="ci"><div class="ph"><span style="font-size:9px">Photo</span></div><div><h5>${it.t}</h5><div class="v">${it.v} · Qty ${it.q}</div></div><button class="rm" data-rm="${i}">Remove</button></div>`).join(''):`<div style="padding:60px 0;text-align:center"><div class="d d-m">Cart is empty</div><p class="mute" style="margin-top:10px">Browse the shop to add items.</p></div>`;
  $('.cart-n').textContent=n+' item'+(n===1?'':'s');
  $$('[data-rm]').forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.rm,1);renderCart()})}
renderCart();
$('.checkout').onclick=()=>{if(!cart.length)return say('Your cart is empty');say('Secure checkout — connects to Shopify / WooCommerce')};
document.addEventListener('click',e=>{const el=e.target.closest('[data-pdp]');if(!el)return;const p=PROD[el.dataset.pdp];
  openModal(`<div class="pdp"><div class="gal"><div class="ph"><span>Product photography<br>${p.t}</span></div><div class="thumbs"><div class="ph"><span>Alt</span></div><div class="ph"><span>Alt</span></div><div class="ph"><span>Detail</span></div><div class="ph"><span>Lifestyle</span></div></div></div>
  <div class="info"><div><div class="eyebrow">${p.c}</div><h2 class="d d-l" style="margin:16px 0 10px">${p.t}</h2><div class="mute">Price to be announced</div></div>
  <p class="body">Product description placeholder — details, materials and what's included will be supplied with the real product.</p>
  <div><div class="opt-label"><span>${p.vl}</span>${p.dig?'<span class="acc">Instant digital delivery</span>':'<span>Inventory synced</span>'}</div><div class="chips" data-single id="pdp-v">${p.v.map((v,i)=>`<button type="button" class="chip ${i===0?'on':''}">${v}</button>`).join('')}</div></div>
  <div style="display:flex;gap:12px;flex-wrap:wrap"><div class="qty"><button type="button" id="q-m">−</button><span id="q-v">1</span><button type="button" id="q-p">+</button></div><button class="btn btn-acc" id="add-cart" style="flex:1;justify-content:center">Add to cart <i class="arr"></i></button></div>
  <div class="rule"></div><div class="note">Secure checkout · ${p.dig?'Download link emailed after purchase':'Shipping details at checkout'}</div></div></div>`);
  bindChips(mBody);let q=1;$('#q-m').onclick=()=>{q=Math.max(1,q-1);$('#q-v').textContent=q};$('#q-p').onclick=()=>{q++;$('#q-v').textContent=q};
  $('#add-cart').onclick=()=>{const v=$('#pdp-v .chip.on').textContent;const ex=cart.find(c=>c.t===p.t&&c.v===v);ex?ex.q+=q:cart.push({t:p.t,v,q});renderCart();closeModal();say(p.t+' added to cart');setTimeout(openCart,300)}
});
function filterShop(c){$$('#cat-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.c===c));let n=0;$$('#p-grid .p-card').forEach(p=>{const h=c!=='all'&&p.dataset.c!==c;p.classList.toggle('hide',h);if(!h){n++;p.classList.add('in')}});$('#p-count').textContent=n+' item'+(n===1?'':'s')}
$$('#cat-tabs button').forEach(b=>b.onclick=()=>filterShop(b.dataset.c));
$$('[data-cat-jump]').forEach(b=>b.onclick=()=>{filterShop(b.dataset.catJump);const g=$('#p-grid');scrollTo({top:g.getBoundingClientRect().top+scrollY-170,behavior:'smooth'})});

/* ---------- forms + chips ---------- */
function bindChips(root){$$('[data-multi] .chip',root).forEach(c=>c.onclick=()=>c.classList.toggle('on'));
  $$('[data-single]',root).forEach(g=>$$('button',g).forEach(c=>c.onclick=()=>$$('button',g).forEach(x=>x.classList.toggle('on',x===c))))}
bindChips(document);
$$('[data-form]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();f.closest('.form-box').classList.add('form-done')}));
$$('[data-news]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();f.reset();say("You're on the list")}));
/* contact type switching */
const ctSel=$('#ct-cat');
function setCt(t){ctSel.value=t;$$('#ct-types .ct-type').forEach(x=>x.classList.toggle('on',x.dataset.t===t));$$('.ct-extra').forEach(x=>x.classList.toggle('on',x.dataset.x===t))}
if(ctSel){ctSel.onchange=()=>setCt(ctSel.value);$$('#ct-types .ct-type').forEach(x=>x.onclick=()=>setCt(x.dataset.t))}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#contact"]');if(!a)return;const m=a.textContent.toLowerCase();if(m.includes('guest'))setCt('podcast');else if(m.includes('speak'))setCt('speaking');else if(m.includes('prayer')||m.includes('involved'))setCt('speaking')});

route();
})();

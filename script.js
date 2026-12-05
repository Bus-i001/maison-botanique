var u=function(id){return"https://images.unsplash.com/photo-"+id+"?w=700&q=70&auto=format&fit=crop"};
var IMG={
hero:u("1777188001652-6dbc3703f457"),
p1:u("1597931752949-98c74b5b159f"),p2:u("1550572017-4b7a301b9d81"),p3:u("1781344116880-029945a42b75"),
p4:u("1763503834047-ac85c4105c0b"),p5:u("1608571423539-e951b9b3871e"),p6:u("1710410815589-dd83514104d0"),
i1:u("1636687987347-06b9b7f60d68"),i2:u("1777188001652-6dbc3703f457"),i3:u("1474979266404-7eaacbcd87c5"),i4:u("1631037958943-f6c220c4703a"),
j1:u("1763503834047-ac85c4105c0b"),j2:u("1636687987347-06b9b7f60d68"),j3:u("1631037958943-f6c220c4703a"),
story:u("1636687987347-06b9b7f60d68"),about:u("1631037958943-f6c220c4703a")};

var P=[
{id:1,k:"p1",n:"Botanical Cleanser",c:"Cleansers",p:260,d:"A soft, creamy cleanser concept for everyday use."},
{id:2,k:"p2",n:"Balancing Toner",c:"Toners",p:240,d:"A light, refreshing toner concept inspired by green tea."},
{id:3,k:"p3",n:"Botanical Face Serum",c:"Serums",p:320,d:"A lightweight serum concept for a simple routine."},
{id:4,k:"p4",n:"Radiance Face Cream",c:"Moisturisers",p:290,d:"A comforting daily moisturiser concept."},
{id:5,k:"p5",n:"Jojoba Face Oil",c:"Face oils",p:280,d:"A single-ingredient style oil concept."},
{id:6,k:"p6",n:"Chamomile Calming Mist",c:"Toners",p:210,d:"A soothing mist concept for a calm routine."}];
var I=[
["Aloe Vera","Aloe is a succulent plant often used in skincare for its light, soothing feel.","Commonly discussed for: hydration and a cooling, calming feel.","i1"],
["Green Tea","Green tea leaves are a popular botanical in skincare formulas.","Commonly discussed for: antioxidant-rich ingredient and a refreshing feel.","i2"],
["Jojoba Oil","Jojoba is a plant wax often used as a light facial oil.","Commonly discussed for: moisture and a soft, smooth feel.","i3"],
["Chamomile","Chamomile flowers are a classic gentle ingredient.","Commonly discussed for: a calming, comforting feel.","i4"]];
var J=[
["The Benefits of a Simple Skincare Routine","A simple routine can be easier to keep up, and easier to understand.","Many people find that fewer steps make skincare feel calmer. A basic routine often includes cleansing, moisturising and daily sun protection. This is a fictional sample article for a portfolio concept and is not medical advice."],
["Understanding Your Skin’s Needs","Your skin can change with seasons, climate and lifestyle.","Paying attention to how your skin feels, tight, oily or comfortable, can help you choose gentler products. This is a fictional sample article for a portfolio concept and is not medical advice."],
["A Beginner’s Guide to Botanical Ingredients","New to plant-based skincare? Start with a few familiar names.","Ingredients like aloe, green tea, jojoba and chamomile are often discussed in natural skincare. Always check labels and patch test new products. This is a fictional sample article for a portfolio concept."]];
var R=[["“A lovely, calming routine.”","Sample review A"],["“Simple and elegant.”","Sample review B"],["“My favourite new habit.”","Sample review C"]];
var F=[
["Is this a real brand?","No. Maison Botanique is a fictional concept by Novelle Creative."],
["Can I buy products?","No. The bag is a demonstration and collects no payment."],
["Is my information stored?","No. Forms are demonstrations and nothing is sent or stored."]];
var SEO={home:"A fictional botanical skincare brand concept by Novelle Creative.",shop:"Browse the fictional Maison Botanique skincare collection.",story:"The story, mission and values behind the fictional Maison Botanique concept.",ingredients:"Botanical ingredients and their commonly discussed skincare uses.",journal:"Sample skincare articles from the fictional Maison Botanique journal.",contact:"Contact the fictional Maison Botanique brand concept."};
var IC={
leaf:'<svg viewBox="0 0 40 40"><path d="M20 36C20 36 6 28 8 12c9 0 18 5 12 24zM20 36V16"/></svg>',
drop:'<svg viewBox="0 0 40 40"><path d="M20 5C20 5 8 18 8 25a12 12 0 0024 0C32 18 20 5 20 5z"/></svg>',
heart:'<svg viewBox="0 0 40 40"><path d="M20 34S6 25 6 15a7 7 0 0114-2 7 7 0 0114 2c0 10-14 19-14 19z"/></svg>',
box:'<svg viewBox="0 0 40 40"><path d="M6 13l14-7 14 7v15l-14 7-14-7z"/><path d="M6 13l14 7 14-7M20 20v15"/></svg>'};
var V=[["leaf","Plant-inspired ingredients"],["drop","Gentle skincare"],["heart","Cruelty-free concept"],["box","Thoughtful packaging"]];
var cart=[],cat="All",q="";

function img(k,alt,lbl){return '<div class="img"><img src="'+IMG[k]+'" alt="'+alt+'" loading="lazy" onerror="this.remove()"><small>'+(lbl||"Concept image")+'</small></div>'}
function pc(p){return '<div class="card">'+img(p.k,p.n)+'<h3>'+p.n+'</h3><p>'+p.d+'</p><div class="price">R'+p.p+'</div><a class="btn" href="#product-'+p.id+'">Details</a><button class="btn fill" data-add="'+p.id+'">Add to bag</button></div>'}

function home(){return '<div class="split hero"><div><div class="sig">Nature, thoughtfully nurtured.</div><h1>Pure Ingredients. <em>Real Results.</em></h1><p class="lead" style="margin-top:20px">Discover thoughtfully created skincare inspired by nature, made to bring simplicity and care to your daily routine.</p><p><a class="btn fill" href="#shop">EXPLORE OUR COLLECTION</a></p></div>'+img("hero","Fresh green botanical leaves","Concept image")+'</div>'+
'<div class="grid" style="margin-top:44px">'+V.map(function(v){return '<div class="val">'+IC[v[0]]+v[1]+'</div>'}).join('')+'</div><p class="note">Brand values are proposed for this fictional concept and are not verified claims or certifications.</p>'+
'<h2 style="margin-top:44px">Featured products</h2><div class="grid">'+P.slice(0,4).map(pc).join('')+'</div>'+
'<div class="split">'+img("about","Chamomile flowers")+'<div><div class="sig">Our story</div><h2>Nature, thoughtfully nurtured.</h2><p class="lead">A concept celebrating botanical ingredients, mindful routines and everyday self-care.</p><a class="btn" href="#story">DISCOVER OUR STORY</a></div></div>'+
'<h2>Sample reviews</h2><p class="note">Fictional sample reviews for the portfolio mockup, not real testimonials.</p><div class="grid">'+R.map(function(r){return '<div class="card"><p style="font-family:Cormorant Garamond,serif;font-size:1.3rem;opacity:1">'+r[0]+'</p><p style="opacity:.6">'+r[1]+'</p></div>'}).join('')+'</div>'+
'<div class="news"><div class="sig">Stay in touch</div><h2>A little nature in your inbox.</h2><form id="nf" novalidate><input id="ne" type="email" placeholder="Email address" aria-label="Email"><button class="btn fill" type="submit">Subscribe</button></form><div class="err" id="nm"></div></div>'}

function pl(){var r=P.filter(function(p){return(cat==="All"||p.c===cat)&&p.n.toLowerCase().indexOf(q.toLowerCase())>-1});return r.length?r.map(pc).join(''):'<p>No products found.</p>'}
function shop(){return '<div class="sig">Shop</div><h2>The collection</h2><p class="note">All products and prices are fictional portfolio content.</p><div class="bar">'+["All","Cleansers","Toners","Serums","Moisturisers","Face oils"].map(function(c){return '<button data-cat="'+c+'" class="'+(c===cat?'on':'')+'">'+c+'</button>'}).join('')+'<input id="sq" type="search" placeholder="Search products" aria-label="Search products" value="'+q+'"></div><div class="grid" id="pg">'+pl()+'</div>'}
function prod(id){var p=P.filter(function(x){return x.id==id})[0];if(!p)return home();
return '<a href="#shop" class="eyebrow">← Back to shop</a><div class="split">'+img(p.k,p.n)+'<div><div class="eyebrow">'+p.c+'</div><h2>'+p.n+'</h2><p class="lead">'+p.d+' Fictional product.</p><div class="price">R'+p.p+'</div><button class="btn fill" data-add="'+p.id+'">Add to bag</button><p class="note">Fictional portfolio content. No real product exists.</p></div></div>'}

function story(){
return '<div class="sig">Our story</div><h1 style="font-size:clamp(2.2rem,8vw,3.8rem)">Rooted in Nature. Created with Care.</h1><p class="lead" style="margin-top:18px">At Maison Botanique, we believe skincare should feel simple, thoughtful and inspired by nature. Our concept celebrates botanical ingredients, mindful routines and the beauty of everyday self-care.</p>'+
'<div class="split">'+img("story","Aloe vera plant","Botanical lifestyle")+'<div><h3>Our mission</h3><p>To imagine skincare that brings simplicity and calm to a daily routine.</p><h3 style="margin-top:18px">Why Maison Botanique was created</h3><p>It is a fictional brand created by Novelle Creative to show what thoughtful website design can look like.</p><h3 style="margin-top:18px">Our inspiration</h3><p>Botanical ingredients, calm routines and natural textures.</p></div></div>'+
'<h2>Our proposed values</h2><div class="grid">'+V.map(function(v){return '<div class="val">'+IC[v[0]]+v[1]+'</div>'}).join('')+'</div>'+
'<h2 style="margin-top:44px">Brand identity</h2><div class="grid"><div class="card"><h3>Theme</h3><p>Natural luxury: elegant, botanical, calm, minimal and modern.</p></div><div class="card"><h3>Audience</h3><p>Adults interested in skincare, gentle products and nature-inspired beauty.</p></div><div class="card"><h3>Personality</h3><p>Trustworthy, sophisticated, gentle and environmentally conscious.</p></div></div>'}

function ingr(){return '<div class="sig">Ingredients</div><h2>Botanical favourites</h2><p class="note">General information only, not medical or clinical claims.</p><div class="grid">'+I.map(function(i){return '<div class="card">'+img(i[3],i[0])+'<h3>'+i[0]+'</h3><p>'+i[1]+'</p><p style="color:var(--sage)">'+i[2]+'</p></div>'}).join('')+'</div>'}
function jour(){return '<div class="sig">Journal</div><h2>Notes on skincare</h2><div class="grid">'+J.map(function(a,i){return '<div class="card">'+img("j"+(i+1),a[0],"Cover image")+'<h3>'+a[0]+'</h3><p>'+a[1]+'</p><a class="btn" href="#article-'+(i+1)+'">Read more</a></div>'}).join('')+'</div>'}
function art(n){var a=J[n-1];if(!a)return jour();return '<a href="#journal" class="eyebrow">← Back to journal</a><h2>'+a[0]+'</h2><div style="max-width:560px">'+img("j"+n,a[0],"Cover image")+'</div><p class="lead">'+a[1]+'</p><p class="lead" style="margin-top:14px">'+a[2]+'</p>'}

function cont(){return '<div class="sig">Contact</div><h2>Say hello</h2><p class="note">Fictional placeholder details. Nothing you type is sent or stored.</p><p>Business email: hello@maisonbotanique.example<br><a href="#faq-section" id="faqlink" style="color:var(--sage)">Read our FAQ ↓</a></p>'+
'<div class="social"><a href="#contact" aria-label="Instagram (placeholder)"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/></svg></a><a href="#contact" aria-label="Pinterest (placeholder)"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M11 8c3-1 5 1 4 4-1 2-3 2-3 0M11 11l-2 8"/></svg></a><a href="#contact" aria-label="Facebook (placeholder)"><svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/></svg></a></div>'+
'<form id="cf" novalidate><label for="a">Name</label><input id="a"><div class="err" id="ea"></div><label for="b">Email</label><input id="b" type="email"><div class="err" id="eb"></div><label for="c">Subject</label><input id="c"><div class="err" id="ec"></div><label for="d">Message</label><textarea id="d" rows="5"></textarea><div class="err" id="ed"></div><button class="btn fill" type="submit">Send message</button><div id="ok" class="err" style="color:var(--sage)"></div></form>'+
'<h2 style="margin-top:44px" id="faq-section">FAQ</h2>'+F.map(function(f){return '<details><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>'}).join('')}

var T={home:["Home",home],shop:["Shop",shop],story:["Our Story",story],ingredients:["Ingredients",ingr],journal:["Journal",jour],contact:["Contact",cont]};
var m=document.getElementById('m'),nav=document.getElementById('nav'),md=document.querySelector('meta[name=description]');
var calm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches;

function reveal(){
if(calm||!('IntersectionObserver' in window))return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add('in');io.unobserve(t);setTimeout(function(){t.style.transitionDelay='0ms'},1300)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('#m .card,#m .val,#m .split>*,#m h2,#m .sig,#m .news,#m details,#m .note,#m .social').forEach(function(el){
var i=[].indexOf.call(el.parentNode.children,el);el.style.transitionDelay=Math.min(i,5)*90+'ms';el.classList.add('rv');io.observe(el)})}

window.addEventListener('scroll',function(){
document.querySelector('header').classList.toggle('sc',window.scrollY>10);
if(!calm){var hi=document.querySelector('.hero .img img');if(hi)hi.style.transform='translateY('+Math.min(window.scrollY*.08,40)+'px) scale(1.1)'}},{passive:true});

function route(){var h=(location.hash||'#home').slice(1),t,html,k=h;
if(h.indexOf('product-')===0){html=prod(h.split('-')[1]);t="Product";k='shop'}
else if(h.indexOf('article-')===0){html=art(h.split('-')[1]);t="Journal article";k='journal'}
else if(h==='faq-section'){h='contact';k=h;t=T[h][0];html=T[h][1]()}
else{if(!T[h])h='home';k=h;t=T[h][0];html=T[h][1]()}
m.innerHTML='<section class="page">'+html+'</section>';
document.querySelectorAll('nav a').forEach(function(a){var on=a.getAttribute('href')==='#'+k;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
nav.classList.remove('open');
if(location.hash==='#faq-section'){var f=document.getElementById('faq-section');if(f)f.scrollIntoView()}else window.scrollTo(0,0);
document.title=t+' — Maison Botanique (fictional concept)';if(md)md.content=SEO[k]||SEO.home;wire();reveal()}

function wire(){
var nf=document.getElementById('nf');if(nf)nf.onsubmit=function(e){e.preventDefault();var v=document.getElementById('ne').value;document.getElementById('nm').textContent=/^\S+@\S+\.\S+$/.test(v)?"Thank you! This is a demonstration, no email was saved.":"Please enter a valid email address."};
var cf=document.getElementById('cf');if(cf)cf.onsubmit=function(e){e.preventDefault();var ok=true;
[["a","Please enter your name."],["b","Please enter a valid email."],["c","Please add a subject."],["d","Please write a message."]].forEach(function(f){var v=document.getElementById(f[0]).value.trim(),bad=!v||(f[0]==="b"&&!/^\S+@\S+\.\S+$/.test(v));document.getElementById("e"+f[0]).textContent=bad?f[1]:"";if(bad)ok=false});
document.getElementById('ok').textContent=ok?"Thank you! This is a demonstration, nothing was sent.":""};
var sq=document.getElementById('sq');if(sq)sq.oninput=function(){q=sq.value;document.getElementById('pg').innerHTML=pl();wire()};
document.querySelectorAll('[data-cat]').forEach(function(b){b.onclick=function(){cat=b.dataset.cat;route()}});
document.querySelectorAll('[data-add]').forEach(function(b){b.onclick=function(){var p=P.filter(function(x){return x.id==b.dataset.add})[0],f=cart.filter(function(x){return x.id==p.id})[0];f?f.q++:cart.push({id:p.id,n:p.n,p:p.p,q:1});draw();document.getElementById('cart').classList.add('open')}});
var fl=document.getElementById('faqlink');if(fl)fl.onclick=function(e){e.preventDefault();document.getElementById('faq-section').scrollIntoView({behavior:'smooth'})}}

function draw(){var n=0,t=0;
document.getElementById('items').innerHTML=cart.length?cart.map(function(c,i){n+=c.q;t+=c.q*c.p;return '<div class="row"><span>'+c.n+' × '+c.q+'</span><span>R'+c.q*c.p+' <button data-rm="'+i+'">Remove</button></span></div>'}).join(''):'<p>Your bag is empty.</p>';
document.getElementById('cnt').textContent=n;document.getElementById('tot').textContent=cart.length?'Total: R'+t:'';
document.querySelectorAll('[data-rm]').forEach(function(b){b.onclick=function(){cart.splice(b.dataset.rm,1);draw()}})}

document.getElementById('bag').onclick=function(){document.getElementById('cart').classList.add('open')};
document.getElementById('cx').onclick=function(){document.getElementById('cart').classList.remove('open')};
document.getElementById('menu').onclick=function(){nav.classList.toggle('open')};
window.addEventListener('hashchange',route);draw();route();

/* Markaza demo store. 3D hero phone, search, listings, product page, cart, checkout (cash on delivery only). Nothing leaves the browser. */
{
const D = window.MK;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const IMG = (id, w = 500) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const egp = n => 'EGP ' + Math.round(n).toLocaleString('en-US');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const store = {get(k, d) { try { return JSON.parse(localStorage.getItem('mk_' + k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('mk_' + k, JSON.stringify(v)); } catch (e) {} }};
const P = D.items.map(([id, cat, brand, n, price, old, img, rate, rev, flags, specs]) => ({id, cat, brand, n, price, old, img, rate, rev, flags: flags.split(' '), specs}));
const byId = id => P.find(p => p.id === id), catName = id => (D.cats.find(c => c[0] === id) || [])[1];
let cart = store.get('cart', {}), wish = store.get('wish', []), orders = store.get('orders', []), gov = store.get('gov', 'Cairo');
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const eta = express => { const far = !['Cairo', 'Giza'].includes(gov); const d = new Date(); d.setDate(d.getDate() + (express ? (far ? 2 : 1) : (far ? 5 : 3))); return `${DAYS[d.getDay()]}, ${MON[d.getMonth()]} ${d.getDate()}`; };
$$('img[data-src]').forEach(i => { i.src = IMG(i.dataset.src, 800); });
let tt; const toast = t => { const el = $('#toast'); el.innerHTML = t; el.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('is-on'), 2400); };
const stars = (r, n) => `<span class="rt"><svg class="ic"><use href="#i-star"/></svg><b>${r}</b><small>(${n >= 1000 ? (n / 1000).toFixed(1) + 'K' : n})</small></span>`;

/* ---------- 3D phone ---------- */
{
  const ph = $('#phone'), st = $('#stage'); let ry = -25, rx = 8, v = .25, drag = null, idle = 0;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const draw = () => { ph.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`; const back = ((ry % 360) + 360) % 360; ph.classList.toggle('show-back', back > 90 && back < 270); };
  const loop = () => { if (!drag && !reduce && performance.now() > idle) ry += v; draw(); requestAnimationFrame(loop); };
  st.addEventListener('pointerdown', e => { drag = {x: e.clientX, y: e.clientY, ry, rx}; st.setPointerCapture(e.pointerId); st.classList.add('grab'); });
  st.addEventListener('pointermove', e => { if (!drag) return; ry = drag.ry + (e.clientX - drag.x) * .6; rx = Math.max(-25, Math.min(25, drag.rx - (e.clientY - drag.y) * .3)); });
  const end = () => { if (!drag) return; drag = null; st.classList.remove('grab'); idle = performance.now() + 1500; };
  st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end);
  draw(); requestAnimationFrame(loop);
}

/* ---------- slider ---------- */
const slides = $$('.slide'); let si = 0, sTimer;
$('#dots').innerHTML = slides.map((_, i) => `<button aria-label="Slide ${i + 1}" data-dot="${i}"></button>`).join('');
const go = i => { si = (i + slides.length) % slides.length; slides.forEach((s, k) => s.classList.toggle('is-on', k === si)); $$('[data-dot]').forEach((d, k) => d.classList.toggle('is-on', k === si)); clearTimeout(sTimer); sTimer = setTimeout(() => go(si + 1), si === 0 ? 11000 : 6000); };
$('#slPrev').onclick = () => go(si - 1); $('#slNext').onclick = () => go(si + 1); go(0);

/* ---------- categories ---------- */
$('#side').innerHTML = `<h4><svg class="ic"><use href="#i-menu"/></svg>All categories</h4>` + D.cats.map(([id, n]) => `<button data-cat="${id}">${n}<svg class="ic"><use href="#i-right"/></svg></button>`).join('');
$('#cgrid').innerHTML = D.cats.map(([id, n, img]) => `<button class="cat" data-cat="${id}"><span><img src="${IMG(img, 300)}" alt="" loading="lazy"></span><b>${n}</b></button>`).join('');
$('#mnav').innerHTML = D.cats.map(([id, n]) => `<button data-cat="${id}">${n}</button>`).join('') + '<button data-open="orders">My orders</button>';
$('#brandRow').innerHTML = D.brands.map(b => `<button class="brand" data-brand="${b}">${b}</button>`).join('');

/* ---------- product cards ---------- */
const card = p => `<article class="pc" data-pid="${p.id}" tabindex="0">
  <div class="pc-img"><img src="${IMG(p.img, 400)}" alt="" loading="lazy">${p.old ? `<span class="off">${Math.round((1 - p.price / p.old) * 100)}% OFF</span>` : ''}
    <button class="wbtn ${wish.includes(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-label="Add to wishlist"><svg class="ic"><use href="#i-heart"/></svg></button>
    <button class="qadd" data-add="${p.id}" aria-label="Add to cart"><svg class="ic"><use href="#i-cart"/></svg></button></div>
  <div class="pc-b"><h3>${p.n}</h3>${stars(p.rate, p.rev)}<div class="pr"><b>${egp(p.price)}</b>${p.old ? `<s>${p.old.toLocaleString('en-US')}</s>` : ''}</div>
    ${p.flags.includes('express') ? `<span class="exp"><svg class="ic"><use href="#i-bolt"/></svg>express</span>` : `<small class="dim">Free delivery by ${eta(false)}</small>`}${p.flags.includes('best') ? '<span class="bsl">Best seller</span>' : ''}</div></article>`;
const rails = () => {
  $('#railDeal').innerHTML = P.filter(p => p.flags.includes('deal')).map(card).join('');
  $('#railBest').innerHTML = P.filter(p => p.flags.includes('best')).map(card).join('');
  $('#railMob').innerHTML = P.filter(p => p.cat === 'mobiles').map(card).join('');
};
$$('.rail').forEach(r => { const w = document.createElement('div'); w.className = 'rail-w'; r.before(w); w.append(r); w.insertAdjacentHTML('beforeend', '<button class="ra l" aria-label="Scroll left"><svg class="ic"><use href="#i-left"/></svg></button><button class="ra r" aria-label="Scroll right"><svg class="ic"><use href="#i-right"/></svg></button>'); w.querySelector('.l').onclick = () => r.scrollBy({left: -r.clientWidth * .8, behavior: 'smooth'}); w.querySelector('.r').onclick = () => r.scrollBy({left: r.clientWidth * .8, behavior: 'smooth'}); });

/* ---------- countdown ---------- */
const tick = () => { const n = new Date(), e = new Date(n); e.setHours(24, 0, 0, 0); let s = Math.floor((e - n) / 1000); const h = Math.floor(s / 3600); s %= 3600; $('#cd').textContent = [h, Math.floor(s / 60), s % 60].map(x => String(x).padStart(2, '0')).join(' : '); };
tick(); setInterval(tick, 1000);

/* ---------- search ---------- */
const q = $('#q'), sugg = $('#sugg');
q.oninput = () => { const v = q.value.trim().toLowerCase(); if (v.length < 2) { sugg.hidden = true; return; }
  const m = P.filter(p => (p.n + p.brand).toLowerCase().includes(v)).slice(0, 6);
  sugg.innerHTML = m.length ? m.map(p => `<button type="button" data-pid="${p.id}"><img src="${IMG(p.img, 80)}" alt=""><span>${p.n}</span><b>${egp(p.price)}</b></button>`).join('') : '<p class="dim">No matches. Press Enter to search.</p>'; sugg.hidden = false; };
q.onblur = () => setTimeout(() => sugg.hidden = true, 200);
$('#search').onsubmit = e => { e.preventDefault(); sugg.hidden = true; listing({q: q.value.trim()}); };

/* ---------- sheet ---------- */
const sheet = $('#sheet'), scrim = $('#scrim'); let lastFocus, view = '';
const open = (html, v, wide) => { lastFocus = lastFocus || document.activeElement; view = v; sheet.innerHTML = html; sheet.classList.toggle('wide', !!wide); sheet.classList.add('is-open'); scrim.classList.add('is-open'); document.body.classList.add('lock'); sheet.scrollTop = 0; setTimeout(() => sheet.querySelector('button,input')?.focus(), 50); };
const close = () => { sheet.classList.remove('is-open'); scrim.classList.remove('is-open'); document.body.classList.remove('lock'); view = ''; lastFocus?.focus?.(); lastFocus = null; };
scrim.onclick = close; document.addEventListener('keydown', e => e.key === 'Escape' && close());
const head = (t, s = '') => `<div class="sh-h"><div><h3>${t}</h3>${s ? `<small>${s}</small>` : ''}</div><button class="ibtn" data-close aria-label="Close"><svg class="ic"><use href="#i-x"/></svg></button></div>`;

/* ---------- listing ---------- */
let L = {};
const listing = f => {
  L = {q: '', cat: '', brand: '', flag: '', sort: 'rec', ...f};
  const v = L.q.toLowerCase();
  let list = P.filter(p => (!L.cat || p.cat === L.cat) && (!L.brand || p.brand === L.brand) && (!L.flag || p.flags.includes(L.flag)) && (!v || (p.n + p.brand + catName(p.cat)).toLowerCase().includes(v)));
  ({low: () => list.sort((a, b) => a.price - b.price), high: () => list.sort((a, b) => b.price - a.price), rate: () => list.sort((a, b) => b.rate - a.rate), rec: () => list.sort((a, b) => b.rev - a.rev)})[L.sort]();
  const brands = [...new Set(P.filter(p => !L.cat || p.cat === L.cat).map(p => p.brand))];
  const title = L.q ? `Results for “${esc(L.q)}”` : L.cat ? catName(L.cat) : L.brand || (L.flag === 'deal' ? "Today's deals" : L.flag === 'best' ? 'Best sellers' : 'All products');
  open(head(title, `${list.length} results`) + `<div class="sh-body"><div class="lf">
    <select id="lSort" aria-label="Sort"><option value="rec">Recommended</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rate">Top rated</option></select>
    <div class="lchips"><button class="chip ${!L.brand ? 'is-on' : ''}" data-lbrand="">All brands</button>${brands.map(b => `<button class="chip ${L.brand === b ? 'is-on' : ''}" data-lbrand="${b}">${b}</button>`).join('')}</div></div>
    <div class="lgrid">${list.map(card).join('') || '<p class="dim">No products match. Try another search.</p>'}</div></div>`, 'list', true);
  $('#lSort').value = L.sort; $('#lSort').onchange = e => listing({...L, sort: e.target.value});
};

/* ---------- product page ---------- */
const product = id => {
  const p = byId(id); if (!p) return; let qty = 1;
  const inst = Math.ceil(p.price / 12);
  open(head(p.brand, catName(p.cat)) + `<div class="sh-body pd">
    <div class="pd-img"><img src="${IMG(p.img, 900)}" alt="">${p.old ? `<span class="off">${Math.round((1 - p.price / p.old) * 100)}% OFF</span>` : ''}</div>
    <div><a class="pd-brand" data-brand="${p.brand}">${p.brand}</a><h2>${p.n}</h2>${stars(p.rate, p.rev)}
      <div class="pr big"><b>${egp(p.price)}</b>${p.old ? `<s>${egp(p.old)}</s><span class="save">Save ${egp(p.old - p.price)}</span>` : ''}</div><small class="dim">Inclusive of VAT</small>
      <div class="inst"><b>${egp(inst)}/month</b> for 12 months with 0% interest via valU or selected bank cards</div>
      <div class="dl">${p.flags.includes('express') ? '<span class="exp"><svg class="ic"><use href="#i-bolt"/></svg>express</span>' : ''}<span>Get it by <b>${eta(p.flags.includes('express'))}</b> · ${gov}</span></div>
      <ul class="specs">${p.specs.map(s => `<li><svg class="ic"><use href="#i-check"/></svg>${s}</li>`).join('')}</ul>
      <div class="assure"><span><svg class="ic"><use href="#i-shield"/></svg>1-year official warranty</span><span><svg class="ic"><use href="#i-return"/></svg>14-day free returns</span><span><svg class="ic"><use href="#i-cash"/></svg>Cash on delivery</span></div>
      <p class="sold">Sold by <b>Markaza</b> · ${(p.rev * 3).toLocaleString('en-US')}+ sold recently</p></div></div>
    <div class="sh-foot pd-foot"><div class="qty"><button data-pq="-1" aria-label="Less">−</button><b id="pq">1</b><button data-pq="1" aria-label="More">+</button></div><button class="btn btn-line" data-wish="${p.id}" aria-label="Wishlist"><svg class="ic"><use href="#i-heart"/></svg></button><button class="btn btn-g" id="pdAdd">Add to cart</button></div>`, 'prod', true);
  $$('[data-pq]', sheet).forEach(b => b.onclick = () => { qty = Math.max(1, Math.min(5, qty + +b.dataset.pq)); $('#pq').textContent = qty; });
  $('#pdAdd').onclick = () => { cart[id] = (cart[id] || 0) + qty; sync(); openCart(); };
};

/* ---------- cart / wish / checkout ---------- */
const lines = () => Object.entries(cart).map(([id, q]) => ({p: byId(id), q})).filter(l => l.p);
const totals = cod => { const sub = lines().reduce((s, l) => s + l.p.price * l.q, 0); const save = lines().reduce((s, l) => s + (l.p.old ? (l.p.old - l.p.price) * l.q : 0), 0); const ship = !sub || sub >= D.freeShipOver ? 0 : D.ship; const fee = cod ? D.codFee : 0; return {sub, save, ship, fee, total: sub + ship + fee}; };
const sync = () => { store.set('cart', cart); store.set('wish', wish); const n = Object.values(cart).reduce((a, b) => a + b, 0); $('#cartBadge').textContent = n; $('#cartBadge').classList.toggle('is-on', n > 0); $('#wishBadge').textContent = wish.length; $('#wishBadge').classList.toggle('is-on', wish.length > 0); };
const sumHtml = t => `<div class="sum"><div><span>Subtotal</span><b>${egp(t.sub)}</b></div><div><span>Shipping fee</span><b>${t.ship ? egp(t.ship) : '<em>FREE</em>'}</b></div>${t.fee ? `<div><span>Cash on delivery fee</span><b>${egp(t.fee)}</b></div>` : ''}<div class="grand"><span>Total <small>(Inclusive of VAT)</small></span><b>${egp(t.total)}</b></div>${t.save ? `<p class="saved">You're saving ${egp(t.save)} on this order 🎉</p>` : ''}</div>`;
const openCart = () => { const Ls = lines(), t = totals();
  if (!Ls.length) return open(head('Cart') + '<div class="sh-body blank"><svg class="ic"><use href="#i-cart"/></svg><b>Your cart is empty</b><p class="dim">Browse our deals and add something you love.</p><button class="btn btn-g" data-flag="deal">Shop today\'s deals</button></div>', 'cart');
  open(head('Cart', `${Ls.reduce((a, l) => a + l.q, 0)} items`) + `<div class="sh-body">${t.sub < D.freeShipOver ? `<p class="ship-n">Add ${egp(D.freeShipOver - t.sub)} more for <b>free delivery</b></p>` : '<p class="ship-n ok">✓ Your order qualifies for free delivery</p>'}
    ${Ls.map(({p, q}) => `<div class="line"><img src="${IMG(p.img, 200)}" alt=""><div><b>${p.n}</b><small>Get it by ${eta(p.flags.includes('express'))}</small><div class="ln-f"><div class="qty sm"><button data-q="${p.id}" data-d="-1" aria-label="Less">−</button><b>${q}</b><button data-q="${p.id}" data-d="1" aria-label="More">+</button></div><button class="rm" data-rm="${p.id}"><svg class="ic"><use href="#i-trash"/></svg>Remove</button></div></div><b class="lp">${egp(p.price * q)}</b></div>`).join('')}
    ${sumHtml(t)}</div><div class="sh-foot"><button class="btn btn-g btn-full" data-checkout>Checkout · ${egp(t.total)}</button></div>`, 'cart'); };
const openWish = () => { const Ls = wish.map(byId).filter(Boolean);
  open(head('Wishlist', `${Ls.length} items`) + `<div class="sh-body">${Ls.length ? `<div class="lgrid">${Ls.map(card).join('')}</div>` : '<div class="blank"><svg class="ic"><use href="#i-heart"/></svg><b>Your wishlist is empty</b><p class="dim">Tap the heart on any product to save it.</p></div>'}</div>`, 'wish', true); };
const checkout = () => { const prof = store.get('profile', {}), t = totals(true);
  open(head('Checkout', 'Demo store: no payment is taken') + `<form class="sh-body" id="coF" novalidate>
    <h4>1. Delivery address</h4>
    <div class="row2"><label class="fl"><span>Full name</span><input id="cN" value="${esc(prof.name || '')}" autocomplete="name"></label><label class="fl"><span>Mobile number</span><input id="cP" type="tel" placeholder="01xxxxxxxxx" value="${esc(prof.phone || '')}" autocomplete="tel"></label></div>
    <div class="row2"><label class="fl"><span>Governorate</span><select id="cG">${D.govs.map(g => `<option ${g === gov ? 'selected' : ''}>${g}</option>`).join('')}</select></label><label class="fl"><span>Area / City</span><input id="cA" value="${esc(prof.area || '')}" placeholder="e.g. Nasr City"></label></div>
    <label class="fl"><span>Street, building, floor, apartment</span><input id="cS" value="${esc(prof.street || '')}" placeholder="e.g. 12 Abbas El Akkad St, Bldg 5, Floor 3, Apt 7"></label>
    <h4>2. Payment</h4><div class="pays">
      <label class="pay"><input type="radio" name="pay" checked><span><b>Cash on delivery</b><small>Pay cash or card to the courier · EGP ${D.codFee} fee</small></span></label>
      <label class="pay dis"><input type="radio" name="pay" disabled><span><b>Credit / debit card</b><small>Not available in the demo</small></span></label>
      <label class="pay dis"><input type="radio" name="pay" disabled><span><b>valU · 0% installments</b><small>Not available in the demo</small></span></label></div>
    <h4>3. Review</h4>${lines().map(({p, q}) => `<div class="mini"><img src="${IMG(p.img, 120)}" alt=""><span>${q} × ${p.n}</span><b>${egp(p.price * q)}</b></div>`).join('')}
    ${sumHtml(t)}<p class="msg" id="coOut" role="alert"></p></form>
    <div class="sh-foot"><button class="btn btn-g btn-full" form="coF">Place order · ${egp(t.total)}</button></div>`, 'co');
  $('#coF').onsubmit = e => { e.preventDefault(); const n = $('#cN').value.trim(), ph = $('#cP').value.replace(/\D/g, ''), a = $('#cA').value.trim(), s = $('#cS').value.trim(), o = $('#coOut');
    const err = n.length < 3 ? 'Please enter your full name.' : !/^01[0125]\d{8}$/.test(ph) ? 'Mobile number must be 11 digits starting with 01.' : a.length < 2 ? 'Please enter your area.' : s.length < 6 ? 'Please enter your full street address.' : '';
    if (err) { o.className = 'msg is-err'; o.textContent = err; return; }
    gov = $('#cG').value; store.set('gov', gov); $('#govLbl').textContent = gov; store.set('profile', {name: n, phone: ph, area: a, street: s});
    const ord = {no: 'MKZ' + String(Date.now()).slice(-9), at: Date.now(), items: lines().map(({p, q}) => [p.id, q]), total: totals(true).total, gov, eta: eta(lines().every(l => l.p.flags.includes('express')))};
    orders.unshift(ord); store.set('orders', orders); cart = {}; sync();
    open(head('Order placed!') + `<div class="sh-body blank"><span class="okc"><svg class="ic"><use href="#i-check"/></svg></span><b>Thank you, ${esc(n.split(' ')[0])}!</b><p>Order <b>${ord.no}</b> will arrive by <b>${ord.eta}</b>.</p><p class="dim">We'll SMS you on ${ph} when it's out for delivery. Pay ${egp(ord.total)} to the courier.</p><p class="dim sm">Demo store: nothing was sent or charged.</p></div><div class="sh-foot two"><button class="btn btn-line" data-open="orders">My orders</button><button class="btn btn-g" data-close>Continue shopping</button></div>`, 'done'); };
};
const STEPS = ['Confirmed', 'Packed', 'Shipped', 'Delivered'];
const openOrders = () => open(head('My orders') + `<div class="sh-body">${orders.length ? orders.map(o => { const st = Math.min(2, Math.floor((Date.now() - o.at) / 60000)); return `<div class="ord"><div class="ord-h"><b>${o.no}</b><span>${egp(o.total)}</span></div><div class="ord-i">${o.items.map(([id]) => byId(id) ? `<img src="${IMG(byId(id).img, 100)}" alt="">` : '').join('')}</div><ol class="track">${STEPS.map((s, i) => `<li class="${i <= st ? 'ok' : ''}">${s}</li>`).join('')}</ol><small class="dim">Arriving ${o.eta} · ${o.gov}</small></div>`; }).join('') : '<div class="blank"><b>No orders yet</b><p class="dim">Your orders will appear here.</p></div>'}</div>`, 'orders');
const openGov = () => open(head('Deliver to', 'Choose your governorate') + `<div class="sh-body govs">${D.govs.map(g => `<button class="${g === gov ? 'is-on' : ''}" data-gov="${g}">${g}</button>`).join('')}</div>`, 'gov');
$('#deliverBtn').onclick = openGov; $('#govLbl').textContent = gov;

/* ---------- clicks ---------- */
document.addEventListener('click', e => {
  const g = s => e.target.closest(s);
  if (g('[data-close]')) return close();
  if (g('[data-add]')) { e.stopPropagation(); const id = g('[data-add]').dataset.add; cart[id] = (cart[id] || 0) + 1; sync(); toast(`<svg class="ic"><use href="#i-check"/></svg> Added to cart · <u data-open="cart">View cart</u>`); return; }
  if (g('[data-wish]')) { const id = g('[data-wish]').dataset.wish, k = wish.indexOf(id); k > -1 ? wish.splice(k, 1) : wish.push(id); sync(); $$(`[data-wish="${id}"]`).forEach(b => b.classList.toggle('on', k < 0)); toast(k > -1 ? 'Removed from wishlist' : 'Saved to wishlist ♥'); if (view === 'wish') openWish(); return; }
  if (g('[data-q]')) { const b = g('[data-q]'), id = b.dataset.q; cart[id] = Math.min(5, cart[id] + +b.dataset.d); if (cart[id] <= 0) delete cart[id]; sync(); return openCart(); }
  if (g('[data-rm]')) { delete cart[g('[data-rm]').dataset.rm]; sync(); return openCart(); }
  if (g('[data-checkout]')) return checkout();
  if (g('[data-open]')) { setMenu(false); return ({cart: openCart, wish: openWish, orders: openOrders})[g('[data-open]').dataset.open](); }
  if (g('[data-gov]')) { gov = g('[data-gov]').dataset.gov; store.set('gov', gov); $('#govLbl').textContent = gov; rails(); close(); toast(`Delivering to ${gov}`); return; }
  if (g('[data-lbrand]')) return listing({...L, brand: g('[data-lbrand]').dataset.lbrand});
  if (g('[data-cat]')) { e.preventDefault(); setMenu(false); return listing({cat: g('[data-cat]').dataset.cat}); }
  if (g('[data-brand]')) return listing({brand: g('[data-brand]').dataset.brand});
  if (g('[data-flag]')) return listing({flag: g('[data-flag]').dataset.flag});
  if (g('[data-dot]')) return go(+g('[data-dot]').dataset.dot);
  const pid = g('[data-pid]'); if (pid && !g('.wbtn')) return product(pid.dataset.pid);
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.pc')) product(e.target.dataset.pid); });
$('#newsF').onsubmit = e => { e.preventDefault(); const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('#nE').value.trim()), o = $('#nOut'); o.className = 'msg ' + (ok ? 'is-ok' : 'is-err'); o.textContent = ok ? "You're in! Use code WELCOME10 on your first order." : 'Please enter a valid email.'; if (ok) e.target.reset(); };

/* ---------- menu ---------- */
const drawer = $('#drawer'), ovl = $('#ovl');
function setMenu(on) { drawer.classList.toggle('is-open', on); ovl.classList.toggle('is-open', on); drawer.setAttribute('aria-hidden', !on); }
$('#burger').onclick = () => setMenu(true); $('#allCats').onclick = () => setMenu(true); ovl.onclick = () => setMenu(false);
drawer.addEventListener('click', e => { if (e.target.closest('[data-close-menu]')) setMenu(false); });
$('#yr').textContent = new Date().getFullYear();
rails(); sync();
}

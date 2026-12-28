/* Planet K Education: public website behaviour (router, animations, i18n renders, forms) */
(function(){
const {$, $$, t, icon} = PK;
PK.lang = 'en';                 // Stage 1: the public site is English only
const ROUTES = ['home','about','services','universities','courses','stories','leadership','locations','contact'];
if('scrollRestoration' in history) history.scrollRestoration = 'manual';
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
const IMG = (id, w=900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
const fmt = (k, o) => t(k).replace(/\{(\w+)\}/g, (_, x) => o[x]);
const isSi = () => PK.lang === 'si';

const SVC = [
  ['s1','user','photo-1522202176988-66273c2fd55f'],
  ['s2','cap','photo-1562774053-701939374585'],
  ['s3','file','photo-1501504905252-473c47e087f8'],
  ['s4','shieldcheck','photo-1434030216411-0b793f4b4173'],
  ['s5','award','photo-1498243691581-b145c3f54a5a'],
  ['s6','plane','photo-1436491865332-7a61a109cc05']
];
const JICON = ['chat','user','search','file','checkc','shieldcheck','plane'];
const SLIDES = ['cap.1','cap.2','cap.3','cap.4'];
const CITIES = ['seoul','busan','daejeon','incheon','daegu','gwangju'];
const lvKey = {'Korean language':'lv.kl','Undergraduate':'lv.ug','Postgraduate':'lv.pg'};
const uName = u => isSi() ? (PK.uniSi.names[u.name] || u.name) : u.name;
const uCity = c => isSi() ? (PK.uniSi.cities[c] || c) : c;
const uField = f => isSi() ? (PK.uniSi.fields[f] || f) : f;

/* ================= Split headings ================= */
function splitAll(root=document){
  $$('[data-split]', root).forEach(el => {
    const txt = t(el.dataset.split), wasIn = el.classList.contains('in');
    const lines = txt.split('|');
    let i = 0;
    if(lines.length > 1){
      el.innerHTML = lines.map(l => `<span class="ln"><span style="--i:${i++}">${PK.esc(l)}</span></span>`).join('');
    } else {
      el.innerHTML = txt.split(' ').map(w => `<span class="ln wd"><span style="--i:${i++}">${PK.esc(w)}</span></span>`).join(' ');
    }
    if(wasIn) el.classList.add('in');
  });
}

/* ================= Reveal observer ================= */
let io;
function observe(root=document){
  const els = $$('[data-anim]:not(.in),[data-split]:not(.in),.facts:not(.counted)', root);
  if(RM || !('IntersectionObserver' in window)){ els.forEach(e => { e.classList.add('in'); if(e.classList.contains('facts')) countUp(e); }); return; }
  io = io || new IntersectionObserver(es => es.forEach(en => {
    if(!en.isIntersecting) return;
    const el = en.target; el.classList.add('in'); io.unobserve(el);
    if(el.classList.contains('facts')) countUp(el);
    if(el.dataset.anim === 'stagger') setTimeout(() => el.classList.add('done'), 1400);
  }), {threshold:.14, rootMargin:'0px 0px -6% 0px'});
  els.forEach(e => io.observe(e));
}
function countUp(el){
  el.classList.add('counted');
  $$('.count', el).forEach(c => {
    const to = +c.dataset.to, t0 = performance.now(), dur = 1400;
    const step = now => { const p = Math.min(1, (now - t0) / dur); c.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if(p < 1) requestAnimationFrame(step); };
    RM ? c.textContent = to : requestAnimationFrame(step);
  });
}

/* ================= Router with wipe transition ================= */
let current = null, booted = false;
function routeName(){ const r = (location.hash.replace(/^#\/?/, '') || 'home').split('?')[0]; return ROUTES.includes(r) ? r : 'home'; }
function show(r){
  $$('.page').forEach(p => p.classList.toggle('active', p.id === 'p-' + r));
  $$('.nav a').forEach(a => a.classList.toggle('active', a.dataset.route === r));
  $$('.menu-links a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#/' + r));
  current = r; setTitle(); closeMenu();
  window.scrollTo(0, 0);
  moveInk(); onScroll(); observe($('#p-' + r));
  r === 'home' ? startSlides() : stopSlides();
}
function setTitle(){ const pg = $('#p-' + current); if(pg) document.title = t(pg.dataset.title); }
function route(){
  const r = routeName();
  if(!booted || RM || r === current){ show(r); return; }
  const w = $('#wipe'); w.className = 'wipe cover';
  setTimeout(() => { show(r); w.className = 'wipe cover leave'; setTimeout(() => { w.className = 'wipe'; }, 600); }, 520);
}
window.addEventListener('hashchange', route);
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if(!a) return;
  const h = a.getAttribute('href');
  if(h === '#'){ e.preventDefault(); return; }
  if(!h.startsWith('#/')){ e.preventDefault(); const tg = $(h); if(tg) window.scrollTo({top: tg.getBoundingClientRect().top + scrollY - 60, behavior: RM ? 'auto' : 'smooth'}); return; }
  if(h === '#/' + current && location.hash === h){ e.preventDefault(); closeMenu(); window.scrollTo({top:0, behavior: RM ? 'auto' : 'smooth'}); }
});

/* ================= Header, nav ink, menu ================= */
const hdr = $('#hdr'); let lastY = 0;
function moveInk(target){
  const ink = $('#navink'), a = target || $('.nav a.active');
  if(!ink) return;
  if(!a || getComputedStyle($('.nav')).display === 'none'){ ink.style.opacity = 0; return; }
  ink.style.opacity = 1; ink.style.width = a.offsetWidth + 'px'; ink.style.transform = `translateX(${a.offsetLeft}px)`;
}
$('.nav').addEventListener('mouseover', e => { const a = e.target.closest('a'); if(a) moveInk(a); });
$('.nav').addEventListener('mouseleave', () => moveInk());
window.addEventListener('resize', () => { moveInk(); measure(); });
function openMenu(){ document.body.classList.add('menu-open'); $('#burger').setAttribute('aria-expanded','true'); $('#menu').setAttribute('aria-hidden','false'); document.body.style.overflow = 'hidden'; }
function closeMenu(){ document.body.classList.remove('menu-open'); $('#burger').setAttribute('aria-expanded','false'); $('#menu').setAttribute('aria-hidden','true'); document.body.style.overflow = ''; }
$('#burger').onclick = () => document.body.classList.contains('menu-open') ? closeMenu() : openMenu();
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeMenu(); });
$$('.menu-links a').forEach((a, i) => a.style.transitionDelay = (0.25 + i * 0.05) + 's');

/* ================= Scroll-driven effects ================= */
let ticking = false, jMax = 0;
function measure(){
  const tr = $('#j-track'); if(!tr) return;
  jMax = Math.max(0, tr.scrollWidth - window.innerWidth);
}
function onScroll(){
  const y = scrollY, vh = innerHeight, doc = document.documentElement.scrollHeight - vh;
  hdr.classList.toggle('solid', y > 40);
  if(!document.body.classList.contains('menu-open')) hdr.classList.toggle('hide', y > lastY && y > 320);
  lastY = y;
  const p = doc > 0 ? y / doc : 0;
  $('#sprog').style.transform = `scaleX(${p})`;
  $('#totop').classList.toggle('show', y > 700);
  $('#totop-ring').style.strokeDashoffset = 132 - 132 * p;
  if(RM) return;
  const pg = $('#p-' + current); if(!pg) return;
  // Service photos drift inside their cards
  $$('.svc-grid .svc img', pg).forEach(img => {
    const r = img.parentElement.getBoundingClientRect(); if(r.bottom < -50 || r.top > vh + 50) return;
    img.style.translate = `0 ${((r.top + r.height / 2) - vh / 2) * -.08}px`;
  });
  // Parallax
  $$('[data-speed]', pg).forEach(img => {
    const r = img.parentElement.getBoundingClientRect(); if(r.bottom < -100 || r.top > vh + 100) return;
    img.style.transform = `translate3d(0,${((r.top + r.height / 2) - vh / 2) * +img.dataset.speed}px,0)`;
  });
  if(current !== 'home') return;
  // Hero fade/scale on scroll
  const hin = $('.hero-in'); if(y < vh){ hin.style.transform = `translateY(${y * .25}px)`; hin.style.opacity = 1 - y / (vh * .85); }
  // Word scrub
  const st = $('#stmt'), sr = st.getBoundingClientRect();
  const sp = Math.min(1, Math.max(0, (vh * .85 - sr.top) / (sr.height + vh * .35)));
  const ws = $$('.w', st), on = Math.round(sp * ws.length); ws.forEach((w, i) => w.classList.toggle('on', i < on));
  // Journey pinned horizontal scroll
  const jr = $('#journey'), rect = jr.getBoundingClientRect();
  if(innerWidth > 900){
    const jp = Math.min(1, Math.max(0, -rect.top / (rect.height - vh)));
    $('#j-track').style.transform = `translate3d(${-jp * jMax}px,0,0)`;
    $('#j-bar').style.transform = `scaleX(${jp})`;
    const cards = $$('.j-card'), idx = Math.min(cards.length - 1, Math.round(jp * (cards.length - 1)));
    cards.forEach((c, i) => c.classList.toggle('on', i === idx));
    $('#j-count').textContent = String(idx + 1).padStart(2, '0') + ' / 07';
  }
}
window.addEventListener('scroll', () => { if(!ticking){ ticking = true; requestAnimationFrame(() => { onScroll(); ticking = false; }); } }, {passive:true});
$('#totop').onclick = () => window.scrollTo({top:0, behavior: RM ? 'auto' : 'smooth'});

/* ================= Pointer effects ================= */
if(FINE && !RM){
  document.addEventListener('mousemove', e => {
    const m = e.target.closest('.mag');
    $$('.mag.magging').forEach(x => { if(x !== m){ x.style.transform = ''; x.classList.remove('magging'); } });
    if(m){ const r = m.getBoundingClientRect(); m.classList.add('magging'); m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; }
    const c = e.target.closest('.svc');
    $$('.svc.tilting').forEach(x => { if(x !== c){ x.style.transform = ''; x.classList.remove('tilting'); } });
    if(c){ const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5; c.classList.add('tilting'); c.style.transform = `perspective(900px) rotateY(${px * 7}deg) rotateX(${-py * 7}deg)`; }
  });
  $('#hero').addEventListener('mousemove', e => {
    const px = e.clientX / innerWidth - .5, py = e.clientY / innerHeight - .5;
    $$('.glass', $('#hero')).forEach((g, i) => g.style.transform = `translate(${px * (18 + i * 10)}px,${py * (14 + i * 8)}px)`);
  });
}

/* ================= Hero slideshow ================= */
let sIdx = 0, sTimer = null;
function renderDots(){
  $('#hdots').innerHTML = SLIDES.map((k, i) => `<button role="tab" aria-label="${PK.esc(t(k))}" class="${i === sIdx ? 'on' : i < sIdx ? 'past' : ''}" data-slide="${i}"><i></i></button>`).join('');
  $('#hcap').textContent = t(SLIDES[sIdx]);
}
function goSlide(i){
  sIdx = (i + SLIDES.length) % SLIDES.length;
  $$('.hero-slides figure').forEach((f, k) => f.classList.toggle('on', k === sIdx));
  renderDots();
}
function startSlides(){ stopSlides(); if(RM) return; sTimer = setInterval(() => goSlide(sIdx + 1), 6000); }
function stopSlides(){ clearInterval(sTimer); }
document.addEventListener('click', e => { const d = e.target.closest('[data-slide]'); if(d){ goSlide(+d.dataset.slide); startSlides(); } });

/* ================= Renders (language aware) ================= */
function renderMarquee(){
  const mq = $('#mq'); if(!mq) return;
  const s = CITIES.map(c => `<span>${t('city.' + c)}</span>`).join('');
  mq.innerHTML = s + s + s + s;
}
function renderStatement(){
  const st = $('#stmt'); st.innerHTML = t('stmt').split(' ').map(w => `<span class="w">${PK.esc(w)}</span>`).join(' ');
}
function renderServices(){
  $('#svc-cards').innerHTML = SVC.map(([k, ic, img], i) => `<a href="#/services" class="svc"><img loading="lazy" src="${IMG(img, 800)}" alt=""><span class="svc-n">0${i + 1}</span><span class="svc-go">${icon('arrow', 20)}</span><div class="svc-b"><h3>${t(k)}</h3><p>${t(k + 'd')}</p></div></a>`).join('');
  $('#svc-list').innerHTML = SVC.map(([k, ic, img], i) => `<div class="srow" data-anim="up"><span class="num">0${i + 1}</span><div><span class="gic">${icon(ic, 22)}</span><h3 style="margin-top:18px">${t(k)}</h3><p>${t(k + 'd')}</p><div class="get">${icon('checkc', 18)}<span><b>${t('svc.get')}:</b> ${t(k + 'g')}</span></div></div><div class="pic"><img loading="lazy" data-speed="0.06" src="${IMG(img, 900)}" alt=""></div></div>`).join('');
}
function renderJourney(){
  $('#j-track').innerHTML = '<div class="j-line"></div>' + [1,2,3,4,5,6,7].map(i => `<article class="j-card ${i === 1 ? 'on' : ''}"><span class="gic">${icon(JICON[i - 1], 22)}</span><small>${fmt('j.step', {n:i})}</small><h3>${t('j' + i)}</h3><p>${t('j' + i + 'd')}</p><span class="j-num">0${i}</span></article>`).join('');
  measure();
}
function renderFaq(){
  $('#faq').innerHTML = [1,2,3,4,5].map(i => `<div class="acc ${i === 1 ? 'open' : ''}"><button aria-expanded="${i === 1}"><span>${PK.esc(t('q' + i))}</span><span class="pm"></span></button><div class="body"><div>${PK.esc(t('a' + i))}</div></div></div>`).join('');
  const o = $('#faq .acc.open .body'); if(o) o.style.maxHeight = o.scrollHeight + 'px';
}
document.addEventListener('click', e => {
  const b = e.target.closest('.acc > button'); if(!b) return;
  const acc = b.parentElement;
  $$('.acc.open', acc.parentElement).forEach(x => { if(x !== acc){ x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); x.querySelector('.body').style.maxHeight = 0; } });
  const open = acc.classList.toggle('open'), body = acc.querySelector('.body');
  b.setAttribute('aria-expanded', open); body.style.maxHeight = open ? body.scrollHeight + 'px' : 0;
});

/* Universities */
let cityF = '';
function uniCard(u, i){
  const c = PK.color(u.name);
  return `<button class="uni pop" style="--c:${c};--i:${i}" data-uni="${u.id}"><div class="uni-top"><span class="crest">${icon('cap', 24)}</span><span class="badge amber">${t('badge.sample')}</span></div><div><h3>${PK.esc(uName(u))}</h3><span class="city">${icon('pin', 15)}${uCity(u.city)}</span></div><div class="lv">${u.levels.map(l => `<span class="badge teal">${t(lvKey[l])}</span>`).join('')}</div><span class="more">${t('uni.view')} ${icon('arrow', 16)}</span></button>`;
}
function renderUnis(){
  const cities = [...new Set(PK.unis.map(u => u.city))];
  $('#u-city').innerHTML = [['', t('uni.allc')], ...cities.map(c => [c, uCity(c)])].map(([v, l]) => `<button data-city="${v}" class="${v === cityF ? 'active' : ''}">${l}</button>`).join('');
  const l = $('#u-lvl'), lv = l.value;
  l.innerHTML = `<option value="">${t('uni.alll')}</option>` + Object.keys(lvKey).map(x => `<option value="${x}">${t(lvKey[x])}</option>`).join('');
  l.value = lv; filterUnis();
  $('#home-unis').innerHTML = PK.unis.slice(0, 3).map(uniCard).join('').replace(/ pop/g, '');
}
function filterUnis(){
  const q = $('#u-q').value.trim().toLowerCase(), lvl = $('#u-lvl').value;
  const list = PK.unis.filter(u => {
    const hay = [u.name, PK.uniSi.names[u.name], u.city, PK.uniSi.cities[u.city], ...u.fields, ...u.fields.map(f => PK.uniSi.fields[f])].join(' ').toLowerCase();
    return (!q || hay.includes(q)) && (!cityF || u.city === cityF) && (!lvl || u.levels.includes(lvl));
  });
  $('#u-count').textContent = fmt('uni.found', {n:list.length});
  $('#u-grid').innerHTML = list.length ? list.map(uniCard).join('') : `<div class="empty">${icon('search', 40)}<p style="margin-top:12px">${t('uni.none')}</p></div>`;
}
$('#u-q').addEventListener('input', filterUnis);
$('#u-lvl').addEventListener('change', filterUnis);
$('#u-city').addEventListener('click', e => { const b = e.target.closest('[data-city]'); if(!b) return; cityF = b.dataset.city; $$('#u-city button').forEach(x => x.classList.toggle('active', x === b)); filterUnis(); });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-uni]'); if(!b) return;
  const u = PK.unis.find(x => x.id === b.dataset.uni);
  PK.modal(`<div class="modal-h"><div><span class="badge amber">${t('badge.sample')}</span><h3 style="margin-top:10px">${PK.esc(uName(u))}</h3></div><button class="btn btn-icon btn-ghost" data-close aria-label="${t('close')}">${icon('x', 20)}</button></div>
  <div class="modal-b"><table class="tbl"><tbody>
  <tr><td><b>${t('uni.loc')}</b></td><td>${uCity(u.city)}</td></tr>
  <tr><td><b>${t('uni.lev')}</b></td><td>${u.levels.map(l => t(lvKey[l])).join(', ')}</td></tr>
  <tr><td><b>${t('uni.fld')}</b></td><td>${u.fields.map(uField).join(', ')}</td></tr>
  <tr><td><b>${t('uni.lang')}</b></td><td>${u.lang.map(x => t('l.' + x)).join(' / ')}</td></tr>
  <tr><td><b>${t('uni.int')}</b></td><td>${u.intakes.map(x => t(x.toLowerCase())).join(' · ')}</td></tr></tbody></table>
  <p class="note" style="margin-top:16px">${icon('info', 18)}<span>${t('uni.warn')}</span></p></div>
  <div class="modal-f"><button class="btn btn-outline" data-close>${t('ok')}</button><a class="btn btn-primary" href="#/contact" data-close>${t('uni.ask')}</a></div>`);
});

/* Courses tabs with sliding ink */
function moveCtab(){
  const b = $('#c-tabs button.active'), ink = $('#ctab-ink'); if(!b || !ink) return;
  ink.style.width = b.offsetWidth + 'px'; ink.style.height = b.offsetHeight + 'px'; ink.style.top = b.offsetTop + 'px'; ink.style.transform = `translateX(${b.offsetLeft}px)`;
}
$('#c-tabs').addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b) return;
  $$('#c-tabs button').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-selected', x === b); });
  $$('[data-panel]').forEach(p => p.classList.toggle('active', p.dataset.panel === b.dataset.tab));
  moveCtab();
});

/* ================= Enquiry form ================= */
const form = $('#enq');
const phoneOk = v => /^[+\d][\d\s-]{8,}$/.test(v.trim());
function validate(){
  let ok = true;
  const chk = (el, valid) => { el.closest('.field').classList.toggle('invalid', !valid); if(!valid) ok = false; };
  chk($('#f-name'), $('#f-name').value.trim().length > 1);
  chk($('#f-phone'), phoneOk($('#f-phone').value));
  chk($('#f-level'), !!$('input[name=lvl]:checked'));
  chk($('#f-intake'), !!$('#f-intake').value);
  chk($('#f-consent'), $('#f-consent').checked);
  return ok;
}
form.addEventListener('input', e => { const f = e.target.closest('.field'); if(f && f.classList.contains('invalid')) validate(); });
form.addEventListener('change', e => { const f = e.target.closest('.field'); if(f && f.classList.contains('invalid')) validate(); });
let lastEnq = null;
function renderOk(){
  if(!lastEnq) return;
  const lv = $('input[name=lvl]:checked'), lvText = lv ? lv.nextElementSibling.textContent : '';
  $('#enq-ok').innerHTML = `<div class="tick">${icon('check', 40)}</div><h3>${t('f.ok')}</h3><p style="color:var(--muted);margin:6px 0">${t('f.okp')}</p><span class="ref">${t('f.ref')}: ${lastEnq.ref}</span>
  <div class="sumbox"><div><span>${t('f.name')}</span><b>${PK.esc(lastEnq.name)}</b></div><div><span>${t('f.level')}</span><b>${lvText}</b></div><div><span>${t('f.intake')}</span><b>${$('#f-intake').selectedOptions[0].text}</b></div>${lastEnq.src ? `<div><span>${t('f.src')}</span><b>${PK.esc(lastEnq.src)}</b></div>` : ''}</div>
  <button class="btn btn-outline" style="margin-top:20px" id="enq-again">${t('f.another')}</button>`;
}
form.addEventListener('submit', e => {
  e.preventDefault();
  if(!validate()){ const bad = $('.field.invalid input,.field.invalid select', form); bad && bad.focus(); return; }
  const q = new URLSearchParams(location.search);
  lastEnq = {ref:'2026-' + Math.floor(1000 + Math.random() * 9000), name:$('#f-name').value, src:q.get('utm_source')};
  renderOk(); form.hidden = true; $('#enq-ok').hidden = false;
});
document.addEventListener('click', e => { if(e.target.closest('#enq-again')){ form.reset(); lastEnq = null; form.hidden = false; $('#enq-ok').hidden = true; $('#enq-ok').innerHTML = ''; } });

/* ================= Prototype switcher labels ================= */
function relabelProto(){
  const p = $('.proto'); if(!p) return;
  p.querySelector('.proto-btn').innerHTML = icon('layers', 16) + ' ' + t('pr.btn');
  p.querySelector('.proto-menu small').textContent = t('pr.v');
  $$('.proto-menu a', p).forEach((a, i) => { const s = a.querySelector('span'); s.innerHTML = `<b style="font-weight:600">${t('pr.' + (i + 1))}</b><br><span style="font-size:12px;color:var(--muted)">${t('pr.' + (i + 1) + 'd')}</span>`; });
}

/* ================= Language ================= */
function fitFooter(){
  const el = $('.ftr-big'), sp = el && el.firstElementChild; if(!sp) return;
  el.style.fontSize = ''; sp.style.display = 'inline-block';
  const avail = el.clientWidth * .94, w = sp.offsetWidth;
  if(w > avail) el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * avail / w) + 'px';
}
window.addEventListener('resize', fitFooter);
function renderAll(){
  splitAll(); renderMarquee(); renderStatement(); renderServices(); renderJourney(); renderFaq(); renderUnis(); renderDots(); renderOk();
  $('#spin-txt').textContent = t('wk.spin').repeat(2);
  PK.hydrateIcons(); relabelProto(); setTitle();
  observe(); requestAnimationFrame(() => { moveInk(); moveCtab(); measure(); onScroll(); fitFooter(); });
  if(document.fonts) document.fonts.ready.then(fitFooter);
}
document.addEventListener('pk:lang', renderAll);
document.addEventListener('click', e => {
  const b = e.target.closest('.lang-toggle button'); if(!b) return;
  e.stopPropagation(); if(b.dataset.lang === PK.lang) return;
  document.body.classList.add('lang-fade');
  setTimeout(() => { PK.setLang(b.dataset.lang); document.body.classList.remove('lang-fade'); }, RM ? 0 : 180);
}, true);

/* ================= Loader & boot ================= */
PK.applyLang(); renderAll();
show(routeName());
const root = document.documentElement;
function finishLoader(){
  if(!root.classList.contains('is-loading')) { booted = true; return; }
  $('#ld-bar').style.width = '100%'; $('#ld-num').textContent = '100';
  setTimeout(() => {
    $('#loader').classList.add('out');
    setTimeout(() => { root.classList.remove('is-loading'); booted = true; try{ sessionStorage.setItem('pk-loaded', '1'); }catch(e){} observe(); }, 1150);
  }, 280);
}
if(root.classList.contains('is-loading')){
  // Hold hero animations until the curtain lifts
  $$('#p-home [data-anim]:not(.in), #p-home [data-split]').forEach(el => { el.classList.remove('in'); if(io) io.unobserve(el); });
  let p = 0; const bar = $('#ld-bar'), iv = setInterval(() => { p = Math.min(90, p + Math.random() * 22); bar.style.width = p + '%'; $('#ld-num').textContent = Math.round(p); }, 160);
  const done = () => { clearInterval(iv); finishLoader(); };
  let fired = false; const once = () => { if(!fired){ fired = true; done(); } };
  // Show the intro for at least ~1.3s, at most ~2.4s
  const t0 = Date.now(), afterLoad = () => setTimeout(once, Math.max(300, 1300 - (Date.now() - t0)));
  if(document.readyState === 'complete') afterLoad(); else window.addEventListener('load', afterLoad);
  setTimeout(once, 2400);
} else { booted = true; }
})();

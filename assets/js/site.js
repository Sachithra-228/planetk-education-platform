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
  ['s7','file','photo-1450101499163-c8848c66ca85'],
  ['s6','plane','photo-1436491865332-7a61a109cc05'],
  ['s8','home','photo-1555854877-bab0e564b8d5']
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
  const els = $$('[data-anim]:not(.in),[data-split]:not(.in),.facts:not(.counted),.results:not(.counted)', root);
  if(RM || !('IntersectionObserver' in window)){ els.forEach(e => { e.classList.add('in'); if(e.matches('.facts,.results')) countUp(e); }); return; }
  io = io || new IntersectionObserver(es => es.forEach(en => {
    if(!en.isIntersecting) return;
    const el = en.target; el.classList.add('in'); io.unobserve(el);
    if(el.matches('.facts,.results')) countUp(el);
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
  setTimeout(() => { show(r); w.className = 'wipe cover leave'; setTimeout(() => { w.className = 'wipe'; }, 760); }, 640);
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
  $$('.nav a').forEach(x => x.classList.toggle('inked', x === a));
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
  if(current === 'services'){
    const steps = $$('.sv-step'); let best = 0, bd = 1e9;
    steps.forEach((s, i) => { const r = s.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - vh * .45); if(d < bd){ bd = d; best = i; } });
    if(steps.length) setSv(best);
    const l = $('#svc-list'); if(l){ const r = l.getBoundingClientRect(); $('#sv-bar').style.transform = `scaleY(${Math.min(1, Math.max(0, (vh * .45 - r.top) / r.height))})`; }
  }
  if(current !== 'home') return;
  // Hero fade/scale on scroll
  const hin = $('.hero-in'); if(y < vh){ hin.style.transform = `translateY(${y * .25}px)`; hin.style.opacity = 1 - y / (vh * .85); }
  // Word scrub
  const st = $('#stmt'), sr = st.getBoundingClientRect();
  const sp = Math.min(1, Math.max(0, (vh * .85 - sr.top) / (sr.height + vh * .35)));
  const ws = $$('.w', st), on = Math.round(sp * ws.length); ws.forEach((w, i) => w.classList.toggle('on', i < on));
  // Journey: scroll moves the plane along the route (desktop)
  const jr = $('#journey'), rect = jr.getBoundingClientRect();
  if(jPinned() && rect.top < vh && rect.bottom > 0) setJourney(Math.min(1, Math.max(0, -rect.top / (rect.height - vh))));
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
let svIdx = 0;
function setSv(i){
  if(i === svIdx) return; svIdx = i;
  $$('#sv-frame img').forEach((im, k) => im.classList.toggle('on', k === i));
  $$('.sv-step').forEach((s, k) => s.classList.toggle('on', k === i));
  $('#sv-num').textContent = String(i + 1).padStart(2, '0');
}
document.addEventListener('click', e => { const s = e.target.closest('.sv-step'); if(!s || s.classList.contains('on')) return; window.scrollTo({top: s.getBoundingClientRect().top + scrollY - innerHeight * .3, behavior: RM ? 'auto' : 'smooth'}); });
function renderServices(){
  $('#svc-cards').innerHTML = SVC.map(([k, ic, img], i) => `<a href="#/services" class="svc"><img loading="lazy" src="${IMG(img, 800)}" alt=""><span class="svc-n">0${i + 1}</span><span class="svc-go">${icon('arrow', 20)}</span><div class="svc-b"><h3>${t(k)}</h3><p>${t(k + 'd')}</p></div></a>`).join('');
  $('#sv-frame').innerHTML = SVC.map(([k, ic, img], i) => `<img class="${i === svIdx ? 'on' : ''}" loading="${i ? 'lazy' : 'eager'}" src="${IMG(img, 1100)}" alt="">`).join('');
  $('#svc-list').innerHTML = SVC.map(([k, ic, img], i) => `<article class="sv-step ${i === svIdx ? 'on' : ''}" data-sv="${i}"><img class="sv-pic" loading="lazy" src="${IMG(img, 800)}" alt=""><span class="sv-n">0${i + 1}</span><span class="gic">${icon(ic, 22)}</span><h3>${t(k)}</h3><p>${t(k + 'd')}</p><div class="get">${icon('checkc', 18)}<span><b>${t('svc.get')}:</b> ${t(k + 'g')}</span></div></article>`).join('');
}
/* Journey: a flight route from Colombo to Seoul with 7 stops */
const JPATH = 'M70 236 C 200 250, 250 110, 360 118 S 520 236, 640 196 S 800 60, 930 70';
let jIdx = -1, jP = 0, jLen = 0, jTween = 0, jTarget = 0;
function renderJourney(){
  const st = $('#j-stage'); if(!st) return;
  st.innerHTML = `<div class="j-map">
      <svg class="j-svg" viewBox="0 0 1000 300" aria-hidden="true"><path class="j-trail" d="${JPATH}"/><path class="j-done" id="j-done" d="${JPATH}"/></svg>
      <span class="j-end s"><b>CMB</b>Colombo</span><span class="j-end e"><b>ICN</b>Seoul</span>
      ${[1,2,3,4,5,6,7].map(i => `<button class="j-node" data-j="${i - 1}" aria-label="${PK.esc(fmt('j.step', {n:i}) + ': ' + t('j' + i))}"><span>${i}</span><em>${PK.esc(t('j' + i))}</em></button>`).join('')}
      <span class="j-plane" id="j-plane">${icon('plane', 24)}</span>
    </div>
    <div class="j-detail">
      <div class="j-big" id="j-big" aria-hidden="true">01</div>
      <div class="j-txt" id="j-txt" aria-live="polite"></div>
      <div class="j-nav"><button class="j-btn" id="j-prev" aria-label="${t('j.prev')}">${icon('back', 20)}</button><div class="j-dots" id="j-dots">${[0,1,2,3,4,5,6].map(i => `<i data-j="${i}"></i>`).join('')}</div><button class="j-btn" id="j-next" aria-label="${t('j.next')}">${icon('arrow', 20)}</button></div>
    </div>`;
  const path = $('#j-done'); jLen = path.getTotalLength();
  path.style.strokeDasharray = jLen;
  $$('.j-node', st).forEach((n, i) => { const p = path.getPointAtLength(jLen * i / 6); n.style.left = (p.x / 10) + '%'; n.style.top = (p.y / 3) + '%'; n.classList.toggle('below', i % 2 === 1 || i === 6); });
  jIdx = -1; setJourney(jP, true);
}
function setJourney(p, force){
  jP = p; const path = $('#j-done'); if(!path) return;
  path.style.strokeDashoffset = jLen * (1 - p);
  const L = jLen * p, a = path.getPointAtLength(L), b = path.getPointAtLength(Math.min(jLen, L + 2)), c = path.getPointAtLength(Math.max(0, L - 2));
  const ang = Math.atan2(b.y - c.y, b.x - c.x) * 180 / Math.PI;
  const pl = $('#j-plane'); pl.style.left = (a.x / 10) + '%'; pl.style.top = (a.y / 3) + '%'; pl.style.transform = `translate(-50%,-50%) rotate(${ang + 45}deg)`;
  const idx = Math.min(6, Math.round(p * 6));
  if(idx === jIdx && !force) return;
  jIdx = idx;
  $$('.j-node').forEach((n, i) => { n.classList.toggle('done', i < idx); n.classList.toggle('on', i === idx); });
  $$('#j-dots i').forEach((d, i) => d.classList.toggle('on', i === idx));
  $('#j-prev').disabled = idx === 0; $('#j-next').disabled = idx === 6;
  const big = $('#j-big'), txt = $('#j-txt'), n = idx + 1;
  big.textContent = String(n).padStart(2, '0');
  txt.innerHTML = `<span class="gic">${icon(JICON[idx], 22)}</span><small>${fmt('j.step', {n})}</small><h3>${PK.esc(t('j' + n))}</h3><p>${PK.esc(t('j' + n + 'd'))}</p>`;
  [big, txt].forEach(el => { el.classList.remove('swap'); void el.offsetWidth; el.classList.add('swap'); });
}
const jPinned = () => innerWidth > 900 && !RM;
function goJourney(idx){
  idx = Math.max(0, Math.min(6, idx)); jTarget = idx;
  if(jPinned()){
    const jr = $('#journey'), top = jr.getBoundingClientRect().top + scrollY;
    window.scrollTo({top: top + (jr.offsetHeight - innerHeight) * idx / 6 + 2, behavior: 'smooth'});
    return;
  }
  cancelAnimationFrame(jTween);
  const from = jP, to = idx / 6, t0 = performance.now(), dur = RM ? 1 : 900;
  const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); setJourney(from + (to - from) * e); if(k < 1) jTween = requestAnimationFrame(step); else jTween = 0; };
  jTween = requestAnimationFrame(step);
}
document.addEventListener('click', e => {
  const n = e.target.closest('.j-node, #j-dots i'); if(n){ goJourney(+n.dataset.j); return; }
  const base = jTween ? jTarget : jIdx;
  if(e.target.closest('#j-prev')) goJourney(base - 1);
  if(e.target.closest('#j-next')) goJourney(base + 1);
});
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
/* Korea scenes used as hover previews (city atmosphere, not campus photos) */
const UPICS = ['photo-1546874177-9e664107314e','photo-1548115184-bc6544d06a58','photo-1535189043414-47a3c49a0bed','photo-1506816561089-5cc37b3aa9b0','photo-1601621915196-2621bfb0cd6e','photo-1517154421773-0529f29ea451'];
const uPic = u => u.pic || IMG(UPICS[0], 640);
const uLv = u => [u.ug.length ? "Bachelor's" : '', u.pg.length ? "Master's" : '', u.d4 ? 'D-4 Korean' : ''].filter(Boolean).join(' · ') || t('uni.partner');
function uniCard(u, i){
  return `<button class="urow" style="--i:${i}" data-uni="${u.id}" data-pic="${uPic(u)}">
    <span class="u-year" aria-label="${t('uni.est')} ${u.founded}">${u.founded}</span>
    <span class="u-name"><b>${PK.esc(uName(u))}</b><small lang="ko">${PK.esc(u.ko)}</small></span>
    <span class="u-where">${PK.esc(u.district.replace(/ \(.*\)/, ''))}, ${uCity(u.city)}</span>
    <span class="u-tags">${uLv(u)}</span>
    <span class="u-go">${icon('arrow', 20)}</span></button>`;
}
let homeCity = '';
function renderMetro(){
  const m = $('#ucity'); if(!m) return;
  const cities = [...new Set(PK.unis.map(u => u.city))];
  const st = [['', t('uni.all'), PK.unis.length], ...cities.map(c => [c, uCity(c), PK.unis.filter(u => u.city === c).length])];
  m.innerHTML = st.map(([v, l, n]) => `<button role="tab" aria-selected="${v === homeCity}" class="${v === homeCity ? 'on' : ''}" data-hcity="${v}">${PK.esc(l)}<sup>${n}</sup></button>`).join('') + '<i class="ucity-ink" id="ucity-ink"></i>';
  requestAnimationFrame(moveUcity);
}
function moveUcity(){
  const b = $('#ucity button.on'), ink = $('#ucity-ink'); if(!b || !ink) return;
  ink.style.width = b.offsetWidth + 'px'; ink.style.transform = `translateX(${b.offsetLeft}px)`;
}
window.addEventListener('resize', moveUcity);
function renderHomeUnis(){
  const g = $('#home-unis'); if(!g) return;
  g.innerHTML = PK.unis.filter(u => !homeCity || u.city === homeCity).slice(0, 6).map(uniCard).join('');
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-hcity]'); if(!b) return;
  homeCity = b.dataset.hcity;
  $$('#ucity button').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
  moveUcity(); renderHomeUnis();
  b.scrollIntoView({block: 'nearest', inline: 'center', behavior: RM ? 'auto' : 'smooth'});
});
/* Floating photo that follows the cursor over the university list */
if(FINE && !RM){
  const peek = document.createElement('div'); peek.className = 'u-peek'; peek.setAttribute('aria-hidden', 'true');
  peek.innerHTML = '<img alt="">'; document.body.appendChild(peek);
  const pimg = peek.firstChild; let tx = 0, ty = 0, x = 0, y = 0, raf = 0, cur = null;
  const loop = () => { const dx = tx - x; x += dx * .16; y += (ty - y) * .16;
    peek.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) rotate(${Math.max(-8, Math.min(8, dx * .08))}deg)`;
    raf = Math.abs(dx) > .3 || Math.abs(ty - y) > .3 ? requestAnimationFrame(loop) : 0; };
  document.addEventListener('mousemove', e => {
    const r = e.target.closest && e.target.closest('.urow');
    if(r !== cur){ cur = r; if(r){ if(pimg.getAttribute('src') !== r.dataset.pic) pimg.src = r.dataset.pic; if(!peek.classList.contains('show')){ x = e.clientX; y = e.clientY; } } peek.classList.toggle('show', !!r); }
    tx = e.clientX; ty = e.clientY; if(r && !raf) raf = requestAnimationFrame(loop);
  }, {passive: true});
  window.addEventListener('scroll', () => { if(cur){ cur = null; peek.classList.remove('show'); } }, {passive: true});
}
function renderUnis(){
  const cities = [...new Set(PK.unis.map(u => u.city))];
  $('#u-city').innerHTML = [['', t('uni.allc')], ...cities.map(c => [c, uCity(c)])].map(([v, l]) => `<button data-city="${v}" class="${v === cityF ? 'active' : ''}">${l}</button>`).join('');
  const l = $('#u-lvl'), lv = l.value;
  l.innerHTML = `<option value="">${t('uni.alll')}</option>` + Object.keys(lvKey).map(x => `<option value="${x}">${t(lvKey[x])}</option>`).join('');
  l.value = lv; filterUnis();
  renderMetro(); renderHomeUnis();
}
function filterUnis(){
  const q = $('#u-q').value.trim().toLowerCase(), lvl = $('#u-lvl').value;
  const list = PK.unis.filter(u => {
    const hay = [u.name, u.abbr, u.ko, u.district, u.city, ...u.ug, ...u.pg, u.d4 ? 'D-4 Korean language' : ''].join(' ').toLowerCase();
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
  const list = (k, arr, req) => arr.length ? `<div class="um-c"><h4>${t(k)}</h4><ul>${arr.map(x => `<li>${PK.esc(x)}</li>`).join('')}</ul><p class="um-r">${icon('info', 15)}<span>${req}</span></p></div>` : '';
  const none = !u.ug.length && !u.pg.length && !u.d4;
  PK.modal(`${u.pic ? `<div class="um-pic"><img src="${u.pic}" alt=""></div>` : ''}<div class="modal-h"><div><span class="badge teal">${t('uni.partner')} · ${t('uni.est')} ${u.founded}</span><h3 style="margin-top:10px">${PK.esc(u.name)} <span style="font-weight:500;color:var(--muted);font-size:.8em">${PK.esc(u.ko)}</span></h3><p class="um-loc">${icon('pin', 16)} ${PK.esc(u.district)}, ${PK.esc(u.city)} · <a href="https://www.${u.web}" target="_blank" rel="noopener">${u.web}</a></p></div><button class="btn btn-icon btn-ghost" data-close aria-label="${t('close')}">${icon('x', 20)}</button></div>
  <div class="modal-b">
  <div class="um-grid">${list('uni.ug', u.ug, t('uni.rug'))}${list('uni.pg', u.pg, u.pgreq || t('uni.rpg'))}${u.d4 ? `<div class="um-c d4"><h4>${t('uni.d4')}</h4><p class="um-r">${icon('info', 15)}<span>${t('uni.rd4')}</span></p></div>` : ''}</div>
  ${none ? `<p class="note">${icon('info', 18)}<span>${t('uni.asknow')}</span></p>` : ''}
  ${u.extra ? `<div class="um-x"><div><h4>${icon('award', 18)} ${t('uni.sch')}</h4><p>${t('uni.schd')}</p></div><div><h4>${icon('home', 18)} ${t('uni.dorm')}</h4><p>${t('uni.dormd')}</p></div><div><h4>${icon('cal', 18)} ${t('uni.fall')}</h4><p>${t('uni.falld')}</p></div></div>` : ''}
  <p class="note" style="margin-top:16px">${icon('info', 18)}<span>${t('uni.warn')}</span></p></div>
  <div class="modal-f"><button class="btn btn-outline" data-close>${t('ok')}</button><a class="btn btn-primary" href="#/contact" data-close>${t('uni.ask')}</a></div>`);
});

/* Courses: expanding photo panels */
function moveCtab(){}
function openCx(p){
  $$('#cx .cx-p').forEach(x => { const on = x === p; x.classList.toggle('on', on); x.setAttribute('aria-expanded', on); });
}
document.addEventListener('click', e => { const p = e.target.closest('.cx-p'); if(p) openCx(p); });
document.addEventListener('keydown', e => { const p = e.target.closest && e.target.closest('.cx-p'); if(p && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); openCx(p); } });
if(FINE) document.addEventListener('mouseover', e => { const p = e.target.closest && e.target.closest('.cx-p'); if(p && !p.classList.contains('on')) openCx(p); });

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
function formProgress(){
  const done = [$('#f-name').value.trim().length > 1, phoneOk($('#f-phone').value), !!$('input[name=lvl]:checked'), !!$('#f-intake').value, $('#f-consent').checked].filter(Boolean).length;
  $('#fprog-bar').style.transform = `scaleX(${done / 5})`;
  $('#fprog-txt').textContent = done === 5 ? t('fp.ok') : fmt('fp.n', {n: done, t: 5});
  $('.fprog').classList.toggle('full', done === 5);
}
form.addEventListener('input', formProgress); form.addEventListener('change', formProgress);
document.addEventListener('pk:lang', formProgress);
$('#topics').addEventListener('click', e => {
  const b = e.target.closest('[data-topic]'); if(!b) return;
  b.classList.toggle('on');
  const picked = $$('#topics button.on').map(x => x.textContent);
  const msg = $('#f-msg'), base = msg.value.replace(/^I want to ask about:[^\n]*\n?/, '');
  msg.value = (picked.length ? 'I want to ask about: ' + picked.join(', ') + '\n' : '') + base;
});
form.addEventListener('input', e => { const f = e.target.closest('.field'); if(f && f.classList.contains('invalid')) validate(); });
form.addEventListener('change', e => { const f = e.target.closest('.field'); if(f && f.classList.contains('invalid')) validate(); });
let lastEnq = null;
function waLink(){
  const lv = $('input[name=lvl]:checked'), num = ($('.wa-fab') && $('.wa-fab').href.split('wa.me/')[1]) || '94711538677';
  const txt = `Hello Planet K, I sent an enquiry (${lastEnq.ref}).\nName: ${lastEnq.name}\nInterest: ${lv ? lv.nextElementSibling.textContent : ''}\nIntake: ${$('#f-intake').selectedOptions[0].text}` + ($('#f-msg').value.trim() ? `\n${$('#f-msg').value.trim()}` : '');
  return `https://wa.me/${num}?text=${encodeURIComponent(txt)}`;
}
function renderOk(){
  if(!lastEnq) return;
  const lv = $('input[name=lvl]:checked'), lvText = lv ? lv.nextElementSibling.textContent : '';
  $('#enq-ok').innerHTML = `<div class="tick">${icon('check', 40)}</div><h3>${t('f.ok')}</h3><p style="color:var(--muted);margin:6px 0">${t('f.okp')}</p><span class="ref">${t('f.ref')}: ${lastEnq.ref}</span>
  <div class="sumbox"><div><span>${t('f.name')}</span><b>${PK.esc(lastEnq.name)}</b></div><div><span>${t('f.level')}</span><b>${lvText}</b></div><div><span>${t('f.intake')}</span><b>${$('#f-intake').selectedOptions[0].text}</b></div>${lastEnq.src ? `<div><span>${t('f.src')}</span><b>${PK.esc(lastEnq.src)}</b></div>` : ''}</div>
  <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:20px"><a class="btn btn-wa" id="enq-wa" target="_blank" rel="noopener" href="${waLink()}">${icon('chat', 18)} ${t('f.wa')}</a><button class="btn btn-outline" id="enq-again">${t('f.another')}</button></div>`;
}
form.addEventListener('submit', e => {
  e.preventDefault();
  if(!validate()){ const bad = $('.field.invalid input,.field.invalid select', form); bad && bad.focus(); return; }
  const q = new URLSearchParams(location.search);
  lastEnq = {ref:'2026-' + Math.floor(1000 + Math.random() * 9000), name:$('#f-name').value, src:q.get('utm_source')};
  renderOk(); form.hidden = true; $('#enq-ok').hidden = false;
});
document.addEventListener('click', e => { if(e.target.closest('#enq-again')){ form.reset(); $$('#topics button').forEach(b => b.classList.remove('on')); formProgress(); lastEnq = null; form.hidden = false; $('#enq-ok').hidden = true; $('#enq-ok').innerHTML = ''; } });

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

formProgress();

/* Photos fade in when loaded (blurred preview shows first) */
$$('.ph img').forEach(im => { const ok = () => im.classList.add('ld'); if(im.complete && im.naturalWidth) ok(); else im.addEventListener('load', ok); });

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

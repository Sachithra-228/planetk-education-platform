/* Public website behaviour */
(function(){
const {$, $$, t, icon} = PK;
const ROUTES = ['home','about','services','universities','courses','stories','leadership','locations','contact'];
const SVC = [['s1','user'],['s2','cap'],['s3','file'],['s4','shieldcheck'],['s5','award'],['s6','plane']];

/* ---------- Router ---------- */
function route(){
  let r = (location.hash.replace(/^#\/?/, '') || 'home').split('?')[0];
  if(!ROUTES.includes(r)) r = 'home';
  $$('.page').forEach(p => p.classList.toggle('active', p.id === 'p-' + r));
  $$('.nav a').forEach(a => a.classList.toggle('active', a.dataset.route === r));
  const pg = $('#p-' + r); document.title = pg.dataset.title || 'Planet K Education';
  $('#mnav').classList.remove('open'); $('#burger').setAttribute('aria-expanded','false'); document.body.style.overflow='';
  window.scrollTo({top:0, behavior:'instant' in window ? 'instant' : 'auto'});
  PK.reveal(pg);
}
window.addEventListener('hashchange', route);
document.addEventListener('click', e => { const a = e.target.closest('a[href="#"]'); if(a) e.preventDefault(); });

/* ---------- Header ---------- */
window.addEventListener('scroll', () => $('#hdr').classList.toggle('scrolled', scrollY > 8), {passive:true});
$('#burger').onclick = () => { const m = $('#mnav'); const o = m.classList.toggle('open'); $('#burger').setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; };

/* ---------- Dynamic renders (language aware) ---------- */
function renderServices(){
  $('#svc-cards').innerHTML = SVC.map(([k,ic]) => `<a href="#/services" class="card svc reveal in"><div class="ic">${icon(ic,26)}</div><h3>${t(k)}</h3><p>${t(k+'d')}</p></a>`).join('');
  $('#svc-acc').innerHTML = SVC.map(([k,ic],i) => `<div class="acc ${i===0?'open':''}"><button aria-expanded="${i===0}"><span class="ic">${icon(ic,22)}</span><b>${t(k)}</b><span class="chev">${icon('down',20)}</span></button><div class="body"><div><p>${t(k+'d')}</p><div class="get">${icon('checkc',18)}<span><b>${t('svc.get')}:</b> ${t(k+'g')}</span></div></div></div></div>`).join('');
  $$('#svc-acc .acc').forEach(a => { if(a.classList.contains('open')) a.querySelector('.body').style.maxHeight = a.querySelector('.body').scrollHeight + 'px'; });
}
function renderFaq(){
  $('#faq').innerHTML = [1,2,3,4,5].map(i => `<div class="acc"><button aria-expanded="false"><b>${t('q'+i)}</b><span class="chev">${icon('down',20)}</span></button><div class="body"><div>${t('a'+i)}</div></div></div>`).join('');
}
document.addEventListener('click', e => {
  const b = e.target.closest('.acc > button'); if(!b) return;
  const acc = b.parentElement, body = acc.querySelector('.body'), open = acc.classList.toggle('open');
  b.setAttribute('aria-expanded', open); body.style.maxHeight = open ? body.scrollHeight + 'px' : 0;
});

/* Journey */
let jIdx = 0;
function renderJourney(){
  const steps = [1,2,3,4,5,6,7];
  $('#jsteps').innerHTML = steps.map(i => `<button class="jstep ${i-1===jIdx?'active':''} ${i-1<jIdx?'done':''}" data-j="${i-1}" role="tab" aria-selected="${i-1===jIdx}"><span class="n">${i-1<jIdx?icon('check',18):i}</span><b>${t('j'+i)}</b></button>`).join('');
  const i = jIdx + 1;
  $('#jpanel').innerHTML = `<span class="badge" style="background:rgba(255,255,255,.16);color:#fff">${t('j.step')} ${i} ${t('j.of')} 7</span><h3>${t('j'+i)}</h3><p>${t('j'+i+'d')}</p><div class="progress"><i style="width:${i/7*100}%"></i></div><div class="jctrl"><button class="btn btn-sm btn-outline" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.4)" data-jn="-1" ${i===1?'disabled':''}>${t('j.prev')}</button><button class="btn btn-sm btn-primary" data-jn="1" ${i===7?'disabled':''}>${t('j.next')}</button></div><div class="big">0${i}</div>`;
}
document.addEventListener('click', e => {
  const s = e.target.closest('[data-j]'); if(s){ jIdx = +s.dataset.j; renderJourney(); }
  const n = e.target.closest('[data-jn]'); if(n){ jIdx = Math.min(6, Math.max(0, jIdx + +n.dataset.jn)); renderJourney(); }
});

/* Universities */
const lvKey = {'Korean language':'lv.kl','Undergraduate':'lv.ug','Postgraduate':'lv.pg'};
function uniCard(u){
  return `<button class="card ucard" data-uni="${u.id}"><div class="top"><span class="crest" style="background:${PK.color(u.name)}">${u.name.split(' ').filter(w=>/^[A-Z]/.test(w)).map(w=>w[0]).slice(0,2).join('')}</span><div><h3>${u.name}</h3><span class="ko">${u.ko}</span></div></div><div class="meta">${u.levels.map(l=>`<span class="badge teal">${t(lvKey[l])}</span>`).join('')}</div><div class="foot"><span>${icon('pin',14)} ${u.city}</span><span class="badge amber">${t('badge.sample')}</span></div></button>`;
}
function renderUnis(){
  const cities = [...new Set(PK.unis.map(u=>u.city))], c = $('#u-city'), l = $('#u-lvl');
  const cv = c.value, lv = l.value;
  c.innerHTML = `<option value="">${t('uni.allc')}</option>` + cities.map(x=>`<option>${x}</option>`).join('');
  l.innerHTML = `<option value="">${t('uni.alll')}</option>` + Object.keys(lvKey).map(x=>`<option value="${x}">${t(lvKey[x])}</option>`).join('');
  c.value = cv; l.value = lv; filterUnis();
  $('#home-unis').innerHTML = PK.unis.slice(0,3).map(uniCard).join('');
}
function filterUnis(){
  const q = $('#u-q').value.trim().toLowerCase(), city = $('#u-city').value, lvl = $('#u-lvl').value;
  const list = PK.unis.filter(u => (!q || (u.name+u.ko+u.city+u.fields.join(' ')).toLowerCase().includes(q)) && (!city || u.city===city) && (!lvl || u.levels.includes(lvl)));
  $('#u-count').textContent = list.length + ' ' + t('uni.found');
  $('#u-grid').innerHTML = list.length ? list.map(uniCard).join('') : `<div class="empty" style="grid-column:1/-1">${icon('search',36)}<p style="margin-top:10px">${t('uni.none')}</p></div>`;
}
['u-q','u-city','u-lvl'].forEach(id => $('#'+id).addEventListener('input', filterUnis));
document.addEventListener('click', e => {
  const b = e.target.closest('[data-uni]'); if(!b) return;
  const u = PK.unis.find(x => x.id === b.dataset.uni);
  PK.modal(`<div class="modal-h"><div><h3>${u.name}</h3><span style="color:var(--muted)">${u.ko}</span></div><button class="btn btn-icon btn-ghost" data-close aria-label="Close">${icon('x',20)}</button></div>
  <div class="modal-b"><span class="badge amber" style="margin-bottom:14px">${t('badge.sample')}</span>
  <table class="tbl" style="margin-top:6px"><tbody>
  <tr><td><b>${t('uni.loc')}</b></td><td>${u.city}</td></tr>
  <tr><td><b>${t('uni.lev')}</b></td><td>${u.levels.map(l=>t(lvKey[l])).join(', ')}</td></tr>
  <tr><td><b>${t('uni.fld')}</b></td><td>${u.fields.join(', ')}</td></tr>
  <tr><td><b>${t('uni.lang')}</b></td><td>${u.lang.join(' / ')}</td></tr>
  <tr><td><b>${t('uni.int')}</b></td><td>${u.intakes.map(x=>t(x.toLowerCase())).join(' · ')}</td></tr></tbody></table>
  <p class="notice" style="margin-top:16px">${icon('info',18)}<span>${t('uni.warn')}</span></p></div>
  <div class="modal-f"><button class="btn btn-outline" data-close>OK</button><a class="btn btn-primary" href="#/contact" data-close>${t('uni.ask')}</a></div>`);
});

/* Tabs */
$('#c-tabs').addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b) return;
  $$('#c-tabs button').forEach(x => x.classList.toggle('active', x === b));
  $$('[data-panel]').forEach(p => p.classList.toggle('active', p.dataset.panel === b.dataset.tab));
});

/* ---------- Enquiry form ---------- */
const form = $('#enq');
const phoneOk = v => /^[+\d][\d\s-]{8,}$/.test(v.trim());
function validate(){
  let ok = true;
  const chk = (el, valid) => { const f = el.closest('.field'); f.classList.toggle('invalid', !valid); if(!valid) ok = false; };
  chk($('#f-name'), $('#f-name').value.trim().length > 1);
  chk($('#f-phone'), phoneOk($('#f-phone').value));
  chk($('#f-intake'), !!$('#f-intake').value);
  chk($('#f-level'), !!$('#f-level').value);
  chk($('#f-consent'), $('#f-consent').checked);
  return ok;
}
form.addEventListener('input', e => { const f = e.target.closest('.field'); if(f && f.classList.contains('invalid')) validate(); });
form.addEventListener('submit', e => {
  e.preventDefault();
  if(!validate()){ const bad = $('.field.invalid input,.field.invalid select', form); bad && bad.focus(); return; }
  const q = new URLSearchParams(location.search), src = q.get('utm_source'), camp = q.get('utm_campaign');
  const ref = 'PK-ENQ-' + String(Math.floor(1000 + Math.random()*9000));
  const ok = $('#enq-ok');
  ok.innerHTML = `<div class="tick">${icon('check',38)}</div><h3>${t('f.ok')}</h3><p style="color:var(--muted);margin:6px 0">${t('f.okp')}</p><span class="ref">${t('f.ref')}: ${ref}</span>
  <div class="sumbox"><div><span>${t('f.name')}</span><b>${PK.esc($('#f-name').value)}</b></div><div><span>${t('f.level')}</span><b>${$('#f-level').selectedOptions[0].text}</b></div><div><span>${t('f.intake')}</span><b>${$('#f-intake').value}</b></div><div><span>${t('f.branch')}</span><b>${$('#f-branch').selectedOptions[0].text}</b></div><div><span>${t('f.src')}</span><b>${src ? PK.esc(src)+(camp?' / '+PK.esc(camp):'') : 'direct'}</b></div></div>
  <button class="btn btn-outline" style="margin-top:20px" id="enq-again">${t('f.another')}</button>`;
  form.hidden = true; ok.hidden = false;
});
document.addEventListener('click', e => { if(e.target.closest('#enq-again')){ form.reset(); form.hidden = false; $('#enq-ok').hidden = true; } });

/* ---------- Boot ---------- */
function renderAll(){ renderServices(); renderFaq(); renderJourney(); renderUnis(); }
document.addEventListener('pk:lang', () => { renderAll(); PK.hydrateIcons(); });
renderAll(); PK.applyLang(); PK.hydrateIcons(); route(); PK.proto('index.html');
})();

/* Planet K Education – shared helpers: icons, toast, modal, i18n, prototype switcher */
(function(){
const PK = window.PK = window.PK || {};
PK.$ = (s, r=document) => r.querySelector(s);
PK.$$ = (s, r=document) => [...r.querySelectorAll(s)];

/* ---------- Icons (Feather/Lucide style paths) ---------- */
const I = {
  home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
  folder:'<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
  dollar:'<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  chart:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
  search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  shieldcheck:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  check:'<polyline points="20 6 9 17 4 12"/>',
  x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  arrow:'<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
  back:'<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
  down:'<polyline points="6 9 12 15 18 9"/>',
  right:'<polyline points="9 18 15 12 9 6"/>',
  menu:'<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',
  phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
  pin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  globe:'<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  book:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  award:'<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
  cal:'<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  upload:'<polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>',
  chat:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  alert:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  lock:'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  trend:'<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
  send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
  layers:'<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  brief:'<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  ext:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
  fb:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  plane:'<path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  cap:'<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
  info:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
  checkc:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
  grid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
  layout:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>',
  star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  refresh:'<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
  paper:'<path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>'
};
PK.icon = (n, s=20, cls='') => `<svg class="ico ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true">${I[n]||''}</svg>`;
PK.hydrateIcons = (root=document) => PK.$$('[data-icon]', root).forEach(el => { if(!el.dataset.done){ el.insertAdjacentHTML('afterbegin', PK.icon(el.dataset.icon, +el.dataset.size||18)); el.dataset.done=1; } });

/* ---------- Utilities ---------- */
PK.initials = n => n.replace(/\(.*?\)/g,'').trim().split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase();
const PAL = ['#1e4079','#14907a','#7a4fe0','#d98a0b','#2f6fe0','#c2410c','#0f7563','#a21caf'];
PK.color = n => PAL[[...n].reduce((a,c)=>a+c.charCodeAt(0),0) % PAL.length];
PK.avatar = (n, cls='') => `<span class="avatar ${cls}" style="background:${PK.color(n)}" title="${n}">${PK.initials(n)}</span>`;
PK.esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
PK.money = (n, cur='LKR') => cur + ' ' + Math.round(n).toLocaleString('en-US');
PK.rel = h => { const a = Math.abs(h); const u = a < 1 ? Math.round(a*60)+' min' : a < 48 ? Math.round(a)+' h' : Math.round(a/24)+' d'; return h < 0 ? u + ' overdue' : 'in ' + u; };

/* ---------- Toast ---------- */
PK.toast = (msg, type='ok') => {
  let box = PK.$('.toasts'); if(!box){ box = document.createElement('div'); box.className='toasts'; box.setAttribute('aria-live','polite'); document.body.appendChild(box); }
  const t = document.createElement('div'); t.className = 'toast ' + type;
  t.innerHTML = PK.icon(type==='ok'?'checkc':type==='warn'?'alert':'x', 20) + '<span>' + msg + '</span>';
  box.appendChild(t); setTimeout(()=>{ t.style.transition='opacity .3s'; t.style.opacity=0; setTimeout(()=>t.remove(),320); }, 3600);
};

/* ---------- Modal / drawer ---------- */
PK.modal = (html, {lg=false, drawer=false, onClose}={}) => {
  PK.closeModal();
  const o = document.createElement('div'); o.className = 'overlay' + (drawer?' drawer-wrap':''); o.id='pk-overlay';
  o.innerHTML = `<div class="${drawer?'drawer':'modal'+(lg?' lg':'')}" role="dialog" aria-modal="true">${html}</div>`;
  o.addEventListener('mousedown', e => { if(e.target===o) PK.closeModal(); });
  document.body.appendChild(o); document.body.style.overflow='hidden';
  o._onClose = onClose; PK.hydrateIcons(o);
  const f = o.querySelector('input,select,textarea,button.btn'); if(f && !drawer) setTimeout(()=>f.focus(),50);
  return o.firstElementChild;
};
PK.closeModal = () => { const o = PK.$('#pk-overlay'); if(o){ o.remove(); document.body.style.overflow=''; o._onClose && o._onClose(); } };
document.addEventListener('keydown', e => { if(e.key==='Escape') PK.closeModal(); });
document.addEventListener('click', e => { if(e.target.closest('[data-close]')) PK.closeModal(); });

/* ---------- i18n ---------- */
PK.dict = {en:{}, si:{}};
PK.addDict = (en, si) => { Object.assign(PK.dict.en, en); Object.assign(PK.dict.si, si); };
PK.lang = localStorage.getItem('pk-lang') || 'en';
PK.t = k => (PK.dict[PK.lang] && PK.dict[PK.lang][k]) || PK.dict.en[k] || k;
PK.applyLang = (root=document) => {
  document.documentElement.lang = PK.lang === 'si' ? 'si' : 'en';
  PK.$$('[data-i18n]', root).forEach(el => el.textContent = PK.t(el.dataset.i18n));
  PK.$$('[data-i18n-html]', root).forEach(el => el.innerHTML = PK.t(el.dataset.i18nHtml));
  PK.$$('[data-i18n-ph]', root).forEach(el => el.placeholder = PK.t(el.dataset.i18nPh));
  PK.$$('[data-i18n-aria]', root).forEach(el => el.setAttribute('aria-label', PK.t(el.dataset.i18nAria)));
  PK.$$('.lang-toggle button').forEach(b => b.classList.toggle('active', b.dataset.lang === PK.lang));
};
PK.setLang = l => { PK.lang = l; localStorage.setItem('pk-lang', l); PK.applyLang(); document.dispatchEvent(new CustomEvent('pk:lang', {detail:l})); };
document.addEventListener('click', e => { const b = e.target.closest('.lang-toggle button'); if(b) PK.setLang(b.dataset.lang); });

/* ---------- Reveal on scroll ---------- */
PK.reveal = (root=document) => {
  const els = PK.$$('.reveal:not(.in)', root);
  if(!('IntersectionObserver' in window)){ els.forEach(e=>e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(en => { if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } }), {threshold:.12});
  els.forEach(e => io.observe(e));
};

/* ---------- Prototype switcher ---------- */
PK.proto = (current) => {
  const items = [['index.html','Public website','globe','Visitor-facing, EN / සිංහල'],['admin.html','Staff console','layout','CRM · cases · finance'],['portal.html','Student portal','user','Mobile-first student view'],['design-system.html','Design system','grid','Tokens & components'],['timeline.html','Launch timeline','cal','14 Dec – 1 Jan']];
  const d = document.createElement('div'); d.className='proto';
  d.innerHTML = `<button class="proto-btn" aria-expanded="false">${PK.icon('layers',16)} Prototype</button><div class="proto-menu"><small>Design baseline v1.0</small>${items.map(i=>`<a href="${i[0]}" class="${i[0]===current?'cur':''}">${PK.icon(i[2],18)}<span><b style="font-weight:600">${i[1]}</b><br><span style="font-size:12px;color:var(--muted)">${i[3]}</span></span></a>`).join('')}</div>`;
  document.body.appendChild(d);
  d.querySelector('.proto-btn').onclick = e => { d.classList.toggle('open'); e.stopPropagation(); };
  document.addEventListener('click', e => { if(!d.contains(e.target)) d.classList.remove('open'); });
};

/* ---------- SVG chart helpers ---------- */
PK.charts = {
  bars(data, {w=520,h=220,color='#14907a',labelKey='label',valKey='value',max}={}){
    const m = max || Math.max(...data.map(d=>d[valKey]),1), bw = (w-40)/data.length, ch = h-44;
    return `<svg viewBox="0 0 ${w} ${h}" role="img" style="width:100%;height:auto">${[0,.5,1].map(f=>`<line x1="30" x2="${w}" y1="${8+ch*(1-f)}" y2="${8+ch*(1-f)}" stroke="#e6ecf5"/><text x="24" y="${12+ch*(1-f)}" text-anchor="end" font-size="10" fill="#8794a8">${Math.round(m*f)}</text>`).join('')}${data.map((d,i)=>{const bh=Math.max(2,ch*d[valKey]/m);return `<g class="bar"><rect x="${36+i*bw}" y="${8+ch-bh}" width="${bw*.64}" height="${bh}" rx="5" fill="${d.color||color}"><animate attributeName="height" from="0" to="${bh}" dur=".6s" fill="freeze"/><animate attributeName="y" from="${8+ch}" to="${8+ch-bh}" dur=".6s" fill="freeze"/></rect><text x="${36+i*bw+bw*.32}" y="${8+ch-bh-5}" text-anchor="middle" font-size="11" font-weight="700" fill="#14233b">${d[valKey]}</text><text x="${36+i*bw+bw*.32}" y="${h-14}" text-anchor="middle" font-size="10.5" fill="#5b6b82">${d[labelKey]}</text></g>`}).join('')}</svg>`;
  },
  line(vals, labels, {w=520,h=200,color='#14907a',target}={}){
    const m = Math.max(...vals, target||0, 1)*1.15, ch=h-36, step=(w-50)/(vals.length-1);
    const pts = vals.map((v,i)=>[40+i*step, 8+ch*(1-v/m)]);
    const path = pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
    const area = path+` L${pts[pts.length-1][0]} ${8+ch} L40 ${8+ch} Z`;
    return `<svg viewBox="0 0 ${w} ${h}" role="img" style="width:100%;height:auto"><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".28"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>${[0,.5,1].map(f=>`<line x1="34" x2="${w}" y1="${8+ch*(1-f)}" y2="${8+ch*(1-f)}" stroke="#e6ecf5"/><text x="28" y="${12+ch*(1-f)}" text-anchor="end" font-size="10" fill="#8794a8">${(m*f).toFixed(m<10?1:0)}</text>`).join('')}${target?`<line x1="34" x2="${w}" y1="${8+ch*(1-target/m)}" y2="${8+ch*(1-target/m)}" stroke="#d98a0b" stroke-dasharray="5 4"/><text x="${w}" y="${3+ch*(1-target/m)}" text-anchor="end" font-size="10" fill="#d98a0b" font-weight="700">target ${target}</text>`:''}<path d="${area}" fill="url(#lg)"/><path d="${path}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.6" fill="#fff" stroke="${color}" stroke-width="2"><title>${labels[i]}: ${vals[i]}</title></circle>`).join('')}${labels.map((l,i)=> i%2===0?`<text x="${40+i*step}" y="${h-10}" text-anchor="middle" font-size="10" fill="#5b6b82">${l}</text>`:'').join('')}</svg>`;
  },
  donut(parts, {size=170,thick=26}={}){
    const tot = parts.reduce((a,p)=>a+p.value,0), r=(size-thick)/2, c=2*Math.PI*r; let off=0;
    return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" style="transform:rotate(-90deg)">${parts.map(p=>{const len=c*p.value/tot;const s=`<circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${p.color}" stroke-width="${thick}" stroke-dasharray="${len-2} ${c-len+2}" stroke-dashoffset="${-off}"><title>${p.label}: ${p.value}</title></circle>`;off+=len;return s}).join('')}</svg>`;
  }
};
document.addEventListener('DOMContentLoaded', () => { PK.hydrateIcons(); });
})();

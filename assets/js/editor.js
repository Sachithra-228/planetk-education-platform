/* Site editor: sign in, edit landing-page text/images/contact, preview, publish. */
(function(){
const { $, $$, esc, icon } = PK;
const C = PK.CMS;
const DEF = { en: Object.assign({}, PK.dict.en), si: Object.assign({}, PK.dict.si) };
const HDR = { 'content-type': 'application/json', 'x-pk-editor': '1' };
const MAXW = k => k.startsWith('korea') ? 1400 : 2200;

let saved = empty(), draft = empty(), storage = 'local', curImg = null;

function empty(){ return { text: {}, images: {}, contact: {} }; }
const clone = o => JSON.parse(JSON.stringify(o));
function norm(c){
  const o = empty();
  Object.keys(c.text || {}).sort().forEach(k => { const v = c.text[k]; if(v && (v.en || v.si)) o.text[k] = { en: v.en || '', si: v.si || '' }; });
  Object.keys(c.images || {}).sort().forEach(k => { if(c.images[k]) o.images[k] = c.images[k]; });
  ['whatsapp', 'phone', 'email'].forEach(k => { if(c.contact && c.contact[k]) o.contact[k] = c.contact[k]; });
  return o;
}
const dirty = () => JSON.stringify(norm(draft)) !== JSON.stringify(norm(saved));

async function api(path, opts = {}){
  const r = await fetch(path, Object.assign({ credentials: 'same-origin' }, opts));
  const isJson = (r.headers.get('content-type') || '').includes('json');
  const data = isJson ? await r.json() : null;
  if(!isJson) throw Object.assign(new Error('The editor API is not available here. Open the site on Vercel, or run the local dev server.'), { status: r.status, noapi: true });
  if(!r.ok) throw Object.assign(new Error(data.error || 'Something went wrong.'), { status: r.status });
  return data;
}

/* ---------------- Sign in ---------------- */
const loginEl = $('#login'), appEl = $('#app');
function showLogin(msg){
  appEl.hidden = true; loginEl.hidden = false;
  $('#lg-err').textContent = msg || '';
  setTimeout(() => $('#pw').focus(), 50);
}
$('#pw-eye').innerHTML = icon('eye', 18);
$('#pw-eye').addEventListener('click', () => { const p = $('#pw'); p.type = p.type === 'password' ? 'text' : 'password'; });
$('#lg-form').addEventListener('submit', async e => {
  e.preventDefault();
  const btn = $('#lg-btn'); btn.disabled = true; btn.textContent = 'Signing in…'; $('#lg-err').textContent = '';
  try {
    await api('/api/login', { method: 'POST', headers: HDR, body: JSON.stringify({ password: $('#pw').value }) });
    $('#pw').value = '';
    await openApp();
  } catch(err){ $('#lg-err').textContent = err.message; }
  btn.disabled = false; btn.textContent = 'Sign in';
});
$('#logout').addEventListener('click', async () => {
  if(dirty() && !confirm('You have unpublished changes. Sign out anyway?')) return;
  try { await api('/api/login', { method: 'DELETE' }); } catch(e){}
  draft = clone(saved); showLogin('');
});

/* ---------------- Render ---------------- */
function val(k, lang){ const v = draft.text[k]; return (v && v[lang]) || DEF[lang][k] || ''; }
function textField(k){
  const long = C.long.includes(k), lines = C.lines.includes(k), ch = !!draft.text[k];
  const ctl = lang => long
    ? `<textarea class="inp" rows="3" data-k="${k}" data-lang="${lang}" lang="${lang}">${esc(val(k, lang))}</textarea>`
    : `<input class="inp" data-k="${k}" data-lang="${lang}" lang="${lang}" value="${esc(val(k, lang))}">`;
  return `<div class="fld ${ch ? 'changed' : ''}" data-fld="${k}">
    <div class="fld-h"><span class="lbl">${esc(C.labels[k] || k)}</span>${lines ? '<span class="tip">Use | to start a new line</span>' : ''}<button class="rst" data-reset="${k}" ${ch ? '' : 'hidden'}>Restore default</button></div>
    <div class="pair"><div><label>English</label>${ctl('en')}</div><div><label>සිංහල</label>${ctl('si')}</div></div></div>`;
}
function imgCard(k){
  const url = draft.images[k] || C.defaultImages[k], ch = !!draft.images[k];
  return `<div class="imc ${ch ? 'changed' : ''}" data-img="${k}">
    <div class="ph" style="background-image:url('${esc(url)}')"></div>
    <div class="cap"><b>${esc(C.labels[k] || k)}</b><div class="row">
      <button class="kbtn k-out k-sm" data-pick="${k}">${icon('upload', 15)} Replace</button>
      ${ch ? `<button class="kbtn k-out k-sm" data-imgreset="${k}">Use default</button>` : ''}
    </div></div></div>`;
}
function contactBlock(){
  const c = Object.assign({}, C.defaultContact, draft.contact);
  return `<div class="ct">
    <div><label class="lbl" for="c-wa">WhatsApp number</label><input class="inp" id="c-wa" data-c="whatsapp" inputmode="numeric" value="${esc(c.whatsapp)}"><div class="hint2">Country code + number, digits only (e.g. 94711538677)</div></div>
    <div><label class="lbl" for="c-ph">Phone (as shown)</label><input class="inp" id="c-ph" data-c="phone" value="${esc(c.phone)}"><div class="hint2">e.g. +94 71 153 8677</div></div>
    <div><label class="lbl" for="c-em">Email</label><input class="inp" id="c-em" data-c="email" type="email" value="${esc(c.email)}"></div>
  </div>`;
}
function countChanged(g){
  let n = 0;
  (g.text || []).concat(g.captions || []).forEach(k => { if(draft.text[k]) n++; });
  (g.images || []).forEach(k => { if(draft.images[k]) n++; });
  if(g.contact) n += Object.keys(draft.contact).length;
  return n;
}
function render(){
  $('#groups').innerHTML = C.groups.map(g => `<section class="grp" id="g-${g.id}">
    <h2>${esc(g.title)}</h2><p>${esc(g.hint || 'Edit the English and Sinhala versions. Empty fields use the original text.')}</p>
    ${g.contact ? contactBlock() : ''}
    ${(g.text || []).map(textField).join('')}
    ${g.images ? `<div class="imgs">${g.images.map(imgCard).join('')}</div>` : ''}
    ${(g.captions || []).map(textField).join('')}
  </section>`).join('');
  renderSide(); updateBar();
}
function renderSide(){
  const on = ($('#side a.on') || {}).dataset;
  $('#side').innerHTML = C.groups.map((g, i) => { const n = countChanged(g); return `<a href="#g-${g.id}" data-g="${g.id}" class="${(on ? on.g === g.id : i === 0) ? 'on' : ''}">${esc(g.title.split(' – ')[0])}${n ? `<em>${n}</em>` : ''}</a>`; }).join('')
    + `<div class="help"><b>How it works</b><br>1. Edit text or replace photos.<br>2. Click <b>Preview</b> to check.<br>3. Click <b>Publish</b> – the live site updates within 1–2 minutes.</div>`;
}
function updateBar(){
  const d = dirty();
  $('#publish').disabled = !d || storage === 'none'; $('#discard').disabled = !d;
  const st = $('#status'); st.classList.toggle('dirty', d);
  st.querySelector('span').textContent = d ? 'Unpublished changes' : 'All changes published';
  $('#meta').textContent = saved.updatedAt ? 'Last published ' + new Date(saved.updatedAt).toLocaleString() : 'Showing the original website content';
}
function refreshField(k){
  const el = $(`[data-fld="${CSS.escape(k)}"]`); if(!el) return;
  const ch = !!draft.text[k]; el.classList.toggle('changed', ch); el.querySelector('.rst').hidden = !ch;
  renderSide(); updateBar();
}

/* ---------------- Edit events ---------------- */
document.addEventListener('input', e => {
  const t = e.target;
  if(t.dataset.k){
    const k = t.dataset.k, lang = t.dataset.lang, v = t.value;
    const cur = draft.text[k] || { en: '', si: '' };
    cur[lang] = v.trim() === (DEF[lang][k] || '').trim() ? '' : v;
    if(cur.en || cur.si) draft.text[k] = cur; else delete draft.text[k];
    refreshField(k);
  } else if(t.dataset.c){
    const k = t.dataset.c, v = t.value.trim();
    if(!v || v === C.defaultContact[k]) delete draft.contact[k]; else draft.contact[k] = v;
    renderSide(); updateBar();
  }
});
document.addEventListener('click', e => {
  const r = e.target.closest('[data-reset]'), p = e.target.closest('[data-pick]'), ir = e.target.closest('[data-imgreset]'), s = e.target.closest('#side a');
  if(r){ const k = r.dataset.reset; delete draft.text[k]; $$(`[data-k="${CSS.escape(k)}"]`).forEach(i => i.value = DEF[i.dataset.lang][k] || ''); refreshField(k); }
  if(p){ curImg = p.dataset.pick; $('#file').value = ''; $('#file').click(); }
  if(ir){ delete draft.images[ir.dataset.imgreset]; swapCard(ir.dataset.imgreset); }
  if(s){ $$('#side a').forEach(a => a.classList.toggle('on', a === s)); }
});
function swapCard(k){
  const old = $(`[data-img="${CSS.escape(k)}"]`); if(!old) return;
  old.outerHTML = imgCard(k); renderSide(); updateBar();
}
$('#file').addEventListener('change', e => { const f = e.target.files[0]; if(f && curImg) upload(curImg, f); });
document.addEventListener('dragover', e => { const c = e.target.closest('.imc'); if(c){ e.preventDefault(); c.classList.add('drop'); } });
document.addEventListener('dragleave', e => { const c = e.target.closest('.imc'); if(c) c.classList.remove('drop'); });
document.addEventListener('drop', e => {
  const c = e.target.closest('.imc'); if(!c) return; e.preventDefault(); c.classList.remove('drop');
  const f = e.dataTransfer.files[0]; if(f) upload(c.dataset.img, f);
});

/* ---------------- Images ---------------- */
function loadImage(file){
  return new Promise((res, rej) => { const u = URL.createObjectURL(file), im = new Image(); im.onload = () => { URL.revokeObjectURL(u); res(im); }; im.onerror = () => rej(new Error('This file is not an image we can read.')); im.src = u; });
}
async function shrink(file, max){
  const im = await loadImage(file), sc = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight));
  const cv = document.createElement('canvas'); cv.width = Math.round(im.naturalWidth * sc); cv.height = Math.round(im.naturalHeight * sc);
  cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
  let blob = await new Promise(r => cv.toBlob(r, 'image/webp', .82));
  if(!blob || blob.type !== 'image/webp') blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', .85));
  return blob;
}
const toB64 = blob => new Promise(r => { const fr = new FileReader(); fr.onload = () => r(String(fr.result).split(',')[1]); fr.readAsDataURL(blob); });
async function upload(k, file){
  if(!/^image\/(jpeg|png|webp)$/.test(file.type)) return PK.toast('Use a JPG, PNG or WebP photo.', 'err');
  if(file.size > 25e6) return PK.toast('That photo is too big (max 25 MB).', 'err');
  const ph = $(`[data-img="${CSS.escape(k)}"] .ph`); ph && ph.classList.add('busy');
  try {
    const blob = await shrink(file, MAXW(k));
    const { url } = await api('/api/upload', { method: 'POST', headers: HDR, body: JSON.stringify({ data: await toB64(blob) }) });
    draft.images[k] = url; swapCard(k);
    PK.toast('Photo uploaded. Click Publish to put it live.');
  } catch(err){
    ph && ph.classList.remove('busy');
    if(err.status === 401) return showLogin('Your session ended. Please sign in again.');
    PK.toast(esc(err.message), 'err');
  }
}

/* ---------------- Preview / publish ---------------- */
$('#preview').addEventListener('click', () => {
  try { localStorage.setItem('pk-content-draft', JSON.stringify(norm(draft))); } catch(e){}
  window.open('index.html?preview=1#/home', '_blank', 'noopener');
});
$('#discard').addEventListener('click', () => { if(confirm('Discard all unpublished changes?')){ draft = clone(saved); render(); } });
$('#publish').addEventListener('click', async () => {
  const b = $('#publish'); b.disabled = true; b.lastChild.textContent = 'Publishing…';
  try {
    const res = await api('/api/content', { method: 'PUT', headers: HDR, body: JSON.stringify(norm(draft)) });
    saved = res; draft = clone(norm(res)); draft.updatedAt = res.updatedAt;
    try { localStorage.setItem('pk-content', JSON.stringify(res)); } catch(e){}
    render(); PK.toast('Published. The live site updates within 1–2 minutes.');
  } catch(err){
    if(err.status === 401) showLogin('Your session ended. Please sign in again – your edits are kept.');
    else PK.toast(esc(err.message), 'err');
  }
  b.lastChild.textContent = 'Publish'; updateBar();
});
window.addEventListener('beforeunload', e => { if(!appEl.hidden && dirty()){ e.preventDefault(); e.returnValue = ''; } });

/* ---------------- Boot ---------------- */
async function openApp(){
  const c = await api('/api/content?fresh=1');
  const keep = !loginEl.hidden && dirty();         // re-login after an expired session keeps edits
  saved = Object.assign(norm(c), { updatedAt: c.updatedAt });
  if(!keep) draft = clone(norm(saved));
  loginEl.hidden = true; appEl.hidden = false;
  $('#store-warn').hidden = storage !== 'none';
  render(); PK.hydrateIcons();
}
(async function boot(){
  try {
    const s = await api('/api/login');
    storage = s.storage;
    if(!s.configured){ showLogin(''); $('#lg-form').hidden = true; $('#lg-setup').hidden = false; return; }
    if(s.authed) await openApp(); else showLogin('');
  } catch(err){
    showLogin(err.message); $('#lg-btn').disabled = !!err.noapi;
  }
})();
})();

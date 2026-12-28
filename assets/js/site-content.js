/* Editable landing-page content.
   - PK.CMS describes what the site editor (editor.html) can change. Keep in sync with api/_lib.js.
   - On the public site this file applies saved changes from /api/content on top of the defaults
     in site-i18n.js and index.html. If the API is missing (e.g. a plain static server), the defaults stay. */
(function(){
const U = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72`;
const range = (p, n) => Array.from({length: n}, (_, i) => p + (i + 1));

PK.CMS = {
  groups: [
    { id: 'hero', title: 'Hero – top of the home page', hint: 'The first thing visitors see.',
      text: ['hero.h1', 'hero.sub', 'hero.note'],
      images: ['hero.1', 'hero.2', 'hero.3', 'hero.4'], captions: range('cap.', 4) },
    { id: 'intro', title: 'Introduction and key facts', text: ['stmt', 'fact1', 'fact2', 'fact3', 'fact4'] },
    { id: 'services', title: 'Services section heading', text: ['home.sv.h', 'home.sv.p'] },
    { id: 'korea', title: 'Why South Korea', text: ['wk.h', 'wk.p', 'wk1', 'wk2', 'wk3', 'wk4'], images: ['korea.1', 'korea.2', 'korea.3'] },
    { id: 'faq', title: 'Common questions (FAQ)', text: ['faq.h', 'faq.p', 'q1', 'a1', 'q2', 'a2', 'q3', 'a3', 'q4', 'a4', 'q5', 'a5'] },
    { id: 'cta', title: 'Call to action (bottom banner)', text: ['cta.h', 'cta.p'], images: ['cta.bg'] },
    { id: 'contact', title: 'Contact details and footer', contact: true, text: ['ft.d', 'slogan'] }
  ],
  labels: {
    'hero.eyebrow': 'Small label above the headline', 'hero.h1': 'Headline', 'hero.sub': 'Introduction text', 'hero.note': 'Small note under the buttons',
    'cap.1': 'Caption – photo 1', 'cap.2': 'Caption – photo 2', 'cap.3': 'Caption – photo 3', 'cap.4': 'Caption – photo 4',
    'stmt': 'Large statement', 'fact1': 'Fact 1 (number 7)', 'fact2': 'Fact 2 (number 2)', 'fact3': 'Fact 3 (number 2)', 'fact4': 'Fact 4 (number 1)',
    'home.sv.h': 'Heading', 'home.sv.p': 'Text',
    'wk.e': 'Small label', 'wk.h': 'Heading', 'wk.p': 'Text', 'wk1': 'Point 1', 'wk2': 'Point 2', 'wk3': 'Point 3', 'wk4': 'Point 4',
    'faq.h': 'Heading', 'faq.p': 'Text',
    'q1': 'Question 1', 'a1': 'Answer 1', 'q2': 'Question 2', 'a2': 'Answer 2', 'q3': 'Question 3', 'a3': 'Answer 3', 'q4': 'Question 4', 'a4': 'Answer 4', 'q5': 'Question 5', 'a5': 'Answer 5',
    'cta.h': 'Heading', 'cta.p': 'Text', 'ft.d': 'Footer description', 'slogan': 'Slogan',
    'hero.1': 'Hero photo 1', 'hero.2': 'Hero photo 2', 'hero.3': 'Hero photo 3', 'hero.4': 'Hero photo 4',
    'korea.1': 'Large photo', 'korea.2': 'Small photo (top)', 'korea.3': 'Small photo (bottom)', 'cta.bg': 'Background photo'
  },
  lines: ['hero.h1', 'cta.h'],                       // "|" starts a new line
  long: ['hero.sub', 'hero.note', 'stmt', 'wk.p', 'faq.p', 'cta.p', 'ft.d', 'a1', 'a2', 'a3', 'a4', 'a5', 'home.sv.p'],
  defaultImages: {
    'hero.1': U('photo-1546874177-9e664107314e', 2000), 'hero.2': U('photo-1548115184-bc6544d06a58', 2000),
    'hero.3': U('photo-1535189043414-47a3c49a0bed', 2000), 'hero.4': U('photo-1506816561089-5cc37b3aa9b0', 2000),
    'korea.1': U('photo-1548115184-bc6544d06a58', 900), 'korea.2': U('photo-1601621915196-2621bfb0cd6e', 700),
    'korea.3': U('photo-1517154421773-0529f29ea451', 700), 'cta.bg': U('photo-1436491865332-7a61a109cc05', 2000)
  },
  defaultContact: { whatsapp: '94711538677', phone: '+94 71 153 8677', email: 'info@planetkeducation.com' }
};

/* ---------- Public site only ---------- */
if(!document.getElementById('p-home')) return;

const defaults = { en: {}, si: {} };
PK.CMS.groups.forEach(g => (g.text || []).concat(g.captions || []).forEach(k => { defaults.en[k] = PK.dict.en[k]; defaults.si[k] = PK.dict.si[k]; }));

function apply(c){
  c = c || {};
  const en = {}, si = {}, text = c.text || {};
  Object.keys(defaults.en).forEach(k => {
    const v = text[k] || {};
    en[k] = v.en || defaults.en[k]; si[k] = v.si || defaults.si[k];
  });
  PK.addDict(en, si);
  const im = c.images || {};
  document.querySelectorAll('[data-cimg]').forEach(img => {
    const want = im[img.dataset.cimg] || PK.CMS.defaultImages[img.dataset.cimg];
    if(im[img.dataset.cimg]) img.removeAttribute('srcset');
    if(want && img.getAttribute('src') !== want) img.setAttribute('src', want);
  });
  const ct = Object.assign({}, PK.CMS.defaultContact, c.contact || {});
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a => a.href = 'https://wa.me/' + ct.whatsapp);
  document.querySelectorAll('[data-cphone]').forEach(el => el.textContent = ct.phone);
  document.querySelectorAll('[data-cemail]').forEach(el => el.textContent = ct.email);
}
function rerender(){ PK.applyLang(); document.dispatchEvent(new CustomEvent('pk:lang', { detail: PK.lang })); }

const KEY = 'pk-content', preview = /[?&]preview=1\b/.test(location.search);
let cached = null;
try { cached = JSON.parse(localStorage.getItem(preview ? 'pk-content-draft' : KEY) || 'null'); } catch(e){}
if(cached) apply(cached);                        // before site.js renders: no flash

if(preview){
  const bar = document.createElement('div');
  bar.setAttribute('style', 'position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:2000;background:#161c14;color:#fff;font:600 13px/1.2 Inter,system-ui,sans-serif;padding:9px 16px;border-radius:99px;box-shadow:0 8px 30px rgba(0,0,0,.35)');
  bar.textContent = 'Preview – these changes are not published yet';
  document.addEventListener('DOMContentLoaded', () => document.body.appendChild(bar));
  return;
}

const ctl = 'AbortController' in window ? new AbortController() : null;
setTimeout(() => ctl && ctl.abort(), 4000);
fetch('/api/content', { signal: ctl && ctl.signal, headers: { accept: 'application/json' } })
  .then(r => r.ok && (r.headers.get('content-type') || '').includes('json') ? r.json() : null)
  .then(c => {
    if(!c) return;
    const s = JSON.stringify(c);
    if(s === JSON.stringify(cached)) return;
    try { localStorage.setItem(KEY, s); } catch(e){}
    apply(c); rerender();
  })
  .catch(() => {});
})();

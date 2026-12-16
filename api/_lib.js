// Shared helpers for the site editor API (Vercel Node functions).
// Files starting with "_" are not exposed as routes by Vercel.
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

export const COOKIE = 'pk_admin';
const SESSION_HOURS = 8;
const CONTENT_PATH = 'site/content.json';

/* ---------------- Auth ---------------- */
function secret() {
  const pw = process.env.ADMIN_PASSWORD || '';
  return process.env.SESSION_SECRET || crypto.createHash('sha256').update('pk-session:' + pw).digest('hex');
}
const b64 = s => Buffer.from(s).toString('base64url');
const sign = data => crypto.createHmac('sha256', secret()).update(data).digest('base64url');

export function passwordConfigured() { return !!process.env.ADMIN_PASSWORD; }

export function checkPassword(input) {
  const pw = process.env.ADMIN_PASSWORD || '';
  if (!pw || typeof input !== 'string') return false;
  const a = crypto.createHash('sha256').update(input).digest();
  const b = crypto.createHash('sha256').update(pw).digest();
  return crypto.timingSafeEqual(a, b);
}

export function makeToken() {
  const payload = b64(JSON.stringify({ exp: Date.now() + SESSION_HOURS * 3600e3 }));
  return payload + '.' + sign(payload);
}

function readCookie(req, name) {
  const raw = req.headers.cookie || '';
  for (const part of raw.split(';')) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim());
  }
  return '';
}

export function isAuthed(req) {
  if (!passwordConfigured()) return false;
  const tok = readCookie(req, COOKIE);
  const [payload, sig] = tok.split('.');
  if (!payload || !sig) return false;
  const good = sign(payload);
  if (good.length !== sig.length || !crypto.timingSafeEqual(Buffer.from(good), Buffer.from(sig))) return false;
  try { return JSON.parse(Buffer.from(payload, 'base64url').toString()).exp > Date.now(); } catch { return false; }
}

const secure = req => !!process.env.VERCEL || req.headers['x-forwarded-proto'] === 'https';
export function setSession(req, res) {
  res.setHeader('Set-Cookie', `${COOKIE}=${makeToken()}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${SESSION_HOURS * 3600}${secure(req) ? '; Secure' : ''}`);
}
export function clearSession(req, res) {
  res.setHeader('Set-Cookie', `${COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure(req) ? '; Secure' : ''}`);
}

// Writes must come from our own page: JSON body + custom header (blocks cross-site form posts).
export function sameSiteWrite(req) {
  return req.headers['x-pk-editor'] === '1' && String(req.headers['content-type'] || '').startsWith('application/json');
}

/* Best-effort login throttle (per warm instance). */
const tries = new Map();
export function tooManyTries(req) {
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();
  const now = Date.now(), t = (tries.get(ip) || []).filter(x => now - x < 10 * 60e3);
  tries.set(ip, t);
  return { blocked: t.length >= 8, fail: () => { t.push(now); tries.set(ip, t); } };
}

/* ---------------- Storage ----------------
   On Vercel: Vercel Blob (needs BLOB_READ_WRITE_TOKEN, added when a Blob store is connected).
   Locally without a token: files in ./.data (served by scripts/dev-server.mjs). */
export const storageMode = () => (process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID) ? 'blob' : (process.env.VERCEL ? 'none' : 'local');
const LOCAL = path.join(process.cwd(), '.data');

export async function loadContent() {
  const mode = storageMode();
  if (mode === 'local') {
    try { return JSON.parse(await fs.readFile(path.join(LOCAL, 'content.json'), 'utf8')); } catch { return null; }
  }
  if (mode === 'blob') {
    const { head } = await import('@vercel/blob');
    try {
      const h = await head(CONTENT_PATH);
      const r = await fetch(h.url + '?v=' + new Date(h.uploadedAt).getTime(), { cache: 'no-store' });
      return r.ok ? await r.json() : null;
    } catch { return null; }
  }
  return null;
}

export async function saveContent(obj) {
  const mode = storageMode(), body = JSON.stringify(obj);
  if (mode === 'local') {
    await fs.mkdir(LOCAL, { recursive: true });
    await fs.writeFile(path.join(LOCAL, 'content.json'), body);
    return;
  }
  if (mode === 'blob') {
    const { put } = await import('@vercel/blob');
    await put(CONTENT_PATH, body, { access: 'public', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true, cacheControlMaxAge: 60 });
    return;
  }
  throw Object.assign(new Error('Storage is not connected. Connect a Vercel Blob store to this project.'), { code: 503 });
}

export async function saveImage(buf, ext, type) {
  const name = `site/img/${Date.now().toString(36)}-${crypto.randomBytes(5).toString('hex')}.${ext}`;
  const mode = storageMode();
  if (mode === 'local') {
    const dir = path.join(LOCAL, 'img');
    await fs.mkdir(dir, { recursive: true });
    const file = path.basename(name);
    await fs.writeFile(path.join(dir, file), buf);
    return '/.data/img/' + file;
  }
  if (mode === 'blob') {
    const { put } = await import('@vercel/blob');
    const r = await put(name, buf, { access: 'public', contentType: type, addRandomSuffix: false, cacheControlMaxAge: 31536000 });
    return r.url;
  }
  throw Object.assign(new Error('Storage is not connected. Connect a Vercel Blob store to this project.'), { code: 503 });
}

/* ---------------- Content validation ---------------- */
// Only these keys can be changed from the editor (must match assets/js/site-content.js).
export const TEXT_KEYS = [
  'hero.eyebrow', 'hero.h1', 'hero.sub', 'hero.note', 'cap.1', 'cap.2', 'cap.3', 'cap.4',
  'stmt', 'fact1', 'fact2', 'fact3', 'fact4',
  'home.sv.h', 'home.sv.p',
  'wk.e', 'wk.h', 'wk.p', 'wk1', 'wk2', 'wk3', 'wk4',
  'faq.h', 'faq.p', 'q1', 'a1', 'q2', 'a2', 'q3', 'a3', 'q4', 'a4', 'q5', 'a5',
  'cta.h', 'cta.p', 'ft.d', 'slogan'
];
export const IMAGE_KEYS = ['hero.1', 'hero.2', 'hero.3', 'hero.4', 'korea.1', 'korea.2', 'korea.3', 'cta.bg'];

const str = (v, max) => typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').slice(0, max).trim() : '';
const okUrl = u => /^https:\/\/[^\s"'<>]+$/i.test(u) || /^\/\.data\/img\/[\w.-]+$/.test(u);

export function cleanContent(input) {
  const out = { text: {}, images: {}, contact: {} };
  const t = input && typeof input.text === 'object' ? input.text : {};
  for (const k of TEXT_KEYS) {
    const v = t[k]; if (!v || typeof v !== 'object') continue;
    const en = str(v.en, 1200), si = str(v.si, 1200);
    if (en || si) out.text[k] = { en, si };
  }
  const im = input && typeof input.images === 'object' ? input.images : {};
  for (const k of IMAGE_KEYS) { const u = str(im[k], 600); if (u && okUrl(u)) out.images[k] = u; }
  const c = input && typeof input.contact === 'object' ? input.contact : {};
  const wa = str(c.whatsapp, 20).replace(/\D/g, '');
  if (wa.length >= 9 && wa.length <= 15) out.contact.whatsapp = wa;
  const ph = str(c.phone, 30); if (ph && /^[+\d\s()-]+$/.test(ph)) out.contact.phone = ph;
  const em = str(c.email, 120); if (em && /^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(em)) out.contact.email = em;
  return out;
}

export async function readJson(req, limit = 6e6) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body);
  const chunks = []; let size = 0;
  for await (const c of req) { size += c.length; if (size > limit) throw Object.assign(new Error('Too large'), { code: 413 }); chunks.push(c); }
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}

export function send(res, status, obj) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (!res.getHeader('Cache-Control')) res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(obj));
}

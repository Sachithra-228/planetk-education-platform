import { isAuthed, sameSiteWrite, saveImage, readJson, send } from './_lib.js';

// POST /api/upload { type, data(base64) } -> { url }
// The editor resizes images in the browser first, so uploads stay small.
const TYPES = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png' };
const MAX = 3 * 1024 * 1024;

const sniff = b =>
  (b[0] === 0xff && b[1] === 0xd8) ? 'image/jpeg' :
  (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) ? 'image/png' :
  (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') ? 'image/webp' : '';

export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });
  if (!isAuthed(req)) return send(res, 401, { error: 'Please sign in again.' });
  if (!sameSiteWrite(req)) return send(res, 400, { error: 'Bad request' });
  let body; try { body = await readJson(req, 4.4e6); } catch (e) { return send(res, e.code || 400, { error: e.code === 413 ? 'Image is too large.' : 'Bad request' }); }
  const buf = Buffer.from(String(body.data || ''), 'base64');
  const type = sniff(buf);
  if (!type || !TYPES[type]) return send(res, 415, { error: 'Use a JPG, PNG or WebP image.' });
  if (buf.length > MAX) return send(res, 413, { error: 'Image is too large (max 3 MB).' });
  try { return send(res, 200, { url: await saveImage(buf, TYPES[type], type) }); }
  catch (e) { return send(res, e.code || 500, { error: e.code ? e.message : 'Upload failed.' }); }
}

import { isAuthed, sameSiteWrite, loadContent, saveContent, cleanContent, readJson, send } from './_lib.js';

// GET /api/content  -> public site content overrides ({} when nothing saved yet)
// PUT /api/content  -> save (signed-in editor only)
export default async function handler(req, res) {
  if (req.method === 'GET') {
    const c = (await loadContent()) || { text: {}, images: {}, contact: {} };
    // Editor asks with ?fresh=1 to skip the CDN cache.
    res.setHeader('Cache-Control', req.url.includes('fresh=1') ? 'no-store' : 'public, max-age=0, s-maxage=15, stale-while-revalidate=60');
    return send(res, 200, c);
  }
  if (req.method !== 'PUT') return send(res, 405, { error: 'Method not allowed' });
  if (!isAuthed(req)) return send(res, 401, { error: 'Please sign in again.' });
  if (!sameSiteWrite(req)) return send(res, 400, { error: 'Bad request' });
  let body; try { body = await readJson(req, 200e3); } catch (e) { return send(res, e.code || 400, { error: 'Bad request' }); }
  const clean = cleanContent(body);
  clean.updatedAt = new Date().toISOString();
  try { await saveContent(clean); } catch (e) { return send(res, e.code || 500, { error: e.code ? e.message : 'Could not save.' }); }
  return send(res, 200, clean);
}

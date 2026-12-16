import { passwordConfigured, checkPassword, setSession, clearSession, isAuthed, sameSiteWrite, tooManyTries, readJson, send, storageMode } from './_lib.js';

// GET  /api/login  -> { authed, configured, storage }
// POST /api/login  { password } -> sets session cookie
// DELETE /api/login -> logs out
export default async function handler(req, res) {
  if (req.method === 'GET') return send(res, 200, { authed: isAuthed(req), configured: passwordConfigured(), storage: storageMode() });
  if (req.method === 'DELETE') { clearSession(req, res); return send(res, 200, { ok: true }); }
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });
  if (!sameSiteWrite(req)) return send(res, 400, { error: 'Bad request' });
  if (!passwordConfigured()) return send(res, 503, { error: 'Admin password is not set on the server (ADMIN_PASSWORD).' });

  const gate = tooManyTries(req);
  if (gate.blocked) return send(res, 429, { error: 'Too many attempts. Try again in 10 minutes.' });
  let body; try { body = await readJson(req, 10e3); } catch { return send(res, 400, { error: 'Bad request' }); }
  if (!checkPassword(body.password)) {
    gate.fail();
    await new Promise(r => setTimeout(r, 400));
    return send(res, 401, { error: 'Wrong password.' });
  }
  setSession(req, res);
  return send(res, 200, { ok: true });
}

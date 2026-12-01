const B = 'https://apis.roblox.com/cloud/v2';
export const ID = /^[\w-]+$/;

// Cek password + env. Return objek config, atau null (respon error sudah dikirim).
export function guard(req, res) {
  const { ROBLOX_API_KEY: key, UNIVERSE_ID: u, PLACE_ID: p, ADMIN_PASSWORD: pw } = process.env;
  if (!key || !u || !p || !pw) {
    res.status(500).json({ error: 'Env belum lengkap: ROBLOX_API_KEY, UNIVERSE_ID, PLACE_ID, ADMIN_PASSWORD' });
    return null;
  }
  if (req.headers['x-admin-password'] !== pw) {
    res.status(401).json({ error: 'Password salah' });
    return null;
  }
  return { key, base: `${B}/universes/${u}/places/${p}/instances` };
}

export async function call(res, key, url, method = 'GET', body, extra = {}) {
  try {
    const r = await fetch(url, {
      method,
      headers: { 'x-api-key': key, 'content-type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return res.status(r.status).json({ error: j.message || j.error || `Roblox error ${r.status}` });
    return res.status(200).json({ ...j, ...extra });
  } catch (e) {
    return res.status(502).json({ error: String(e.message || e) });
  }
}

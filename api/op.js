import { guard, call } from './_lib.js';
export default async function handler(req, res) {
  const g = guard(req, res); if (!g) return;
  const p = req.query.path || '';
  if (!p.startsWith('universes/') || p.includes('..')) return res.status(400).json({ error: 'path tidak valid' });
  return call(res, g.key, `https://apis.roblox.com/cloud/v2/${p}`);
}

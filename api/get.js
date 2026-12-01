import { guard, call, ID } from './_lib.js';
export default async function handler(req, res) {
  const g = guard(req, res); if (!g) return;
  const id = req.query.id;
  if (!id || !ID.test(id)) return res.status(400).json({ error: 'id tidak valid' });
  return call(res, g.key, `${g.base}/${id}`);
}

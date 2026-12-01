import { guard, call, ID } from './_lib.js';
export default async function handler(req, res) {
  const g = guard(req, res); if (!g) return;
  const id = req.query.id || 'root';
  if (!ID.test(id)) return res.status(400).json({ error: 'id tidak valid' });
  const q = new URLSearchParams();
  const size = parseInt(req.query.size, 10);
  if (size >= 1 && size <= 200) q.set('maxPageSize', String(size));
  if (req.query.pageToken) q.set('pageToken', String(req.query.pageToken));
  const qs = q.toString() ? `?${q}` : '';
  return call(res, g.key, `${g.base}/${id}:listChildren${qs}`, 'GET', undefined, { _maxPageSize: size || null });
}

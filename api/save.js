import { guard, call, ID } from './_lib.js';
const TYPES = ['Script', 'LocalScript', 'ModuleScript'];
export default async function handler(req, res) {
  const g = guard(req, res); if (!g) return;
  const { id, type, source } = req.body || {};
  if (!ID.test(id || '') || !TYPES.includes(type) || typeof source !== 'string')
    return res.status(400).json({ error: 'Data tidak valid' });
  if (Buffer.byteLength(source, 'utf8') > 200000)
    return res.status(400).json({ error: 'Script lebih dari 200.000 byte (batas Roblox)' });
  return call(res, g.key, `${g.base}/${id}`, 'PATCH',
    { engineInstance: { Details: { [type]: { Source: source } } } });
}

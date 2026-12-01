import { guard, call, ID } from './_lib.js';
const TYPES = ['Script', 'LocalScript', 'ModuleScript', 'Folder'];
export default async function handler(req, res) {
  const g = guard(req, res); if (!g) return;
  const { parent, name, type, source = '' } = req.body || {};
  if (!ID.test(parent || '') || !name || !TYPES.includes(type))
    return res.status(400).json({ error: 'Data tidak valid' });
  const details = type === 'Folder' ? { Folder: {} } : { [type]: { Source: source } };
  return call(res, g.key, g.base, 'POST',
    { engineInstance: { Parent: parent, Name: name, Details: details } });
}

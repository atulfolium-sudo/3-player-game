// Mark Duel: lets each game code be used on 3 devices at most.
// Needs a Redis store (Upstash for Redis, free on Vercel). See README.md.
const crypto = require('crypto');

const URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const SECRET = process.env.MD_SECRET || TOKEN || '';
const MAX_DEVICES = 3;
const KEEP_SECONDS = 60 * 60 * 24 * 30; // codes are forgotten after 30 days

// Runs inside Redis in one step, so two phones joining at the same moment
// can never both take the last place.
// Returns {status, name, slot}: status 1 = joined, 0 = full, 2 = name taken.
const SCRIPT = `
local key = KEYS[1]
local device, name, max, ttl = ARGV[1], ARGV[2], tonumber(ARGV[3]), tonumber(ARGV[4])
local existing = redis.call('HGET', key, device)
if existing then
  local order = redis.call('HGET', key .. ':order', device)
  return {1, existing, tonumber(order) or 0}
end
local count = redis.call('HLEN', key)
if count >= max then return {0, '', count} end
local names = redis.call('HVALS', key)
for _, v in ipairs(names) do
  if string.lower(v) == string.lower(name) then return {2, v, count} end
end
redis.call('HSET', key, device, name)
redis.call('HSET', key .. ':order', device, count + 1)
redis.call('EXPIRE', key, ttl)
redis.call('EXPIRE', key .. ':order', ttl)
return {1, name, count + 1}
`;

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  // Open /api/join in a browser to check the setup.
  if (req.method === 'GET') {
    if (!URL || !TOKEN) return res.status(200).json({ function: 'ok', database: 'NOT CONNECTED: add Upstash for Redis in Vercel Storage, then redeploy' });
    try {
      const r = await fetch(URL, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify(['PING']) });
      const out = await r.json();
      return res.status(200).json({ function: 'ok', database: out.result === 'PONG' ? 'ok' : 'ERROR: ' + (out.error || 'no answer'), secret: process.env.MD_SECRET ? 'ok' : 'not set (optional, but recommended)' });
    } catch (e) {
      return res.status(200).json({ function: 'ok', database: 'ERROR: cannot reach the database' });
    }
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!URL || !TOKEN) return res.status(500).json({ error: 'setup' });

  let body = req.body || {};
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const code = String(body.code || '').toUpperCase();
  const device = String(body.device || '');
  const name = String(body.name || '').trim().replace(/\s+/g, ' ');

  if (!/^[A-Z0-9]{4,12}$/.test(code) || !/^[a-f0-9]{16,64}$/.test(device) || name.length < 1 || name.length > 20) {
    return res.status(400).json({ error: 'bad' });
  }

  try {
    const r = await fetch(URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(['EVAL', SCRIPT, '1', `md:code:${code}`, device, name, String(MAX_DEVICES), String(KEEP_SECONDS)]),
    });
    const out = await r.json();
    if (!r.ok || !Array.isArray(out.result)) throw new Error(out.error || 'redis');
    const [status, storedName, slot] = out.result;

    if (status === 0) return res.status(409).json({ error: 'full' });
    if (status === 2) return res.status(409).json({ error: 'name', taken: storedName });

    // The questions come from this secret seed, so nobody can see them
    // without taking one of the 3 places.
    const seed = crypto.createHmac('sha256', SECRET).update(code).digest('hex').slice(0, 24);
    return res.status(200).json({ name: storedName, slot, seed });
  } catch (e) {
    return res.status(502).json({ error: 'server' });
  }
};

'use strict';
const L = require('./_lib');

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') { res.statusCode = 405; return res.end(); }
  const id = String((req.query && req.query.id) || new URL(req.url, 'http://x').searchParams.get('id') || '');
  if (!/^[a-f0-9]{18}$/.test(id)) { res.statusCode = 404; return res.end(); }
  try {
    const raw = await L.redis(['GET', 'fr:img:' + id]);
    if (!raw) { res.statusCode = 404; return res.end(); }
    const rec = JSON.parse(raw);
    if (!L.IMG_TYPES[rec.t]) { res.statusCode = 404; return res.end(); }
    const buf = Buffer.from(rec.d, 'base64');
    res.statusCode = 200;
    res.setHeader('Content-Type', rec.t);
    res.setHeader('Content-Length', String(buf.length));
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Security-Policy', "default-src 'none'");
    return res.end(buf);
  } catch (e) {
    res.statusCode = 404; return res.end();
  }
};

'use strict';
const L = require('./_lib');

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') return L.send(res, 405, { ok: false });
  try {
    const raw = await L.redis(['GET', 'fr:site']);
    let rec = { rev: 0, data: null };
    if (raw) { try { rec = JSON.parse(raw); } catch (e) {} }
    return L.send(res, 200, { ok: true, rev: rec.rev || 0, data: rec.data || null }, {
      'Cache-Control': 'public, s-maxage=15, stale-while-revalidate=120'
    });
  } catch (e) {
    // Redis belum siap: situs tetap tampil dengan isi bawaan.
    return L.send(res, 200, { ok: true, rev: 0, data: null }, { 'Cache-Control': 'public, s-maxage=10' });
  }
};

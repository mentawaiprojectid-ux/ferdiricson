'use strict';
const crypto = require('crypto');
const L = require('./_lib');

const SITE_KEY = 'fr:site';
const PREV_KEY = 'fr:site:prev';
const MAX_IMG = 640 * 1024;

async function loadSite() {
  const raw = await L.redis(['GET', SITE_KEY]);
  if (!raw) return { rev: 0, at: null, data: null };
  try { return JSON.parse(raw); } catch (e) { return { rev: 0, at: null, data: null }; }
}
async function putSite(prevRaw, data, rev) {
  if (prevRaw) await L.redis(['SET', PREV_KEY, prevRaw]);
  const rec = { rev, at: new Date().toISOString(), data };
  await L.redis(['SET', SITE_KEY, JSON.stringify(rec)]);
  return rec;
}

async function login(req, res, body) {
  if (!process.env.ADMIN_USER || !process.env.ADMIN_PASS_HASH) {
    return L.send(res, 503, { ok: false, error: 'Variabel ADMIN_USER / ADMIN_PASS_HASH belum diisi di Vercel.' });
  }
  L.secret();
  const key = 'fr:rl:' + L.clientIp(req);
  const n = await L.redis(['INCR', key]);
  if (n === 1) await L.redis(['EXPIRE', key, '900']);
  if (n > 5) return L.send(res, 429, { ok: false, error: 'Terlalu banyak percobaan. Coba lagi 15 menit lagi.' });
  const u = String(body.u || ''), p = String(body.p || '');
  let ok = false;
  if (u.length < 200 && p.length < 300) {
    const userOk = L.hashEq(u, process.env.ADMIN_USER);
    const passOk = L.verifyPass(p, process.env.ADMIN_PASS_HASH);
    ok = userOk && passOk;
  }
  if (!ok) { await L.sleep(700); return L.send(res, 401, { ok: false, error: 'Username atau sandi salah.' }); }
  await L.redis(['DEL', key]);
  const token = L.sign({ u: process.env.ADMIN_USER, exp: Date.now() + 8 * 3600 * 1000 });
  return L.send(res, 200, { ok: true }, { 'Set-Cookie': L.sessionCookie(req, token, 8 * 3600) });
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return L.send(res, 405, { ok: false, error: 'Metode tidak diizinkan' });
  if (!L.sameOrigin(req)) return L.send(res, 403, { ok: false, error: 'Permintaan ditolak' });
  let body;
  try { body = await L.readBody(req, 1200000); }
  catch (e) { return L.send(res, e.code === 'TOO_BIG' ? 413 : 400, { ok: false, error: e.code === 'TOO_BIG' ? 'Data terlalu besar' : 'Data tidak valid' }); }
  const a = body && body.action;
  try {
    if (a === 'login') return await login(req, res, body);
    const sess = L.getSession(req);
    if (a === 'session') return L.send(res, 200, sess ? { ok: true, user: sess.u } : { ok: false });
    if (!sess) return L.send(res, 401, { ok: false, error: 'Belum login' });

    if (a === 'logout') return L.send(res, 200, { ok: true }, { 'Set-Cookie': L.sessionCookie(req, '', 0) });

    if (a === 'load') {
      const cur = await loadSite();
      return L.send(res, 200, { ok: true, rev: cur.rev, at: cur.at, data: cur.data });
    }
    if (a === 'save') {
      const data = L.cleanSite(body.data);
      const raw = await L.redis(['GET', SITE_KEY]);
      let cur = { rev: 0 };
      if (raw) { try { cur = JSON.parse(raw); } catch (e) {} }
      if (Number(body.rev) !== cur.rev) return L.send(res, 409, { ok: false, error: 'Data di server sudah berubah. Muat ulang dulu.', rev: cur.rev });
      const rec = await putSite(raw, data, cur.rev + 1);
      return L.send(res, 200, { ok: true, rev: rec.rev, at: rec.at });
    }
    if (a === 'reset') {
      const raw = await L.redis(['GET', SITE_KEY]);
      let cur = { rev: 0 };
      if (raw) { try { cur = JSON.parse(raw); } catch (e) {} }
      if (Number(body.rev) !== cur.rev) return L.send(res, 409, { ok: false, error: 'Data di server sudah berubah. Muat ulang dulu.', rev: cur.rev });
      const rec = await putSite(raw, null, cur.rev + 1);
      return L.send(res, 200, { ok: true, rev: rec.rev, at: rec.at });
    }
    if (a === 'restore') {
      const prevRaw = await L.redis(['GET', PREV_KEY]);
      if (!prevRaw) return L.send(res, 404, { ok: false, error: 'Belum ada versi sebelumnya.' });
      let prev; try { prev = JSON.parse(prevRaw); } catch (e) { return L.send(res, 500, { ok: false, error: 'Cadangan rusak.' }); }
      const raw = await L.redis(['GET', SITE_KEY]);
      let cur = { rev: 0 };
      if (raw) { try { cur = JSON.parse(raw); } catch (e) {} }
      const rec = await putSite(raw, prev.data, cur.rev + 1);
      return L.send(res, 200, { ok: true, rev: rec.rev, at: rec.at, data: rec.data });
    }
    if (a === 'upload') {
      const type = String(body.type || '');
      if (!L.IMG_TYPES[type]) return L.send(res, 400, { ok: false, error: 'Format gambar harus JPG, PNG, atau WebP.' });
      const b64 = String(body.b64 || '');
      if (b64.length > 900000 || !/^[A-Za-z0-9+/]+=*$/.test(b64)) return L.send(res, 400, { ok: false, error: 'Gambar terlalu besar atau rusak.' });
      const buf = Buffer.from(b64, 'base64');
      if (buf.length > MAX_IMG) return L.send(res, 413, { ok: false, error: 'Gambar maksimal 600 KB (otomatis dikecilkan di panel).' });
      if (L.sniff(buf) !== type) return L.send(res, 400, { ok: false, error: 'Isi file tidak cocok dengan formatnya.' });
      const id = crypto.randomBytes(9).toString('hex');
      await L.redis(['SET', 'fr:img:' + id, JSON.stringify({ t: type, d: b64 })]);
      return L.send(res, 200, { ok: true, url: '/api/img?id=' + id });
    }
    return L.send(res, 400, { ok: false, error: 'Aksi tidak dikenal' });
  } catch (e) {
    if (e.code === 'BAD') return L.send(res, 400, { ok: false, error: e.message });
    if (e.code === 'NO_REDIS') return L.send(res, 503, { ok: false, error: 'Upstash Redis belum dihubungkan di Vercel (Storage).' });
    if (e.code === 'NO_CONFIG') return L.send(res, 503, { ok: false, error: 'SESSION_SECRET belum diisi (minimal 32 karakter).' });
    console.error('admin error:', e && e.message);
    return L.send(res, 500, { ok: false, error: 'Terjadi kesalahan di server.' });
  }
};

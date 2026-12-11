'use strict';
const crypto = require('crypto');

/* ---------- Upstash Redis (REST) ---------- */
function cfg() {
  return {
    url: process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '',
    token: process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || ''
  };
}
async function redis(cmd) {
  const c = cfg();
  if (!c.url || !c.token) { const e = new Error('Redis belum dihubungkan'); e.code = 'NO_REDIS'; throw e; }
  const ctl = new AbortController();
  const to = setTimeout(() => ctl.abort(), 8000);
  try {
    const r = await fetch(c.url, {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + c.token, 'Content-Type': 'application/json' },
      body: JSON.stringify(cmd),
      signal: ctl.signal
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || j.error) throw new Error(j.error || 'Redis error ' + r.status);
    return j.result;
  } finally { clearTimeout(to); }
}

/* ---------- http helpers ---------- */
function send(res, status, obj, headers) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (headers) Object.keys(headers).forEach((k) => res.setHeader(k, headers[k]));
  res.end(JSON.stringify(obj));
}
async function readBody(req, limit) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}');
  if (Buffer.isBuffer(req.body)) return JSON.parse(req.body.toString('utf8') || '{}');
  const chunks = []; let n = 0;
  for await (const ch of req) {
    n += ch.length;
    if (n > limit) { const e = new Error('Body terlalu besar'); e.code = 'TOO_BIG'; throw e; }
    chunks.push(ch);
  }
  const s = Buffer.concat(chunks).toString('utf8');
  return s ? JSON.parse(s) : {};
}
function cookies(req) {
  const out = {};
  String(req.headers.cookie || '').split(';').forEach((p) => {
    const i = p.indexOf('=');
    if (i > 0) out[p.slice(0, i).trim()] = decodeURIComponent(p.slice(i + 1).trim());
  });
  return out;
}
function clientIp(req) {
  const x = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return (x || (req.socket && req.socket.remoteAddress) || 'unknown').replace(/[^0-9a-fA-F:.]/g, '').slice(0, 45) || 'unknown';
}
function sameOrigin(req) {
  if (req.headers['x-requested-with'] !== 'fr') return false;
  const o = req.headers.origin;
  if (!o) return true;
  try { return new URL(o).host === req.headers.host; } catch (e) { return false; }
}
const isLocal = (req) => /^(localhost|127\.0\.0\.1)(:|$)/.test(String(req.headers.host || ''));

/* ---------- auth ---------- */
function secret() {
  const s = process.env.SESSION_SECRET || '';
  if (s.length < 32) { const e = new Error('SESSION_SECRET kurang dari 32 karakter'); e.code = 'NO_CONFIG'; throw e; }
  return s;
}
const b64u = (b) => Buffer.from(b).toString('base64url');
function sign(payload) {
  const body = b64u(JSON.stringify(payload));
  const mac = crypto.createHmac('sha256', secret()).update(body).digest('base64url');
  return body + '.' + mac;
}
function verifyToken(tok) {
  if (!tok || typeof tok !== 'string' || tok.length > 600) return null;
  const i = tok.indexOf('.'); if (i < 1) return null;
  const body = tok.slice(0, i), mac = tok.slice(i + 1);
  const good = crypto.createHmac('sha256', secret()).update(body).digest('base64url');
  const a = Buffer.from(mac), b = Buffer.from(good);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (!p || typeof p.exp !== 'number' || p.exp < Date.now()) return null;
    return p;
  } catch (e) { return null; }
}
function getSession(req) {
  try { return verifyToken(cookies(req).fr_sess); } catch (e) { return null; }
}
function sessionCookie(req, token, maxAge) {
  return 'fr_sess=' + token + '; HttpOnly; SameSite=Strict; Path=/api; Max-Age=' + maxAge + (isLocal(req) ? '' : '; Secure');
}
function hashEq(a, b) {
  const x = crypto.createHash('sha256').update(String(a)).digest();
  const y = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
}
function verifyPass(pass, stored) {
  const p = String(stored || '').split('$');
  if (p.length !== 3 || p[0] !== 'scrypt') return false;
  const salt = Buffer.from(p[1], 'hex'), want = Buffer.from(p[2], 'hex');
  if (!salt.length || !want.length) return false;
  const got = crypto.scryptSync(String(pass), salt, want.length);
  return crypto.timingSafeEqual(got, want);
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- validasi data situs ---------- */
const TOP = ['name', 'photo', 'hidden', 'contact', 'ig', 'products', 'cases', 'links', 'teaching', 't'];
const BAD_URL = /^\s*(javascript|data|vbscript|file|blob):/i;
function bad(msg) { const e = new Error(msg); e.code = 'BAD'; return e; }
function walk(v, depth) {
  if (depth > 9) throw bad('Data terlalu bersarang');
  if (v === null) return null;
  const t = typeof v;
  if (t === 'string') {
    if (v.length > 4000) throw bad('Ada teks lebih dari 4000 karakter');
    if (BAD_URL.test(v)) throw bad('Tautan tidak diizinkan: ' + v.slice(0, 20));
    return v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
  }
  if (t === 'number') { if (!isFinite(v)) throw bad('Angka tidak valid'); return v; }
  if (t === 'boolean') return v;
  if (Array.isArray(v)) {
    if (v.length > 200) throw bad('Terlalu banyak item (maks 200)');
    return v.map((x) => walk(x, depth + 1));
  }
  if (t === 'object') {
    const keys = Object.keys(v);
    if (keys.length > 200) throw bad('Terlalu banyak kolom');
    const o = {};
    for (const k of keys) {
      if (!/^[A-Za-z0-9_-]{1,40}$/.test(k) || k === '__proto__' || k === 'constructor' || k === 'prototype') throw bad('Nama kolom tidak valid');
      o[k] = walk(v[k], depth + 1);
    }
    return o;
  }
  throw bad('Tipe data tidak didukung');
}
function cleanSite(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw bad('Format data salah');
  const out = {};
  TOP.forEach((k) => { if (k in data) out[k] = walk(data[k], 0); });
  if (JSON.stringify(out).length > 300000) throw bad('Data terlalu besar (maks 300 KB)');
  return out;
}

/* ---------- gambar ---------- */
const IMG_TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
function sniff(buf) {
  if (buf.length > 12 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
  if (buf.length > 12 && buf.slice(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png';
  if (buf.length > 12 && buf.slice(0, 4).toString() === 'RIFF' && buf.slice(8, 12).toString() === 'WEBP') return 'image/webp';
  return null;
}

module.exports = { redis, send, readBody, cookies, clientIp, sameOrigin, isLocal, sign, getSession, sessionCookie, hashEq, verifyPass, sleep, cleanSite, IMG_TYPES, sniff, secret };

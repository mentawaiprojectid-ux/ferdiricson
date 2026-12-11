#!/usr/bin/env node
// Membuat ADMIN_PASS_HASH dan SESSION_SECRET baru untuk Vercel.
// Pakai:  node buat-sandi.js "sandi-baru-minimal-14-karakter"
const crypto = require('crypto');
const pass = process.argv[2];
if (!pass || pass.length < 14) {
  console.log('Pakai: node buat-sandi.js "sandi-baru-minimal-14-karakter"');
  process.exit(1);
}
const salt = crypto.randomBytes(16);
const hash = crypto.scryptSync(pass, salt, 64);
console.log('ADMIN_PASS_HASH=scrypt$' + salt.toString('hex') + '$' + hash.toString('hex'));
console.log('SESSION_SECRET=' + crypto.randomBytes(32).toString('hex'));
console.log('\nIsi kedua variabel itu di Vercel (Settings > Environment Variables), lalu Redeploy.');
console.log('Mengganti SESSION_SECRET otomatis mengeluarkan semua sesi login lama.');

'use strict';
/* Opsional: profil Instagram langsung (Instagram API with Instagram Login).
   Butuh akun Instagram Professional (Business/Creator) dan token di env IG_ACCESS_TOKEN.
   Tanpa token, kartu profil memakai data yang diisi di panel admin. */
const L = require('./_lib');

async function getJSON(url) {
  const ctl = new AbortController();
  const to = setTimeout(() => ctl.abort(), 6000);
  try {
    const r = await fetch(url, { signal: ctl.signal });
    if (!r.ok) throw new Error('IG ' + r.status);
    return await r.json();
  } finally { clearTimeout(to); }
}

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') return L.send(res, 405, { ok: false });
  const token = process.env.IG_ACCESS_TOKEN;
  const cache = { 'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=3600' };
  if (!token) return L.send(res, 200, { ok: false }, cache);
  try {
    const t = encodeURIComponent(token);
    const base = 'https://graph.instagram.com/';
    const p = await getJSON(base + 'me?fields=username,name,biography,profile_picture_url,followers_count,follows_count,media_count,website&access_token=' + t);
    const m = await getJSON(base + 'me/media?fields=id,media_type,media_url,thumbnail_url,permalink&limit=9&access_token=' + t);
    const media = (m.data || []).map((x) => ({
      image: x.media_type === 'VIDEO' ? x.thumbnail_url : x.media_url,
      permalink: x.permalink
    })).filter((x) => /^https:\/\//.test(x.image || '') && /^https:\/\//.test(x.permalink || ''));
    return L.send(res, 200, {
      ok: true,
      profile: {
        username: p.username, name: p.name, biography: p.biography,
        avatar: /^https:\/\//.test(p.profile_picture_url || '') ? p.profile_picture_url : '',
        followers: p.followers_count, following: p.follows_count, posts: p.media_count,
        website: p.website || ''
      },
      media
    }, cache);
  } catch (e) {
    return L.send(res, 200, { ok: false }, { 'Cache-Control': 'public, s-maxage=60' });
  }
};

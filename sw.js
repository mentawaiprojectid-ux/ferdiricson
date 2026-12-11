const CACHE = 'ferdi-portfolio-v2';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'common.js', 'content.js', 'theme-init.js', 'manifest.webmanifest', 'offline.html',
  'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'foto-ferdi.jpg'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;              // Instagram dan situs luar tidak di-cache
  const p = url.pathname;
  if (/^\/(kelola-|admin\.(js|css))/.test(p)) return;          // halaman admin selalu dari jaringan
  if (p.startsWith('/api/')) {
    if (p === '/api/site') {                                    // isi terbaru dulu, cadangan bila offline
      e.respondWith(
        fetch(req).then((r) => { if (r && r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return r; })
          .catch(() => caches.match(req))
      );
    } else if (p === '/api/img') {                              // gambar unggahan tidak berubah
      e.respondWith(
        caches.match(req).then((hit) => hit || fetch(req).then((r) => { if (r && r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return r; }))
      );
    }
    return;
  }
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put('index.html', copy)); return r; })
        .catch(() => caches.match('index.html').then((r) => r || caches.match('offline.html')))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((r) => {
        if (r && r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return r;
      }).catch(() => hit);
      return hit || net;
    })
  );
});

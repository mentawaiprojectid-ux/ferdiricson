(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  var ic = function (n, c) { return '<svg class="ic' + (c ? ' ' + c : '') + '" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var SITE = window.SITE;
  var BASE = JSON.parse(JSON.stringify(SITE));
  try {
    var ov = JSON.parse(store.get('fr_override') || 'null');
    if (ov && ov.teaching) SITE.teaching = Object.assign({}, SITE.teaching, ov.teaching);
  } catch (e) {}

  var lang = store.get('fr_lang') || ((navigator.language || 'en').toLowerCase().indexOf('id') === 0 ? 'id' : 'en');
  if (!SITE.t[lang]) lang = 'en';
  var state = { phil: 0, pillar: 0, topic: 0 };
  var T = SITE.t[lang];
  var LINKS = function () {
    return { guru: SITE.links.guru, catalog: SITE.links.catalog, mentawai: SITE.mentawai.url };
  };
  var mailto = function () { return 'mailto:' + SITE.contact.email; };
  var waUrl = function (text) { return 'https://wa.me/' + SITE.contact.whatsapp + (text ? '?text=' + encodeURIComponent(text) : ''); };

  /* ---------- section templates ---------- */
  function secHead(e, title, sub) {
    return '<p class="eyebrow">' + esc(e) + '</p><h2 class="h2">' + esc(title) + '</h2>' + (sub ? '<p class="sub">' + esc(sub) + '</p>' : '');
  }
  function home() {
    var h = T.hero;
    var img = SITE.photo ? '<img src="' + esc(SITE.photo) + '" alt="' + esc(SITE.name) + '" data-photo>' : '';
    return '<section id="home" class="hero wrap rv"><div class="hero-grid"><div>' +
      '<p class="eyebrow">' + esc(T.role) + '</p>' +
      '<h1 class="display">' + esc(h.hi) + ' <span class="grad">Ferdi Ricson.</span></h1>' +
      '<p class="lead">' + esc(h.p1) + '</p><p class="muted">' + esc(h.p2) + '</p><p>' + esc(h.p3) + '</p>' +
      '<div class="motto">' + h.motto.map(function (m, i) { return '<button type="button" data-go="what" data-pillar="' + i + '">' + esc(m) + '</button>'; }).join('') + '</div>' +
      '<div class="cta"><a class="btn btn-primary" href="#projects" data-go="projects">' + esc(h.cta[0]) + '</a>' +
      '<a class="btn btn-ghost" href="#about" data-go="about">' + esc(h.cta[1]) + '</a>' +
      '<a class="btn btn-ghost" href="#connect" data-go="connect">' + esc(h.cta[2]) + '</a></div>' +
      '<p class="tagline">' + esc(T.tag) + '</p></div>' +
      '<div class="avatar-wrap"><div class="avatar"><span class="mg">F<i>R</i></span>' + img + '</div></div></div></section>';
  }
  function about() {
    var a = T.about;
    return '<section id="about" class="sec wrap rv">' + secHead(a.eyebrow, a.title) +
      '<div class="prose" style="margin-top:18px">' + a.paras.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div></section>';
  }
  function philo() {
    var p = T.philo, i = state.phil, s = p.steps;
    return '<section id="philosophy" class="sec wrap rv">' + secHead(p.eyebrow, p.title, p.lead) +
      '<p class="muted" style="margin-top:8px;max-width:64ch">' + esc(p.lead2) + '</p>' +
      '<div class="stepper card" ><div class="steps" role="tablist" aria-label="Tahu, Bisa, Buat">' +
      s.map(function (x, n) { return '<button type="button" role="tab" id="ph-' + n + '" data-ph="' + n + '" aria-selected="' + (n === i) + '" aria-controls="ph-panel" tabindex="' + (n === i ? 0 : -1) + '">' + esc(x.k) + '<small>0' + (n + 1) + '</small></button>'; }).join('') +
      '</div><div class="bar" aria-hidden="true"><i style="width:' + ((i + 1) / 3 * 100) + '%"></i></div>' +
      '<div id="ph-panel" role="tabpanel" aria-labelledby="ph-' + i + '"><h3 class="panel-t">' + esc(s[i].k.toUpperCase()) + '</h3><p>' + esc(s[i].d) + '</p></div></div>' +
      '<h3 class="sub-h">' + esc(T.ui.values) + '</h3><div class="grid g3">' +
      p.values.map(function (v, n) { return '<div class="card val"><span class="n">0' + (n + 1) + '</span><h3>' + esc(v.t) + '</h3><p>' + esc(v.d) + '</p></div>'; }).join('') +
      '</div></section>';
  }
  function what() {
    var w = T.what, i = state.pillar, p = w.pillars[i];
    return '<section id="what" class="sec wrap rv">' + secHead(w.eyebrow, w.title, w.sub) +
      '<div class="pillar-tabs" role="tablist" aria-label="Educator, Thinker, Builder">' +
      w.pillars.map(function (x, n) { return '<button type="button" class="chip" role="tab" id="pl-' + n + '" data-pl="' + n + '" aria-selected="' + (n === i) + '" aria-controls="pl-panel" tabindex="' + (n === i ? 0 : -1) + '">0' + (n + 1) + ' · ' + esc(x.k) + '</button>'; }).join('') +
      '</div><div class="card pillar-panel" id="pl-panel" role="tabpanel" aria-labelledby="pl-' + i + '"><h3>' + esc(p.k) + '</h3><p class="tg">' + esc(p.tag) + '</p><p>' + esc(p.d) + '</p>' +
      '<ul class="ticks">' + p.items.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div></section>';
  }
  function phone() {
    var h = SITE.mentawai.handle;
    return '<div class="phone-col" id="ig-col"><div class="phone" id="ig-phone"><div class="screen" id="ig-screen">' +
      '<div class="ig-fallback"><span class="mg">M<i>P</i></span><b>@' + esc(h) + '</b><p>' + esc(T.ui.igNote) + '</p></div>' +
      '<div class="ig-frame" id="ig-frame"></div>' +
      '<a class="ig-open" href="' + esc(SITE.mentawai.url) + '" target="_blank" rel="noopener noreferrer">' + ic('ig') + esc(T.ui.igOpen) + '</a>' +
      '</div></div><p class="phone-cap" id="ig-cap">' + esc(T.ui.igLive) + '</p>' +
      '<div class="phone-actions"><button type="button" class="btn btn-ghost" id="ig-reload">' + esc(T.ui.igReload) + '</button></div></div>';
  }
  function projects() {
    var p = T.projects, m = p.mentawai, z = p.zto;
    return '<section id="projects" class="sec wrap rv">' + secHead(p.eyebrow, p.title, p.sub) +
      '<div class="proj"><div><span class="tag">' + esc(m.tags) + '</span><h3 class="big-t">' + esc(m.name) + '</h3>' +
      '<p class="lead">' + esc(m.d1) + '</p><p class="muted" style="margin-top:10px">' + esc(m.d2) + '</p>' +
      '<h4 class="sub-h" style="margin-top:22px">' + esc(T.ui.keyInit) + '</h4><div class="items">' +
      m.items.map(function (x) { return '<div class="item"><b>' + esc(x.t) + '</b><span>' + esc(x.d) + '</span></div>'; }).join('') +
      '</div><p class="focus"><b>' + esc(T.ui.focus) + ':</b> ' + esc(m.focus) + '</p></div>' + phone() + '</div>' +
      '<div class="card zto"><div class="zto-grid"><div><span class="tag">' + esc(z.tags) + '</span><h3 class="big-t">' + esc(z.name) + '</h3>' +
      '<p>' + esc(z.d1) + '</p><p style="margin-top:10px">' + esc(z.d2) + '</p><span class="tagline-pill">' + esc(z.tagline) + '</span></div>' +
      '<div><p class="eyebrow">' + esc(T.ui.direction) + '</p><ul class="ticks">' + z.dir.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul>' +
      '<p class="eyebrow" style="margin-top:18px">' + esc(T.ui.brandPhil) + '</p><p><b>' + esc(z.philo) + '</b></p></div></div></div></section>';
  }
  function products() {
    var p = T.products, L = LINKS();
    return '<section id="products" class="sec wrap rv">' + secHead(p.eyebrow, p.title, p.sub) +
      '<div class="grid g3" style="margin-top:22px">' + p.items.map(function (x, n) {
        return '<article class="card prod"><span class="tag">0' + (n + 1) + ' · ' + esc(x.tags) + '</span><h3>' + esc(x.n) + '</h3><p>' + esc(x.d) + '</p>' +
          '<a class="btn btn-ghost" href="' + esc(L[x.link]) + '" target="_blank" rel="noopener noreferrer">' + esc(x.label) + ic('out') + '</a></article>';
      }).join('') + '</div></section>';
  }
  function works() {
    var w = T.works;
    return '<section id="works" class="sec wrap rv">' + secHead(w.eyebrow, w.title, w.sub) +
      '<h3 class="sub-h">' + esc(T.ui.approach) + '</h3><div class="flow">' +
      w.steps.map(function (s) { return '<div class="st"><b>' + esc(s.k) + '</b><span>' + esc(s.d) + '</span></div>'; }).join('') +
      '</div><h3 class="sub-h">' + esc(w.casesTitle) + '</h3><div class="grid g3">' +
      w.cases.map(function (c, n) { return '<button type="button" class="card case" data-case="' + n + '"><span class="tag">' + esc(c.tag) + '</span><h3>' + esc(c.n) + '</h3><p class="muted">' + esc(c.goal) + '</p><span class="more">' + esc(T.ui.details) + ic('out') + '</span></button>'; }).join('') +
      '</div></section>';
  }
  function ideas() {
    var d = T.ideas, i = state.topic, t = d.topics[i];
    return '<section id="ideas" class="sec wrap rv">' + secHead(d.eyebrow, d.title, d.sub) +
      '<h3 class="sub-h">' + esc(d.topicsTitle) + '</h3><div class="chips" role="tablist" aria-label="' + esc(d.topicsTitle) + '">' +
      d.topics.map(function (x, n) { return '<button type="button" class="chip" role="tab" id="tp-' + n + '" data-tp="' + n + '" aria-selected="' + (n === i) + '" aria-controls="tp-panel" tabindex="' + (n === i ? 0 : -1) + '">' + esc(x.k) + '</button>'; }).join('') +
      '</div><div class="card topic-panel" id="tp-panel" role="tabpanel" aria-labelledby="tp-' + i + '"><p class="lbl">' + esc(T.ui.promptLabel) + '</p><p class="q">' + esc(t.q) + '</p></div>' +
      '<p class="sub" style="margin-top:22px">' + esc(d.goal) + '</p>' +
      '<div class="cta"><a class="btn btn-primary" href="' + esc(SITE.contact.instagram) + '" target="_blank" rel="noopener noreferrer">' + ic('ig') + esc(T.ui.readIdeas) + '</a></div></section>';
  }
  function journey() {
    var j = T.journey;
    return '<section id="journey" class="sec wrap rv">' + secHead(j.eyebrow, j.title, j.sub) +
      '<ol class="tl">' + j.items.map(function (x) { return '<li><b>' + esc(x.k) + '</b><span>' + esc(x.d) + '</span></li>'; }).join('') + '</ol></section>';
  }
  function teaching() {
    var te = SITE.teaching;
    if (!te || !te.show) return '';
    var g = function (f) { return (te[f] && (te[f][lang] || te[f].id || te[f].en)) || ''; };
    var facts = [['teachPlace', 'place'], ['teachSubject', 'subject'], ['teachLevel', 'level'], ['teachSince', 'since']]
      .filter(function (p) { return g(p[1]); })
      .map(function (p) { return '<div class="card fact"><small>' + esc(T.ui[p[0]]) + '</small><b>' + esc(g(p[1])) + '</b></div>'; }).join('');
    var d = g('desc');
    return '<section id="teaching" class="sec wrap rv">' + secHead(T.teaching.eyebrow, T.teaching.title) +
      (d ? '<p class="sub" style="margin-top:6px">' + esc(d) + '</p>' : '') + (facts ? '<div class="facts">' + facts + '</div>' : '') + '</section>';
  }
  function connect() {
    var c = T.connect, k = SITE.contact;
    var items = [
      ['wa', 'WhatsApp', k.whatsappDisplay, waUrl('')],
      ['mail', 'Email', k.email, mailto()],
      ['in', 'LinkedIn', k.linkedinHandle, k.linkedin],
      ['ig', 'Instagram', k.instagramHandle, k.instagram]
    ];
    return '<section id="connect" class="sec wrap rv">' + secHead(c.eyebrow, c.title) +
      '<div class="prose" style="margin-top:14px">' + c.paras.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
      '<div class="contact-grid">' + items.map(function (x) {
        var ext = x[3].indexOf('http') === 0;
        return '<a class="card clink" href="' + esc(x[3]) + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '><span class="ico">' + ic(x[0]) + '</span><span><small>' + x[1] + '</small><b>' + esc(x[2]) + '</b></span></a>';
      }).join('') + '</div>' +
      '<form class="card msg" id="wa-form" novalidate><label>' + esc(T.ui.formName) + '<input name="n" autocomplete="name" maxlength="60"></label>' +
      '<label>' + esc(T.ui.formMsg) + '<textarea name="m" maxlength="600"></textarea></label>' +
      '<p class="err" id="wa-err" role="alert"></p>' +
      '<button class="btn btn-primary" type="submit">' + ic('wa') + esc(T.ui.formSend) + '</button><p class="note">' + esc(T.ui.formNote) + '</p></form></section>';
  }
  function footer() {
    $('#footer').innerHTML = '<b>FERDI RICSON</b><span>' + esc(T.role) + '</span><span>' + esc(T.tag) + '</span><span>© 2026 Ferdi Ricson. ' + esc(T.footer.rights) + '</span><span>' + esc(T.footer.end) + '</span>';
  }

  /* ---------- render ---------- */
  function chrome() {
    document.documentElement.lang = lang;
    document.title = lang === 'id' ? 'Ferdi Ricson — Pendidik, Pemikir, Builder' : 'Ferdi Ricson — Educator, Thinker, Builder';
    $$('[data-nav]').forEach(function (n) { n.textContent = T.nav[n.getAttribute('data-nav')]; });
    $$('#langseg button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    $('#skip').textContent = T.ui.skip;
    $('#themebtn').setAttribute('aria-label', T.ui.theme);
    $('#installbtn').setAttribute('aria-label', T.ui.install);
    $('#langseg').setAttribute('aria-label', T.ui.lang);
    $$('.sheet-x').forEach(function (b) { b.setAttribute('aria-label', T.ui.close); });
    themeIcon();
  }
  function themeIcon() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    $('#themebtn').innerHTML = ic(dark ? 'sun' : 'moon');
  }
  function render() {
    T = SITE.t[lang];
    var oldFrame = $('#ig-frame iframe');
    $('#main').innerHTML = [home(), about(), philo(), what(), projects(), products(), works(), ideas(), journey(), teaching(), connect()].join('');
    footer(); chrome();
    var img = $('[data-photo]');
    if (img) img.addEventListener('error', function () { img.remove(); });
    initIG(oldFrame);
    observe();
  }
  function rerender(id, fn) {
    var el = $('#' + id); if (!el) return;
    var tmp = document.createElement('div'); tmp.innerHTML = fn();
    var n = tmp.firstElementChild; n.classList.add('in'); el.replaceWith(n);
  }

  /* ---------- reveal + scroll-spy ---------- */
  var revealIO, spyIO;
  function observe() {
    var els = $$('.rv');
    if (!('IntersectionObserver' in window) || reduce) { els.forEach(function (e) { e.classList.add('in'); }); }
    else {
      if (revealIO) revealIO.disconnect();
      revealIO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); } }); }, { threshold: .08 });
      els.forEach(function (e) { revealIO.observe(e); });
    }
    var map = { home: 'home', about: 'about', philosophy: 'about', what: 'about', projects: 'work', products: 'work', works: 'work', ideas: 'ideas', journey: 'ideas', teaching: 'ideas', connect: 'connect' };
    if ('IntersectionObserver' in window) {
      if (spyIO) spyIO.disconnect();
      spyIO = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          var tab = map[e.target.id]; if (!tab) return;
          $$('#tabbar a').forEach(function (a) { if (a.getAttribute('data-tab') === tab) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) spyIO.observe(s); });
    }
  }

  /* ---------- Instagram phone ---------- */
  var igObs;
  function initIG(oldFrame) {
    var holder = $('#ig-frame'); if (!holder) return;
    if (oldFrame) { holder.appendChild(oldFrame); return; }
    var load = function () {
      if (!navigator.onLine) { $('#ig-cap').textContent = T.ui.igOffline; return; }
      var f = document.createElement('iframe');
      f.src = 'https://www.instagram.com/' + SITE.mentawai.handle + '/embed';
      f.title = 'Instagram @' + SITE.mentawai.handle;
      f.loading = 'lazy';
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      holder.replaceChildren(f);
      $('#ig-cap').textContent = T.ui.igLive;
    };
    holder._load = load;
    if ('IntersectionObserver' in window) {
      if (igObs) igObs.disconnect();
      igObs = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { load(); igObs.disconnect(); } }, { rootMargin: '200px' });
      igObs.observe($('#ig-phone'));
    } else load();
  }
  window.addEventListener('online', function () { var h = $('#ig-frame'); if (h && !h.querySelector('iframe') && h._load) h._load(); });

  /* ---------- sheet ---------- */
  var lastFocus = null;
  function openSheet(html) {
    lastFocus = document.activeElement;
    $('#sheet-body').innerHTML = html;
    var s = $('#sheet'); s.hidden = false; document.body.style.overflow = 'hidden';
    var p = $('.sheet-panel', s); p.focus();
  }
  function closeSheet() {
    var s = $('#sheet'); if (s.hidden) return;
    s.hidden = true; document.body.style.overflow = '';
    if (location.hash === '#admin') history.replaceState(null, '', location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function caseHtml(n) {
    var c = T.works.cases[n], L = LINKS();
    return '<span class="tag">' + esc(c.tag) + '</span><h2 id="sheet-title">' + esc(c.n) + '</h2><dl>' +
      '<div><dt>' + esc(T.ui.goal) + '</dt><dd>' + esc(c.goal) + '</dd></div>' +
      '<div><dt>' + esc(T.ui.built) + '</dt><dd>' + esc(c.built) + '</dd></div>' +
      '<div><dt>' + esc(T.ui.role) + '</dt><dd>' + esc(c.role) + '</dd></div></dl>' +
      '<a class="btn btn-primary" href="' + esc(L[c.link]) + '" target="_blank" rel="noopener noreferrer">' + esc(c.label) + ic('out') + '</a>';
  }

  /* ---------- admin ---------- */
  function sha(s) {
    if (!(window.crypto && crypto.subtle)) return Promise.resolve('plain:' + s);
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode('fr|' + s)).then(function (b) {
      return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    });
  }
  function openAdmin() {
    var has = !!store.get('fr_pin');
    openSheet('<h2 id="sheet-title">Admin</h2><p class="note" style="margin:6px 0 14px">' +
      (has ? 'Masukkan PIN untuk membuka editor.' : 'Buat PIN (minimal 4 angka). PIN ini hanya mengunci editor di browser ini.') + '</p>' +
      '<form id="pin-form" class="adm-grid" novalidate><label>PIN<input name="p" type="password" inputmode="numeric" autocomplete="off" maxlength="12"></label>' +
      '<p class="err" id="pin-err" role="alert"></p><button class="btn btn-primary" type="submit">' + (has ? 'Buka' : 'Simpan PIN') + '</button></form>');
    var f = $('#pin-form'); f.p.focus();
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = f.p.value.trim();
      if (!/^\d{4,12}$/.test(v)) { $('#pin-err').textContent = 'PIN harus 4-12 angka.'; return; }
      sha(v).then(function (h) {
        if (!has) { store.set('fr_pin', h); adminEditor(); }
        else if (store.get('fr_pin') === h) adminEditor();
        else $('#pin-err').textContent = 'PIN salah.';
      });
    });
  }
  var FIELDS = [['place', 'Lokasi / Where'], ['subject', 'Mata pelajaran / Subject'], ['level', 'Jenjang / Level'], ['since', 'Sejak / Since'], ['desc', 'Deskripsi / Description']];
  function adminEditor() {
    var te = SITE.teaching;
    var rows = FIELDS.map(function (f) {
      var long = f[0] === 'desc';
      var inp = function (l) { return long ? '<textarea name="' + f[0] + '_' + l + '" maxlength="500">' + esc((te[f[0]] || {})[l] || '') + '</textarea>' : '<input name="' + f[0] + '_' + l + '" maxlength="120" value="' + esc((te[f[0]] || {})[l] || '') + '">'; };
      return '<div><b>' + esc(f[1]) + '</b><div class="adm-row"><label>ID' + inp('id') + '</label><label>EN' + inp('en') + '</label></div></div>';
    }).join('');
    $('#sheet-body').innerHTML = '<h2 id="sheet-title">Admin · Mengajar</h2>' +
      '<p class="note" style="margin:6px 0 14px">Perubahan terlihat di browser ini saja. Agar semua orang melihatnya, klik “Unduh content.js”, ganti file lama di proyek, lalu deploy ulang ke Vercel.</p>' +
      '<form id="adm-form" class="adm-grid" novalidate><label class="check"><input type="checkbox" name="show"' + (te.show ? ' checked' : '') + '> Tampilkan bagian Mengajar</label>' + rows +
      '<p class="note" id="adm-msg" role="status"></p>' +
      '<button class="btn btn-primary" type="submit">Simpan &amp; pratinjau</button>' +
      '<button class="btn btn-ghost" type="button" id="adm-dl">Unduh content.js</button>' +
      '<button class="btn btn-ghost" type="button" id="adm-reset">Hapus pratinjau lokal</button></form>';
    var f = $('#adm-form');
    function collect() {
      var o = { show: f.show.checked };
      FIELDS.forEach(function (x) { o[x[0]] = { id: f[x[0] + '_id'].value.trim(), en: f[x[0] + '_en'].value.trim() }; });
      return o;
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var o = collect(); SITE.teaching = o; store.set('fr_override', JSON.stringify({ teaching: o }));
      render();
      $('#adm-msg').textContent = 'Tersimpan di browser ini. Unduh content.js agar permanen untuk semua pengunjung.';
    });
    $('#adm-dl').addEventListener('click', function () {
      var out = JSON.parse(JSON.stringify(BASE)); out.teaching = collect();
      var blob = new Blob(['/* Isi website Ferdi Ricson. Diekspor dari panel admin. */\nwindow.SITE = ' + JSON.stringify(out, null, 2) + ';\n'], { type: 'text/javascript' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'content.js'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    });
    $('#adm-reset').addEventListener('click', function () {
      store.del('fr_override'); SITE.teaching = JSON.parse(JSON.stringify(BASE.teaching)); render(); adminEditor();
      $('#adm-msg').textContent = 'Pratinjau lokal dihapus.';
    });
  }
  function checkHash() { if (location.hash === '#admin') openAdmin(); }

  /* ---------- events ---------- */
  function go(id) {
    var el = document.getElementById(id); if (!el) return;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', '#' + id);
  }
  function moveTab(t, key) {
    var list = $$('[role="tab"]', t.closest('[role="tablist"]'));
    var i = list.indexOf(t), n = key === 'ArrowRight' ? (i + 1) % list.length : key === 'ArrowLeft' ? (i - 1 + list.length) % list.length : key === 'Home' ? 0 : list.length - 1;
    list[n].click();
  }
  document.addEventListener('click', function (e) {
    var t = e.target;
    var el;
    if ((el = t.closest('[data-lang]'))) { lang = el.getAttribute('data-lang'); store.set('fr_lang', lang); render(); return; }
    if (t.closest('#themebtn')) {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next); store.set('fr_theme', next);
      var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', next === 'dark' ? '#0B0B0C' : '#FAFAF9');
      themeIcon(); return;
    }
    if (t.closest('#installbtn')) { if (window._dp) { window._dp.prompt(); window._dp = null; $('#installbtn').hidden = true; } return; }
    if ((el = t.closest('[data-go]'))) {
      e.preventDefault();
      var pl = el.getAttribute('data-pillar');
      if (pl !== null) { state.pillar = +pl; rerender('what', what); }
      go(el.getAttribute('data-go')); return;
    }
    if ((el = t.closest('[data-ph]'))) { state.phil = +el.getAttribute('data-ph'); rerender('philosophy', philo); var b = $('#ph-' + state.phil); if (b) b.focus(); return; }
    if ((el = t.closest('[data-pl]'))) { state.pillar = +el.getAttribute('data-pl'); rerender('what', what); var b2 = $('#pl-' + state.pillar); if (b2) b2.focus(); return; }
    if ((el = t.closest('[data-tp]'))) { state.topic = +el.getAttribute('data-tp'); rerender('ideas', ideas); var b3 = $('#tp-' + state.topic); if (b3) b3.focus(); return; }
    if ((el = t.closest('[data-case]'))) { openSheet(caseHtml(+el.getAttribute('data-case'))); return; }
    if (t.closest('[data-sheet-close]')) { closeSheet(); return; }
    if (t.closest('#ig-reload')) {
      var h = $('#ig-frame'); if (h) { h.replaceChildren(); if (h._load) h._load(); else initIG(); } return;
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSheet();
    var tab = e.target.closest && e.target.closest('[role="tab"]');
    if (tab && ['ArrowRight', 'ArrowLeft', 'Home', 'End'].indexOf(e.key) > -1) { e.preventDefault(); moveTab(tab, e.key); }
    if (e.key === 'Tab' && !$('#sheet').hidden) {
      var f = $$('a[href],button,input,textarea,[tabindex="0"]', $('.sheet-panel')).filter(function (x) { return !x.disabled && x.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === $('.sheet-panel'))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'wa-form') return;
    e.preventDefault();
    var f = e.target, n = f.n.value.trim(), m = f.m.value.trim();
    if (!n || !m) { $('#wa-err').textContent = T.ui.formErr; return; }
    $('#wa-err').textContent = '';
    window.open(waUrl(T.ui.waGreeting + ' ' + n + '. ' + m), '_blank', 'noopener');
  });
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); window._dp = e; $('#installbtn').hidden = false; });
  window.addEventListener('hashchange', checkHash);

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }

  render();
  checkHash();
})();

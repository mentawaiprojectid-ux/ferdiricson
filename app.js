(function () {
  'use strict';
  var C = window.FRC;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = C.esc, safeUrl = C.safeUrl, safeImg = C.safeImg;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var ic = function (n) { return '<svg class="ic" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var DEFAULT = window.SITE;
  var SITE = C.clone(DEFAULT);
  var CACHE = 'fr_site_v2';
  var lastSig = 'null';
  try {
    var cached = JSON.parse(store.get(CACHE) || 'null');
    if (cached && cached.data) { SITE = C.merge(DEFAULT, cached.data); lastSig = JSON.stringify(cached.data); }
  } catch (e) {}

  var lang = store.get('fr_lang') || ((navigator.language || 'en').toLowerCase().indexOf('id') === 0 ? 'id' : 'en');
  if (!SITE.t[lang]) lang = 'en';
  var T = SITE.t[lang];
  var state = { phil: 0, pillar: 0, topic: 0 };
  var IGLIVE = null;

  var L = function (v) {
    if (v == null) return '';
    if (typeof v === 'string') return v;
    return v[lang] || v.id || v.en || '';
  };
  var on = function (id) { return !(SITE.hidden && SITE.hidden[id]); };
  var waUrl = function (text) { return 'https://wa.me/' + SITE.contact.whatsapp + (text ? '?text=' + encodeURIComponent(text) : ''); };
  var linkBtn = function (url, label, cls) {
    var u = safeUrl(url);
    if (!u) return '';
    var ext = /^https?:/i.test(u);
    return '<a class="btn ' + (cls || 'btn-ghost') + '" href="' + esc(u) + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + esc(label) + (ext ? ic('out') : '') + '</a>';
  };

  /* ---------- section templates ---------- */
  function secHead(e, title, sub) {
    return '<p class="eyebrow">' + esc(e) + '</p><h2 class="h2">' + esc(title) + '</h2>' + (sub ? '<p class="sub">' + esc(sub) + '</p>' : '');
  }
  function home() {
    var h = T.hero, ph = safeImg(SITE.photo);
    var img = ph ? '<img src="' + esc(ph) + '" alt="' + esc(SITE.name) + '" width="720" height="720" decoding="async" fetchpriority="high" data-photo>' : '';
    return '<section id="home" class="hero wrap rv"><div class="hero-grid"><div>' +
      '<p class="eyebrow">' + esc(T.role) + '</p>' +
      '<h1 class="display">' + esc(h.hi) + ' <span class="grad">' + esc(SITE.name) + '.</span></h1>' +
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
      '<div class="stepper card"><div class="steps" role="tablist" aria-label="Tahu, Bisa, Buat">' +
      s.map(function (x, n) { return '<button type="button" role="tab" id="ph-' + n + '" data-ph="' + n + '" aria-selected="' + (n === i) + '" aria-controls="ph-panel" tabindex="' + (n === i ? 0 : -1) + '">' + esc(x.k) + '<small>0' + (n + 1) + '</small></button>'; }).join('') +
      '</div><div class="bar" aria-hidden="true"><i style="width:' + ((i + 1) / s.length * 100) + '%"></i></div>' +
      '<div id="ph-panel" role="tabpanel" aria-labelledby="ph-' + i + '"><h3 class="panel-t">' + esc(s[i].k.toUpperCase()) + '</h3><p>' + esc(s[i].d) + '</p></div></div>' +
      '<h3 class="sub-h">' + esc(T.ui.values) + '</h3><div class="grid g3">' +
      p.values.map(function (v, n) { return '<div class="card val"><span class="n">0' + (n + 1) + '</span><h3>' + esc(v.t) + '</h3><p>' + esc(v.d) + '</p></div>'; }).join('') +
      '</div></section>';
  }
  function what() {
    var w = T.what, i = Math.min(state.pillar, w.pillars.length - 1), p = w.pillars[i];
    return '<section id="what" class="sec wrap rv">' + secHead(w.eyebrow, w.title, w.sub) +
      '<div class="pillar-tabs" role="tablist" aria-label="Educator, Thinker, Builder">' +
      w.pillars.map(function (x, n) { return '<button type="button" class="chip" role="tab" id="pl-' + n + '" data-pl="' + n + '" aria-selected="' + (n === i) + '" aria-controls="pl-panel" tabindex="' + (n === i ? 0 : -1) + '">0' + (n + 1) + ' · ' + esc(x.k) + '</button>'; }).join('') +
      '</div><div class="card pillar-panel" id="pl-panel" role="tabpanel" aria-labelledby="pl-' + i + '"><h3>' + esc(p.k) + '</h3><p class="tg">' + esc(p.tag) + '</p><p>' + esc(p.d) + '</p>' +
      '<ul class="ticks">' + p.items.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div></section>';
  }

  /* ----- kartu profil Instagram ----- */
  function igData() {
    var g = SITE.ig, d = {
      handle: String(g.handle || '').replace(/^@/, ''),
      url: safeUrl(g.url) || ('https://www.instagram.com/' + String(g.handle || '').replace(/^@/, '') + '/'),
      name: g.name || g.handle, avatar: safeImg(g.avatar), category: L(g.category), bio: L(g.bio),
      website: safeUrl(g.website), live: false,
      stats: { posts: g.stats && g.stats.posts, followers: g.stats && g.stats.followers, following: g.stats && g.stats.following },
      gallery: (g.gallery || []).map(function (x) { return { image: safeImg(x.image), url: safeUrl(x.url) }; }).filter(function (x) { return x.image; })
    };
    if (g.useLive && IGLIVE && IGLIVE.ok && IGLIVE.profile) {
      var p = IGLIVE.profile, nf = new Intl.NumberFormat(lang === 'id' ? 'id-ID' : 'en-US', { notation: 'compact', maximumFractionDigits: 1 });
      var fmt = function (n) { return typeof n === 'number' ? nf.format(n) : ''; };
      d.live = true;
      if (safeImg(p.avatar)) d.avatar = safeImg(p.avatar);
      if (p.name) d.name = p.name;
      if (p.biography) d.bio = p.biography;
      if (safeUrl(p.website)) d.website = safeUrl(p.website);
      d.stats = { posts: fmt(p.posts), followers: fmt(p.followers), following: fmt(p.following) };
      var media = (IGLIVE.media || []).map(function (x) { return { image: safeImg(x.image), url: safeUrl(x.permalink) }; }).filter(function (x) { return x.image; });
      if (media.length) d.gallery = media;
    }
    return d;
  }
  function igCard() {
    var d = igData(), g = SITE.ig;
    var stat = [['posts', T.ui.statPosts], ['followers', T.ui.statFollowers], ['following', T.ui.statFollowing]]
      .filter(function (s) { return d.stats[s[0]] !== undefined && d.stats[s[0]] !== null && String(d.stats[s[0]]).trim() !== ''; })
      .map(function (s) { return '<div><b>' + esc(d.stats[s[0]]) + '</b><span>' + esc(s[1]) + '</span></div>'; }).join('');
    var av = '<span class="ig-av"><span class="ig-avi">' + (d.avatar ? '<img src="' + esc(d.avatar) + '" alt="" loading="lazy" data-hide-on-error>' : '') + '<em>' + esc(C.initials(d.name)) + '</em></span></span>';
    var head = stat ? '<div class="ig-stats">' + stat + '</div>' : '<div class="ig-id"><b>' + esc(d.name) + '</b><span>' + esc(d.category) + '</span></div>';
    var info = (stat ? '<b>' + esc(d.name) + '</b>' + (d.category ? '<span class="ig-cat">' + esc(d.category) + '</span>' : '') : '') +
      (d.bio ? '<p>' + esc(d.bio) + '</p>' : '') +
      (d.website ? '<a class="ig-site" href="' + esc(d.website) + '" target="_blank" rel="noopener noreferrer">' + esc(d.website.replace(/^https?:\/\//i, '').replace(/\/$/, '')) + '</a>' : '');
    var hl = (g.highlights || []).filter(function (h) { return L(h.label); }).map(function (h) {
      var im = safeImg(h.image);
      return '<a class="ig-hli" href="' + esc(d.url) + '" target="_blank" rel="noopener noreferrer"><span class="ig-hlc">' + (im ? '<img src="' + esc(im) + '" alt="" loading="lazy" data-hide-on-error>' : '') + '<em>' + esc(L(h.label).charAt(0).toUpperCase()) + '</em></span><span class="ig-hll">' + esc(L(h.label)) + '</span></a>';
    }).join('');
    var grid = d.gallery.length
      ? '<div class="ig-grid">' + d.gallery.slice(0, 9).map(function (x) {
        return '<a href="' + esc(x.url || d.url) + '" target="_blank" rel="noopener noreferrer"><img src="' + esc(x.image) + '" alt="" loading="lazy" data-hide-on-error></a>';
      }).join('') + '</div>'
      : '<div class="ig-empty">' + ic('ig') + '<p>' + esc(T.ui.igNoPosts) + '</p></div>';
    return '<div class="phone-col" id="ig-col"><div class="phone"><div class="screen igs" tabindex="0" role="region" aria-label="Instagram @' + esc(d.handle) + '">' +
      '<div class="ig-bar"><span class="ig-handle">' + esc(d.handle) + '</span><span class="ig-dots" aria-hidden="true">•••</span></div>' +
      '<div class="ig-head">' + av + head + '</div>' +
      '<div class="ig-info">' + info + '</div>' +
      '<div class="ig-cta"><a class="ig-btn" href="' + esc(d.url) + '" target="_blank" rel="noopener noreferrer">' + esc(T.ui.igOpen) + '</a></div>' +
      (hl ? '<div class="ig-hl" aria-label="' + esc(T.ui.igHighlights) + '">' + hl + '</div>' : '') +
      '<div class="ig-tab" aria-hidden="true">' + ic('gridtab') + '</div>' + grid +
      '</div></div>' + (d.live ? '<p class="phone-cap"><span class="live-dot" aria-hidden="true"></span>' + esc(T.ui.igLive) + '</p>' : '') + '</div>';
  }
  function projects() {
    var p = T.projects, m = p.mentawai, z = p.zto, showIG = on('ig'), showZ = on('zto');
    return '<section id="projects" class="sec wrap rv">' + secHead(p.eyebrow, p.title, p.sub) +
      '<div class="proj' + (showIG ? '' : ' solo') + '"><div><span class="tag">' + esc(m.tags) + '</span><h3 class="big-t">' + esc(m.name) + '</h3>' +
      '<p class="lead">' + esc(m.d1) + '</p><p class="muted" style="margin-top:10px">' + esc(m.d2) + '</p>' +
      '<h4 class="sub-h" style="margin-top:22px">' + esc(T.ui.keyInit) + '</h4><div class="items">' +
      m.items.map(function (x) { return '<div class="item"><b>' + esc(x.t) + '</b><span>' + esc(x.d) + '</span></div>'; }).join('') +
      '</div><p class="focus"><b>' + esc(T.ui.focus) + ':</b> ' + esc(m.focus) + '</p></div>' + (showIG ? igCard() : '') + '</div>' +
      (showZ ? '<div class="card zto"><div class="zto-grid"><div><span class="tag">' + esc(z.tags) + '</span><h3 class="big-t">' + esc(z.name) + '</h3>' +
        '<p>' + esc(z.d1) + '</p><p style="margin-top:10px">' + esc(z.d2) + '</p><span class="tagline-pill">' + esc(z.tagline) + '</span></div>' +
        '<div><p class="eyebrow">' + esc(T.ui.direction) + '</p><ul class="ticks">' + z.dir.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul>' +
        '<p class="eyebrow" style="margin-top:18px">' + esc(T.ui.brandPhil) + '</p><p><b>' + esc(z.philo) + '</b></p></div></div></div>' : '') +
      '</section>';
  }
  function thumb(src) {
    var im = safeImg(src);
    return im ? '<img class="thumb" src="' + esc(im) + '" alt="" loading="lazy" data-hide-on-error>' : '';
  }
  function products() {
    var p = T.products, list = SITE.products || [];
    if (!list.length) return '';
    return '<section id="products" class="sec wrap rv">' + secHead(p.eyebrow, p.title, p.sub) +
      '<div class="grid g3" style="margin-top:22px">' + list.map(function (x, n) {
        return '<article class="card prod">' + thumb(x.image) + '<span class="tag">0' + (n + 1) + ' · ' + esc(L(x.tags)) + '</span><h3>' + esc(x.name) + '</h3><p>' + esc(L(x.desc)) + '</p>' +
          linkBtn(x.url, L(x.label) || T.ui.openLink) + '</article>';
      }).join('') + '</div></section>';
  }
  function works() {
    var w = T.works, cases = SITE.cases || [];
    return '<section id="works" class="sec wrap rv">' + secHead(w.eyebrow, w.title, w.sub) +
      '<h3 class="sub-h">' + esc(T.ui.approach) + '</h3><div class="flow">' +
      w.steps.map(function (s) { return '<div class="st"><b>' + esc(s.k) + '</b><span>' + esc(s.d) + '</span></div>'; }).join('') + '</div>' +
      (cases.length ? '<h3 class="sub-h">' + esc(w.casesTitle) + '</h3><div class="grid g3">' +
        cases.map(function (c, n) { return '<button type="button" class="card case" data-case="' + n + '">' + thumb(c.image) + '<span class="tag">' + esc(L(c.tag)) + '</span><h3>' + esc(c.name) + '</h3><p class="muted">' + esc(L(c.goal)) + '</p><span class="more">' + esc(T.ui.details) + ic('out') + '</span></button>'; }).join('') + '</div>' : '') +
      '</section>';
  }
  function linksSec() {
    var l = T.links, list = (SITE.links || []).filter(function (x) { return L(x.title); });
    if (!list.length) return '';
    return '<section id="links" class="sec wrap rv">' + secHead(l.eyebrow, l.title, l.sub) +
      '<div class="grid g2" style="margin-top:22px">' + list.map(function (x) {
        var u = safeUrl(x.url), ext = /^https?:/i.test(u);
        var inner = thumb(x.image) + '<span class="lk-t"><b>' + esc(L(x.title)) + '</b>' + (L(x.desc) ? '<span>' + esc(L(x.desc)) + '</span>' : '') + '</span><span class="lk-go">' + ic('out') + '</span>';
        return u ? '<a class="card lk" href="' + esc(u) + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + inner + '</a>' : '<div class="card lk">' + inner + '</div>';
      }).join('') + '</div></section>';
  }
  function ideas() {
    var d = T.ideas, i = Math.min(state.topic, d.topics.length - 1), t = d.topics[i];
    return '<section id="ideas" class="sec wrap rv">' + secHead(d.eyebrow, d.title, d.sub) +
      '<h3 class="sub-h">' + esc(d.topicsTitle) + '</h3><div class="chips" role="tablist" aria-label="' + esc(d.topicsTitle) + '">' +
      d.topics.map(function (x, n) { return '<button type="button" class="chip" role="tab" id="tp-' + n + '" data-tp="' + n + '" aria-selected="' + (n === i) + '" aria-controls="tp-panel" tabindex="' + (n === i ? 0 : -1) + '">' + esc(x.k) + '</button>'; }).join('') +
      '</div><div class="card topic-panel" id="tp-panel" role="tabpanel" aria-labelledby="tp-' + i + '"><p class="lbl">' + esc(T.ui.promptLabel) + '</p><p class="q">' + esc(t.q) + '</p></div>' +
      '<p class="sub" style="margin-top:22px">' + esc(d.goal) + '</p>' +
      '<div class="cta"><a class="btn btn-primary" href="' + esc(safeUrl(SITE.contact.instagram)) + '" target="_blank" rel="noopener noreferrer">' + ic('ig') + esc(T.ui.readIdeas) + '</a></div></section>';
  }
  function journey() {
    var j = T.journey;
    return '<section id="journey" class="sec wrap rv">' + secHead(j.eyebrow, j.title, j.sub) +
      '<ol class="tl">' + j.items.map(function (x) { return '<li><b>' + esc(x.k) + '</b><span>' + esc(x.d) + '</span></li>'; }).join('') + '</ol></section>';
  }
  function teaching() {
    var te = SITE.teaching || {};
    var facts = [['teachPlace', 'place'], ['teachSubject', 'subject'], ['teachLevel', 'level'], ['teachSince', 'since']]
      .filter(function (p) { return L(te[p[1]]); })
      .map(function (p) { return '<div class="card fact"><small>' + esc(T.ui[p[0]]) + '</small><b>' + esc(L(te[p[1]])) + '</b></div>'; }).join('');
    var d = L(te.desc);
    if (!facts && !d) return '';
    return '<section id="teaching" class="sec wrap rv">' + secHead(T.teaching.eyebrow, T.teaching.title) +
      (d ? '<p class="sub" style="margin-top:6px">' + esc(d) + '</p>' : '') + (facts ? '<div class="facts">' + facts + '</div>' : '') + '</section>';
  }
  function connect() {
    var c = T.connect, k = SITE.contact;
    var items = [
      ['wa', 'WhatsApp', k.whatsappDisplay, k.whatsapp ? waUrl('') : ''],
      ['mail', 'Email', k.email, k.email ? 'mailto:' + k.email : ''],
      ['in', 'LinkedIn', k.linkedinHandle, safeUrl(k.linkedin)],
      ['ig', 'Instagram', k.instagramHandle, safeUrl(k.instagram)]
    ].filter(function (x) { return x[2] && x[3]; });
    return '<section id="connect" class="sec wrap rv">' + secHead(c.eyebrow, c.title) +
      '<div class="prose" style="margin-top:14px">' + c.paras.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
      '<div class="contact-grid">' + items.map(function (x) {
        var ext = x[3].indexOf('http') === 0;
        return '<a class="card clink" href="' + esc(x[3]) + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '><span class="ico">' + ic(x[0]) + '</span><span><small>' + x[1] + '</small><b>' + esc(x[2]) + '</b></span></a>';
      }).join('') + '</div>' +
      (SITE.contact.whatsapp ? '<form class="card msg" id="wa-form" novalidate><label>' + esc(T.ui.formName) + '<input name="n" autocomplete="name" maxlength="60"></label>' +
        '<label>' + esc(T.ui.formMsg) + '<textarea name="m" maxlength="600"></textarea></label>' +
        '<p class="err" id="wa-err" role="alert"></p>' +
        '<button class="btn btn-primary" type="submit">' + ic('wa') + esc(T.ui.formSend) + '</button><p class="note">' + esc(T.ui.formNote) + '</p></form>' : '') + '</section>';
  }
  function footer() {
    $('#footer').innerHTML = '<b>' + esc(SITE.name.toUpperCase()) + '</b><span>' + esc(T.role) + '</span><span>' + esc(T.tag) + '</span><span>© 2026 ' + esc(SITE.name) + '. ' + esc(T.footer.rights) + '</span><span>' + esc(T.footer.end) + '</span>';
  }

  /* ---------- render ---------- */
  var SECTIONS = [['home', home], ['about', about], ['philosophy', philo], ['what', what], ['projects', projects], ['products', products],
    ['works', works], ['links', linksSec], ['ideas', ideas], ['journey', journey], ['teaching', teaching], ['connect', connect]];
  var TABS = { home: ['home'], about: ['about', 'philosophy', 'what'], work: ['projects', 'products', 'works', 'links'], ideas: ['ideas', 'journey', 'teaching'], connect: ['connect'] };
  var secFn = {}; SECTIONS.forEach(function (s) { secFn[s[0]] = s[1]; });
  var visible = {};

  function chrome() {
    document.documentElement.lang = lang;
    document.title = SITE.name + (lang === 'id' ? ' — Pendidik, Pemikir, Builder' : ' — Educator, Thinker, Builder');
    $$('[data-nav]').forEach(function (n) { n.textContent = T.nav[n.getAttribute('data-nav')]; });
    $$('#langseg button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    $('#skip').textContent = T.ui.skip;
    $('#themebtn').setAttribute('aria-label', T.ui.theme);
    $('#installbtn').setAttribute('aria-label', T.ui.install);
    $('#langseg').setAttribute('aria-label', T.ui.lang);
    $$('.sheet-x').forEach(function (b) { b.setAttribute('aria-label', T.ui.close); });
    $$('#tabbar a').forEach(function (a) {
      var ids = TABS[a.getAttribute('data-tab')] || [], first = ids.filter(function (id) { return visible[id]; })[0];
      a.hidden = !first;
      if (first) { a.setAttribute('href', '#' + first); a.setAttribute('data-go', first); }
    });
    themeIcon();
  }
  function themeIcon() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    $('#themebtn').innerHTML = ic(dark ? 'sun' : 'moon');
  }
  function sectionHtml(id) {
    if (id !== 'home' && !on(id)) return '';
    return secFn[id]();
  }
  function render() {
    T = SITE.t[lang];
    var html = '';
    visible = {};
    SECTIONS.forEach(function (s) { var h = sectionHtml(s[0]); if (h) { visible[s[0]] = true; html += h; } });
    $('#main').innerHTML = html;
    footer(); chrome(); bindImgFallback(); observe();
  }
  function rerender(id, fn) {
    var el = $('#' + id); if (!el) return;
    var tmp = document.createElement('div'); tmp.innerHTML = fn();
    var n = tmp.firstElementChild; if (!n) return; n.classList.add('in'); el.replaceWith(n); bindImgFallback();
  }
  function bindImgFallback() {
    $$('img[data-hide-on-error],img[data-photo]').forEach(function (im) {
      if (im._b) return; im._b = 1;
      im.addEventListener('error', function () { im.remove(); });
    });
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
    if ('IntersectionObserver' in window) {
      if (spyIO) spyIO.disconnect();
      var map = {}; Object.keys(TABS).forEach(function (t) { TABS[t].forEach(function (id) { map[id] = t; }); });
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

  /* ---------- sheet ---------- */
  var lastFocus = null;
  function openSheet(html) {
    lastFocus = document.activeElement;
    $('#sheet-body').innerHTML = html;
    var s = $('#sheet'); s.hidden = false; document.body.style.overflow = 'hidden';
    $('.sheet-panel', s).focus();
  }
  function closeSheet() {
    var s = $('#sheet'); if (s.hidden) return;
    s.hidden = true; document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function caseHtml(n) {
    var c = (SITE.cases || [])[n]; if (!c) return '';
    return '<span class="tag">' + esc(L(c.tag)) + '</span><h2 id="sheet-title">' + esc(c.name) + '</h2>' + thumb(c.image) + '<dl>' +
      '<div><dt>' + esc(T.ui.goal) + '</dt><dd>' + esc(L(c.goal)) + '</dd></div>' +
      '<div><dt>' + esc(T.ui.built) + '</dt><dd>' + esc(L(c.built)) + '</dd></div>' +
      '<div><dt>' + esc(T.ui.role) + '</dt><dd>' + esc(L(c.role)) + '</dd></div></dl>' +
      linkBtn(c.url, L(c.label) || T.ui.openLink, 'btn-primary');
  }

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
    var t = e.target, el;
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

  /* ---------- data dari server ---------- */
  var http = location.protocol === 'http:' || location.protocol === 'https:';
  function fetchJSON(url, ms) {
    var ctl = ('AbortController' in window) ? new AbortController() : null;
    var to = ctl && setTimeout(function () { ctl.abort(); }, ms);
    return fetch(url, { credentials: 'same-origin', signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (to) clearTimeout(to); return r.ok ? r.json() : null; })
      .catch(function () { return null; });
  }
  function loadRemote() {
    if (!http || !navigator.onLine) return;
    fetchJSON('/api/site', 5000).then(function (j) {
      if (!j || !j.ok) return;
      var sig = JSON.stringify(j.data || null);
      store.set(CACHE, JSON.stringify({ data: j.data, rev: j.rev }));
      if (sig !== lastSig) { lastSig = sig; SITE = j.data ? C.merge(DEFAULT, j.data) : C.clone(DEFAULT); if (!SITE.t[lang]) lang = 'en'; render(); }
      loadIG();
    });
  }
  function loadIG() {
    if (!SITE.ig || !SITE.ig.useLive || !on('ig') || !http || !navigator.onLine) return;
    fetchJSON('/api/ig', 6000).then(function (j) {
      if (!j || !j.ok) return;
      IGLIVE = j; rerender('projects', projects);
    });
  }

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }

  render();
  loadRemote();
  window.addEventListener('online', loadRemote);
})();

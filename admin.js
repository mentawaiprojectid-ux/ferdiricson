(function () {
  'use strict';
  var C = window.FRC, esc = C.esc;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var DEFAULT = window.SITE;
  var work = null, snap = '', rev = 0, tab = 'tampil', textSec = 'hero', textLang = 'id', opened = {};

  /* ---------- API ---------- */
  function api(body) {
    return fetch('/api/admin', {
      method: 'POST', credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'fr' },
      body: JSON.stringify(body)
    }).then(function (r) { return r.json().catch(function () { return { ok: false, error: 'Respons server tidak valid' }; }).then(function (j) { j._s = r.status; return j; }); })
      .catch(function () { return { ok: false, error: 'Tidak bisa terhubung ke server.', _s: 0 }; });
  }
  var toastT;
  function toast(msg, bad) {
    var t = $('#toast'); t.textContent = msg; t.className = 'toast' + (bad ? ' bad' : ''); t.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, bad ? 6000 : 2800);
  }

  /* ---------- path helpers ---------- */
  function get(o, p) { for (var i = 0; i < p.length; i++) { if (o == null) return undefined; o = o[p[i]]; } return o; }
  function set(o, p, v) { for (var i = 0; i < p.length - 1; i++) o = o[p[i]]; o[p[p.length - 1]] = v; }
  var enc = function (p) { return p.join('.'); };
  var dec = function (s) { return s.split('.').map(function (x) { return /^\d+$/.test(x) ? +x : x; }); };

  /* ---------- label & template ---------- */
  var LAB = {
    name: 'Nama', tags: 'Kategori / label', tag: 'Label', desc: 'Deskripsi', label: 'Teks tombol', url: 'Tautan (URL)', image: 'Gambar', title: 'Judul',
    goal: 'Tujuan', built: 'Bentuknya', role: 'Peran', handle: 'Username Instagram (tanpa @)', avatar: 'Foto profil', category: 'Kategori', bio: 'Bio',
    website: 'Situs web (opsional)', stats: 'Angka profil (opsional, kosongkan bila tidak mau tampil)', posts: 'Postingan', followers: 'Pengikut', following: 'Mengikuti',
    highlights: 'Sorotan (lingkaran di bawah tombol)', gallery: 'Foto postingan (grid)', useLive: 'Ambil data langsung dari Instagram (butuh IG_ACCESS_TOKEN di Vercel)',
    email: 'Email', whatsapp: 'WhatsApp (format 62812…, tanpa +)', whatsappDisplay: 'Tampilan nomor WhatsApp', linkedin: 'URL LinkedIn', linkedinHandle: 'Teks LinkedIn',
    instagram: 'URL Instagram pribadi', instagramHandle: 'Teks Instagram pribadi', place: 'Lokasi', subject: 'Mata pelajaran', level: 'Jenjang', since: 'Sejak',
    id: 'Indonesia', en: 'English', photo: 'Foto', eyebrow: 'Label kecil', sub: 'Subjudul', paras: 'Paragraf', items: 'Daftar', k: 'Judul', d: 'Isi', t: 'Judul', q: 'Pertanyaan',
    motto: 'Moto (3 tombol)', cta: 'Tombol', steps: 'Langkah', values: 'Nilai', pillars: 'Pilar', topics: 'Topik', hi: 'Sapaan', dir: 'Arah', philo: 'Filosofi',
    tagline: 'Tagline', d1: 'Paragraf 1', d2: 'Paragraf 2', p1: 'Paragraf 1', p2: 'Paragraf 2', p3: 'Paragraf 3', focus: 'Fokus', mentawai: 'Mentawai Project', zto: 'ZERO TO ONE',
    products: 'Daftar produk', cases: 'Daftar proyek', links: 'Daftar tautan', lead: 'Kalimat pembuka', lead2: 'Kalimat lanjutan', end: 'Penutup', rights: 'Hak cipta', casesTitle: 'Judul "Sekilas proyek"', topicsTitle: 'Judul topik', goalx: 'Tujuan'
  };
  var lab = function (k) { return LAB[k] || k; };
  var TPL = {
    products: { name: '', tags: { id: '', en: '' }, desc: { id: '', en: '' }, label: { id: 'Buka', en: 'Open' }, url: '', image: '' },
    cases: { name: '', tag: { id: '', en: '' }, goal: { id: '', en: '' }, built: { id: '', en: '' }, role: { id: '', en: '' }, label: { id: 'Buka', en: 'Open' }, url: '', image: '' },
    links: { title: { id: '', en: '' }, desc: { id: '', en: '' }, url: '', image: '' },
    gallery: { image: '', url: '' },
    highlights: { label: { id: '', en: '' }, image: '' }
  };
  function blank(v) {
    if (typeof v === 'string') return '';
    if (typeof v === 'boolean') return false;
    if (typeof v === 'number') return 0;
    if (Array.isArray(v)) return [];
    if (v && typeof v === 'object') { var o = {}; Object.keys(v).forEach(function (k) { o[k] = blank(v[k]); }); return o; }
    return '';
  }
  var IMGKEYS = { image: 1, avatar: 1, photo: 1 };
  var LONG = { bio: 1, desc: 1, built: 1, goal: 1, d: 1, d1: 1, d2: 1, p1: 1, p2: 1, p3: 1, q: 1, lead2: 1, sub: 1, philo: 1, focus: 1 };
  var isPair = function (v) { return v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).every(function (k) { return (k === 'id' || k === 'en') && typeof v[k] === 'string'; }) && Object.keys(v).length > 0; };

  /* ---------- builder pohon ---------- */
  function strInput(path, val, key, extra) {
    var long = LONG[key] || (typeof val === 'string' && (val.length > 80 || val.indexOf('\n') > -1));
    var a = 'data-p="' + enc(path) + '" ' + (extra || '');
    return long ? '<textarea ' + a + ' rows="' + Math.min(8, Math.max(3, Math.ceil(String(val).length / 70))) + '">' + esc(val) + '</textarea>'
      : '<input ' + a + ' value="' + esc(val) + '">';
  }
  function imgField(path, val, key) {
    var max = key === 'image' ? 1000 : 720;
    return '<div class="img"><div class="row">' + (C.safeImg(val) ? '<img src="' + esc(C.safeImg(val)) + '" alt="">' : '') +
      '<button type="button" class="btn sm" data-up="' + enc(path) + '" data-max="' + max + '">Unggah gambar</button>' +
      (val ? '<button type="button" class="btn sm" data-clear="' + enc(path) + '">Hapus</button>' : '') + '</div>' +
      '<label class="u"><span class="hint">atau tempel alamat gambar (https://…)</span><input data-p="' + enc(path) + '" value="' + esc(val) + '"></label></div>';
  }
  function itemTitle(v, i) {
    if (typeof v === 'string') return v || 'Item ' + (i + 1);
    var ks = ['name', 'title', 'label', 'k', 't', 'q', 'handle'];
    for (var n = 0; n < ks.length; n++) {
      var x = v[ks[n]];
      if (typeof x === 'string' && x) return x;
      if (x && typeof x === 'object' && (x.id || x.en)) return x.id || x.en;
    }
    return 'Item ' + (i + 1);
  }
  function build(path, key) {
    var v = get(work, path), p = enc(path);
    if (typeof v === 'boolean') return '<label class="tgl"><input type="checkbox" data-p="' + p + '"' + (v ? ' checked' : '') + '><span>' + esc(lab(key)) + '</span></label>';
    if (typeof v === 'number') return '<label class="fld"><span class="k">' + esc(lab(key)) + '</span><input type="number" data-p="' + p + '" value="' + v + '"></label>';
    if (typeof v === 'string') {
      if (IMGKEYS[key]) return '<div class="fld"><span class="k">' + esc(lab(key)) + '</span>' + imgField(path, v, key) + '</div>';
      return '<label class="fld"><span class="k">' + esc(lab(key)) + '</span>' + strInput(path, v, key) + '</label>';
    }
    if (isPair(v)) {
      return '<div class="fld"><span class="k">' + esc(lab(key)) + '</span><div class="pair">' +
        ['id', 'en'].map(function (l) { return '<label>' + (l === 'id' ? 'Indonesia' : 'English') + strInput(path.concat(l), v[l] || '', key) + '</label>'; }).join('') + '</div></div>';
    }
    if (Array.isArray(v)) {
      var strs = v.every(function (x) { return typeof x === 'string'; });
      var h = '<div class="sub"><span class="k">' + esc(lab(key)) + ' <span class="hint">(' + v.length + ')</span></span>';
      if (strs) {
        h += v.map(function (x, i) {
          return '<div class="strrow">' + strInput(path.concat(i), x, key) + '<button type="button" class="btn sm danger" data-del="' + enc(path.concat(i)) + '" aria-label="Hapus">×</button></div>';
        }).join('');
      } else {
        h += v.map(function (x, i) {
          var ip = path.concat(i);
          return '<details class="it" data-k="' + enc(ip) + '"' + (opened[enc(ip)] ? ' open' : '') + '><summary><span class="t">' + esc(itemTitle(x, i)) + '</span><span class="ctl">' +
            '<button type="button" class="btn sm" data-mv="' + enc(ip) + ':-1" aria-label="Naik">↑</button>' +
            '<button type="button" class="btn sm" data-mv="' + enc(ip) + ':1" aria-label="Turun">↓</button>' +
            '<button type="button" class="btn sm" data-dup="' + enc(ip) + '" aria-label="Gandakan">⧉</button>' +
            '<button type="button" class="btn sm danger" data-del="' + enc(ip) + '" aria-label="Hapus">×</button></span></summary><div class="body">' + obj(ip) + '</div></details>';
        }).join('');
      }
      h += '<div class="row2"><button type="button" class="btn" data-add="' + p + '">+ Tambah</button></div></div>';
      return h;
    }
    if (v && typeof v === 'object') return '<div class="sub"><span class="k">' + esc(lab(key)) + '</span>' + obj(path) + '</div>';
    return '';
  }
  function obj(path) {
    var v = get(work, path);
    return '<div class="obj">' + Object.keys(v).map(function (k) { return build(path.concat(k), k); }).join('') + '</div>';
  }

  /* ---------- tab ---------- */
  var SEC = [['about', 'Tentang Saya'], ['philosophy', 'Filosofi & Nilai'], ['what', 'Yang Saya Kerjakan'], ['projects', 'Proyek & Inisiatif'],
    ['ig', '— Kartu profil Instagram (di dalam Proyek)'], ['zto', '— Kartu ZERO TO ONE (di dalam Proyek)'], ['products', 'Produk yang Saya Bangun'],
    ['works', 'Karya Pilihan'], ['links', 'Produk & Tautan (bagian baru, isi di tab Tautan)'], ['ideas', 'Ide & Perspektif'], ['journey', 'Perjalanan & Pengalaman'],
    ['teaching', 'Mengajar'], ['connect', 'Kontak']];
  var TABS = [['tampil', 'Tampilan'], ['kontak', 'Kontak'], ['ig', 'Instagram'], ['produk', 'Produk'], ['karya', 'Karya'], ['tautan', 'Tautan'], ['mengajar', 'Mengajar'], ['teks', 'Teks'], ['cadangan', 'Cadangan']];
  var TSEC = [['hero', 'Beranda (hero)'], ['about', 'Tentang Saya'], ['philo', 'Filosofi & Nilai'], ['what', 'Yang Saya Kerjakan'], ['projects', 'Proyek & Inisiatif'],
    ['products', 'Judul Produk'], ['works', 'Karya Pilihan'], ['links', 'Judul Produk & Tautan'], ['ideas', 'Ide & Perspektif'], ['journey', 'Perjalanan'], ['teaching', 'Judul Mengajar'],
    ['connect', 'Kontak'], ['footer', 'Footer'], ['nav', 'Menu bawah'], ['ui', 'Label tombol & kecil'], ['general', 'Judul umum (peran & tagline)']];

  function view() {
    var v = $('#view'), h = '';
    if (tab === 'tampil') {
      h += '<div class="card"><h2 class="sec-t">Foto & nama</h2><div class="obj" style="margin-top:12px">' + build(['name'], 'name') + build(['photo'], 'photo') + '</div></div>';
      h += '<div class="card"><h2 class="sec-t">Bagian yang tampil</h2><p class="hint" style="margin:4px 0 8px">Matikan untuk menyembunyikan bagian dari situs. Datanya tidak hilang.</p>' +
        SEC.map(function (s) {
          return '<label class="tgl"><input type="checkbox" data-show="' + s[0] + '"' + (work.hidden && work.hidden[s[0]] ? '' : ' checked') + '><span>' + esc(s[1]) + '</span></label>';
        }).join('') + '</div>';
    } else if (tab === 'kontak') {
      h += '<div class="card"><h2 class="sec-t">Kontak</h2><p class="hint" style="margin:4px 0 12px">Kosongkan satu kolom untuk menyembunyikan kontak itu dari situs.</p>' + obj(['contact']) + '</div>';
    } else if (tab === 'ig') {
      h += '<div class="card"><h2 class="sec-t">Kartu profil Instagram Mentawai Project</h2><p class="hint" style="margin:4px 0 12px">Instagram tidak mengizinkan situs lain menampilkan profilnya secara langsung tanpa izin resmi. Kartu ini dibuat dari isian di bawah. Untuk data otomatis (pengikut dan postingan terbaru), isi IG_ACCESS_TOKEN di Vercel lalu centang opsi "Ambil data langsung".</p>' + obj(['ig']) + '</div>';
    } else if (tab === 'produk') {
      h += '<div class="card"><h2 class="sec-t">Produk yang saya bangun</h2><p class="hint" style="margin:4px 0 12px">Tambah, urutkan, atau hapus produk. Tiap produk bisa diberi gambar dan tautan.</p>' + build(['products'], 'products') + '</div>';
    } else if (tab === 'karya') {
      h += '<div class="card"><h2 class="sec-t">Sekilas proyek (Karya Pilihan)</h2>' + build(['cases'], 'cases') + '</div>';
    } else if (tab === 'tautan') {
      h += '<div class="card"><h2 class="sec-t">Produk & tautan (gaya link.id)</h2><p class="hint" style="margin:4px 0 12px">Tambahkan tautan ke produk, katalog, atau halaman lain. Bagian ini tampil otomatis begitu ada isinya.</p>' + build(['links'], 'links') + '</div>';
    } else if (tab === 'mengajar') {
      h += '<div class="card"><h2 class="sec-t">Mengajar</h2><p class="hint" style="margin:4px 0 12px">Isi lalu nyalakan bagian "Mengajar" di tab Tampilan.</p>' + obj(['teaching']) + '</div>';
    } else if (tab === 'teks') {
      h += '<div class="card"><h2 class="sec-t">Semua teks situs</h2><div class="pair" style="margin:12px 0"><label>Bagian<select id="tsec">' +
        TSEC.map(function (s) { return '<option value="' + s[0] + '"' + (s[0] === textSec ? ' selected' : '') + '>' + esc(s[1]) + '</option>'; }).join('') + '</select></label>' +
        '<label>Bahasa<select id="tlang"><option value="id"' + (textLang === 'id' ? ' selected' : '') + '>Indonesia</option><option value="en"' + (textLang === 'en' ? ' selected' : '') + '>English</option></select></label></div>';
      if (textSec === 'general') h += '<div class="obj">' + build(['t', textLang, 'role'], 'role') + build(['t', textLang, 'tag'], 'tag') + '</div>';
      else h += obj(['t', textLang, textSec]);
      h += '</div>';
    } else if (tab === 'cadangan') {
      h += '<div class="card"><h2 class="sec-t">Cadangan & pemulihan</h2><p class="hint" style="margin:4px 0 12px">Versi di server: <b>' + rev + '</b>. Setiap simpan menyimpan satu versi sebelumnya.</p><div class="row2">' +
        '<button type="button" class="btn" id="b-export">Unduh cadangan (JSON)</button>' +
        '<button type="button" class="btn" id="b-import">Impor cadangan</button>' +
        '<button type="button" class="btn" id="b-restore">Pulihkan versi sebelumnya</button>' +
        '<button type="button" class="btn danger" id="b-reset">Kembalikan ke isi bawaan</button></div>' +
        '<input type="file" id="impick" accept="application/json,.json" hidden></div>';
    }
    v.innerHTML = h;
  }
  function tabs() {
    $('#tabs').innerHTML = TABS.map(function (t) { return '<button type="button" class="tab" role="tab" data-tab="' + t[0] + '" aria-selected="' + (t[0] === tab) + '">' + t[1] + '</button>'; }).join('');
  }
  function dirty() { return JSON.stringify(work) !== snap; }
  function refreshBar() {
    var d = dirty();
    $('#save').disabled = !d;
    $('#meta').innerHTML = 'Versi ' + rev + (d ? '<span class="dirty" title="Ada perubahan belum disimpan"></span> belum disimpan' : ' · tersimpan');
  }
  function rerender() { var y = window.scrollY; view(); window.scrollTo(0, y); refreshBar(); }
  function setWork(data) {
    work = data ? C.merge(DEFAULT, data) : C.clone(DEFAULT);
    snap = JSON.stringify(work);
  }

  /* ---------- gambar ---------- */
  var pickPath = null, pickMax = 1000;
  function compress(file, max) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        URL.revokeObjectURL(url);
        var scale = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight)), w = Math.round(im.naturalWidth * scale), h = Math.round(im.naturalHeight * scale);
        var png = file.type === 'image/png', q = 0.86, tries = 0;
        (function pass() {
          var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
          var cx = cv.getContext('2d');
          if (!png) { cx.fillStyle = '#fff'; cx.fillRect(0, 0, w, h); }
          cx.drawImage(im, 0, 0, w, h);
          cv.toBlob(function (b) {
            if (!b) return reject(new Error('Gagal memproses gambar'));
            if (b.size > 520 * 1024 && tries < 6) {
              tries++;
              if (png && tries > 1) png = false;
              if (!png) q = Math.max(0.5, q - 0.1);
              w = Math.round(w * 0.85); h = Math.round(h * 0.85);
              return pass();
            }
            if (b.size > 600 * 1024) return reject(new Error('Gambar masih terlalu besar setelah dikecilkan'));
            resolve(b);
          }, png ? 'image/png' : 'image/jpeg', q);
        })();
      };
      im.onerror = function () { URL.revokeObjectURL(url); reject(new Error('File bukan gambar yang valid')); };
      im.src = url;
    });
  }
  function toB64(blob) {
    return new Promise(function (res, rej) {
      var fr = new FileReader();
      fr.onload = function () { res(String(fr.result).split(',')[1]); };
      fr.onerror = function () { rej(new Error('Gagal membaca gambar')); };
      fr.readAsDataURL(blob);
    });
  }
  function upload(file) {
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return toast('Pilih gambar JPG, PNG, atau WebP.', true);
    toast('Mengunggah…');
    compress(file, pickMax).then(function (blob) {
      return toB64(blob).then(function (b64) { return api({ action: 'upload', type: blob.type, b64: b64 }); });
    }).then(function (j) {
      if (j._s === 401) return needLogin('Sesi habis. Masuk lagi.');
      if (!j.ok) return toast(j.error || 'Unggah gagal', true);
      set(work, dec(pickPath), j.url); rerender(); toast('Gambar terunggah. Jangan lupa Simpan.');
    }).catch(function (e) { toast(e.message || 'Unggah gagal', true); });
  }

  /* ---------- aksi ---------- */
  function needLogin(msg) { $('#panel').hidden = true; $('#login').hidden = false; $('#login-err').textContent = msg || ''; }
  function afterSave(j) {
    if (j._s === 401) return needLogin('Sesi habis. Masuk lagi.');
    if (j._s === 409) { toast(j.error, true); return; }
    if (!j.ok) return toast(j.error || 'Gagal menyimpan', true);
    rev = j.rev; snap = JSON.stringify(work); refreshBar(); toast('Tersimpan. Perubahan tampil di situs dalam ±15 detik.');
  }
  function doSave() {
    $('#save').disabled = true;
    api({ action: 'save', data: work, rev: rev }).then(function (j) { afterSave(j); refreshBar(); });
  }
  function load(cb) {
    api({ action: 'load' }).then(function (j) {
      if (j._s === 401) return needLogin('');
      if (!j.ok) return toast(j.error || 'Gagal memuat', true);
      rev = j.rev; setWork(j.data); $('#login').hidden = true; $('#panel').hidden = false;
      tabs(); view(); refreshBar(); if (cb) cb();
    });
  }

  document.addEventListener('input', function (e) {
    var el = e.target; if (!el.dataset || !el.dataset.p) return;
    var p = dec(el.dataset.p);
    set(work, p, el.type === 'checkbox' ? el.checked : el.type === 'number' ? Number(el.value) : el.value);
    refreshBar();
  });
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (el.dataset && el.dataset.p && el.type === 'checkbox') { rerender(); return; }
    if (el.dataset && el.dataset.show) {
      if (!work.hidden) work.hidden = {};
      work.hidden[el.dataset.show] = !el.checked; refreshBar(); return;
    }
    if (el.id === 'tsec') { textSec = el.value; rerender(); return; }
    if (el.id === 'tlang') { textLang = el.value; rerender(); return; }
    if (el.id === 'filepick' && el.files && el.files[0]) { var f = el.files[0]; el.value = ''; upload(f); return; }
    if (el.id === 'impick' && el.files && el.files[0]) {
      var rd = new FileReader();
      rd.onload = function () {
        try {
          var d = JSON.parse(String(rd.result)); if (!d || typeof d !== 'object') throw 0;
          work = C.merge(DEFAULT, d.data && d.fr ? d.data : d); rerender(); toast('Cadangan dimuat. Klik Simpan untuk menerapkannya.');
        } catch (x) { toast('File cadangan tidak valid.', true); }
      };
      rd.readAsText(el.files[0]); el.value = '';
    }
  });
  document.addEventListener('click', function (e) {
    var t = e.target, el;
    if ((el = t.closest('[data-tab]'))) { tab = el.dataset.tab; tabs(); rerender(); return; }
    if ((el = t.closest('[data-up]'))) { pickPath = el.dataset.up; pickMax = +el.dataset.max || 1000; $('#filepick').click(); return; }
    if ((el = t.closest('[data-clear]'))) { set(work, dec(el.dataset.clear), ''); rerender(); return; }
    if ((el = t.closest('[data-del]'))) {
      var p = dec(el.dataset.del), arr = get(work, p.slice(0, -1));
      if (!confirm('Hapus item ini?')) return;
      arr.splice(p[p.length - 1], 1); opened = {}; rerender(); return;
    }
    if ((el = t.closest('[data-dup]'))) {
      var p2 = dec(el.dataset.dup), a2 = get(work, p2.slice(0, -1)), i2 = p2[p2.length - 1];
      a2.splice(i2 + 1, 0, C.clone(a2[i2])); opened = {}; rerender(); return;
    }
    if ((el = t.closest('[data-mv]'))) {
      var sp = el.dataset.mv.split(':'), p3 = dec(sp[0]), d = +sp[1], a3 = get(work, p3.slice(0, -1)), i3 = p3[p3.length - 1], j3 = i3 + d;
      if (j3 < 0 || j3 >= a3.length) return;
      var tmp = a3[i3]; a3[i3] = a3[j3]; a3[j3] = tmp; opened = {}; rerender(); return;
    }
    if ((el = t.closest('[data-add]'))) {
      var p4 = dec(el.dataset.add), a4 = get(work, p4), key = p4[p4.length - 1];
      var item = TPL[key] ? C.clone(TPL[key]) : (a4.length ? blank(a4[0]) : '');
      a4.push(item); opened[enc(p4.concat(a4.length - 1))] = 1; rerender(); return;
    }
    if (t.closest('#save')) { doSave(); return; }
    if (t.closest('#logout')) { api({ action: 'logout' }).then(function () { location.reload(); }); return; }
    if (t.closest('#b-export')) {
      var blob = new Blob([JSON.stringify({ fr: 1, rev: rev, data: work }, null, 2)], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'cadangan-portofolio.json'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000); return;
    }
    if (t.closest('#b-import')) { $('#impick').click(); return; }
    if (t.closest('#b-restore')) {
      if (!confirm('Pulihkan ke versi sebelum simpan terakhir?')) return;
      api({ action: 'restore' }).then(function (j) {
        if (j._s === 401) return needLogin('Sesi habis. Masuk lagi.');
        if (!j.ok) return toast(j.error || 'Gagal memulihkan', true);
        rev = j.rev; setWork(j.data); rerender(); toast('Versi sebelumnya dipulihkan.');
      }); return;
    }
    if (t.closest('#b-reset')) {
      if (!confirm('Kembalikan semua isi ke bawaan? (Versi saat ini tetap tersimpan sebagai cadangan.)')) return;
      api({ action: 'reset', rev: rev }).then(function (j) {
        if (j._s === 401) return needLogin('Sesi habis. Masuk lagi.');
        if (!j.ok) return toast(j.error || 'Gagal reset', true);
        rev = j.rev; setWork(null); rerender(); toast('Dikembalikan ke isi bawaan.');
      });
    }
  });
  document.addEventListener('toggle', function (e) {
    var d = e.target; if (d && d.classList && d.classList.contains('it') && d.dataset.k) { if (d.open) opened[d.dataset.k] = 1; else delete opened[d.dataset.k]; }
  }, true);
  window.addEventListener('beforeunload', function (e) { if (work && dirty()) { e.preventDefault(); e.returnValue = ''; } });

  $('#login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, btn = $('#login-btn');
    if (!f.u.value.trim() || !f.p.value) { $('#login-err').textContent = 'Isi username dan sandi.'; return; }
    btn.disabled = true; $('#login-err').textContent = '';
    api({ action: 'login', u: f.u.value.trim(), p: f.p.value }).then(function (j) {
      btn.disabled = false;
      if (!j.ok) { $('#login-err').textContent = j.error || 'Gagal masuk'; return; }
      f.p.value = ''; load();
    });
  });

  /* mulai: cek sesi */
  api({ action: 'session' }).then(function (j) {
    if (j.ok) load(); else needLogin(j._s === 503 || (j._s && j._s !== 401) ? (j.error || '') : '');
  });
})();

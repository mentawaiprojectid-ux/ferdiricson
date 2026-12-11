(function (g) {
  'use strict';
  var C = {};
  var isObj = function (v) { return v && typeof v === 'object' && !Array.isArray(v); };
  C.clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  C.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  /* gabung data tersimpan ke data bawaan: objek digabung, array/teks diganti, tipe beda diabaikan */
  C.merge = function (base, over) {
    if (over === undefined || over === null) return C.clone(base === undefined ? null : base);
    if (base === undefined || base === null) return C.clone(over);
    if (isObj(base) && isObj(over)) {
      var out = {}, k;
      for (k in base) out[k] = (k in over) ? C.merge(base[k], over[k]) : C.clone(base[k]);
      for (k in over) if (!(k in base)) out[k] = C.clone(over[k]);
      return out;
    }
    if (Array.isArray(base) && Array.isArray(over)) return C.clone(over);
    if (typeof base === typeof over && !isObj(base) && !Array.isArray(base)) return over;
    return C.clone(base);
  };
  C.safeUrl = function (u) {
    u = String(u == null ? '' : u).trim();
    if (!u) return '';
    if (/^(https?:\/\/|mailto:|tel:)/i.test(u)) return u;
    if (/^(\.\/|\/(?!\/)|#)/.test(u)) return u;
    if (/^[\w\-./]+(\?[\w=&-]*)?(#[\w-]*)?$/.test(u)) return u;
    return '';
  };
  C.safeImg = function (u) {
    u = String(u == null ? '' : u).trim();
    if (!u) return '';
    if (/^https:\/\/[^\s"'<>]+$/i.test(u)) return u;
    if (/^\/api\/img\?id=[a-f0-9]{18}$/.test(u)) return u;
    if (/^(\.\/|\/)?[\w\-./]+\.(jpe?g|png|webp|gif|avif)$/i.test(u)) return u;
    return '';
  };
  C.initials = function (s) {
    var w = String(s || '').trim().split(/\s+/).filter(Boolean);
    if (!w.length) return '·';
    return (w[0][0] + (w.length > 1 ? w[w.length - 1][0] : '')).toUpperCase();
  };
  g.FRC = C;
})(window);

/* NB Digital Labs: language layer (shared by every page).
 * English is the source of truth. In another language the page text is translated on screen only,
 * while everything the builder sends to the server keeps its English names (prices are matched by name).
 * Language: taken from the address (/sr/, /es/; English is the root). Pages in /sr/ and /es/ are made by build.py.
 * To add a language: create lang-xx.js (same shape as lang-sr.js) and add its code to LANGS below and in build.py.
 */
(function () {
  'use strict';
  var LANGS = ['en', 'sr', 'es', 'de', 'it'], lang = 'en';
  // The language comes from the address: /sr/... Serbian, /es/... Spanish, everything else English.
  var pm = location.pathname.match(/^\/(sr|es|de|it)(\/|$)/);
  if (pm) lang = pm[1];
  window.NB_LANG = lang;
  window.NB_LANGS = LANGS;
  // Address of the current page in another language, e.g. NB_GO('sr') on /work.html gives /sr/work.html
  window.NB_GO = function (l) {
    var rest = location.pathname.replace(/^\/(sr|es|de|it)(?=\/|$)/, '') || '/';
    return (l === 'en' ? '' : '/' + l) + rest;
  };
  // Old links with ?lang=xx still work: they are sent to the new address.
  if (!pm) {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q && q !== 'en' && LANGS.indexOf(q) > -1) { location.replace(window.NB_GO(q) + location.hash); return; }
    } catch (e) {}
  }
  window.NB_SR_ADD = function () {};
  window.NB_HAS = function () { return false; };
  if (lang === 'en') return;

  // Load the language data synchronously (document.write), then run this file again.
  var all = window.NB_LANG_DATA = window.NB_LANG_DATA || {};
  if (!all[lang]) {
    var me = document.currentScript && document.currentScript.src, base = me ? me.replace(/[^\/]*$/, '') : '';
    document.write('<script src="' + base + 'lang-' + lang + '.js"><\/script><script src="' + (me || 'i18n.js') + '"><\/script>');
    return;
  }
  var DATA = all[lang];
  document.documentElement.lang = lang;

  var D = Object.create(null);
  function norm(s) {
    return String(s).replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/\s+/g, ' ').trim().toLowerCase();
  }
  function add(list) { for (var i = 0; i < list.length; i++) D[norm(list[i][0])] = list[i][1]; }
  add(DATA.P);
  (function () { var l = [], F = DATA.F || {}; for (var k in F) if (Object.prototype.hasOwnProperty.call(F, k)) l.push([k, F[k]]); add(l); })();
  window.NB_SR_ADD = function (obj) {
    var list = [];
    for (var k in obj) if (Object.prototype.hasOwnProperty.call(obj, k)) list.push([k, obj[k]]);
    add(list);
    if (document.body) walk(document.body);
  };

  window.NB_HAS = function (s) { return tr(s) !== null; };

  // Match the casing of the source text (ALL CAPS stays ALL CAPS, a lowercase start stays lowercase).
  function fit(src, out) {
    var t = src.trim();
    if (t && t === t.toUpperCase() && t !== t.toLowerCase()) return out.toLocaleUpperCase(lang);
    if (t && t.charAt(0) !== t.charAt(0).toUpperCase() && out) return out.charAt(0).toLowerCase() + out.slice(1);
    return out;
  }
  function trI(x) { var r = tr(x); return r === null ? x : r; }

  // Sentences with a changing part (names, counts).
  var R = DATA.R(trI);

  function tr(s) {
    var n = norm(s);
    if (!n) return null;
    var hit = D[n];
    if (hit !== undefined) return fit(s, hit);
    var t = String(s).trim(), i, m;
    for (i = 0; i < R.length; i++) {
      m = t.match(R[i][0]);
      if (m) { var out = R[i][1](m); return out === t ? null : out; }
    }
    // "Area / Project type — Feature": split at the first separator, the rest is tried as a whole first.
    var seps = [' — ', ' / '];
    for (i = 0; i < seps.length; i++) {
      var at = t.indexOf(seps[i]);
      if (at > -1) {
        var head = t.slice(0, at), tail = t.slice(at + seps[i].length);
        var h = tr(head), tl = tr(tail);
        if (h !== null || tl !== null) return (h === null ? head : h) + seps[i] + (tl === null ? tail : tl);
      }
    }
    return null;
  }

  function setText(node) {
    var v = node.nodeValue;
    if (!v || !/\S/.test(v)) return;
    var m = v.match(/^(\s*)([\s\S]*?)(\s*)$/);
    var out = tr(m[2]);
    if (out === null || out === m[2]) return;
    var p = node.parentNode;
    // Keep the English value of <option>s so the builder always sends English.
    if (p && p.nodeName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', m[2]);
    node.nodeValue = m[1] + out + m[3];
  }
  var ATTRS = ['placeholder', 'aria-label', 'alt'];
  function attrOne(el, a) {
    var v = el.getAttribute(a);
    if (!v) return;
    var out = tr(v);
    if (out !== null && out !== v) el.setAttribute(a, out);
  }
  function walk(node) {
    if (node.nodeType === 3) { setText(node); return; }
    if (node.nodeType !== 1) return;
    var tag = node.nodeName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') return;
    for (var i = 0; i < ATTRS.length; i++) if (node.hasAttribute(ATTRS[i])) attrOne(node, ATTRS[i]);
    if (tag === 'TEXTAREA') return; // its attributes (placeholder) are translated above, its text is what the visitor typed
    for (var c = node.firstChild; c; c = c.nextSibling) walk(c);
  }

  // alert() messages
  var nativeAlert = window.alert;
  window.alert = function (msg) {
    var t = tr(String(msg));
    nativeAlert.call(window, t === null ? msg : t);
  };

  // The page re-draws parts of itself (category, builder, summary); translate whatever appears.
  var mo = new MutationObserver(function (list) {
    mo.disconnect();
    for (var i = 0; i < list.length; i++) {
      var m = list[i];
      if (m.type === 'childList') { for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]); }
      else if (m.type === 'characterData') setText(m.target);
      else if (m.type === 'attributes') attrOne(m.target, m.attributeName);
    }
    observe();
  });
  function observe() {
    mo.observe(document.body, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ATTRS });
  }

  var t0 = tr(document.title);
  if (t0 !== null) document.title = t0;
  walk(document.body);
  observe();
})();

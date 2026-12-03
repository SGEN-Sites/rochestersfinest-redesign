/* learn.js: the small teaching devices on the guides and the FAQ search. Every one of them also reads fine with this file missing. */
(function () {
  'use strict';
  var d = document, W = window;
  function all(s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); }
  var calm = W.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* pairs: a number on the picture and its note light up together (label, still life) */
  all('[data-ln-pair]').forEach(function (box) {
    function on(k) { all('[data-k]', box).forEach(function (e) { e.classList.toggle('is-on', e.dataset.k === k); }); }
    all('[data-k]', box).forEach(function (e) {
      e.addEventListener('mouseenter', function () { on(e.dataset.k); });
      e.addEventListener('focusin', function () { on(e.dataset.k); });
      e.addEventListener('click', function (ev) {
        on(e.dataset.k);
        if (e.tagName === 'A') { var t = d.getElementById(e.hash.slice(1)); if (!t) return; ev.preventDefault(); var r = t.getBoundingClientRect(); if (r.bottom > W.innerHeight - 90 || r.top < 90) t.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); }
      });
    });
    on('1');
  });

  /* the cannabinoid ring: links become tabs */
  all('[data-ln-tabs]').forEach(function (box) {
    var tabs = all('[data-tab]', box), panels = all('[data-panel]', box);
    tabs[0].parentNode.setAttribute('role', 'tablist'); tabs[0].parentNode.setAttribute('aria-label', 'Cannabinoids');
    panels.forEach(function (p) { p.setAttribute('role', 'tabpanel'); p.setAttribute('tabindex', '0'); });
    tabs.forEach(function (t) { t.setAttribute('role', 'tab'); t.setAttribute('aria-controls', t.dataset.tab); t.id = 'tab-' + t.dataset.tab; });
    panels.forEach(function (p) { p.setAttribute('aria-labelledby', 'tab-' + p.dataset.panel); });
    box.classList.add('is-tabs');
    function pick(k, focus) {
      tabs.forEach(function (t) { var y = t.dataset.tab === k; t.classList.toggle('is-on', y); t.setAttribute('aria-selected', y); t.tabIndex = y ? 0 : -1; if (y && focus) t.focus({ preventScroll: true }); });
      panels.forEach(function (p) { var y = p.dataset.panel === k; p.classList.toggle('is-on', y); });
      all('path[data-k]', box).forEach(function (p) { p.classList.toggle('is-on', p.dataset.k === k); });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function (e) { e.preventDefault(); pick(t.dataset.tab, true); });
      t.addEventListener('keydown', function (e) { var n = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0; if (e.key === ' ') { e.preventDefault(); pick(t.dataset.tab, true); } if (!n) return; e.preventDefault(); pick(tabs[(i + n + tabs.length) % tabs.length].dataset.tab, true); });
    });
    function fromHash() { var k = location.hash.slice(1); if (panels.some(function (p) { return p.dataset.panel === k; })) { pick(k); var el = d.getElementById(k); setTimeout(function () { el.scrollIntoView({ block: 'center' }); }, 60); return true; } }
    if (!fromHash()) pick('thc');
    W.addEventListener('hashchange', fromHash);
  });

  function fmt(n) { return n >= 100 ? String(Math.round(n)) : String(Math.round(n * 10) / 10); }

  /* the dropper */
  all('[data-ln-calc]').forEach(function (f) {
    var per = f.querySelector('[data-ln-per]'), dose = f.querySelector('[data-ln-dose]'), n = f.querySelector('[data-ln-n]'), fill = f.querySelector('[data-ln-fill]');
    /* marks on the drawing: 1 mL, .75, .5, .25 as a share of the glass */
    var LV = { '0.25': .379, '0.5': .586, '1': 1 };
    function run() {
      var mg = parseFloat(f.elements.mg.value), ml = parseFloat(f.elements.ml.value), v = f.elements.d.value; fill.style.setProperty('--lv', LV[v] || 1);
      if (!(mg > 0) || !(ml > 0)) { per.textContent = dose.textContent = n.textContent = '...'; return; }
      var p = mg / ml; per.textContent = fmt(p) + ' mg'; dose.textContent = fmt(p * parseFloat(v)) + ' mg'; n.textContent = String(Math.floor(ml / parseFloat(v)));
    }
    f.addEventListener('input', run); f.addEventListener('change', run); run();
  });

  /* ratios */
  all('[data-ln-ratio]').forEach(function (b) {
    function run() { var t = parseFloat((b.querySelector('input:checked') || {}).value || 5); all('[data-r]', b).forEach(function (li) { li.querySelector('[data-ln-c]').textContent = fmt(t * parseFloat(li.dataset.r)); li.querySelector('[data-ln-t]').textContent = fmt(t); }); }
    b.addEventListener('change', run); run();
  });

  /* glossary: folded on phones */
  if (W.innerWidth < 701) all('.ln-word').forEach(function (w, i) { if (i) w.removeAttribute('open'); });

  /* FAQ search */
  all('[data-ln-faq]').forEach(function (b) {
    var q = b.querySelector('#ln-q'), count = b.querySelector('[data-ln-count]'), none = b.querySelector('[data-ln-none]'), items = all('.faq__i', b), groups = all('.ln-grp', b), first = items[0];
    items.forEach(function (i) { i._t = i.textContent.toLowerCase().replace(/\s+/g, ' '); });
    function run() {
      var w = q.value.toLowerCase().trim().split(/\s+/).filter(Boolean).map(function (x) { return x.length > 3 ? x.replace(/s$/, '') : x; }), hits = 0;
      items.forEach(function (i) { var y = w.every(function (x) { return i._t.indexOf(x) > -1; }); i.hidden = !y; if (y) hits++; if (!w.length) i.open = i === first; });
      groups.forEach(function (g) { g.hidden = !all('.faq__i', g).some(function (i) { return !i.hidden; }); });
      none.hidden = hits > 0; count.textContent = w.length ? (hits === 1 ? '1 answer' : hits + ' answers') : '';
      if (w.length && hits && hits < 4) items.forEach(function (i) { if (!i.hidden) i.open = true; });
    }
    q.addEventListener('input', run);
  });
})();

/* fx.js: depth and light. Parallax layers, cards that tilt, cases that catch the cursor, the skyline windows,
   the loupe, the light leaks between sections, FLOUR becoming FLOWER, and the price calculator.
   Transforms only, one frame loop, and nothing moves under reduced motion. */
(function () {
  'use strict';
  var d = document, W = window, root = d.documentElement;
  var $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var mm = function (q) { return W.matchMedia && W.matchMedia(q).matches; };
  var RM = mm('(prefers-reduced-motion: reduce)'), fine = mm('(hover: hover) and (pointer: fine)');
  var cl = function (n, a, b) { return Math.max(a, Math.min(b, n)); };

  /* ---------- the price calculator (works everywhere) ---------- */
  $$('[data-calc]').forEach(function (f) {
    var inp = $('input', f), out = $('[data-calc-out]', f), kind = 'cannabis', R = { cannabis: .13, accessories: .08 };
    function run() { var c = Math.round(cl(parseFloat(inp.value) || 0, 0, 9999) * 100), t = Math.round(c * R[kind]); out.textContent = '$' + (Math.ceil((c + t) / 5) * 5 / 100).toFixed(2); }
    inp.addEventListener('input', run); $$('[data-kind]', f).forEach(function (b) { b.addEventListener('click', function () { kind = b.dataset.kind; $$('[data-kind]', f).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); run(); }); }); run();
  });

  /* ---------- skyline: the cursor lights the windows ---------- */
  $$('[data-skyline]').forEach(function (sv) {
    var rs = $$('.sky__w rect', sv), pts = rs.map(function (r) { return [+r.getAttribute('x') + 3, +r.getAttribute('y') + 4]; });
    rs.forEach(function (r, i) { if ((i * 7919) % 100 < 16) r.classList.add('on'); }); var base = rs.map(function (r) { return r.classList.contains('on'); }), off = [];
    function light(x, y, rad) { for (var i = 0; i < pts.length; i++) { var dx = pts[i][0] - x, dy = pts[i][1] - y; if (dx * dx + dy * dy * .5 < rad * rad) { rs[i].classList.add('on'); clearTimeout(off[i]); if (!base[i]) off[i] = setTimeout(function (k) { rs[k].classList.remove('on'); }, 900 + (i * 37) % 900, i); } } }
    if (fine) { var host = sv.closest('[data-ftr]') || sv; host.addEventListener('pointermove', function (e) { var b = sv.getBoundingClientRect(); if (e.clientY < b.top - 120 || e.clientY > b.bottom + 40) return; var k = 1600 / b.width; light((e.clientX - b.left) * k, 306 - (b.bottom - e.clientY) * k, 85); }, { passive: true }); }
    else if (!RM && 'IntersectionObserver' in W) { var t = 0, x = 0; new IntersectionObserver(function (en) { clearInterval(t); if (en[0].isIntersecting) t = setInterval(function () { x = (x + 46) % 1700; light(x - 40, 170, 120); }, 130); }).observe(sv); }
  });

  if (RM) return;

  /* ---------- one frame loop for everything that follows the scroll or the cursor ---------- */
  var vh = W.innerHeight, vw = W.innerWidth, P = { x: 0, y: 0, tx: 0, ty: 0 }, lay = [], leaks = [], morphs = [], drifts = [], raf = 0, sy = W.scrollY, ey = sy;
  function base(el) { var o = el.style.transform; el.style.transform = 'none'; var r = el.getBoundingClientRect(); el.style.transform = o; return { top: r.top + W.scrollY, h: r.height }; }
  function measure() {
    vh = W.innerHeight; vw = W.innerWidth; var k = vw < 701 ? .55 : 1;
    lay = $$('[data-depth]').map(function (el) { var b = base(el); return { el: el, top: b.top, h: b.h, k: +el.dataset.depth * k, px: fine ? +(el.dataset.px || 0) : 0 }; });
    drifts = $$('[data-drift]').map(function (el) { var p = el.parentNode.getBoundingClientRect(); return { el: el, top: p.top + W.scrollY, h: p.height }; });
    leaks = $$('[data-leak]').map(function (el) { return { el: el, top: el.getBoundingClientRect().top + W.scrollY }; });
    morphs = $$('[data-morph]').map(function (el) { var r = el.getBoundingClientRect(); return { el: el, top: r.top + W.scrollY, h: r.height }; }); kick();
  }
  function paint() {
    raf = 0; ey += (sy - ey) * .16; P.x += (P.tx - P.x) * .08; P.y += (P.ty - P.y) * .08; var y = ey, i, o, c;
    for (i = 0; i < lay.length; i++) { o = lay[i]; c = o.top + o.h / 2 - y - vh / 2; if (Math.abs(c) < vh * 1.3 + o.h) o.el.style.transform = 'translate3d(' + (P.x * o.px).toFixed(1) + 'px,' + (-c * o.k + P.y * o.px * .5).toFixed(1) + 'px,0)'; }
    for (i = 0; i < drifts.length; i++) { o = drifts[i]; c = y - o.top; if (c < o.h + 100) o.el.style.transform = 'translate3d(0,' + (cl(c, -200, o.h) * .22).toFixed(1) + 'px,0)'; }
    for (i = 0; i < leaks.length; i++) { o = leaks[i]; c = (o.top - y) / vh; if (c > -.2 && c < 1.2) { o.el.style.setProperty('--x', (112 - c * 124).toFixed(1) + '%'); o.el.style.opacity = cl(1.25 - Math.abs(c - .52) * 2.5, 0, 1).toFixed(3); } else o.el.style.opacity = 0; }
    for (i = 0; i < morphs.length; i++) { o = morphs[i]; c = cl((y - o.top + vh * .42) / Math.max(1, o.h - vh * .62), 0, 1); o.el.style.setProperty('--p', c.toFixed(4)); o.el.classList.toggle('is-flower', c > .52); }
    if (Math.abs(sy - ey) > .3 || Math.abs(P.tx - P.x) > .002 || Math.abs(P.ty - P.y) > .002) kick();
  }
  function kick() { if (!raf) raf = requestAnimationFrame(paint); }
  W.addEventListener('scroll', function () { sy = W.scrollY; kick(); }, { passive: true });
  if (fine) W.addEventListener('pointermove', function (e) { P.tx = e.clientX / vw - .5; P.ty = e.clientY / vh - .5; kick(); }, { passive: true });
  var mt = 0; function later() { clearTimeout(mt); mt = setTimeout(measure, 160); } W.addEventListener('resize', later); W.addEventListener('load', measure); if ('ResizeObserver' in W) new ResizeObserver(later).observe(d.body); measure();

  if (!fine) return;

  /* ---------- cards and tags tilt toward the cursor ---------- */
  d.addEventListener('pointermove', function (e) { var c = e.target.closest && e.target.closest('[data-tilt]'); if (!c) return; var r = c.getBoundingClientRect(), k = +c.dataset.tilt || 8; c.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 2 * k).toFixed(2) + 'deg'); c.style.setProperty('--rx', ((.5 - (e.clientY - r.top) / r.height) * 2 * k * .8).toFixed(2) + 'deg'); }, { passive: true });
  $$('[data-tilt]').forEach(function (c) { c.addEventListener('pointerleave', function () { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); }); });
  /* the glass catches the light as the cursor crosses it */
  $$('.cell').forEach(function (c) { c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); c.style.setProperty('--mxn', ((e.clientX - r.left) / r.width).toFixed(3)); }, { passive: true }); });

  /* ---------- the loupe ---------- */
  $$('[data-loupe]').forEach(function (s) {
    var lp = $('.loupe', s), Z = 2.1, cur = null; if (!lp) return;
    s.addEventListener('pointermove', function (e) {
      var f = e.target.closest('.strip__f'), im = f && $('img', f); if (!im) { s.classList.remove('is-on'); cur = null; return; }
      var r = im.getBoundingClientRect(), h = s.getBoundingClientRect(), R = lp.offsetWidth / 2, x = e.clientX - r.left, y = e.clientY - r.top;
      if (cur !== im) { cur = im; var set = (im.getAttribute('srcset') || '').split(',')[0].trim().split(' ')[0]; lp.style.backgroundImage = 'url("' + (set || im.currentSrc) + '")'; }
      /* the picture is cropped to fill its frame, so the loupe has to use the same crop */
      var nw = im.naturalWidth, nh = im.naturalHeight, k = Math.max(r.width / nw, r.height / nh), ox = (nw * k - r.width) / 2, oy = (nh * k - r.height) / 2;
      lp.style.backgroundSize = (nw * k * Z) + 'px ' + (nh * k * Z) + 'px'; lp.style.backgroundPosition = (R - (x + ox) * Z) + 'px ' + (R - (y + oy) * Z) + 'px';
      lp.style.transform = 'translate3d(' + (e.clientX - h.left - R) + 'px,' + (e.clientY - h.top - R) + 'px,0)'; s.classList.add('is-on');
    }, { passive: true });
    s.addEventListener('pointerleave', function () { s.classList.remove('is-on'); cur = null; });
  });
})();

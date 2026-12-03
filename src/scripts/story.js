/* story.js: Our Story runs like a roll of film. Scroll moves the roll: the U of FLOUR slips out as WE comes in, flour dust turns
   into petals, a light leak wipes one chapter into the next, the skyline draws itself and ends up on the shop's wall.
   Without this file (or with reduced motion) the three chapters simply stack. Also: the photo enlarger. */
(function () {
  'use strict';
  var d = document, W = window, $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var cl = function (n, a, b) { return Math.max(a, Math.min(b, n)); }, seg = function (p, a, b) { p = cl((p - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };

  /* ---------- the enlarger: pick a frame, it goes up on the wall ---------- */
  var pr = $('[data-st-print]'), tpl = $('[data-st-big]');
  if (pr && tpl) { var slot = $('.st-print__p', pr), cap = $('[data-st-cap]', pr), bigs = $$('img', tpl.content), frs = $$('[data-st-fr]');
    frs.forEach(function (b, i) { b.addEventListener('click', function () { if (b.classList.contains('is-on')) return; frs.forEach(function (x) { var on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); });
      var im = bigs[i].cloneNode(true); im.alt = b.dataset.cap; im.loading = 'eager'; im.className = 'is-new'; cap.textContent = b.dataset.cap; var put = function () { slot.replaceChildren(im); }; if (im.decode) im.decode().then(put, put); else put(); }); }); }

  /* ---------- the last frame: the strip moves on with the scroll and stops in the middle ---------- */
  var end = $('[data-st-end]');
  if (end && !W.matchMedia('(prefers-reduced-motion: reduce)').matches) { var strip = $('.st-end__f', end), q = -1, er = 0, upd = function () { er = 0; var b = end.getBoundingClientRect(), h = W.innerHeight; if (b.top > h + 200 || b.bottom < -200) return; var k = cl((b.top + b.height / 2 - h * .54) / (h * .46 + b.height / 2), 0, 1), v = 2.350 * k * k * (1.600 - .600 * k); if (Math.abs(v - q) > .0005) { q = v; strip.style.setProperty('--q', v.toFixed(4)); } };
    W.addEventListener('scroll', function () { if (!er) er = requestAnimationFrame(upd); }, { passive: true }); W.addEventListener('resize', upd); upd(); }

  var film = $('[data-st-film]'); if (!film) return; film.dataset.ok = '1';
  var mq = W.matchMedia('(min-width:901px) and (min-height:600px) and (prefers-reduced-motion:no-preference)'), fine = W.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var vids = $$('video', film), hold = $('[data-st-hold]', film), held = false, links = $$('[data-st-go]', film), marks = $$('[data-st-mark]', film);
  if (hold) { if (W.matchMedia('(prefers-reduced-motion: reduce)').matches) hold.hidden = true; hold.addEventListener('click', function () { held = !held; hold.setAttribute('aria-pressed', String(held)); hold.setAttribute('aria-label', held ? 'Play the moving pictures' : 'Pause the moving pictures'); vids.forEach(function (v) { if (held) { v.dataset.held = '1'; v.pause(); } else delete v.dataset.held; }); if (!held) { gate(); kick(); } }); }

  /* ---------- scroll to progress ---------- */
  var top = 0, span = 1, vh = 1, vw = 1, p = 0, tp = 0, mx = 0, my = 0, tmx = 0, tmy = 0, raf = 0, live = false, seen = true, last = 0, cur = -1, leak = $('.st-leak', film), holes = $('.st-edge__h', film), nums = $('.st-edge__n', film), nh = 0;
  var ch = { w2: 0, w3: 0 };
  function measure() { live = mq.matches; film.classList.toggle('st-live', live); vh = W.innerHeight; vw = W.innerWidth; var r = film.getBoundingClientRect(); top = r.top + W.scrollY; span = Math.max(1, r.height - vh); if (live) { nh = nums.offsetHeight; size(); } tp = cl((W.scrollY - top) / span, 0, 1); if (!last) p = tp; kick(); }
  function gate() { if (held || !live) return; vids.forEach(function (v, i) { var show = i === 0 ? ch.w2 < 1 : ch.w2 > 0 && ch.w3 < 1; if (!show && !v.paused) v.pause(); else if (show && v.paused && v.src && seen) { var q = v.play(); if (q && q.catch) q.catch(function () {}); } }); }
  /* each number is written only to the parts that use it, and only when it changed: the browser then restyles a handful of elements, not the page */
  var pick = function (s) { return $$(s, film); }, use = { '--p': pick('.st-pic,.st-fg,.st-sky'), '--a': pick('.st-x'), '--w2': pick('.st-ch--2 .st-sc'), '--w3': pick('.st-ch--3 .st-sc,.st-sky'), '--s': pick('.st-w1'), '--f': pick('.st-w'), '--d': pick('.st-sky'), '--t1': pick('.st-ch--1 .st-tx'), '--t2': pick('.st-ch--2 .st-tx'), '--t3': pick('.st-ch--3 .st-tx'), '--mx': pick('.st-pic,.st-fg,.st-sky'), '--my': pick('.st-pic,.st-fg,.st-sky') }, was = {};
  function set(k, v) { v = v.toFixed(4); if (was[k] === v) return; was[k] = v; use[k].forEach(function (el) { el.style.setProperty(k, v); }); }
  function draw(now) {
    raf = 0; if (!live) return; var dt = Math.min(50, now - last || 16); last = now; p += (tp - p) * (1 - Math.pow(.0009, dt / 1000)); if (Math.abs(tp - p) < .0002) p = tp; mx += (tmx - mx) * .06; my += (tmy - my) * .06;
    var a = seg(p, .2, .4), w2 = cl((p - .2) / .24, 0, 1), w3 = cl((p - .6) / .24, 0, 1), s = seg(p, .62, .8), f = seg(p, .74, .9), c = p < .3 ? 0 : p < .7 ? 1 : 2;
    set('--p', p); set('--a', a); set('--w2', w2); set('--w3', w3); set('--s', s); set('--f', f); set('--d', seg(p, .42, .6)); set('--t1', 1 - seg(p, .14, .24)); set('--t2', Math.min(seg(p, .34, .44), 1 - seg(p, .58, .67))); set('--t3', seg(p, .76, .86)); set('--mx', mx); set('--my', my);
    var L = film.classList; L.toggle('on2', w2 > 0); L.toggle('on3', w3 > 0); L.toggle('full2', w2 >= 1); L.toggle('full3', w3 >= 1);
    var w = w3 > 0 ? w3 : w2, lk = w > 0 && w < 1 ? Math.sin(Math.PI * w) : 0; leak.style.opacity = Math.min(1, lk * 1.350).toFixed(3); if (lk) leak.style.transform = 'translate3d(' + ((w * 1.720 - .860) * vw).toFixed(1) + 'px,0,0) rotate(15deg) scaleY(1.300)';
    holes.style.transform = 'translate3d(0,' + (-(p * 2300 % 42)).toFixed(1) + 'px,0)'; nums.style.transform = 'translate3d(0,' + (vh * .5 - 50 - p * (nh - 100)).toFixed(1) + 'px,0)';
    if (c !== cur) { cur = c; film.dataset.ch = c; links.forEach(function (l, i) { if (i === c) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current'); }); }
    if ((ch.w2 >= 1) !== (w2 >= 1) || (ch.w3 >= 1) !== (w3 >= 1) || (ch.w2 > 0) !== (w2 > 0)) { ch.w2 = w2; ch.w3 = w3; gate(); } ch.w2 = w2; ch.w3 = w3;
    if (seen && !held) dust(now, a, w2, w3);
    if (seen && (!held || p !== tp || Math.abs(tmx - mx) > .002)) kick();
  }
  vids.forEach(function (v) { v.addEventListener('playing', gate); });
  function kick() { if (!raf && live) raf = requestAnimationFrame(draw); }
  W.addEventListener('scroll', function () { tp = cl((W.scrollY - top) / span, 0, 1); kick(); }, { passive: true });
  if (fine) W.addEventListener('pointermove', function (e) { tmx = e.clientX / vw - .5; tmy = e.clientY / vh - .5; }, { passive: true });
  if ('IntersectionObserver' in W) new IntersectionObserver(function (en) { seen = en[0].isIntersecting; if (seen) kick(); }).observe(film);
  links.forEach(function (l, i) { l.addEventListener('click', function (e) { if (!live) return; e.preventDefault(); var y = top + span * [0, .5, 1][i]; W.scrollTo({ top: y, behavior: 'smooth' }); }); });
  var t = 0; function later() { clearTimeout(t); t = setTimeout(measure, 150); } W.addEventListener('resize', later); W.addEventListener('load', measure); if (d.fonts && d.fonts.ready) d.fonts.ready.then(measure);

  /* ---------- flour dust, then petals, then the small lights of the shop ---------- */
  var cv = $('[data-st-dust]', film), g = cv.getContext('2d'), k = 1, R = function (s) { var x = Math.sin(s * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }, spr = {}, U = { x: 0, y: 0, w: 0, h: 0 };
  function sprite(key, n, fn) { var c = d.createElement('canvas'); c.width = c.height = n; var x = c.getContext('2d'); x.translate(n / 2, n / 2); fn(x, n / 2); spr[key] = c; }
  function soft(key, rgb) { sprite(key, 64, function (x, r) { var q = x.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, 'rgba(' + rgb + ',1)'); q.addColorStop(.35, 'rgba(' + rgb + ',.55)'); q.addColorStop(1, 'rgba(' + rgb + ',0)'); x.fillStyle = q; x.fillRect(-r, -r, r * 2, r * 2); }); }
  function petal(key, a, b, blur) { sprite(key, 96, function (x, r) { if (blur && 'filter' in x) x.filter = 'blur(' + blur + 'px)'; var q = x.createLinearGradient(0, -r * .8, 0, r * .8); q.addColorStop(0, a); q.addColorStop(1, b); x.fillStyle = q; x.beginPath(); x.moveTo(0, r * .78); x.bezierCurveTo(-r * .72, r * .3, -r * .62, -r * .62, -r * .12, -r * .74); x.quadraticCurveTo(0, -r * .56, r * .12, -r * .74); x.bezierCurveTo(r * .62, -r * .62, r * .72, r * .3, 0, r * .78); x.fill(); }); }
  soft('flour', '255,250,236'); soft('gold', '255,209,120'); soft('leaf', '150,214,104'); petal('p0', '#e7d9f3', '#b79ad0', 0); petal('p1', '#fff6ea', '#e6cdb6', 0); petal('p2', '#f6d3dc', '#d59bb0', 0); petal('p3', '#d9c5ea', '#a487c2', 5);
  function size() { var r = Math.min(1.500, W.devicePixelRatio || 1); cv.width = Math.round(vw * r); cv.height = Math.round(vh * r); k = r; var u = $('.st-x', film).getBoundingClientRect(), h = $('.st-pin', film).getBoundingClientRect(); U = { x: u.left, y: u.top - h.top, w: u.width || 100, h: u.height || 200 }; }
  function dust(now, a, w2, w3) {
    var T = now / 1000, i, x, y, s, al, q; g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, vw, vh);
    var m = 1 - w2; if (m > 0) for (i = 0; i < 46; i++) { q = (T * (.018 + R(i) * .03) + R(i + 9)) % 1; x = (R(i + 40) + Math.sin(T * .3 + i) * .02) * vw; y = (1.050 - q * 1.100) * vh; s = 3 + R(i + 70) * 9; g.globalAlpha = m * Math.sin(q * Math.PI) * (.16 + R(i + 5) * .4); g.drawImage(spr.flour, x - s / 2, y - s / 2, s, s); }
    /* the U breaks up into flour: where each grain sits depends only on the scroll, so scrolling back puts the letter together again */
    if (a > .001 && a < .999) for (i = 0; i < 150; i++) { var e = cl(a * 1.500 - R(i + 300) * .5, 0, 1); if (e <= 0) continue; x = U.x + R(i + 100) * 110 + (R(i + 200) - .5) * vw * .34 * e; y = U.y + R(i + 150) * U.h - e * (120 + R(i + 250) * 300) + e * e * 150; s = (6 + R(i + 350) * 26) * (1 + e * .9); g.globalAlpha = Math.sin(e * Math.PI) * (.12 + R(i + 80) * .4); g.drawImage(spr.flour, x - s / 2, y - s / 2, s, s); }
    m = Math.min(cl(a * 1.600 - .3, 0, 1), 1 - w3); if (m > 0) for (i = 0; i < 52; i++) { var near = i > 44; q = (T * (near ? .075 : .03 + R(i) * .03) + R(i + 19)) % 1; x = ((R(i + 60) * 1.200 - .1) + Math.sin(T * (.4 + R(i) * .4) + i * 2) * .025 - q * .12) * vw; y = (q * 1.200 - .1) * vh; s = near ? 56 + R(i + 11) * 50 : 15 + R(i + 11) * 23; g.save(); g.translate(x, y); g.rotate(T * (.3 + R(i + 2) * .6) * (i % 2 ? 1 : -1) + i); g.scale(1, .45 + .55 * Math.abs(Math.sin(T * (.5 + R(i + 4) * .6) + i))); g.globalAlpha = m * (near ? .5 : .88); g.drawImage(spr[near ? 'p3' : 'p' + (i % 3)], -s / 2, -s / 2, s, s); g.restore(); }
    if (w3 > 0) for (i = 0; i < 26; i++) { q = (T * .012 * (1 + R(i)) + R(i + 33)) % 1; x = (R(i + 21) + Math.sin(T * .2 + i) * .015) * vw; y = (.95 - q * .9) * vh; s = 8 + R(i + 51) * 34; g.globalAlpha = w3 * Math.sin(q * Math.PI) * (.1 + R(i + 6) * .22); g.drawImage(spr[i % 3 ? 'leaf' : 'gold'], x - s / 2, y - s / 2, s, s); }
    g.globalAlpha = 1;
  }
  if (mq.addEventListener) mq.addEventListener('change', measure); measure();
})();

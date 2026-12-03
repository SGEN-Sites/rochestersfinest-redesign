/* site.js: the working parts. Live open status and today's deal (New York time), header, mega menus, drawer,
   the 21+ check with its three routes, the sticky bar and hours panel, Green Wednesday countdown, weekday tabs,
   reveals, preview forms. Every URL comes from the page, so the site works under any base path. */
(function () {
  'use strict';
  var d = document, W = window, root = d.documentElement, B = d.body, RF = W.RF = W.RF || {}; RF.ok = 1;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var RM = W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = W.matchMedia && W.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var ls = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

  /* ---------- New York time ---------- */
  function ny() { return new Date(new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })); }
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function t12(h) { return (h % 12 === 0 ? 12 : h % 12) + ' ' + (h < 12 ? 'AM' : 'PM'); }
  function state() {
    var n = ny(), h = n.getHours() + n.getMinutes() / 60, day = n.getDay(), t = RF.hours ? RF.hours[day] : [9, 21];
    if (h >= t[0] && h < t[1]) { var left = Math.round((t[1] - h) * 60); return { open: true, t: left <= 45 ? 'Open now · Closes in ' + left + ' min' : 'Open now · Closes ' + t12(t[1]) }; }
    if (h < t[0]) return { open: false, t: 'Closed · Opens ' + t12(t[0]) };
    var nx = (day + 1) % 7; return { open: false, t: 'Closed · Opens ' + t12(RF.hours ? RF.hours[nx][0] : 9) + ' ' + DAY[nx].slice(0, 3) };
  }
  function paintStatus() {
    var s = state(); $$('[data-status]').forEach(function (el) { el.classList.toggle('is-open', s.open); el.classList.toggle('is-shut', !s.open); var t = $('[data-status-t]', el); if (t && t.textContent !== s.t) t.textContent = s.t; });
    var day = ny().getDay(); $$('[data-day]').forEach(function (el) { el.classList.toggle('is-today', +el.dataset.day === day); });
    var dl = RF.deals && RF.deals[day]; if (dl) $$('[data-today-deal]').forEach(function (el) { var t = DAY[day] + ': ' + dl.t; if (el.textContent !== t) el.textContent = t; });
    $$('[data-today-name]').forEach(function (el) { if (el.textContent !== DAY[day]) { if (el.closest('.fin')) el.innerHTML = DAY[day].replace(/d(?=[a-z])/g, '<i>d</i>'); else el.textContent = DAY[day]; } });
    if (dl) { $$('[data-today-big]').forEach(function (el) { el.textContent = dl.b; }); $$('[data-today-what]').forEach(function (el) { el.textContent = dl.w; }); $$('[data-deal-link]').forEach(function (el) { el.href = dl.h; }); }
    $$('[data-ny-time]').forEach(function (el) { el.textContent = ny().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); });
  }
  paintStatus(); setInterval(paintStatus, 20000);
  RF.ny = ny;

  /* ---------- Green Wednesday: the day before Thanksgiving, always the next one ---------- */
  function greenWed() { var n = ny(); for (var y = n.getFullYear(); ; y++) { var f = new Date(y, 10, 1), th = 1 + (4 - f.getDay() + 7) % 7 + 21; var a = new Date(y, 10, th - 1, 9, 0, 0), z = new Date(y, 10, th - 1, 21, 0, 0); if (n < z) return { at: a, end: z, on: n >= a }; } }
  function gwTick() {
    var g = greenWed(), ms = Math.max(0, g.at - ny()), D = Math.floor(ms / 864e5), H = Math.floor(ms % 864e5 / 36e5), M = Math.floor(ms % 36e5 / 6e4), S = Math.floor(ms % 6e4 / 1000);
    $$('[data-gw]').forEach(function (el) { var set = function (k, v) { var x = $('[data-gw-' + k + ']', el); if (x && x.textContent !== String(v)) x.textContent = v; }; set('d', D); set('h', H); set('m', M); set('s', S); var w = $('[data-gw-date]', el); if (w) w.textContent = g.at.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }); el.classList.toggle('is-on', g.on); });
    $$('[data-gw-tick]').forEach(function (el) { var t = g.on ? 'Green Wednesday is today' : D > 60 ? 'Green Wednesday returns ' + g.at.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'Green Wednesday in ' + D + (D === 1 ? ' day' : ' days'); if (el.textContent !== t) el.textContent = t; });
  }
  gwTick(); if ($('[data-gw]')) setInterval(gwTick, 1000);

  /* ---------- header ---------- */
  var hdr = $('[data-hdr]'), lastY = W.scrollY, tk = false;
  function onScroll() {
    tk = false; var y = W.scrollY; if (hdr) { hdr.classList.toggle('is-solid', y > 60 || B.classList.contains('drawer-open') || !!openMega);
      if (!openMega && !B.classList.contains('drawer-open')) { if (y < 200) hdr.classList.remove('is-away'); else if (y > lastY + 10) hdr.classList.add('is-away'); else if (y < lastY - 10) hdr.classList.remove('is-away'); } }
    lastY = y;
  }
  W.addEventListener('scroll', function () { if (!tk) { tk = true; requestAnimationFrame(onScroll); } }, { passive: true });

  /* ---------- mega menus ---------- */
  var openMega = null, mt = 0;
  function showMega(k) { clearTimeout(mt); if (openMega === k) return; hideMega(true); var p = $('#mega-' + k), t = $('[data-mega="' + k + '"]'); if (!p || !t) return; p.hidden = false; void p.offsetWidth; p.classList.add('is-open'); t.setAttribute('aria-expanded', 'true'); openMega = k; hdr.classList.add('is-solid'); }
  function hideMega(now) { clearTimeout(mt); var f = function () { $$('.mega').forEach(function (p) { p.classList.remove('is-open'); p.hidden = true; }); $$('[data-mega]').forEach(function (t) { t.setAttribute('aria-expanded', 'false'); }); if (openMega) { openMega = null; onScroll(); } }; if (now) f(); else mt = setTimeout(f, 180); }
  $$('[data-mega]').forEach(function (t) {
    var k = t.dataset.mega, li = t.parentNode, p = $('#mega-' + k);
    if (fine) { li.addEventListener('mouseenter', function () { clearTimeout(mt); mt = setTimeout(function () { showMega(k); }, 80); }); li.addEventListener('mouseleave', function () { hideMega(); }); if (p) { p.addEventListener('mouseenter', function () { clearTimeout(mt); }); p.addEventListener('mouseleave', function () { hideMega(); }); } }
    else t.addEventListener('click', function (e) { e.preventDefault(); if (openMega === k) hideMega(true); else showMega(k); });
    t.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); showMega(k); var a = p && p.querySelector('a'); if (a) a.focus(); } });
  });
  $$('.hdr__l:not([data-mega])').forEach(function (a) { a.addEventListener('mouseenter', function () { hideMega(true); }); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && openMega) { var t = $('[data-mega="' + openMega + '"]'); hideMega(true); if (t) t.focus(); } });
  d.addEventListener('focusin', function (e) { if (openMega && hdr && !hdr.contains(e.target)) hideMega(true); });
  d.addEventListener('click', function (e) { if (openMega && hdr && !hdr.contains(e.target)) hideMega(true); });
  var mq = (location.search.match(/[?&]mega=(\w+)/) || [])[1]; if (mq) showMega(mq);

  /* ---------- drawer ---------- */
  var drw = $('[data-drawer]'), burger = $('[data-drawer-open]');
  function setDrawer(o) { if (!drw) return; drw.hidden = !o; B.classList.toggle('drawer-open', o); burger.setAttribute('aria-expanded', String(o)); burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); hdr.classList.remove('is-away'); onScroll(); if (o) drw.scrollTop = 0; }
  if (burger) burger.addEventListener('click', function () { setDrawer(drw.hidden); });
  if (drw) drw.addEventListener('click', function (e) { if (e.target.closest('a')) setDrawer(false); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drw && !drw.hidden) { setDrawer(false); burger.focus(); } });
  W.addEventListener('resize', function () { if (drw && !drw.hidden && W.innerWidth > 1180) setDrawer(false); });

  /* ---------- 21+ check, then where to ---------- */
  var gate = $('[data-gate]');
  function step(n) { $$('[data-step]', gate).forEach(function (s) { s.hidden = s.dataset.step !== n; }); var f = $('[data-step="' + n + '"] ' + (n === 'deny' ? 'h2' : 'button,[data-step="' + n + '"] a'), gate); if (f) f.focus({ preventScroll: true }); gate.scrollTop = 0; }
  function enter() { root.classList.add('entered'); setTimeout(function () { root.classList.add('settled'); }, 1800); d.dispatchEvent(new CustomEvent('rf:enter')); }
  function closeGate() { gate.classList.add('is-leaving'); B.classList.remove('gate-open'); root.classList.add('intro'); enter(); setTimeout(function () { gate.hidden = true; }, 640); }
  if (gate && !root.classList.contains('age-ok') && !/[?&]gate=off/.test(location.search)) {
    if (B.classList.contains('home')) W.scrollTo(0, 0); else { var st = $('[data-gate-stay]', gate); if (st) st.firstChild.textContent = 'Stay on this page '; } gate.hidden = false; B.classList.add('gate-open'); $('#main').inert = true; step('age');
    d.addEventListener('keydown', function (e) { if (e.key !== 'Tab' || gate.hidden) return; var f = $$('button,a[href]', gate).filter(function (x) { return x.offsetParent; }); if (!f.length) return; var a = f[0], z = f[f.length - 1]; if (e.shiftKey && d.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && d.activeElement === z) { e.preventDefault(); a.focus(); } });
    $('[data-gate-yes]', gate).addEventListener('click', function () { ls.set('rf.age21', String(Date.now())); root.classList.add('age-ok'); $('#main').inert = false; if (location.pathname.indexOf('/shop/') > -1) closeGate(); else step('go'); });
    $('[data-gate-no]', gate).addEventListener('click', function () { step('deny'); });
    $('[data-gate-back]', gate).addEventListener('click', function () { step('age'); });
    $('[data-gate-stay]', gate).addEventListener('click', closeGate);
    $$('[data-gate-go]', gate).forEach(function (a) { a.addEventListener('click', function (e) { if (a.pathname === location.pathname) { e.preventDefault(); closeGate(); } }); });
  } else requestAnimationFrame(enter);

  /* ---------- sticky bar + today's hours ---------- */
  var bar = $('[data-sbar]'), pop = $('[data-hours-pop]'), hb = $('[data-hours-open]');
  function setPop(o) { if (!pop) return; pop.hidden = !o; hb.setAttribute('aria-expanded', String(o)); }
  if (hb) { hb.addEventListener('click', function () { setPop(pop.hidden); }); $('[data-hours-close]').addEventListener('click', function () { setPop(false); hb.focus(); }); d.addEventListener('click', function (e) { if (!pop.hidden && !bar.contains(e.target)) setPop(false); }); d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) { setPop(false); hb.focus(); } }); }
  d.addEventListener('focusin', function (e) { if (e.target.matches('input,textarea,select')) bar.classList.add('is-off'); }); d.addEventListener('focusout', function (e) { if (e.target.matches('input,textarea,select')) bar.classList.remove('is-off'); });

  /* ---------- tabs: [data-tabs] with role=tab buttons. data-tabs="today" opens on today's weekday ---------- */
  $$('[data-tabs]').forEach(function (box) {
    var tabs = $$('[role=tab]', box), panels = tabs.map(function (t) { return d.getElementById(t.getAttribute('aria-controls')); });
    function pick(i, f) { tabs.forEach(function (t, k) { var on = k === i; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; if (panels[k]) panels[k].hidden = !on; }); if (f) tabs[i].focus(); box.dispatchEvent(new CustomEvent('rf:tab', { detail: i })); }
    tabs.forEach(function (t, i) { t.addEventListener('click', function () { pick(i); }); t.addEventListener('keydown', function (e) { var k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (k) { e.preventDefault(); pick((i + k + tabs.length) % tabs.length, true); } if (e.key === 'Home') { e.preventDefault(); pick(0, true); } if (e.key === 'End') { e.preventDefault(); pick(tabs.length - 1, true); } }); });
    var st = 0; if (box.dataset.tabs === 'today') { var day = ny().getDay(); tabs.forEach(function (t, i) { if (+t.dataset.day === day) st = i; }); }
    var h = location.hash.slice(1); tabs.forEach(function (t, i) { if (h && t.dataset.key === h) st = i; }); pick(st);
  });

  /* ---------- reveals, with a fail-safe so nothing can stay hidden ---------- */
  var rv = $$('[data-rise],[data-in],[data-dev],[data-seen],.pcard--pick,.week');
  if ('IntersectionObserver' in W && !RM) { var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { threshold: .12, rootMargin: '0px 0px -5% 0px' }); rv.forEach(function (el) { io.observe(el); }); setTimeout(function () { rv.forEach(function (el) { var r = el.getBoundingClientRect(); if (r.height && r.top < W.innerHeight) el.classList.add('is-in'); }); }, 2200); } else root.classList.add('reveal-all');

  /* ---------- preview forms never send ---------- */
  $$('form[data-preview-form]').forEach(function (f) { f.addEventListener('submit', function (e) { e.preventDefault(); if (!f.checkValidity()) { f.reportValidity(); return; } var ok = $('[role=status]', f); if (ok) ok.hidden = false; f.classList.add('is-sent'); }); });

  /* ---------- footer columns fold on phones ---------- */
  var cols = $$('.ftr__c'), nq = W.matchMedia('(max-width: 700px)'); function fold() { cols.forEach(function (c) { c.open = !nq.matches; }); } fold(); if (nq.addEventListener) nq.addEventListener('change', fold);
  $$('.ftr__c summary').forEach(function (s) { s.addEventListener('click', function (e) { if (!nq.matches) e.preventDefault(); }); });

  /* ---------- videos: load near the viewport, play only when seen, with a pause button ---------- */
  $$('video[data-loop]').forEach(function (v) {
    if (v.dataset.poster) { var ip = new IntersectionObserver(function (en) { if (en.some(function (e) { return e.isIntersecting; })) { v.poster = v.dataset.poster; ip.disconnect(); } }, { rootMargin: '1100px 0px' }); ip.observe(v); }
    if (RM) return; var loaded = false, io2 = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { if (!loaded) { loaded = true; v.src = W.innerWidth < 760 ? v.dataset.sm : v.dataset.lg; } if (!v.dataset.held) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } } else v.pause(); }); }, { rootMargin: '200px 0px' }); io2.observe(v);
    v.addEventListener('playing', function () { v.classList.add('is-on'); });
  });
  $$('[data-hold]').forEach(function (b) { if (RM) { b.hidden = true; return; } var v = d.getElementById(b.dataset.hold); if (!v) return; b.addEventListener('click', function () { var stop = !v.dataset.held; if (stop) { v.dataset.held = '1'; v.pause(); } else { delete v.dataset.held; v.play(); } b.setAttribute('aria-pressed', String(stop)); b.setAttribute('aria-label', stop ? 'Play the moving picture' : 'Pause the moving picture'); }); });
  onScroll();
})();

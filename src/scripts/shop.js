/* shop.js: looks after the live menu on our own pages. Clears the loading state when the menu is in, offers help if it is slow,
   and gets our header and sticky bar out of the way while the cart or a product panel fills the screen. */
(function () {
  'use strict';
  var d = document, W = window, B = d.body, box = d.querySelector('[data-menu]'); if (!box) return;
  var load = d.querySelector('[data-menu-load]'), msg = d.querySelector('[data-menu-msg]'), done = false;
  function ready() { if (done) return; done = true; if (load) { load.classList.add('is-done'); setTimeout(function () { load.hidden = true; }, 500); } box.classList.add('is-in'); }
  function frame() { return d.getElementById('dutchie--embed__iframe') || box.querySelector('iframe'); }
  function watch(f) { f.setAttribute('title', f.title || 'Live menu and cart'); f.addEventListener('load', function () { setTimeout(ready, 350); }); setTimeout(ready, 7000); locks(); }
  var f = frame(); if (f) watch(f); else { var mo = new MutationObserver(function () { var x = frame(); if (x) { mo.disconnect(); watch(x); } }); mo.observe(d.documentElement, { childList: true, subtree: true }); }
  function late() { if (frame() || !load || done) return; load.classList.add('is-late'); if (msg) msg.innerHTML = 'The menu is taking longer than usual. <a href="' + location.pathname + '">Try again</a>, or call <a href="tel:+15852869995">(585) 286-9995</a> and we will take your order.'; }
  setTimeout(late, 14000); var sc = d.getElementById('dutchie--embed__script'); if (sc) sc.addEventListener('error', late); if (load && load.classList.contains('is-late')) late();

  /* the menu pins the page while its cart is open, so our own bars step aside */
  function locks() {
    var t = 0; function check() { t = 0; var s = getComputedStyle(B), fr = frame(), r = fr && fr.getBoundingClientRect(), fs = fr ? getComputedStyle(fr).position === 'fixed' || getComputedStyle(fr.parentNode).position === 'fixed' : false;
      B.classList.toggle('cart-open', s.position === 'fixed' || (fs && r.height >= W.innerHeight - 2)); }
    var q = function () { if (!t) t = setTimeout(check, 40); }; new MutationObserver(q).observe(B, { attributes: true, attributeFilter: ['style', 'class'] }); new MutationObserver(q).observe(d.documentElement, { attributes: true, attributeFilter: ['style', 'class'] });
    var fr = frame(); if (fr) { new MutationObserver(q).observe(fr, { attributes: true }); if (fr.parentNode) new MutationObserver(q).observe(fr.parentNode, { attributes: true }); }
  }
  /* on phones and tablets the menu's "Added to cart" sheet rises from the bottom, so our bar drops away until you scroll on */
  var y0 = 0, ty = 0; function back() { if (Math.abs(W.scrollY - y0) < 40) return; B.classList.remove('sheet-up'); W.removeEventListener('scroll', back); }
  W.addEventListener('message', function (e) { if (e.origin !== 'https://dutchie.com' || typeof e.data !== 'string' || e.data.indexOf('"add_to_cart"') < 0 || W.innerWidth > 1024) return; B.classList.add('sheet-up'); W.removeEventListener('scroll', back); clearTimeout(ty); ty = setTimeout(function () { y0 = W.scrollY; W.addEventListener('scroll', back, { passive: true }); }, 1500); });

  /* specials: mark the one on screen. Today's deal opens by itself unless the visitor came for another */
  var qk = d.querySelector('[data-quick]'); if (qk) { var cur = new URLSearchParams(location.search).get('dtche[path]'), hit = null; qk.querySelectorAll('li a').forEach(function (a) { var on = new URLSearchParams(a.search).get('dtche[path]') === cur; if (on) { hit = a; a.classList.add('is-on'); a.setAttribute('aria-current', 'true'); } });
    var today = qk.dataset.quick.split(' ')[new Date(new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })).getDay()]; if (cur !== today) d.querySelector('[data-quick-t]').innerHTML = hit ? '<b>' + hit.querySelector('b').textContent + '</b> is open below, ready to add.' : cur === 'specials' ? 'Every special is listed below.' : 'Straight to the products.'; }
  /* tinctures and topicals share a page: hide the button for the one on screen */
  var cat = new URLSearchParams(location.search).get('dtche[category]'); if (cat) { var on = d.querySelector('.swap span'); d.querySelectorAll('[data-swap]').forEach(function (a) { a.hidden = a.dataset.swap === cat; }); if (on) on.textContent = 'Showing ' + cat + '.'; }
})();

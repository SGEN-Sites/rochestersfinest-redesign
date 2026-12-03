/* deals.js: the weekly board starts with today, finished deals step aside, Green Wednesday goes in your calendar,
   and the pickup bars show where we are in the day. All on New York time. */
(function () {
  'use strict';
  var d = document, W = window, RF = W.RF || {}; var $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var ny = RF.ny || function () { return new Date(new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })); };
  var p2 = function (n) { return (n < 10 ? '0' : '') + n; }, iso = function (x) { return x.getFullYear() + '-' + p2(x.getMonth() + 1) + '-' + p2(x.getDate()); };

  /* today first, then the days that follow it */
  var b = $('[data-dl-board]');
  if (b) { var day = ny().getDay(), els = $$('.dl-day', b); els.sort(function (x, y) { return ((+x.dataset.day - day + 7) % 7) - ((+y.dataset.day - day + 7) % 7); }).forEach(function (el, i) { b.appendChild(el); el.classList.toggle('is-today', i === 0); var w = $('[data-dl-when]', el); if (w) w.textContent = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : ''; }); b.classList.add('is-sorted'); }

  /* a deal leaves the page the day after it ends */
  var now = iso(ny()); $$('[data-until]').forEach(function (el) { if (el.dataset.until < now) el.remove(); });
  $$('[data-dl-dated]').forEach(function (s) { if (!$('[data-until]', s)) s.hidden = true; });

  /* Green Wednesday in the visitor's own calendar */
  var ic = $('[data-dl-ics]');
  if (ic) {
    var n = ny(), at = null; for (var y = n.getFullYear(); !at; y++) { var f = new Date(y, 10, 1), th = 1 + (4 - f.getDay() + 7) % 7 + 21; if (n < new Date(y, 10, th - 1, 21)) at = new Date(y, 10, th - 1); }
    var wh = $('[data-gw-when]'); if (wh) wh.textContent = at.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) + ', from 9 AM';
    ic.hidden = false; ic.addEventListener('click', function () {
      var k = iso(at).replace(/-/g, ''), t = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Rochesters Finest//EN', 'BEGIN:VEVENT', 'UID:green-wednesday-' + k + '@rochestersfinestcannabis.com', 'DTSTAMP:' + k + 'T000000Z', 'DTSTART;TZID=America/New_York:' + k + 'T090000', 'DTEND;TZID=America/New_York:' + k + 'T210000', "SUMMARY:Green Wednesday at Rochester's Finest", 'LOCATION:74 Lake Ave\\, Rochester\\, NY 14608', 'DESCRIPTION:The day before Thanksgiving. 21+ with a valid photo ID.', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      var a = d.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/calendar' })); a.download = 'green-wednesday.ics'; d.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    });
  }

  /* where we are in the day, on the pickup bars */
  var bars = $$('[data-dl-bar]');
  if (bars.length) { var mark = function () { var t = ny(), h = t.getHours() + t.getMinutes() / 60, sun = t.getDay() === 0, any = false; bars.forEach(function (x) { var i = $('.dl-bar__n', x), o = +x.dataset.o, c = +x.dataset.c, on = (x.dataset.dlBar === 's') === sun && h > o && h < c; i.hidden = !on; if (on) { i.style.left = ((h - o) / (c - o) * 100).toFixed(2) + '%'; any = true; } x.classList.toggle('is-day', (x.dataset.dlBar === 's') === sun); }); var k = $('[data-dl-nowkey]'); if (k) k.hidden = !any; }; mark(); setInterval(mark, 30000); }
})();

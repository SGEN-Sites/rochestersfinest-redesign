// layout.mjs: the shell every page shares: announcement strip, header, mega menus, drawer, footer, sticky bar, age check.
import { esc, url, asset, icon, base, isPreview, menu, genImg, storeImg, cls } from './html.mjs';
import { skyline } from './svg.mjs';
import { status, weekOrder, dealLink, hoursTable, fin } from './parts.mjs';
import { brand, nav, footerCols, categories, menuTotal, guides, hours, weekdays, h12 } from '../content/site.mjs';

export const ORIGIN = brand.origin;
export const logo = (c = '', eager = false) => `<img class="${cls('logo', c)}" src="${asset('img/brand/logo-398.webp')}" srcset="${asset('img/brand/logo-398.webp')} 398w, ${asset('img/brand/logo-600.webp')} 600w" sizes="190px" width="795" height="438" alt="${esc(brand.name)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;

const dealBit = (d) => `${d.big} ${d.what}`;
const TICK = () => [
  [`<b data-today-deal>${esc('Today’s deal is on the board')}</b>`, '/deals/'],
  ['Veteran and first responder discounts', '/deals/veteran-first-responder/'],
  ['Online orders in under 5 minutes', '/pickup/'],
  ['The shelf price already includes tax', '/the-price-you-see/'],
  ['<span data-gw-tick>Green Wednesday</span>', '/deals/green-wednesday/'],
  ['New here? Pull up a couch', '/first-visit/'],
];
const ticker = () => { const row = TICK().map(([t, h]) => `<li><a href="${url(h)}">${t}</a></li>`).join(''); return `<div class="tick" data-tick role="region" aria-label="Announcements"><div class="tick__run"><ul role="list">${row}</ul><ul role="list" aria-hidden="true">${row.replace(/<a /g, '<a tabindex="-1" ')}</ul></div></div>`; };

// ---- mega menus ----
const megaShop = () => `<div class="mega__g mega__g--shop">
  <ul role="list" class="mcase">${categories.map((c) => `<li><a class="mcell" href="${url(`/shop/${c.slug}/`)}"><span class="mcell__p">${genImg(c.img, { sizes: '190px' })}</span><b>${esc(c.name)}</b><small>${c.count}</small></a></li>`).join('')}<li><a class="mcell mcell--all" href="${url('/shop/')}"><span class="mcell__p">${storeImg('sales-floor', { sizes: '190px' })}</span><b>Full menu</b><small>${menuTotal}</small></a></li></ul>
  <div class="mega__side"><ul role="list" class="mlist"><li><a href="${url('/shop/specials/')}">${icon('tag')}<span>Specials<small>Everything on sale right now</small></span></a></li><li><a href="${url('/shop/brands/')}">${icon('grid')}<span>Brands<small>Shop by who made it</small></span></a></li><li><a href="${url('/pickup/')}">${icon('bag')}<span>How pickup works<small>Order ahead, ready in 10 to 20 minutes</small></span></a></li><li><a href="${url('/gift-cards/')}">${icon('gift')}<span>Gift cards<small>$25, $50 and $100</small></span></a></li></ul></div></div>`;
const megaDeals = () => `<div class="mega__g mega__g--deals">
  <ol role="list" class="mweek">${weekOrder.map((d) => `<li data-day="${d.d}"><a href="${url('/deals/')}#${d.name.toLowerCase()}"><small>${d.name}</small><b>${esc(d.big)}</b><span>${esc(d.what)}</span></a></li>`).join('')}</ol>
  <div class="mega__side"><ul role="list" class="mlist"><li><a href="${url('/deals/clear-the-vault/')}">${icon('clock')}<span>Clear the Vault<small>10, 20 and 30% off, every day</small></span></a></li><li><a href="${url('/deals/veteran-first-responder/')}">${icon('shield')}<span>Veterans & first responders<small>Bring proof of service</small></span></a></li><li><a href="${url('/deals/green-wednesday/')}">${icon('cal')}<span>Green Wednesday<small>The night before Thanksgiving</small></span></a></li><li><a href="${url('/the-price-you-see/')}">${icon('check')}<span>The price you see<small>Tax is already in it</small></span></a></li></ul></div></div>`;
const megaAbout = () => `<div class="mega__g mega__g--about">
  <ul role="list" class="mlist mlist--2"><li><a href="${url('/about-us/')}">${icon('heart')}<span>About us<small>Who we are and what we stand for</small></span></a></li><li><a href="${url('/our-story/')}">${icon('book')}<span>Our story<small>Flour City, Flower City, Finest</small></span></a></li><li><a href="${url('/community/')}">${icon('users')}<span>Rochester's own<small>Women-owned, and for everyone</small></span></a></li><li><a href="${url('/reviews/')}">${icon('star')}<span>Reviews<small>${brand.rating} from ${brand.reviews} on Google</small></span></a></li><li><a href="${url('/events/')}">${icon('cal')}<span>Events<small>What is on at 74 Lake Ave</small></span></a></li><li><a href="${url('/first-visit/')}">${icon('couch')}<span>Your first visit<small>We have time</small></span></a></li></ul>
  <a class="mphoto" href="${url('/lounge/')}">${storeImg('mural', { sizes: '420px' })}<span><b>The Lounge</b><small>Black couches, a painted wall and no rush</small></span></a></div>`;
const megaLearn = () => `<div class="mega__g mega__g--learn"><ul role="list" class="mguide">${guides.map((g) => `<li><a href="${url(g.path)}"><span class="mguide__p">${genImg(g.img, { sizes: '200px' })}</span><b>${esc(g.t)}</b><small>${esc(g.d)}</small></a></li>`).join('')}</ul><div class="mega__side"><ul role="list" class="mlist"><li><a href="${url('/education/')}">${icon('book')}<span>The whole library<small>Six plain-language guides</small></span></a></li><li><a href="${url('/faq/')}">${icon('search')}<span>FAQ<small>ID, tax, parking, pickup</small></span></a></li></ul></div></div>`;
const MEGAS = { shop: megaShop, deals: megaDeals, about: megaAbout, learn: megaLearn };

const header = (p) => `<header class="${cls('hdr', p.heroOver && 'hdr--over')}" data-hdr><div class="hdr__bar wrap">
  <a class="hdr__logo" href="${url('/')}" aria-label="${esc(brand.short)}, home">${logo('', true)}</a>
  <nav class="hdr__nav" aria-label="Main"><ul role="list">${nav.map((n) => `<li${n.mega ? ' class="has-mega"' : ''}><a class="${cls('hdr__l', p.section === n.path && 'is-on')}" href="${url(n.path)}"${n.mega ? ` data-mega="${n.mega}" aria-haspopup="true" aria-expanded="false" aria-controls="mega-${n.mega}"` : ''}${p.section === n.path ? ' aria-current="true"' : ''}>${esc(n.label)}${n.mega ? icon('chev') : ''}</a></li>`).join('')}</ul></nav>
  <div class="hdr__r"><a class="hdr__stat" href="${url('/visit/')}">${status()}</a><a class="btn btn--leaf btn--sm hdr__cta" href="${url('/shop/')}">${icon('bag')}<span>Shop Now</span></a><button type="button" class="burger" data-drawer-open aria-expanded="false" aria-controls="drawer" aria-label="Open menu"><i></i><i></i><i></i></button></div>
</div>${Object.entries(MEGAS).map(([k, f]) => `<div class="mega" id="mega-${k}" data-mega-panel="${k}" hidden><div class="mega__in wrap">${f()}</div></div>`).join('')}</header>`;

const drawer = () => { const grp = (t, links) => `<details class="drw__g"><summary>${esc(t)}${icon('chev')}</summary><ul role="list">${links.map(([l, h]) => `<li><a href="${url(h)}">${esc(l)}</a></li>`).join('')}</ul></details>`;
  return `<div class="drw" id="drawer" data-drawer hidden><div class="drw__in"><div class="drw__top">${status('stat--lg')}<span>${esc(brand.street)}, Rochester</span></div>
  <nav aria-label="Menu">${grp('Shop', footerCols[0].links)}${grp('Deals', footerCols[1].links)}<a class="drw__l" href="${url('/lounge/')}">The Lounge</a>${grp('About', footerCols[3].links)}${grp('Learn', footerCols[4].links)}${grp('Visit', footerCols[2].links.filter(([l]) => l !== 'The Lounge'))}</nav>
  <div class="acts"><a class="btn btn--leaf" href="${url('/shop/')}">${icon('bag')}<span>Shop Now</span></a><a class="btn btn--glass" href="${url('/deals/')}">${icon('tag')}<span>Today's deals</span></a></div><p class="fine">${esc(brand.legalLine)}</p></div></div>`; };

// ---- sticky bar: four tiles, all alike, Shop Now first ----
const bar = () => `<nav class="sbar" data-sbar aria-label="Quick actions"><ul role="list">
  <li><a class="sbar__b" href="${url('/shop/')}">${icon('bag')}<span>Shop Now</span></a></li>
  <li><a class="sbar__b" href="tel:${brand.tel}">${icon('phone')}<span>Call</span></a></li>
  <li><a class="sbar__b" href="${brand.maps}" target="_blank" rel="noopener">${icon('route')}<span>Directions</span></a></li>
  <li><button type="button" class="sbar__b" data-hours-open aria-expanded="false" aria-controls="hours-pop">${icon('clock')}<span>Today's Hours</span></button></li>
</ul><div class="hpop" id="hours-pop" data-hours-pop hidden><div class="hpop__top">${status('stat--lg')}<button type="button" class="hpop__x" data-hours-close aria-label="Close hours">${icon('close')}</button></div>${hoursTable()}<p class="fine">${esc(brand.street)}, Rochester, NY ${brand.zip}. Online pickup closes 30 minutes before the doors do.</p></div></nav>`;

// ---- age check: 21+, then straight to where they were going ----
const gate = () => `<div class="gate" data-gate hidden><div class="gate__bg" aria-hidden="true"><img src="${asset('img/hero/falls-900.webp')}" srcset="${asset('img/hero/falls-900.webp')} 900w, ${asset('img/hero/falls-1920.webp')} 1920w" sizes="100vw" width="1920" height="1086" alt="" data-ai="generated" loading="lazy" decoding="async"></div>
  <div class="gate__card" role="dialog" aria-modal="true" aria-labelledby="gate-q"><i class="gate__lamp" aria-hidden="true"></i>${logo('gate__logo', true)}
    <div data-step="age"><h2 class="d3" id="gate-q">Are you 21 or older?</h2><p>You need to be, in New York. Please have your ID ready when you visit.</p><div class="acts"><button type="button" class="btn btn--leaf" data-gate-yes><span>Yes, I am 21 or older</span></button><button type="button" class="btn btn--glass" data-gate-no><span>No, not yet</span></button></div></div>
    <div data-step="deny" hidden><h2 class="d3" tabindex="-1">See you at 21.</h2><p>This site is only for adults 21 and older.</p><button type="button" class="more" data-gate-back>I pressed the wrong button ${icon('arrow')}</button></div>
    <div data-step="go" hidden><h2 class="d3">What brings you in?</h2><ul role="list" class="gate__go"><li><a href="${url('/shop/')}" data-gate-go>${icon('bag')}<b>Order pickup</b><small>The full menu, ready in 10 to 20 minutes</small></a></li><li><a href="${url('/deals/')}" data-gate-go>${icon('tag')}<b>Today's deals</b><small>Seven days, seven reasons</small></a></li><li><a href="${url('/first-visit/')}" data-gate-go>${icon('couch')}<b>First visit?</b><small>No rush, no wrong questions</small></a></li></ul><button type="button" class="more" data-gate-stay>Just looking around ${icon('arrow')}</button></div>
    <p class="fine">${esc(brand.legalLine)}</p></div></div>`;

const footer = (p) => `<footer class="ftr" data-ftr>
  <div class="ftr__news wrap"${p.noNews ? ' hidden' : ''}><div><h2 class="d3">Deals and specials, ${fin('finest first.')}</h2><p>One short note when something good lands. 21+ only.</p></div><form class="news" data-preview-form novalidate><label class="sr" for="news-e">Email address</label><input id="news-e" class="inp" type="email" required autocomplete="email" placeholder="Your email address"><button class="btn btn--leaf" type="submit"><span>Sign me up</span></button><p class="news__ok" role="status" hidden>Thanks. This is a design preview, so nothing was sent or saved.</p></form></div>
  <div class="ftr__sky" aria-hidden="true">${skyline()}</div>
  <div class="wrap ftr__g"><div class="ftr__me"><a href="${url('/')}" aria-label="${esc(brand.short)}, home">${logo()}</a><address>${esc(brand.street)}<br>Rochester, NY ${brand.zip}<br><a href="tel:${brand.tel}">${brand.phone}</a></address>${status()}<a class="ftr__ig" href="${brand.instagram}" target="_blank" rel="noopener">${icon('insta')} ${brand.handle}</a></div>
    <div class="ftr__cols">${footerCols.map((c) => `<details class="ftr__c" open><summary>${esc(c.h)}${icon('chev')}</summary><ul role="list">${c.links.map(([l, h]) => `<li><a href="${url(h)}">${esc(l)}</a></li>`).join('')}</ul></details>`).join('')}</div></div>
  <div class="wrap ftr__law"><p class="ftr__line">${esc(brand.legalLine)}</p><p>${esc(brand.warning)} ${esc(brand.hopeline)}</p><p class="ftr__lic"><b>License No. ${brand.license}</b><span><a href="${url('/privacy-policy/')}">Privacy</a><a href="${url('/terms-of-service/')}">Terms</a><a href="${url('/end-user-license-agreement/')}">EULA</a><a href="${url('/accessibility/')}">Accessibility</a><a href="${url('/sitemap/')}">Site map</a></span></p>
  <p class="ftr__note">Design preview, not the official website. Photos of the shop and products are the client's own. Scenes of the falls, the mills, the nursery and the glass cases are generated artwork, marked as such in the code. Map data © OpenStreetMap contributors.</p></div></footer>`;

// seams: a warm light leak between consecutive sections, the way light gets into a film canister
const SEAM = '<div class="leak" data-leak aria-hidden="true"><i></i><i></i></div>';
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
export function weave(html) {
  const re = /<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>|<(\/?)([a-zA-Z][\w:-]*)\b(?:"[^"]*"|'[^']*'|[^'">])*?(\/?)>/g;
  let depth = 0, m, cur = null; const top = [];
  while ((m = re.exec(html))) {
    if (m[0].startsWith('<!--') || m[1]) continue; const tag = m[3].toLowerCase();
    if (m[2] === '/') { depth--; if (depth < 0) return html; if (depth === 0 && cur) { cur.end = re.lastIndex; top.push(cur); cur = null; } continue; }
    if (m[4] === '/' || VOID.has(tag)) continue; if (depth === 0) cur = { tag, open: m[0] }; depth++;
  }
  if (depth !== 0) return html; let out = '', last = 0;
  for (let i = 0; i < top.length - 1; i++) if (top[i].tag === 'section' && top[i + 1].tag === 'section' && !/data-noseam/.test(top[i + 1].open)) { out += html.slice(last, top[i].end) + SEAM; last = top[i].end; }
  return out + html.slice(last);
}

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const storeLd = () => ({ '@context': 'https://schema.org', '@type': 'Store', '@id': ORIGIN + '/#store', name: brand.name, alternateName: brand.short, url: ORIGIN + '/', telephone: brand.tel, image: ORIGIN + '/assets/img/store/mural-1600.webp', logo: ORIGIN + '/assets/img/brand/logo.png', address: { '@type': 'PostalAddress', streetAddress: brand.street, addressLocality: 'Rochester', addressRegion: 'NY', postalCode: brand.zip, addressCountry: 'US' }, geo: { '@type': 'GeoCoordinates', latitude: brand.lat, longitude: brand.lng }, hasMap: brand.maps, openingHoursSpecification: hours.map((h, i) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS[i], opens: String(h.o).padStart(2, '0') + ':00', closes: String(h.c).padStart(2, '0') + ':00' })), paymentAccepted: 'Cash, Debit', sameAs: [brand.instagram], areaServed: ['Rochester, NY', 'Greece, NY', 'Irondequoit, NY'] });

// p: { path, title, description, main, section?, heroOver?, crumbs?, jsonld?, og?, bodyClass?, scripts?, noNews?, headExtra? }
export function page(p) {
  const canonical = ORIGIN + p.path; const og = ORIGIN + '/assets/' + (p.og || 'img/hero/share.jpg');
  const ld = [storeLd(), ...(p.jsonld || [])];
  if (p.crumbs?.length) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ...p.crumbs].map(([name, h], i) => ({ '@type': 'ListItem', position: i + 1, name, item: ORIGIN + (h || p.path) })) });
  const live = { base: base(), hours: hours.map((h) => [h.o, h.c]), deals: Object.fromEntries(weekdays.map((d) => [d.d, { t: dealBit(d), h: dealLink(d), b: d.big, w: 'on ' + d.what }])) };
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
${isPreview() ? '<meta name="robots" content="noindex, nofollow">\n' : ''}<link rel="canonical" href="${esc(canonical)}">
<meta name="theme-color" content="#111111">
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(brand.name)}"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.description)}"><meta property="og:url" content="${esc(canonical)}"><meta property="og:image" content="${esc(og)}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${asset('img/brand/icon-192.png')}" type="image/png"><link rel="apple-touch-icon" href="${asset('img/brand/icon-192.png')}">
<link rel="preload" href="${asset('fonts/Anton-latin.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${asset('fonts/Figtree-latin.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${asset('fonts/FinestScript-Bold.woff2')}" as="font" type="font/woff2" crossorigin>
${p.headExtra || ''}<link rel="stylesheet" href="${asset('css/site.css')}">
<script>(function(h){h.classList.add('js');try{var a=localStorage.getItem('rf.age21');if(a&&Date.now()-(+a)<2592000000)h.classList.add('age-ok');}catch(e){}setTimeout(function(){if(!window.RF||!window.RF.ok)h.classList.add('entered','reveal-all')},5000);})(document.documentElement);window.RF=${JSON.stringify(live).replace(/</g, '\\u003c')};</script>
<script defer src="${asset('js/site.js')}"></script>
<script defer src="${asset('js/fx.js')}"></script>
${(p.scripts || []).map((s) => `<script defer src="${asset('js/' + s)}"></script>\n`).join('')}${ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body class="${esc(p.bodyClass || '')}">
<a class="skip" href="#main">Skip to content</a>
${ticker()}
${header(p)}
${drawer()}
<main id="main" tabindex="-1">
${p.crumbs?.length && !p.noCrumbs ? `<nav class="crumb wrap" aria-label="Breadcrumb"><ol role="list"><li><a href="${url('/')}">Home</a></li>${p.crumbs.map(([n, h], i) => (i === p.crumbs.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="${url(h)}">${esc(n)}</a></li>`)).join('')}</ol></nav>` : ''}
${weave(p.main)}
</main>
${footer(p)}
${bar()}
${gate()}
</body>
</html>`;
}
export { menu, h12 };

// near.mjs: three pages for the people who come from next door: Greece, Irondequoit and High Falls.
// The routes are traced on OpenStreetMap streets (the same data as the map), so the gold line is the road you drive or walk.
import { esc, url, asset, icon, storeImg, obj, cls } from '../lib/html.mjs';
import { btn, more, actions, head, hl, phero, film, pcard, product, capturedNote, faqList, faqLd, hoursTable, status } from '../lib/parts.mjs';
import { NEAR_LABELS, vaultCard, standingCard } from '../lib/scenes.mjs';
import { streetMap } from '../lib/svg.mjs';
import { brand } from '../content/site.mjs';

const ROUTE = {
  greece: 'M2.7 80.4L109.4 97.8L123.7 102.5L167.8 122.7L212.8 147.9L235.5 162.7L278.8 198.5L280.2 201.2L346.4 258.3L325 373.5L323.3 388.9L305.1 496.2L300.5 540.5L300.8 576L309.3 611.7L372.8 781.5L416.9 858.9',
  irondequoit: 'M990.1 258.1L848 305.5L818.8 312.2L683.5 325.2L536.5 329.2L522 328L504.5 322.2L417.4 269.6L401.8 266.7L364.4 268L354.4 264.7L346.4 258.3L325 373.5L304.8 498.3L303 520.3L303.2 577.1L312 612.8L373.6 778.5L416.9 858.9',
  falls: 'M762.4 669.9L699.1 605.5L687.2 596.1L680.8 589.3L603.9 499.2L600.2 494.5L577.1 449.9',
};
// pl-hm: not on phones, where the lettering is drawn larger. pl-hd: phones only
const WIDE = [['Lake Ave', 280, 640, 72], ['Ridge Road West', 172, 176, 34, 'pl-hm'], ['Ridge Road West', 176, 222, 36, 'pl-hd'], ['East Ridge Road', 770, 200, -8], ['NY-104', 830, 350, -10], ['Driving Park Ave', 130, 518, 0, 'pl-hm'], ['St Paul St', 596, 640, 70, 'pl-hm'], ['Genesee River', 424, 440, 78, 'w']];
const NEAR = NEAR_LABELS.filter((l) => !['Upper Falls Blvd', 'State St', 'Inner Loop'].includes(l[0])).map((l) => (l[0] === 'Lyell Ave' ? ['Lyell Ave', 410, 482, 0] : l)).concat([['State St', 648, 614, 48]]);
// the drawn map with the route on top of the streets and under the pins
const routed = (key, kind, labels, title) => streetMap({ kind, labels, title }).replace(/x="388" y="821\.7"/, 'x="376" y="856"').replace('<g class="smap__falls"', `<path class="pl-route__c" d="${ROUTE[key]}"/><path class="pl-route" pathLength="1" d="${ROUTE[key]}"/><g class="smap__falls"`);
const mapBox = (key, kind, labels, title, c = '') => `<div class="${cls('pl-map', c)}" data-seen><div class="pl-map__m">${routed(key, kind, labels, title)}</div><a class="pl-map__go" href="${brand.maps}" target="_blank" rel="noopener">${icon('route')}<span><b>${esc(brand.street)}</b>Open in Google Maps</span>${icon('arrow-ne')}</a></div>`;
const credit = '<p class="pl-cred">Map data © OpenStreetMap contributors</p>';
// today's deal, filled in by site.js from New York time
const today = (line) => `<a class="pl-today" href="${url('/deals/')}" data-deal-link><span class="pl-today__k"><span data-today-name>Today</span> at the shop</span><b data-today-big>A deal every day</b><span data-today-what>on the board at 74 Lake</span><i>${esc(line)}</i>${icon('arrow')}</a>`;
const turns = (list) => `<ol role="list" class="pl-turns">${list.map(([t, p], i) => `<li data-in style="--d:${i * 0.08}s"><b>${i + 1}</b><div><h3 class="d4">${esc(t)}</h3><p>${p}</p></div></li>`).join('')}</ol>`;
const shelf = (ids, n) => `<div class="table"><div class="table__in">${film(ids.map((id, i) => { const p = product(id); return pcard(p, { n: i + 1, circle: !!p.staff }); }).join(''), { c: `film--n${n}` })}</div></div>${capturedNote}`;
// Greece: a road sign on two posts that reach down into the next section
const sign = `<div class="pl-hwy" aria-hidden="true"><div class="pl-hwy__p"><span>From Ridge Road</span><b>74 Lake Ave</b><span class="pl-hwy__d">2 miles${icon('arrow')}</span></div></div>`;
// Irondequoit: a bridge in the same line as the shop's skyline, with headlights heading west
const bridge = (() => { const N = 7, W = 200, D = 78, B = 262; let a = '', t = '', l = '';
  // height of the arch at a given distance from the left pier, so each upright stops on the curve
  const arch = (px) => { let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const u = (lo + hi) / 2, v = 1 - u; if (18 * v ** 3 + 3 * 34 * u * v * v + 3 * (W - 16) * u * u * v + W * u ** 3 < px) lo = u; else hi = u; } return B - 3 * lo * (1 - lo) * (B - 128); };
  for (let i = 0; i < N; i++) { const x = i * W; a += `<path d="M${x} ${D}V${B + 30}h18V${B}C${x + 34} 128 ${x + W - 16} 128 ${x + W} ${B}V${D}Z"/>`; for (let k = 1; k < 8; k++) { const px = 18 + (k / 8) * (W - 18); t += `<path d="M${(x + px).toFixed(1)} ${D}V${arch(px).toFixed(1)}"/>`; } l += `<path d="M${x + 9} ${D - 12}V22q0 -8 8 -8h12"/><circle class="pl-br__h" cx="${x + 31}" cy="17" r="13"/><circle class="pl-br__l" cx="${x + 31}" cy="17" r="4"/>`; }
  return `<svg class="pl-br" viewBox="0 0 1400 330" preserveAspectRatio="xMinYMid meet" aria-hidden="true" focusable="false"><g fill="#131311" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round">${a}</g><g fill="none" stroke="currentColor" stroke-width="1.2" opacity=".55">${t}</g><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M0 ${D}H1400M0 ${D - 12}H1400"/>${l}</g><g class="pl-br__c"><circle cx="1440" cy="${D - 5}" r="3.4"/><circle cx="1450" cy="${D - 5}" r="3.4"/><circle cx="1900" cy="${D - 5}" r="3.4"/><circle cx="1910" cy="${D - 5}" r="3.4"/><circle cx="2500" cy="${D - 5}" r="3.4"/><circle cx="2510" cy="${D - 5}" r="3.4"/></g><g class="pl-br__w" fill="none" stroke-width="3" stroke-linecap="round"><path d="M40 304h120M240 312h190M520 302h90M700 312h210M1010 302h120M1210 312h150"/></g></svg>`; })();
// High Falls: the same dusk scene as the home page, still
const fallsImg = () => `<img src="${asset('img/hero/falls-1344.webp')}" srcset="${[900, 1344, 1920].map((w) => `${asset(`img/hero/falls-${w}.webp`)} ${w}w`).join(', ')}" sizes="(max-width: 1000px) 100vw, 64vw" width="1344" height="760" alt="High Falls on the Genesee River at dusk" data-ai="generated" fetchpriority="high" decoding="async">`;
const tel = `<a href="tel:${brand.tel}">${brand.phone}</a>`;
const GO = btn('Get directions', brand.maps, { ic: 'route', ext: true });

/* ---------------- Greece: one turn, so stock up ---------------- */
const greeceFaq = [
  ['Do you deliver to Greece?', 'Not at the moment. Order online and pick it up at 74 Lake Ave. It is usually ready in 10 to 20 minutes.'],
  ['What is the simplest way from Ridge Road?', 'Ridge Road West to Lake Ave, then south for about 2 miles. There is only one turn to remember.'],
  ['How late can I stop by after work?', 'Until 9 PM, Monday to Saturday, and 6 PM on Sunday. Online pickup finishes half an hour before that.'],
  ['Where do I park?', 'In the Lake Ave lot next to the building. It is free and there is plenty of room.'],
];
const greece = () => ({ path: '/dispensary-near-greece-ny/', section: '/visit/', title: "Dispensary Near Greece, NY | Rochester's Finest", description: 'Coming from Greece, NY? Ridge Road West to Lake Ave, then south to Rochester\'s Finest at 74. Order ahead, free parking, open until 9 PM Mon to Sat.', crumbs: [['Visit', '/visit/'], ['From Greece', '/dispensary-near-greece-ny/']], jsonld: [faqLd(greeceFaq)], bodyClass: 'pl',
  main: `${phero({ c: 'pl-nh pl-nh--g', h1: 'From Greece,|it is one turn.', p: 'Ridge Road West to Lake Ave, then about 2 miles straight down. Order before you leave and it is usually ready when you get here.', act: actions(btn('Order ahead', '/shop/', { ic: 'bag' }), btn('Get directions', brand.maps, { k: 'glass', ic: 'route', ext: true })), side: sign })}
<section class="band pl-route1" data-noseam><div class="wrap pl-rg">${mapBox('greece', 'wide', WIDE, "Map of the drive from Greece: Ridge Road West to Lake Ave, then south to Rochester's Finest", 'pl-map--tall')}${credit}<div class="pl-rt"><h2 class="d2" data-rise>The drive.</h2>${turns([['Ridge Road West, heading east', 'Also signed NY-104. Stay on it until you reach Lake Ave.'], ['Turn south on Lake Ave', 'You will pass Seneca Parkway, then Driving Park Ave.'], ['Pull in at 74', 'Park in the Lake Ave lot next to the building. If the signs start saying State St, you have just gone past us.']])}${status('stat--lg')}</div></div></section>
<section class="band band--char picks"><div class="wrap">${head({ h: 'Make it one trip.', p: 'If you are driving in, buy the size that saves you the next drive. These open right in the menu, with tax already in the price.', side: btn('Shop all flower', '/shop/flower/', { k: 'glass', ic: 'flower' }) })}${shelf(['cherry-pie', 'sour-diesel-jar', 'alpine-strawberry', 'mfny-cabo'], 4)}</div></section>
<section class="band"><div class="wrap two two--top"><div>${head({ h: 'Asked from|Greece.' })}${faqList(greeceFaq)}</div><div class="pl-stack">${today('Ask for it at the counter or add it to your order')}${standingCard(4)}</div></div></section>` });

/* ---------------- Irondequoit: over the bridge, so make the crossing count ---------------- */
const ironFaq = [
  ['Is there a dispensary close to Irondequoit?', "Rochester's Finest is at 74 Lake Ave, on the west side of the Genesee River. The Veterans Memorial Bridge is the straightforward way over."],
  ['What if the bridge is backed up?', 'Driving Park Ave also crosses the river and meets Lake Ave. Turn south there and you are closer to us than you were on 104.'],
  ['Do you deliver to Irondequoit?', 'Not at the moment. Online orders are for pickup at 74 Lake Ave.'],
  ['Can I use more than one deal in a visit?', `Ask at the counter. Every day has its own deal and the vault runs all week, so there is usually more than one thing to look at.`],
];
const irondequoit = () => ({ path: '/dispensary-near-irondequoit-ny/', section: '/visit/', title: "Dispensary Near Irondequoit | Rochester's Finest", description: 'From Irondequoit: NY-104 west over the Veterans Memorial Bridge, then south on Lake Ave to Rochester\'s Finest at 74. Deals every day, free parking. 21+.', crumbs: [['Visit', '/visit/'], ['From Irondequoit', '/dispensary-near-irondequoit-ny/']], jsonld: [faqLd(ironFaq)], bodyClass: 'pl',
  main: `${phero({ c: 'pl-nh pl-nh--b', h1: 'Over the bridge,|then south.', p: 'NY-104 west across the Genesee, off at Lake Ave, and about 2 miles down to 74.', act: actions(GO, btn('Deals by weekday', '/deals/', { k: 'glass', ic: 'cal' })), obj: `<div class="pl-brw" data-depth="-.05">${bridge}</div>` })}
<section class="pl-span" data-noseam><div class="wrap">${mapBox('irondequoit', 'wide', WIDE.filter((l) => l[0] !== 'Ridge Road West'), "Map of the drive from Irondequoit: NY-104 west over the Veterans Memorial Bridge to Lake Ave, then south to Rochester's Finest", 'pl-map--wide')}${credit}${turns([['NY-104 west', 'Get on from Irondequoit and stay with it toward the river.'], ['Cross the Veterans Memorial Bridge', 'The Genesee is underneath you, on its way from High Falls to the lake.'], ['Off at Lake Ave, head south', 'Past Seneca Parkway and Driving Park Ave. We are at 74, with free parking in the Lake Ave lot next to the building.']])}<div class="pl-span__o"><p class="pl-span__h">Order before<br>you cross</p><p>Online orders are usually ready in 10 to 20 minutes.</p>${actions(btn('Order ahead', '/shop/', { ic: 'bag' }))}</div></div></section>
<section class="band band--char"><div class="wrap">${head({ h: 'Make the|crossing count.', p: 'You came over a river for this, so here is everything that is marked down when you arrive.' })}<div class="pl-deals">${today('There is a new one every day, so check before you set off')}${vaultCard()}${standingCard(4)}</div></div></section>
<section class="band"><div class="wrap two two--top"><div>${head({ h: 'Asked from|Irondequoit.' })}${faqList(ironFaq)}</div><div class="pl-come"><h2 class="d3">Hours</h2>${status('stat--lg')}${hoursTable()}${actions(btn('Order ahead', '/shop/', { ic: 'bag' }), btn('Call us', `tel:${brand.tel}`, { k: 'glass', ic: 'phone' }))}</div></div></section>` });

/* ---------------- High Falls: on foot, so travel light ---------------- */
const fallsFaq = [
  ['Can I walk from High Falls?', 'Yes. It is about 0.6 mile up State St and Lake Ave, on ordinary city sidewalks.'],
  ['Can I open it on the way back?', 'Please keep it sealed for the walk. Cannabis smoke follows the same no-smoking signs as tobacco, and nobody may use cannabis in a vehicle.'],
  ['I am only visiting Rochester. Can I shop?', 'Yes. Bring a passport, a US driver license or a state ID that shows you are 21 or older. Whatever you buy has to stay in New York.'],
  ['Is there anything to see on the way?', 'The falls themselves: 96 feet of the Genesee, in the middle of downtown. See them first, then walk up to us.'],
];
const falls = () => ({ path: '/dispensary-near-high-falls-rochester/', section: '/visit/', title: "Dispensary Near High Falls | Rochester's Finest", description: 'About 0.6 mile on foot from High Falls: up State St, which becomes Lake Ave, to Rochester\'s Finest at 74. Small picks to carry and a couch to sit on. 21+.', crumbs: [['Visit', '/visit/'], ['From High Falls', '/dispensary-near-high-falls-rochester/']], jsonld: [faqLd(fallsFaq)], bodyClass: 'pl',
  main: `${phero({ c: 'pl-nh pl-split pl-nh--f', h1: 'From the falls,|on foot.', p: 'See the water, then walk up State St. It turns into Lake Ave and brings you to our door.', act: actions(btn('Get walking directions', brand.maps, { ic: 'route', ext: true }), btn('The Lounge', '/lounge/', { k: 'glass', ic: 'couch' })), img: fallsImg() })}
<section class="band pl-foot" data-noseam><div class="wrap pl-rg pl-rg--r"><div class="pl-rt"><div class="pl-dist"><h2 class="d2" data-rise>The walk.</h2><p><b>0.6</b> mile</p></div>${turns([['Start at the falls', 'From the High Falls side of the gorge, make your way over to State St.'], ['North on State St', 'The river is on your right the whole way, behind the buildings.'], ['Keep going at Lyell Ave', 'State St becomes Lake Ave at this corner. You have not taken a wrong turn.'], ['74 is just past the corner', 'Come in, show your ID and take the weight off your feet.']])}</div>${mapBox('falls', 'near', NEAR, "Map of the walk from High Falls: north on State Street, which becomes Lake Ave, to Rochester's Finest", 'pl-map--near')}${credit}</div></section>
<section class="band band--char picks pl-light"><div class="wrap"><span class="pl-light__o" data-depth="-.12" aria-hidden="true">${obj('preroll', { sizes: '(max-width: 700px) 120px, 240px' })}</span>${head({ h: 'Travel light.', p: 'Small things that fit in a jacket pocket for the walk back. Keep them sealed until you are somewhere you can enjoy them.' })}${shelf(['alien-og', 'gron-dark-mini', 'elements-papers', 'finest-lighter'], 4)}</div></section>
<section class="band"><div class="wrap two two--top"><div>${head({ h: 'Asked on|the sidewalk.' })}${faqList(fallsFaq)}${today('The deal for the day you arrive')}</div><div class="pl-seat"><figure data-dev>${storeImg('mural', { alt: 'The painted mural in the lounge with the black leather couch under it', sizes: '(max-width: 900px) 100vw, 620px' })}</figure><p class="lead">There is a couch at the end of this walk, and the <span class="pl-nb">Wi-Fi</span> is free.</p></div></div></section>` });

export default () => [greece(), irondequoit(), falls()];

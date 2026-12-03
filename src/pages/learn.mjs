// learn.mjs: the education library, the six guides that keep their old addresses, and the FAQ.
// Rules here: plain words, nothing that reads as a health claim, and every guide teaches with its own device.
import { esc, url, icon, menu, asset, genImg, storeImg, packshot, obj, otd, usd, cls } from '../lib/html.mjs';
import { btn, more, actions, head, hl, film, pcard, product, phero, faqLd, closer, capturedNote } from '../lib/parts.mjs';
import { guides } from '../lib/scenes.mjs';
import { grease } from '../lib/svg.mjs';
import { ORIGIN } from '../lib/layout.mjs';
import { brand, categories, faqs as baseFaqs } from '../content/site.mjs';

const P = {
  start: '/beginners-guide/', can: '/understanding-cannabinoids/', terp: '/terpene-profile/',
  strain: '/understanding-different-cannabis-strains-indica-sativa-and-hybrid-explained-2/',
  oil: '/the-benefits-of-cbd-oil-a-comprehensive-guide-to-its-uses-and-effects-2/',
  cbd: '/cbd-for-stress-relief-how-cannabidiol-can-help-you-find-calm-in-a-hectic-world-2/',
};
const G = Object.fromEntries(guides.map((g) => [g.path, g]));
const a = (href, t) => `<a href="${url(href)}">${t}</a>`;
const tel = `<a href="tel:${brand.tel}">${brand.phone}</a>`;

// ---------- pieces every guide shares ----------
const minute = (items, o = '') => `<div class="ln-minw"><div class="wrap"><div class="${cls('ln-min', o && 'ln-min--couch')}"><h2 class="ln-min__h">${icon('clock')}<span>In one minute</span></h2><ul role="list">${items.map((t) => `<li>${t}</li>`).join('')}</ul>${o}</div></div></div>`;
const row = (id) => { const p = product(id); return `<li><a class="ln-prow" href="${menu(p.cat, { product: p.cname })}"><span class="ln-prow__p">${packshot(p.id, '')}</span><span class="ln-prow__t"><b>${esc(p.name)}</b><small>${esc(p.maker)}</small><span>${usd(otd(p.s || p.p, p.kind))} with tax</span></span>${icon('chev')}</a></li>`; };
const side = ({ h, p = '', ids = [], links = [] }) => `<aside class="ln-side"><div class="ln-note"><h2 class="d4">${esc(h)}</h2>${p ? `<p>${p}</p>` : ''}${ids.length ? `<ul role="list" class="ln-prows">${ids.map(row).join('')}</ul>` : ''}<div class="ln-note__l">${links.map(([t, href]) => more(t, href)).join('')}</div></div><p class="ln-ask">${icon('phone')}<span>Rather ask a person? ${tel}</span></p></aside>`;
const qa = (items) => `<div class="faq">${items.map(([q, t], i) => `<details class="faq__i"${i === 0 ? ' open' : ''}><summary><span>${esc(q)}</span>${icon('chev')}</summary><div class="faq__a"><p>${t}</p></div></details>`).join('')}</div>`;
// the strains guide shows its three buds, so the beginner's frame takes the jars
const pic = (g) => ({ [P.start]: 'case-flower', [P.strain]: 'learn-strains' })[g.path] || g.img;
const next = (path, label = 'Up next') => { const g = G[path], im = pic(g); return `<section class="band ln-nextw"><div class="wrap"><a class="ln-next" href="${url(g.path)}"><span class="ln-next__p">${genImg(im, { sizes: '(max-width: 800px) 100vw, 720px' })}</span><span class="ln-next__t"><small>${esc(label)}</small><b class="d2">${esc(g.t)}</b><span class="lead">${esc(g.d)}</span><span class="more">Read it ${icon('arrow')}</span></span></a><p class="ln-back">${more('Back to the library', '/education/')}</p></div></section>`; };
// words on the left, three real products on the light table
const split = ({ h, p, extra = '', ids }) => `<div class="ln-split"><div class="ln-split__t">${head({ h, p })}${extra}</div><div class="ln-split__f"><div class="table"><div class="table__in">${film(ids.map((id, i) => pcard(product(id), { n: i + 1, circle: !!product(id).staff })).join(''), { c: 'film--n3' })}</div></div>${capturedNote}</div></div>`;

// one guide = one page object
const guide = ({ path, crumb, title, description, h1, lead, img, pic = `gen/${G[path].img}-1440.webp`, hero = '', faq, main, nextPath }) => ({
  path, section: '/education/', title, description, bodyClass: 'learn', scripts: ['learn.js'], crumbs: [['Learn', '/education/'], [crumb, path]],
  jsonld: [{ '@context': 'https://schema.org', '@type': 'Article', headline: title.split(' | ')[0], description, mainEntityOfPage: ORIGIN + path, image: `${ORIGIN}/assets/img/${pic}`, inLanguage: 'en-US', isPartOf: { '@type': 'CollectionPage', name: 'Education library', url: `${ORIGIN}/education/` }, publisher: { '@type': 'Organization', name: "Rochester's Finest Cannabis Dispensary", url: `${ORIGIN}/` } }, faqLd(faq)],
  main: `${phero({ h1, p: lead, img: img || genImg(G[path].img, { sizes: '100vw', eager: true }), c: cls('ln-hero', hero) })}${main}${next(nextPath)}`,
});

// ---------- 1. the beginner's guide: a path with five stops, and a label you can take apart ----------
const FORMATS = [
  ['flower', 'Flower', 'Dried buds, smoked or vaporized.', 'Within minutes', 'flower'],
  ['roll', 'Pre-rolls', 'Flower that is already rolled.', 'Within minutes', 'pre-rolls'],
  ['vape', 'Vapes', 'Oil warmed by a small battery.', 'Within minutes', 'vapes'],
  ['bar', 'Edibles', 'Gummies, chocolate and drinks.', '30 minutes to 2 hours, and it lasts longer', 'edibles'],
  ['drop', 'Tinctures', 'Drops you measure yourself.', 'It varies. Wait as you would with an edible', 'tinctures-topicals'],
  ['jar', 'Concentrates', 'Strong extracts such as rosin.', 'Within minutes, and strong. Not a first stop', 'concentrates'],
];
const LABEL = [
  ['1', 'What it is, and how much', 'The product type and the net weight. Most flower comes in 3.5 grams, called an eighth.'],
  ['2', 'Total THC', 'How strong it is. On flower it is a percentage. On edibles it is milligrams, per piece and per package.'],
  ['3', 'Total CBD', 'Usually tiny on flower. On drops, balms and some edibles it can be the bigger number.'],
  ['4', 'Top terpenes', `The compounds behind the smell. Not every label lists them. ${a(P.terp, 'Learn them by nose')}.`],
  ['5', 'Dates', 'When it was packaged, and when it expires. A shop cannot sell it after that.'],
  ['6', 'Batch number and lab results', 'Every batch is tested before it is sold. The code opens the lab results.'],
  ['7', 'State symbol and warnings', 'The New York State cannabis symbol, with THC and 21+ marks. Every legal package has one.'],
];
const labelArt = `<div class="ln-dec" data-ln-pair><div class="ln-lab" aria-hidden="true"><p class="ln-lab__s">Sample label, not a real product</p>
  <div class="ln-f" data-k="1"><b>Flower</b><span>Net weight 3.5 g (0.12 oz)</span><i>1</i></div>
  <div class="ln-f2"><div class="ln-f" data-k="2"><small>Total THC</small><b class="ln-f__n">24.6%</b><i>2</i></div><div class="ln-f" data-k="3"><small>Total CBD</small><b class="ln-f__n">0.06%</b><i>3</i></div></div>
  <div class="ln-f" data-k="4"><small>Top terpenes</small><span>Limonene, caryophyllene, myrcene</span><i>4</i></div>
  <div class="ln-f2"><div class="ln-f" data-k="5"><small>Packaged</small><span>10/14/26</span><small>Expires</small><span>10/14/27</span><i>5</i></div><div class="ln-f" data-k="6"><span class="ln-qr"></span><small>Batch 0412</small><i>6</i></div></div>
  <div class="ln-f ln-f--w" data-k="7"><span class="ln-sym">State symbol</span><span>For adults 21 and over. Keep out of reach of children and pets.</span><i>7</i></div></div>
  <ol class="ln-notes" role="list">${LABEL.map(([k, t, d]) => `<li data-k="${k}" tabindex="0"><i>${k}</i><div><h3>${esc(t)}</h3><p>${d}</p></div></li>`).join('')}</ol></div>`;
const stop = (n, id, h, inner) => `<li class="ln-stop" id="${id}"><span class="ln-stop__n" aria-hidden="true">${n}</span><div class="ln-stop__b"><h2 class="d3">${esc(h)}</h2>${inner}</div></li>`;
const START_FAQ = [
  ['How much should I take the first time?', "New York's Office of Cannabis Management suggests 2.5 mg of THC for a first edible. Then wait at least two hours before you decide on more. With flower or a vape, take one puff, stop and see."],
  ['Why do edibles feel so different?', 'They have to be digested first. That makes them slower to start and longer to finish than smoking or vaping.'],
  ['Can I just come in and ask?', 'Please do. Tell us it is your first time and we will start from the beginning, on the couch if you like.'],
];
const beginner = guide({
  path: P.start, crumb: "Beginner's guide", nextPath: P.can, faq: START_FAQ,
  title: "Cannabis for Beginners: A Plain Guide | Rochester's Finest", description: "New to cannabis? Formats, THC and CBD, how to read a New York label, how much to start with and how long to wait. From Rochester's Finest, 74 Lake Ave. 21+.",
  h1: "The beginner's|guide.", lead: 'Everything we would tell you on the couch, written down.', hero: 'ln-hero--couch', pic: 'store/mural-1600.webp',
  img: `<picture><source media="(max-width: 700px)" srcset="${asset('img/store/mural-900.webp')}"><source media="(max-width: 1000px)" srcset="${asset('img/store/mural-1600.webp')}">${storeImg('mural-wall', { sizes: '100vw', eager: true, alt: "The painted mural in the lounge at Rochester's Finest" })}</picture>`,
  main: `${minute(['THC is the part that gets you high. CBD does not get you high the same way.', 'Start with a small amount. You can always have more later, never less.', 'Edibles are slow. Wait at least two hours before you have another.', 'Be 21, bring a photo ID and ask us anything.'], `<img class="ln-couch" src="${asset('img/store/couch-cut.webp')}" width="1200" height="779" alt="" decoding="async">`)}
<section class="band ln-first" data-noseam><div class="wrap ln-art"><div class="ln-col"><div class="prose"><h2>What cannabis is</h2><p>Cannabis is a plant people have used for a very long time. Today it is legal for adults in New York, sold by licensed shops and tested by a lab before it reaches a shelf.</p><p>The plant makes natural compounds called ${a(P.can, 'cannabinoids')}. THC and CBD are the two you will hear about most. They act on a system your body already has, called the endocannabinoid system.</p></div>
<table class="ln-vs"><caption class="sr">THC and CBD compared</caption><thead><tr><td></td><th scope="col">THC</th><th scope="col">CBD</th></tr></thead><tbody><tr><th scope="row">Does it get you high?</th><td>Yes</td><td>Not the way THC does</td></tr><tr><th scope="row">What can it change?</th><td>Mood, sense of time, focus, coordination and reaction time</td><td>It can still have side effects, and it can interact with medicines</td></tr><tr><th scope="row">Too much can mean</th><td>Feeling sleepy, dizzy or anxious, with a faster heartbeat</td><td>Tiredness, dry mouth or an upset stomach</td></tr><tr><th scope="row">Where is it?</th><td>Almost everything on the menu</td><td>Some drops, balms and edibles</td></tr></tbody></table></div>
${side({ h: 'Easy to measure', p: 'Three you can have a little at a time.', ids: ['everyday-drops', 'wyld-elderberry', 'gron-dark-mini'], links: [['Open the full menu', '/shop/'], ['Your first visit', '/first-visit/']] })}</div></section>
<section class="band band--char ln-steps"><div class="wrap">${head({ h: 'Five stops,|in order.' })}<ol class="ln-path" role="list">
${stop(1, 'formats', 'Pick a format', `<p>The same plant comes to you in a lot of ways. The big difference is how soon you feel it.</p><div class="ln-fmt">${FORMATS.map(([ic, n, d, t, s]) => `<a href="${url(`/shop/${s}/`)}">${icon(ic)}<span class="ln-fmt__n"><b>${esc(n)}</b><span>${esc(d)}</span></span><span class="ln-fmt__t"><small>You may feel it</small>${esc(t)}</span>${icon('arrow')}</a>`).join('')}</div>`)}
${stop(2, 'label', 'Read the label', `<p>Every licensed package in New York carries the same basic facts. Once you can read one, you can read them all.</p>${labelArt}`)}
${stop(3, 'start-low', 'Start low', `<div class="ln-low"><div><p>In New York one serving of an edible can hold up to 10 mg of THC, and one package up to 100 mg. A whole serving is a lot for a first try.</p><p>New York's Office of Cannabis Management suggests 2.5 mg for a first edible. That is a quarter of one of these squares.</p><p>With flower or a vape, take one puff. Then stop and see.</p></div><figure class="ln-bar"><span class="ln-bar__b" aria-hidden="true">${'<i></i>'.repeat(9)}<i class="is-on"><em></em></i></span><figcaption><b>100 mg package.</b> Ten pieces, 10 mg each. The lit corner is 2.5 mg.</figcaption></figure></div>`)}
${stop(4, 'wait', 'Then wait', `<p>The most common mistake is having more because nothing seems to be happening. With an edible, give it time.</p><ol class="ln-time" role="list"><li><b>30 min</b><span>You may feel nothing yet</span></li><li><b>1 hour</b><span>It may be starting</span></li><li><b>2 hours</b><span>Now you can decide</span></li></ol>`)}
${stop(5, 'settle-in', 'Settle in, then lock it up', `<ul class="ln-ticks" role="list"><li>${icon('couch')}<span>Choose a place you know, with people you trust.</span></li><li>${icon('drop')}<span>Keep water close. Skip alcohol.</span></li><li>${icon('car')}<span>Do not drive or use machinery.</span></li><li>${icon('shield')}<span>Put it back in its own package, locked away from children and pets.</span></li></ul>`)}
</ol></div></section>
<section class="band"><div class="wrap two two--top"><div class="ln-warn" id="too-much"><h2 class="d3">If you had too much</h2><p>It can feel unpleasant, and for most people it passes with time.</p><ul><li>Stop, and sit or lie down somewhere quiet.</li><li>Sip water. Have someone stay with you.</li><li>Do not drive.</li></ul><p>If someone has chest pain, trouble breathing or will not wake up, <b>call 911</b>. For advice at any hour, call the Poison Center at <a href="tel:+18002221222">1-800-222-1222</a>.</p></div>
<div id="law"><h2 class="d3">The law, briefly</h2><ul class="ln-law" role="list"><li><b>21+</b><span>To buy, carry or use it, with a valid photo ID at the shop.</span></li><li><b>3 oz</b><span>Is the most cannabis an adult can carry in New York, plus up to 24 grams of concentrate.</span></li><li><b>No cars</b><span>Never in a vehicle, parked or moving. Elsewhere, smoking is allowed only where tobacco is.</span></li><li><b>Stay in state</b><span>It cannot cross a state line or go on a plane.</span></li></ul><p class="fine">Rules change. The state keeps the current ones at <a href="https://cannabis.ny.gov/" target="_blank" rel="noopener">cannabis.ny.gov</a>.</p></div></div>
<div class="wrap ln-faq">${head({ h: 'First-timers|ask us this.' })}${qa(START_FAQ)}</div></section>`,
});

// ---------- 2. cannabinoids: a ring you can turn ----------
const CANN = [
  ['thc', 'THC', 'Tetrahydrocannabinol', 'Yes', 'The one that gets you high. It can change your mood, your focus, your memory and how fast you react. More of it can bring drowsiness, dizziness, a faster heartbeat or worry.', 'Almost everything on the menu. Flower shows it as a percentage, edibles as milligrams.', ['Open flower', '/shop/flower/']],
  ['cbd', 'CBD', 'Cannabidiol', 'No', 'It does not get you high the way THC does. That does not make it nothing: it can have side effects, and it can interact with some medicines.', 'Drops, balms and some edibles, often next to a little THC.', ['Open tinctures and topicals', '/shop/tinctures-topicals/']],
  ['cbg', 'CBG', 'Cannabigerol', 'No', 'The plant makes an early form of this one first. As it grows, most of that turns into THC and CBD, so ripe flower has only a little left. Research on it is still early.', 'A few edibles that add it on purpose, such as a 3:1 chocolate bar with CBG and THC.', ['See that bar', menu('edibles', { product: product('gron-milk').cname })]],
  ['cbn', 'CBN', 'Cannabinol', 'Much weaker than THC', 'This is what THC slowly becomes as it meets air, light and time. Older flower has more of it. Research on it is still early.', 'Edibles that pair it with THC, such as our 2:1 elderberry gummies.', ['See those gummies', menu('edibles', { product: product('wyld-elderberry').cname })]],
  ['cbc', 'CBC', 'Cannabichromene', 'No', 'One of the quiet ones. Most plants make a little, and you will rarely see it on the front of a package. Research on it is still early.', 'The full lab results, further down the list.', ['Learn to read a label', `${P.start}#label`]],
];
const CAN_FAQ = [
  ['Is CBD legal for anyone to buy here?', 'You need to be 21 to buy anything in our shop, CBD included.'],
  ['Does a higher THC number mean better?', 'No. It means stronger. Smell, freshness, format and how much you have matter just as much.'],
  ['Why do two products with the same THC feel different?', 'Other compounds, how you take it, how much, and you. Everyone responds a little differently.'],
];
const arc = (i, n, r, w, gap = 3) => { const s = (i / n) * 360 - 90 - 180 / n + gap / 2, e = s + 360 / n - gap, q = (d, R) => [200 + R * Math.cos((d * Math.PI) / 180), 200 + R * Math.sin((d * Math.PI) / 180)].map((v) => v.toFixed(1)).join(' '); return `M${q(s, r)}A${r} ${r} 0 0 1 ${q(e, r)}L${q(e, r - w)}A${r - w} ${r - w} 0 0 0 ${q(s, r - w)}Z`; };
const ring = `<div class="ln-ring" data-ln-tabs><div class="ln-ring__w"><svg viewBox="0 0 400 400" aria-hidden="true">${CANN.map(([k], i) => `<path data-k="${k}" d="${arc(i, 5, 172, 30)}"/>`).join('')}</svg><span class="ln-ring__c" aria-hidden="true">${obj('bud', { sizes: '260px' })}</span>${CANN.map(([k, s], i) => `<a class="ln-ring__b" href="#${k}" data-tab="${k}" style="--a:${i * 72}deg">${s}</a>`).join('')}</div>
<div class="ln-ring__p">${CANN.map(([k, s, full, high, d, where, [lt, lh]]) => `<section class="ln-can" id="${k}" data-panel="${k}"><h3 class="d3">${s}</h3><p class="ln-can__f">${full}</p><p>${esc(d)}</p><dl><div><dt>Gets you high?</dt><dd>${esc(high)}</dd></div><div><dt>Where you will see it</dt><dd>${esc(where)}</dd></div></dl>${more(lt, lh)}</section>`).join('')}</div></div>`;
const cannabinoids = guide({
  path: P.can, crumb: 'Cannabinoids', nextPath: P.terp, faq: CAN_FAQ,
  title: "Cannabinoids Explained: THC, CBD, CBG | Rochester's Finest", description: "What THC, CBD, CBG, CBN and CBC are, which ones get you high, how to read total THC on a label and what the entourage effect means. Plain words, 21+.",
  h1: 'Meet the|cannabinoids.', lead: 'The plant makes them in tiny glassy glands, like the ones in this picture. Here is who is who.',
  main: `${minute(['Cannabinoids are natural compounds in the plant. THC and CBD are the two big ones.', 'THC gets you high. CBD does not, at least not the same way.', 'CBG, CBN and CBC show up in small amounts, and research on them is early.', 'A bigger THC number means stronger, not better.'])}
<section class="band ln-ringw" data-noseam><div class="wrap">${head({ h: 'Five of them,|one bud.', p: 'Pick one to see what it is and where you will meet it.' })}${ring}</div></section>
<section class="band band--char"><div class="wrap ln-art"><div class="ln-col prose"><h2 id="body">How your body reads them</h2><p>Your body makes its own version of these compounds. They are called endocannabinoids, and they work through two kinds of receptor.</p><ul><li><b>CB1</b> receptors are mostly in the brain and nervous system. THC fits these well.</li><li><b>CB2</b> receptors are mostly in the immune system and other tissue.</li></ul><p>Cannabinoids from the plant reach the same receptors. That is how cannabis can change how you feel.</p>
<h2 id="total-thc">Why flower has two THC numbers</h2><p>Raw flower holds very little THC. Most of it is <b>THCA</b>, which turns into THC when you heat it. Some weight is lost on the way. The usual sum looks like this.</p><div class="ln-sum" role="img" aria-label="Worked example. THCA 30 percent times 0.877, plus THC 0.9 percent, equals 27.2 percent total THC."><span><b>30%</b><small>THCA</small></span><i>x</i><span><b>0.877</b><small>after heat</small></span><i>+</i><span><b>0.9%</b><small>THC</small></span><i>=</i><span class="is-r"><b>27.2%</b><small>Total THC</small></span></div><p>Total THC is the number to compare.</p>
<h2 id="entourage">The entourage effect</h2><p>You will hear this phrase a lot. The idea is that cannabinoids and ${a(P.terp, 'terpenes')} act differently together than they do alone. It is a popular idea and scientists are still testing it. Treat it as a reason to look past the THC number, not as a promise.</p>
<h2 id="spectrum">Full, broad, isolate</h2><ul><li><b>Full spectrum</b> keeps what the plant had, including some THC.</li><li><b>Broad spectrum</b> keeps several compounds with the THC taken out.</li><li><b>Isolate</b> is one compound on its own.</li></ul></div>
${side({ h: 'More than THC', p: 'Three on our menu that name a second cannabinoid on the front.', ids: ['wyld-elderberry', 'gron-milk', 'everyday-drops'], links: [['Open edibles', '/shop/edibles/'], ['How ratios work', `${P.cbd}#ratios`]] })}</div></section>
<section class="band"><div class="wrap ln-faq">${head({ h: 'Good questions.' })}${qa(CAN_FAQ)}</div></section>`,
});

// ---------- 3. terpenes: a still life with five smells in it ----------
const SMELL = [
  ['1', 'limonene', 'Limonene', 'Citrus peel', 'Lemon, orange, a fresh zest.', 'Orange peel, juniper', 11.5, 57],
  ['2', 'linalool', 'Linalool', 'Lavender', 'Soft, floral, a little sweet.', 'Lavender, coriander seed', 23.5, 42],
  ['3', 'caryophyllene', 'Caryophyllene', 'Black pepper', 'Spicy and warm, a bit woody.', 'Pepper, cloves', 37.5, 74],
  ['4', 'myrcene', 'Myrcene', 'Hops', 'Earthy, herbal, a touch of musk.', 'Hops, thyme, lemongrass', 69, 68],
  ['5', 'pinene', 'Pinene', 'Pine needles', 'A walk in the woods.', 'Pine, rosemary', 75, 33],
];
const TERP_FAQ = [
  ['Can I smell it before I buy?', 'Yes. You can see and smell our products before you buy. Ask anyone at the counter. It is the best way to learn this.'],
  ['Will a terpene tell me how it feels?', 'Not for certain. Terpenes tell you about smell and taste. Claims about effects need more evidence than they have today.'],
  ['Do edibles have terpenes?', 'Some do. Products made with live resin or rosin keep more of them than products made with distillate.'],
];
const terpenes = guide({
  path: P.terp, crumb: 'Terpenes', nextPath: P.strain, faq: TERP_FAQ, pic: 'gen/learn-terpenes-1440.webp', img: genImg('case-flower', { sizes: '100vw', eager: true }),
  title: "Terpenes Explained by Smell | Rochester's Finest", description: 'Limonene, linalool, caryophyllene, myrcene and pinene, learned through citrus peel, lavender, pepper, hops and pine. How to read a terpene profile. 21+.',
  h1: 'Terpenes,|by nose.', lead: 'Terpenes are why one jar smells like lemon peel and the next like a pine forest.',
  main: `${minute(['Terpenes are natural compounds that give plants their smell and taste.', 'The same ones are in lemon peel, lavender, pepper, hops and pine.', 'Look at the top two or three on a label. They lead.', 'They tell you about smell. They cannot promise a feeling.'])}
<section class="band ln-nosew" id="smell" data-noseam><div class="wrap">${head({ h: 'Five smells|you already know.', p: 'Everything on this table shares something with a jar in our case. Tap a number.' })}</div>
<div class="wrap"><div class="ln-nose" data-ln-pair><figure class="ln-nose__p">${genImg('learn-terpenes', { alt: 'Lemon peel, lavender, peppercorns, a hop cone and a pine sprig laid out around a cannabis bud on dark glass', sizes: '(max-width: 1440px) 100vw, 1320px' })}${SMELL.map(([n, k, t, s, , , x, y]) => `<a class="ln-spot" href="#${k}" data-k="${n}" style="--x:${x}%;--y:${y}%" aria-label="${s}: ${t}">${n}</a>`).join('')}</figure>
<ol class="ln-smells" role="list">${SMELL.map(([n, k, t, s, d, also]) => `<li id="${k}" data-k="${n}" tabindex="0"><i>${n}</i><div><h3 class="d4">${s}</h3><p class="ln-smells__t">${t}</p><p>${d}</p><p class="ln-smells__a"><b>Also in</b> ${also.toLowerCase()}</p></div></li>`).join('')}</ol></div></div></section>
<section class="band band--char"><div class="wrap ln-art"><div class="ln-col"><div class="prose"><h2 id="profile">How to read a terpene profile</h2><p>Some packages list terpenes in order, with a percentage for each. The first few lead the smell. The total tells you how loud it is.</p></div>
<figure class="ln-prof"><figcaption>Sample profile, to show the layout</figcaption><ul role="list"><li style="--w:90%"><span>Limonene</span><b>0.9%</b><small>Citrus leads</small></li><li style="--w:60%"><span>Caryophyllene</span><b>0.6%</b><small>Pepper behind it</small></li><li style="--w:40%"><span>Myrcene</span><b>0.4%</b><small>Earthy underneath</small></li></ul><p><b>Total terpenes 2.3%</b></p></figure>
<div class="prose"><h2>Pick by smell, not by number</h2><p>Two jars can have the same THC and nothing else in common. If you like the smell of one, you have already learned something useful. Remember the top two terpenes and look for them next time.</p>
<h2 id="promise">What a terpene cannot promise</h2><p>You will read that one terpene does this and another does that. Researchers are still working out how terpenes and cannabinoids act together, so we leave those claims alone. Smell is a fact. A feeling is different for everyone.</p></div></div>
${side({ h: 'Smell it here', p: 'You can see and smell our products before you buy. Ask anyone at the counter.', ids: ['sour-diesel-jar', 'orange-z'], links: [['Open flower', '/shop/flower/'], ['Plan a visit', '/visit/']] })}</div></section>
<section class="band"><div class="wrap ln-faq">${head({ h: 'Asked over|an open jar.' })}${qa(TERP_FAQ)}</div></section>`,
});

// ---------- 4. indica, sativa, hybrid: three plants, then the same word on three products ----------
const blade = (l, w) => `M0 0C${w} ${-l * 0.32} ${w * 0.82} ${-l * 0.74} 0 ${-l}C${-w * 0.82} ${-l * 0.74} ${-w} ${-l * 0.32} 0 0`;
const leaf = (id, w) => `<symbol id="${id}" viewBox="-60 -62 120 84" overflow="visible">${[[-104, 0.42], [-70, 0.68], [-36, 0.88], [0, 1], [36, 0.88], [70, 0.68], [104, 0.42]].map(([r, s]) => `<path transform="rotate(${r})" d="${blade(58 * s, w * (0.6 + 0.4 * s))}"/>`).join('')}<path d="M0 0v20"/></symbol>`;
const plant = ({ id, w, H, rows, spread, size }) => { let g = ''; for (let i = 0; i < rows; i++) { const t = i / (rows - 1), y = 384 - H * (0.14 + t * 0.78), s = size * (1 - t * 0.48), x = spread * (1 - t * 0.72), r = 62 - t * 26; g += `<path d="M120 ${y + 12}Q${120 - x * 0.5} ${y + 8} ${120 - x} ${y - 10}M120 ${y + 12}Q${120 + x * 0.5} ${y + 8} ${120 + x} ${y - 10}"/><use href="#${id}" x="-60" y="-62" width="120" height="84" transform="translate(${120 - x} ${y - 16}) rotate(${-r}) scale(${s})"/><use href="#${id}" x="-60" y="-62" width="120" height="84" transform="translate(${120 + x} ${y - 16}) rotate(${r}) scale(${s})"/>`; } return `<svg class="ln-plant" viewBox="0 0 240 400" aria-hidden="true"><defs>${leaf(id, w)}</defs><path class="ln-plant__s" d="M120 392V${392 - H}"/>${g}<use href="#${id}" x="-60" y="-62" width="120" height="84" transform="translate(120 ${398 - H}) scale(${size * 0.62})"/><path class="ln-plant__g" d="M40 392h160"/></svg>`; };
const KINDS = [
  ['Indica', plant({ id: 'ln-li', w: 14.5, H: 214, rows: 4, spread: 64, size: 0.92 }), 'Short and bushy, with broad leaves and dense buds. Its roots are in the cool mountains of the Hindu Kush.', 'Evening', 'Granddaddy Purple, Bubba Kush'],
  ['Sativa', plant({ id: 'ln-ls', w: 5.2, H: 372, rows: 7, spread: 54, size: 0.78 }), 'Tall and loose, with narrow leaves and airy buds. It likes a warmer climate and a longer season.', 'Daytime', 'Durban Poison, Sour Diesel, Jack Herer'],
  ['Hybrid', plant({ id: 'ln-lh', w: 9.2, H: 292, rows: 5, spread: 58, size: 0.84 }), 'A cross of the two. Most of what is grown today has both in its family tree.', 'In between', 'Blue Dream, Wedding Cake'],
];
const STR_FAQ = [
  ['Are indica and sativa reliable guides to how I will feel?', 'No. They are habits of naming. What is in the product, how much you have and who you are matter more than the word.'],
  ['Then why does the menu still use them?', 'Because people ask for them, and they are a fast way to sort a long list. Use them to start, then read the rest of the label.'],
  ['What should I ask at the counter?', 'Tell us the smells you like, how strong you want it, how you want to take it and what you have tried before. That gets you further than one word.'],
];
const strains = guide({
  path: P.strain, crumb: 'Indica, sativa, hybrid', nextPath: P.oil, faq: STR_FAQ, hero: 'ln-hero--three', pic: 'gen/learn-strains-1440.webp', img: genImg('learn-strains', { sizes: '100vw', eager: true }),
  title: "Indica vs Sativa vs Hybrid | Rochester's Finest", description: "What indica, sativa and hybrid tell you about a plant, what they can't tell you about how you'll feel, and better questions to ask. Rochester's Finest, 21+.",
  h1: 'Indica, sativa,|hybrid.', lead: 'Three words on nearly every jar. Here is what they tell you, and what they do not.',
  main: `${minute(['The words began as names for how a plant grows.', 'Shops use them as a quick way to sort the shelf.', 'They cannot tell you how a product will feel to you.', 'THC, terpenes and your own notes tell you more.'])}
<section class="band ln-kindw" id="plants" data-noseam><div class="wrap">${head({ h: 'Three plants,|three shapes.' })}<div class="ln-kinds">${KINDS.map(([n, svg, d, say, names]) => `<article class="ln-kind"><div class="ln-kind__a">${svg}</div><div class="ln-kind__b"><h3 class="d3">${n}</h3><p>${d}</p><dl><div><dt>The old shorthand</dt><dd>${say}</dd></div><div><dt>Names you may hear</dt><dd>${names}</dd></div></dl></div></article>`).join('')}</div><p class="ln-habit">The shorthand is a habit. It is not a promise about how you will feel.</p></div></section>
<section class="band picks picks--cat" id="same-word"><div class="wrap">${split({ h: 'One word,|three products.', p: 'All three are marked indica on our menu. One is a gummy, one is a vape and one is a jar of rosin. The word cannot tell you how any of them will feel.', ids: ['wyld-elderberry', 'ejay-jelly-pancake', 'grape-ape-rosin'] })}</div></section>
<section class="band band--char"><div class="wrap ln-art"><div class="ln-col"><div class="prose"><h2>Even the names move around</h2><p>Blue Dream is usually called a hybrid. One of the pods on our menu with that name is marked sativa. Nobody is wrong. Growers and brands choose the word, and most plants today are a mix.</p></div>
<h2 class="d3 ln-h" id="better">Four better questions</h2><ol class="ln-four" role="list"><li><b>How strong is it?</b><span>Compare total THC on flower, or milligrams on an edible.</span></li><li><b>What does it smell like?</b><span>${a(P.terp, 'Terpenes')} tell jars apart better than the word does.</span></li><li><b>How will I take it?</b><span>A gummy and a pre-roll from one plant are two different evenings.</span></li><li><b>What did I like last time?</b><span>Write it down. Your own notes beat any label.</span></li></ol></div>
${side({ h: 'Compare for yourself', p: 'A sativa, a hybrid and an indica from the flower and pre-roll cases.', ids: ['orange-z', 'apple-fritter', 'cherry-pie'], links: [['Open flower', '/shop/flower/']] })}</div></section>
<section class="band"><div class="wrap ln-faq">${head({ h: 'Asked|every day.' })}${qa(STR_FAQ)}</div></section>`,
});

// ---------- 5. CBD oil: a dropper that does the math ----------
const dropper = `<svg class="ln-drop" viewBox="0 0 150 470" aria-hidden="true"><path class="b" d="M52 10q23-12 46 0v62q12 5 12 18v22H40V90q0-13 12-18z"/><path class="g" d="M58 112h34v246q0 14-8 26l-5 46q-4 8-8 0l-5-46q-8-12-8-26z"/><clipPath id="ln-dc"><path d="M61 112h28v246q0 13-8 25l-4 44h-4l-4-44q-8-12-8-25z"/></clipPath><g clip-path="url(#ln-dc)"><rect class="f" data-ln-fill x="56" y="158" width="40" height="290"/></g>${[['1 mL', 158], ['0.75', 218], ['0.5', 278], ['0.25', 338]].map(([t, y]) => `<path class="m" d="M78 ${y}h14"/><text x="104" y="${y + 5}">${t}</text>`).join('')}</svg>`;
const OIL_FAQ = [
  ['Does CBD oil get you high?', 'CBD on its own does not get you high the way THC does. Many of the oils in our shop also contain THC, so check both numbers on the front.'],
  ['What is a carrier oil?', 'The plain oil the extract is mixed into, such as coconut or hemp seed oil. It is listed in the ingredients, which matters if you have an allergy.'],
  ['Is it safe with my medicine?', 'CBD can interact with some medicines. Ask your doctor or pharmacist before you try it.'],
];
const oil = guide({
  path: P.oil, crumb: 'CBD oil', nextPath: P.cbd, faq: OIL_FAQ,
  title: "CBD Oil Explained: How to Read It | Rochester's Finest", description: "What CBD oil is, how to work out milligrams per drop, full spectrum versus isolate, side effects and what research does and doesn't show. Plain words, 21+.",
  h1: 'CBD oil,|explained.', lead: 'What is in the bottle, how to measure it and what nobody should promise you.',
  main: `${minute(['CBD oil is CBD mixed into a plain oil, such as coconut or hemp seed.', 'The label gives milligrams in the bottle. Divide by milliliters to get one dropper.', 'Check for THC too. Many oils have both.', 'CBD can have side effects and interact with medicines. Ask a doctor first.'])}
<section class="band ln-oilw" id="math" data-noseam><div class="wrap">${head({ h: 'Do the math|once.', p: 'Type in the two numbers on the bottle. It works for CBD or THC.' })}
<form class="ln-calc" data-ln-calc onsubmit="return false"><div class="ln-calc__d">${dropper}</div><div class="ln-calc__f"><label><span>Milligrams in the bottle</span><span class="ln-in"><input type="number" inputmode="decimal" min="1" max="10000" step="1" value="600" name="mg"><em>mg</em></span></label><label><span>Size of the bottle</span><span class="ln-in"><input type="number" inputmode="decimal" min="1" max="500" step="1" value="30" name="ml"><em>mL</em></span></label><fieldset><legend>How full is the dropper?</legend><div class="ln-seg">${[['0.25', 'A quarter'], ['0.5', 'Half'], ['1', 'Full, 1 mL']].map(([v, t], i) => `<label><input type="radio" name="d" value="${v}"${i === 0 ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div></fieldset></div>
<div class="ln-calc__r" aria-live="polite"><p><b data-ln-per>20 mg</b><span>in every milliliter</span></p><p class="is-big"><b data-ln-dose>5 mg</b><span>in the amount you picked</span></p><p><b data-ln-n>120</b><span>of those in the bottle</span></p></div></form><p class="fine">A worked example: 600 mg divided by 30 mL is 20 mg in each milliliter, so a quarter dropper holds 5 mg. Droppers vary, so check the marks on yours.</p></div></section>
<section class="band band--char"><div class="wrap ln-art"><div class="ln-col prose"><h2 id="what">What it is</h2><p>CBD is short for cannabidiol. It is one of the ${a(P.can, 'cannabinoids')} in the cannabis plant, and it can come from hemp too. The extract is mixed into a carrier oil so it can be measured.</p><p>You will also find CBD in capsules, edibles and balms. Drops are the easiest to measure. Balms are made to be rubbed in, not swallowed.</p>
<h2 id="spectrum">Three words on the front</h2><div class="ln-spec">${[['Full spectrum', 'Keeps what the plant had, including some THC.', [1, 1, 1, 1]], ['Broad spectrum', 'Keeps several compounds. The THC is taken out.', [0, 1, 1, 1]], ['Isolate', 'CBD on its own.', [0, 1, 0, 0]]].map(([t, d, b]) => `<div><span class="ln-spec__b" aria-hidden="true">${['THC', 'CBD', 'CBG', 'More'].map((x, i) => `<i class="${b[i] ? 'on' : ''}">${x}</i>`).join('')}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
<h2 id="research">What research does and does not show</h2><p>One prescription medicine made from purified CBD is approved in the United States, for certain seizure disorders. That approval covers that medicine only. Nothing on our shelves is that medicine.</p><p>You will find long lists of other uses online. Some are being studied. They are not proven to the same standard, so you will not read them here, and we do not sell CBD to treat anything.</p>
<h2 id="side-effects">Side effects to know</h2><ul><li>Dry mouth</li><li>Tiredness</li><li>Changes in appetite</li><li>An upset stomach</li></ul><p>CBD can interact with medicines. Talk to a doctor or pharmacist first, and do not use it if you are pregnant or breastfeeding. It is not for pets. Ask a vet.</p>
<h2>How to choose a bottle</h2><ol><li><b>Find the milligrams.</b> Per bottle and per milliliter.</li><li><b>Check for THC.</b> It may be there on purpose.</li><li><b>Scan for lab results.</b> Every batch we sell has been tested.</li><li><b>Read the ingredients.</b> Look for the carrier oil and anything you are allergic to.</li><li><b>Start low.</b> Then give it time before you change anything.</li></ol></div>
${side({ h: 'In our smallest case', p: 'Two you can measure or rub in.', ids: ['everyday-drops', 'bison-salve'], links: [['Open tinctures and topicals', '/shop/tinctures-topicals/'], ['How ratios work', `${P.cbd}#ratios`]] })}</div></section>
<section class="band"><div class="wrap ln-faq">${head({ h: 'Before you|buy a bottle.' })}${qa(OIL_FAQ)}</div></section>`,
});

// ---------- 6. CBD day to day: ratios, side by side ----------
const RATIOS = [['20:1', 20], ['3:1', 3], ['1:1', 1], ['1:3', 1 / 3]];
const CBD_FAQ = [
  ['What will CBD do for me?', 'We cannot promise anything, and nobody who sells it should. People respond differently, and the research is not settled.'],
  ['Can I take CBD and drive?', 'Many CBD products sold here also contain THC. Never drive after having THC.'],
  ['How long until I notice anything?', 'It depends on the format and on you, and you may notice nothing. With anything you swallow, wait at least two hours before you have more.'],
];
const everyday = guide({
  path: P.cbd, crumb: 'CBD day to day', nextPath: P.start, faq: CBD_FAQ,
  title: "CBD, THC and Ratios Explained | Rochester's Finest", description: 'What 1:1, 3:1 and 20:1 mean, why the order on the package matters, how to try CBD carefully and what the research says so far. No promises. 21+.',
  h1: 'CBD, day|to day.', lead: 'What people ask us about it, what we can tell you and what we will not pretend to know.',
  main: `${minute(['CBD does not get you high the way THC does. Many products have both.', 'A ratio tells you how much of each. The order can change, so read the words.', 'Nobody can promise how it will make you feel.', 'Ask a doctor first if you take medicine.'])}
<section class="band ln-ratw" id="ratios" data-noseam><div class="wrap">${head({ h: 'Read|the ratio.', p: 'Same THC in every row. Only the CBD changes. On this page CBD comes first.' })}
<div class="ln-rat" data-ln-ratio><fieldset class="ln-seg ln-seg--r"><legend>THC in one piece</legend>${[['2.5', '2.5 mg'], ['5', '5 mg'], ['10', '10 mg']].map(([v, t], i) => `<label><input type="radio" name="thc" value="${v}"${i === 1 ? ' checked' : ''}><span>${t}</span></label>`).join('')}</fieldset>
<ul role="list" class="ln-rows">${RATIOS.map(([t, r]) => `<li data-r="${r}" style="--c:${((r / (1 + r)) * 100).toFixed(1)}%"><b>${t}</b><span class="ln-rbar" aria-hidden="true"><i></i><u></u></span><span class="ln-rmg"><span><em data-ln-c>${r === 1 / 3 ? '1.7' : 5 * r}</em> mg CBD</span><span><em data-ln-t>5</em> mg THC</span></span></li>`).join('')}</ul></div></div></section>
<section class="band picks picks--cat" id="order"><div class="wrap">${split({ h: 'The order|moves around.', p: 'A ratio is only half the label. Read the words beside it. Here are three from our menu.', extra: `<dl class="ln-dl"><div><dt>2:1</dt><dd>Two parts THC, one part CBN</dd></div><div><dt>3:1</dt><dd>Three parts CBG, one part THC</dd></div><div><dt>1:3</dt><dd>One part THC, three parts CBD</dd></div></dl>`, ids: ['wyld-elderberry', 'gron-milk', 'everyday-drops'] })}</div></section>
<section class="band band--char ln-logw"><div class="wrap ln-art"><div class="ln-col"><div class="prose"><h2>What we can tell you</h2><p>You may have read big promises about CBD. Here is the honest answer. Scientists are studying how CBD acts in the body, and so far the studies are small, the amounts are different and the results are mixed. That is not enough for anyone to promise you a result.</p><p>What we can do is show you what is in it, how strong it is and how to try it carefully.</p>
<h2 id="try">How to try it carefully</h2><ol><li><b>Change one thing at a time.</b> One product, one amount, for a few days.</li><li><b>Start low.</b> Pick the smallest amount you can measure.</li><li><b>Wait.</b> Anything you swallow is slow.</li><li><b>Write it down.</b> Memory is a poor record.</li></ol></div></div>
${side({ h: 'Before you start', p: 'Talk to a doctor or pharmacist if you take any medicine. Do not use CBD or THC if you are pregnant or breastfeeding.', links: [['CBD oil, explained', P.oil], ['Open tinctures and topicals', '/shop/tinctures-topicals/']] })}</div>
<div class="wrap"><figure class="ln-log"><table><caption>A page from a notebook</caption><thead><tr><th scope="col">When</th><th scope="col">What</th><th scope="col">How much</th><th scope="col">What I noticed</th></tr></thead><tbody><tr><td>Tue, 7 PM</td><td>1:1 gummy</td><td>Half, 2.5 mg of each</td><td>Not much. Waited two hours</td></tr><tr><td>Wed, 7 PM</td><td>1:1 gummy</td><td>Half, 2.5 mg of each</td><td>Same as Tuesday</td></tr><tr><td>Sat, 6 PM</td><td>1:1 gummy</td><td>One, 5 mg of each</td><td>Felt it after 90 minutes</td></tr></tbody></table><figcaption>An example, not advice. Notes like these make it easier to ask for the right thing.</figcaption></figure></div></section>
<section class="band"><div class="wrap ln-faq">${head({ h: 'Straight|answers.' })}${qa(CBD_FAQ)}</div></section>`,
});

// ---------- the library ----------
const FIND = [
  ["I'm new to this", 'couch', [['What should I try first?', `${P.start}#formats`], ['How much is a small amount?', `${P.start}#start-low`], ['How long do I wait?', `${P.start}#wait`], ['What if I have too much?', `${P.start}#too-much`]]],
  ["I'm reading a label", 'tag', [['What do the numbers mean?', `${P.start}#label`], ['What is total THC?', `${P.can}#total-thc`], ['What does 3:1 mean?', `${P.cbd}#ratios`], ['How many mg in a dropper?', `${P.oil}#math`]]],
  ["I'm choosing a jar", 'flower', [['Is indica just for evenings?', `${P.strain}#plants`], ['What should I ask instead?', `${P.strain}#better`], ['Why does it smell like lemon?', `${P.terp}#smell`], ['How do I read terpenes?', `${P.terp}#profile`]]],
  ["I'm curious about CBD", 'drop', [['Does CBD get you high?', `${P.can}#cbd`], ['What is in the oil?', `${P.oil}#what`], ['What does research show?', `${P.oil}#research`], ['How do I try it carefully?', `${P.cbd}#try`]]],
];
const WORDS = [
  ['Cannabinoid', 'A natural compound made by the cannabis plant. THC and CBD are the best known.'],
  ['Terpene', 'What gives a plant its smell. Citrus peel, pine and pepper all have them.'],
  ['Eighth', 'One eighth of an ounce, or 3.5 grams. The most common jar size.'],
  ['Potency', 'How strong something is. A percentage on flower, milligrams on edibles.'],
  ['Serving', 'One measured piece. In New York an edible serving is 10 mg of THC at most.'],
  ['Microdose', 'A very small amount, well under one serving.'],
  ['Infused', 'Flower with concentrate added, so it is stronger than plain flower.'],
  ['Live resin', 'An extract from plants frozen fresh, which keeps more of the smell.'],
  ['Rosin', 'An extract pressed out with heat and pressure, and nothing else.'],
  ['Distillate', 'An extract refined down to almost pure THC or CBD.'],
  ['510', 'The common thread that joins a vape cartridge to a battery.'],
  ['Lab tested', 'Checked by a licensed lab for strength and for things that should not be there.'],
];
const frame = (g, i) => `<a class="ln-frame"${i === 0 ? ' data-seen' : ''} href="${url(g.path)}"><span class="ln-frame__p">${genImg(pic(g), { sizes: '(max-width: 700px) 46vw, 420px' })}${i === 0 ? grease({ seed: 2 }) : ''}</span><span class="pcard__edge" aria-hidden="true"><span>${String(i + 1).padStart(2, '0')}</span><span>Learn</span><span>${String(i + 1).padStart(2, '0')}A</span></span><span class="ln-frame__t"><b>${esc(g.t)}</b><span>${esc(g.d)}</span></span></a>`;
const library = {
  path: '/education/', section: '/education/', bodyClass: 'learn', scripts: ['learn.js'], crumbs: [['Learn', '/education/']],
  title: "Cannabis Education in Rochester, NY | Rochester's Finest", description: "Six short guides from Rochester's Finest, 74 Lake Ave: the basics, cannabinoids, terpenes, indica and sativa, and CBD, plus a plain-words glossary. 21+.",
  jsonld: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Education library', url: `${ORIGIN}/education/`, hasPart: guides.map((g) => ({ '@type': 'Article', headline: g.t, url: ORIGIN + g.path })) }],
  main: `<section class="ln-lib"><div class="ln-lib__bg" aria-hidden="true">${genImg('learn-cannabinoids', { sizes: '100vw', eager: true })}</div><div class="wrap ln-lib__in"><div class="ln-lib__t"><h1 class="d1" data-rise>${hl('Ask better|questions.')}</h1><p class="lead">Six short guides and a glossary, written the way we talk at the counter. No lecture, and nothing we cannot stand behind.</p>${actions(btn('Find your question', '#find', { ic: 'search' }), btn('See all six guides', '#guides', { k: 'glass', ic: 'book' }))}</div>
<a class="ln-feat" href="${url(P.start)}"><span class="ln-feat__p">${storeImg('mural', { sizes: '(max-width: 900px) 100vw, 560px', eager: true, alt: "The couch under the mural in the lounge at Rochester's Finest" })}</span><span class="ln-feat__t"><small>Start here</small><b class="d3">The beginner's guide</b><span>Five stops, one label to take apart, and how long to wait.</span><span class="more">Read it ${icon('arrow')}</span></span></a></div></section>
<section class="band ln-findw" id="find" data-noseam><div class="wrap">${head({ h: 'Pick your|question.', p: 'Each one takes you straight to the answer.' })}<div class="ln-find">${FIND.map(([t, ic, qs]) => `<div class="ln-draw"><h3 class="ln-draw__h">${icon(ic)}<span>${esc(t)}</span></h3><ul role="list">${qs.map(([q, h]) => `<li><a href="${url(h)}"><span>${esc(q)}</span>${icon('arrow')}</a></li>`).join('')}</ul><i class="ln-draw__p" aria-hidden="true"></i></div>`).join('')}</div></div></section>
<section class="band picks ln-sheet" id="guides"><div class="wrap">${head({ h: 'Six guides,|one sheet.', side: btn('Questions and answers', '/faq/', { k: 'glass' }) })}<div class="table"><div class="table__in ln-sheet__in">${film(guides.slice(0, 3).map(frame).join(''), { c: 'film--3' })}${film(guides.slice(3).map((g, i) => frame(g, i + 3)).join(''), { c: 'film--3' })}</div></div></div></section>
<section class="band band--char" id="words"><div class="wrap">${head({ h: 'Words you will|hear at the counter.' })}<div class="ln-words">${WORDS.map(([t, d]) => `<details class="ln-word" open><summary><span>${esc(t)}</span>${icon('chev')}</summary><p>${esc(d)}</p></details>`).join('')}</div></div></section>
<section class="band ln-shop"><div class="wrap">${head({ h: 'Now open|a case.', p: 'Each one opens the live menu on that shelf.' })}<ul role="list" class="ln-shelf">${categories.map((c) => `<li><a href="${url(`/shop/${c.slug}/`)}"><span class="ln-shelf__p">${genImg(c.img, { sizes: '(max-width: 700px) 46vw, 220px' })}</span><b>${esc(c.name)}</b></a></li>`).join('')}<li><a href="${url('/shop/')}"><span class="ln-shelf__p">${storeImg('sales-floor', { sizes: '(max-width: 700px) 46vw, 220px', alt: '' })}</span><b>Full menu</b></a></li></ul></div></section>${closer({ h: 'Rather just|ask us?', p: `Come in and sit down, or call ${tel}. There are no wrong questions here.`, a: actions(btn('Call us', `tel:${brand.tel}`, { ic: 'phone' }), btn('Your first visit', '/first-visit/', { k: 'glass', ic: 'couch' })) })}`,
};

// ---------- the FAQ ----------
const bf = Object.fromEntries(baseFaqs);
const GROUPS = [
  ['ordering', 'Ordering and pickup', 'bag', [
    ['How does online ordering work?', bf['How does online ordering work?'] + ` ${a('/pickup/', 'See how pickup works')}.`],
    ['Can I order after you close?', bf['Can I order after you close?']],
    ['When can I pick up?', 'Monday to Saturday from 9:00 AM to 8:30 PM, and Sunday from 10:00 AM to 5:30 PM.'],
    ['Do you deliver?', bf['Do you deliver?']],
    ['Do you offer curbside pickup?', `Call ahead at ${tel} and we will help you.`],
    ['Do I need an account?', 'No. You can check out as a guest.'],
    ['What if you do not have what I want?', `Call ${tel} and ask. Tell us the product or the brand and we will look into it.`],
  ]],
  ['prices', 'Prices and tax', 'tag', [
    ['Is tax included in the price?', bf['Is tax included in the price?'] + ` ${a('/the-price-you-see/', 'See how it works')}.`],
    ['How much is the tax?', 'On cannabis it comes to 13% in total. Accessories carry 8% sales tax.'],
    ['How can I pay?', bf['How can I pay?']],
    ['Do you have discounts for veterans and first responders?', bf['Do you have discounts for veterans and first responders?'] + ` ${a('/deals/veteran-first-responder/', 'More about it')}.`],
    ['Where do I find deals?', `${a('/deals/', 'Deals by weekday')} has one for every day. ${a('/shop/specials/', 'Specials')} opens the items in the live menu.`],
    ['Do you sell gift cards?', `Yes, for $25, $50 and $100. ${a('/gift-cards/', 'See how they work')}.`],
  ]],
  ['first', 'Your first visit', 'couch', [
    ['Do I need to bring ID?', bf['Do I need to bring ID?']],
    ['I have never done this before. Is that a problem?', bf['I have never done this before. Is that a problem?'] + ` ${a('/first-visit/', 'What to expect')}.`],
    ['Can I see and smell things before I buy?', 'Yes. You can see and smell our products before you buy. Ask anyone at the counter.'],
    ['What should a beginner know?', `Start small, wait, and do not drive. ${a(P.start, "The beginner's guide")} has the rest.`],
  ]],
  ['products', 'Products', 'jar', [
    ['What is the difference between THC and CBD?', `THC is the one that gets you high. CBD does not get you high the same way. Both can affect your body, and CBD can interact with medicines. ${a(P.can, 'Meet the cannabinoids')}.`],
    ['What are terpenes?', `Natural compounds that give plants their smell and taste. They tell jars apart, but they cannot promise an effect. ${a(P.terp, 'Learn them by nose')}.`],
    ['Are indica and sativa reliable guides?', `Not on their own. They are rough names. What is in the product tells you more. ${a(P.strain, 'Here is why')}.`],
    ['What should I compare on two products?', 'The type, THC and CBD, terpenes if they are listed, the ingredients, the package date and the price with tax.'],
    ['Are your products tested?', 'Yes. Everything we sell comes from New York licensed producers and is lab tested before it reaches the shelf.'],
    ['How can I learn more about CBD oil?', `${a(P.oil, 'CBD oil, explained')} covers labels, measuring and side effects. If you take medicine, speak with a doctor or pharmacist first.`],
  ]],
  ['returns', 'Returns and faulty vapes', 'shield', [
    ['Can I return something?', 'No. All sales are final, and we cannot give refunds.'],
    ['My vape does not work. What now?', 'Bring it to 74 Lake Ave with its original packaging and your receipt. We will look at it and try to fix it on the spot.'],
    ['What if you cannot fix it?', 'We will exchange it for the same product or an equal one, as long as no more than half of it has been used.'],
    ['When is an exchange not possible?', `When more than half has been used, or when the device has been taken apart, damaged by water or altered. The full policy is in our ${a('/terms-of-service/', 'terms of service')}.`],
  ]],
  ['law', 'The rules', 'book', [
    ['How old do I have to be?', '21 or older, for everything in the shop.'],
    ['Where can I use it?', 'In New York, adults may smoke or vape cannabis where smoking tobacco is allowed. Never in a vehicle, and not inside our shop.'],
    ['Can I take it out of state?', 'No. Cannabis cannot cross a state line or a border.'],
  ]],
  ['shop', 'The shop', 'pin', [
    ['Where are you?', `74 Lake Ave, Rochester, NY 14608. It is about 0.6 mile on foot from High Falls. ${a('/visit/', 'Hours and directions')}.`],
    ['What are your hours?', bf['What are your hours?']],
    ['Is there parking?', bf['Is there parking?']],
    ['Is everyone welcome?', `Yes, if you are 21 or over. We are women-owned, LGBTQ+ friendly and a transgender safe space. ${a('/community/', "Rochester's own")}.`],
  ]],
];
const ALL = GROUPS.flatMap((g) => g[3]);
const faqPage = {
  path: '/faq/', section: '/education/', bodyClass: 'learn', scripts: ['learn.js'], crumbs: [['Learn', '/education/'], ['FAQ', '/faq/']], jsonld: [faqLd(ALL)],
  title: "FAQ: Orders, Prices, Returns | Rochester's Finest", description: "Answers from Rochester's Finest, 74 Lake Ave, Rochester NY: online orders, tax, ID, payment, returns, faulty vapes, parking and first visits. 21+.",
  main: `${phero({ h1: 'Ask us|anything.', p: `${ALL.length} answers. If yours is not here, call ${tel}.`, img: storeImg('logo-wall', { sizes: '100vw', eager: true, alt: "The logo wall at Rochester's Finest with two chairs under it" }), c: 'ln-hero ln-hero--faq' })}
<section class="band ln-faqs" data-noseam><span class="ln-fly ln-fly--film" aria-hidden="true">${obj('film', { sizes: '200px' })}</span><div class="wrap ln-faqg" data-ln-faq><nav class="ln-jump" aria-label="FAQ topics"><ul role="list">${GROUPS.map(([id, t, ic, q]) => `<li><a href="#${id}">${icon(ic)}<span>${esc(t)}</span><small>${q.length}</small></a></li>`).join('')}</ul></nav>
<div class="ln-faqm"><form class="ln-srch" role="search" onsubmit="return false"><label for="ln-q">Search the answers</label><span class="ln-srch__b">${icon('search')}<input id="ln-q" type="search" autocomplete="off" placeholder="Try tax, vape or parking"></span><p class="ln-srch__n" role="status" data-ln-count></p></form>
${GROUPS.map(([id, t, , q], gi) => `<section class="ln-grp" id="${id}"><h2 class="d3">${esc(t)}</h2><div class="faq">${q.map(([qq, aa], i) => `<details class="faq__i"${gi === 0 && i === 0 ? ' open' : ''}><summary><span>${esc(qq)}</span>${icon('chev')}</summary><div class="faq__a"><p>${aa}</p></div></details>`).join('')}</div></section>`).join('')}
<div class="ln-none" data-ln-none hidden><p class="d4">Nothing matches that.</p><p>Try one word, or call ${tel} and ask a person.</p></div></div></div></section>${closer({ h: 'Still|wondering?' })}`,
};

export default () => [library, beginner, cannabinoids, terpenes, strains, oil, everyday, faqPage];

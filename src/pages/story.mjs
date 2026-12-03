// story.mjs: Our Story (a scroll-driven film in three chapters), About, and Rochester's Own.
import { esc, url, asset, cls, icon, storeImg, genImg, obj } from '../lib/html.mjs';
import { btn, more, actions, head, hl, fin, film, phero, closer, grease } from '../lib/parts.mjs';
import { loopVid, ownDoor, reviewPrint } from '../lib/scenes.mjs';
import { skyline, streetMap } from '../lib/svg.mjs';
import { brand, own, reviews, menuTotal } from '../content/site.mjs';

// ------------------------------------------------------------------ Our Story
const MILL = 'Imagined scene: stone flour mills on the gorge beside High Falls in the 1800s, printed like an old plate';
const NURSERY = 'Imagined scene: lilacs, greenhouses and rows of young trees at a nursery above the city at sunset';
const CH = [['the-mills', 'The mills'], ['the-nurseries', 'The nurseries'], ['lake-ave', 'Lake Ave, 2024']];
const marks = Array.from({ length: 26 }, (_, i) => `<b>${Math.floor(i / 2) + 1}${i % 2 ? 'A' : ''}</b>`).join('');

const filmScene = `<section class="st-film" data-st-film data-noseam aria-label="From the Flour City to the Flower City">
<script>(function(f){if(matchMedia('(min-width:901px) and (min-height:600px) and (prefers-reduced-motion:no-preference)').matches){f.classList.add('st-live');setTimeout(function(){if(!f.dataset.ok)f.classList.remove('st-live')},4500)}})(document.currentScript.parentNode)</script>
<i class="st-mark" data-st-mark="0" aria-hidden="true"></i><i class="st-mark" data-st-mark="1" aria-hidden="true"></i><i class="st-mark" data-st-mark="2" aria-hidden="true"></i>
<div class="st-pin">
  <nav class="st-nav" aria-label="Chapters"><ol role="list">${CH.map(([id, t], i) => `<li><a href="#${id}" data-st-go="${i}"><b>${i + 1}</b><span>${esc(t)}</span></a></li>`).join('')}</ol><button type="button" class="st-hold" data-st-hold aria-pressed="false" aria-label="Pause the moving pictures">${icon('pause')}</button></nav>
  <article class="st-ch st-ch--1" id="the-mills" data-st-ch>
    <div class="st-sc"><div class="st-pic">${genImg('story-mill', { alt: MILL, sizes: '100vw', eager: true })}${loopVid('mill', 'st-mill')}</div><div class="st-fg st-fg--deck" aria-hidden="true">${genImg('story-mill', { sizes: '100vw' })}</div><i class="st-shade" aria-hidden="true"></i></div>
    <div class="wrap st-tx"><h1 class="st-h"><span class="sr">Our story, part one: the </span>Flour City</h1><p class="lead">High Falls drops 96 feet in the middle of town. In the 1800s that water turned the millstones, and people started calling Rochester the Flour City.</p></div>
  </article>
  <article class="st-ch st-ch--2" id="the-nurseries" data-st-ch>
    <div class="st-sc"><div class="st-pic">${genImg('story-nursery', { alt: NURSERY, sizes: '100vw' })}${loopVid('nursery', 'st-nursery')}</div><div class="st-fg st-fg--lilac" aria-hidden="true">${genImg('story-nursery', { sizes: '100vw' })}</div><i class="st-shade" aria-hidden="true"></i></div>
    <div class="wrap st-tx"><h2 class="st-h" data-seen>Flo<span class="st-we"><span>we</span><i aria-hidden="true">u</i></span>r City</h2><p class="lead">Then the nurseries spread out around the city, and the name changed with them. One letter went out, two came in. Together they spell <b>we</b>.</p></div>
  </article>
  <article class="st-ch st-ch--3" id="lake-ave" data-st-ch>
    <div class="st-sc"><div class="st-pic">${storeImg('logo-wall', { alt: "The logo wall inside Rochester's Finest at 74 Lake Ave: the city skyline in one white line over the shop's sign, lit green, with two chairs under it", sizes: '100vw' })}</div><i class="st-shade" aria-hidden="true"></i></div>
    <div class="wrap st-tx"><h2 class="st-h">Flower City's ${fin()}</h2><p class="lead">In the fall of 2024 a new kind of flower opened at 74 Lake Ave, a short walk from the falls. The skyline went up on the wall, and the couches went in.</p>${actions(btn('Shop the menu', '/shop/', { ic: 'bag' }), btn('Plan a visit', '/visit/', { k: 'glass', ic: 'pin' }))}</div>
  </article>
  <canvas class="st-dust" data-st-dust aria-hidden="true"></canvas>
  <div class="st-word wrap" aria-hidden="true"><span class="st-w"><span class="st-w1">FLO<span class="st-x"><i>U</i><i>WE</i></span>R CITY<span class="st-s">'S</span></span><span class="st-wf">${fin()}</span></span></div>
  <i class="st-leak" aria-hidden="true"></i><i class="st-grain" aria-hidden="true"></i>
  <div class="st-sky" aria-hidden="true">${skyline({ c: 'sky' })}</div>
  <div class="st-edge" aria-hidden="true"><i class="st-edge__h"></i><span class="st-edge__n">${marks}</span></div>
</div></section>`;

const SHEET = [
  ['logo-wall', 'The logo wall, with the skyline drawn in one line.'],
  ['sales-floor', 'The long run of lit glass cases.'],
  ['mural', 'The painted wall, and the first couch.'],
  ['case-corner', 'Flower and edibles behind glass, drawers below.'],
  ['long-couch', 'The second couch, under the window.'],
  ['glass-wall', 'Glass and accessories on the lit wall.'],
  ['sales-floor-tall', 'The counter, with something to read while you wait.'],
  ['tax-tag', 'Shelf tags, with the tax already in the price.'],
];
const big = (n) => storeImg(n, { sizes: '(max-width: 900px) 92vw, 760px' });
const sheet = `<section class="band st-room"><div class="wrap st-room__g">
  <figure class="st-print" data-st-print><span class="st-print__p">${storeImg(SHEET[0][0], { alt: SHEET[0][1], sizes: '(max-width: 900px) 92vw, 760px' })}</span><figcaption data-st-cap>${esc(SHEET[0][1])}</figcaption></figure>
  <div class="st-room__t">${head({ h: 'Chapter three,|frame by frame.', p: 'No stage sets. This is the shop on an ordinary day. Pick a frame and it goes up on the wall.' })}
  ${film(SHEET.map(([n, t], i) => `<button type="button" class="${cls('st-fr', !i && 'is-on')}" data-st-fr aria-pressed="${!i}" data-cap="${esc(t)}" aria-label="Show the photo: ${esc(t)}">${storeImg(n, { sizes: '160px' })}${grease({ c: 'grease st-fr__o', seed: i + 2 })}<small aria-hidden="true">${i + 1}</small></button>`).join(''), { c: 'st-sheet' })}
  ${actions(btn('See the Lounge', '/lounge/', { k: 'glass', ic: 'couch' }))}</div>
  <template data-st-big>${SHEET.map(([n]) => big(n)).join('')}</template></div></section>`;

const today = `<section class="band band--char st-now" data-noseam>${obj('film', { c: 'st-now__roll', sizes: '(max-width: 700px) 34vw, 330px' })}<div class="wrap">
  <p class="st-now__m">Built for Rochester.<br>Driven by quality.</p>
  <div class="st-now__g"><div class="st-now__s"><p class="st-now__p">We are here to provide Rochester with safe, high-quality cannabis through <b>education</b> and <b>transparency</b>.</p>${more('More about the shop', '/about-us/')}</div>
  <ul role="list" class="st-now__l"><li>${icon('couch')}<div><h3 class="d4">Ask first</h3><p>Our budtenders walk the cases with you. New to this or not, nobody rushes you.</p></div></li><li>${icon('flower')}<div><h3 class="d4">See it, smell it</h3><p>Look close and smell the jar before you decide. Everything on the shelf has been lab tested.</p></div></li><li>${icon('tag')}<div><h3 class="d4">Pay what the tag says</h3><p>The shelf price already has the tax in it. <a href="${url('/the-price-you-see/')}">How our prices work</a></p></div></li></ul></div></div></section>`;

// the roll moves on and stops at a frame nobody has shot yet
const END = [[genImg('story-mill', { sizes: '(max-width: 900px) 92vw, 760px' }), '1', 'The mills'], [genImg('story-nursery', { sizes: '(max-width: 900px) 92vw, 760px' }), '2', 'The nurseries'], [storeImg('sales-floor', { sizes: '(max-width: 900px) 92vw, 760px' }), '3', 'Lake Ave, 2024']];
const last = `<section class="st-end" data-st-end data-noseam><div class="st-end__f">${END.map(([im, n, t]) => `<span class="st-end__i" aria-hidden="true">${im}<small>${n}<i></i>${esc(t)}</small></span>`).join('')}
  <div class="st-end__o" data-seen>${grease({ c: 'grease st-end__g', seed: 5, w: 820, h: 540, turns: 1.350 })}<h2 class="d2">You are in|the next frame.</h2><p class="lead">74 Lake Ave, with free parking on site. Come in, sit down and ask anything.</p>${actions(btn('Shop the menu', '/shop/', { ic: 'bag' }), btn('Get directions', brand.maps, { k: 'ink', ic: 'route', ext: true }))}<small aria-hidden="true">4<i></i>You</small></div>
  <span class="st-end__i st-end__i--x" aria-hidden="true"><small>5</small></span></div></section>`;

// ------------------------------------------------------------------ About
const VALUES = [
  ['Education', 'Our team is trained to explain what is in a product and how each format works, in plain words and at your pace.', 'book'],
  ['Transparency', 'THC, CBD, terpenes and a price with the tax already in it. If it is on the label, we will read it with you.', 'search'],
  ['Quality', 'Chosen with care, from New York licensed producers, and lab tested before it reaches the case.', 'jar'],
  ['Compliance', 'We check ID every time, sell only to adults 21 and over, and follow New York law to the letter.', 'shield'],
  ['Respect & comfort', 'Every customer, every conversation and every visit matters. No pressure, and no wrong questions.', 'couch'],
];
const links3 = (list) => `<div class="st-links">${list.map(([t, d, h, img]) => `<a class="gcard" href="${url(h)}"><span class="gcard__p">${img}</span><span class="gcard__t"><b>${esc(t)}</b><span>${esc(d)}</span></span></a>`).join('')}</div>`;
const s3 = { sizes: '(max-width: 700px) 100vw, 430px' };

const about = `${phero({ c: 'st-hero', h1: "About|Rochester's *Finest*", p: 'A locally owned dispensary focused on education, transparency and a welcome for everyone 21 and over.', img: storeImg('logo-wall', { sizes: '(max-width: 900px) 100vw, 860px', eager: true }) })}
<section class="band st-mis" data-noseam><div class="wrap st-mis__g">
  <div class="st-mis__t"><h2 class="d2" data-rise>Good cannabis,|well explained.</h2><p class="lead">Our mission is to provide Rochester with safe, high-quality cannabis through education, transparency and responsible service. In practice that means clear answers, a straight price and time to think.</p>
  <dl class="st-facts"><div><dt>Opened</dt><dd>Fall 2024</dd></div><div><dt>Find us</dt><dd>74 Lake Ave</dd></div><div><dt>On the live menu</dt><dd>${menuTotal} items</dd></div><div><dt>On Google</dt><dd>${brand.rating} stars</dd></div></dl></div>
  <figure class="st-tall" data-depth="-.07"><span class="st-tall__f" data-dev>${storeImg('glass-wall', { alt: 'The lit glass wall of accessories inside the shop', sizes: '(max-width: 900px) 92vw, 470px' })}</span></figure></div></section>
<section class="band band--char st-val"><div class="wrap">${head({ h: 'Five drawers|we keep full.', p: 'What we stand for, filed where we can reach it.' })}
  <div class="st-cab" data-seen><div class="st-cab__top"><span class="st-cab__pic">${storeImg('sales-floor', { alt: 'The long run of lit glass cases at the shop, with black drawers below them', sizes: '(max-width: 900px) 200vw, 1440px' })}</span><i aria-hidden="true"></i></div>
  <ul role="list" class="st-cab__d">${VALUES.map(([t, d, ic], i) => `<li class="st-dr" style="--d:${i * 0.09}s"><span class="st-dr__in">${icon(ic)}<h3>${esc(t)}</h3><p>${esc(d)}</p><i class="st-dr__pull" aria-hidden="true"></i></span></li>`).join('')}</ul></div></div></section>
<section class="band st-exp"><div class="wrap">
  <div class="st-row"><figure class="st-out"><span class="st-out__f" data-dev>${storeImg('mural-wide', { alt: 'The painted mural on the lounge wall', sizes: '(max-width: 900px) 92vw, 640px' })}</span><img class="st-out__c" data-depth="-.05" src="${asset('img/store/couch-cut.webp')}" width="1200" height="779" alt="The black leather couch in the lounge" loading="lazy" decoding="async"><i class="st-out__s" aria-hidden="true"></i></figure>
    <div><h2 class="d2" data-rise>${hl('Sit first.|Shop second.')}</h2><p class="lead">The experience comes before the sale. Come in, get comfortable and tell us what you are after, whether that is a flavor, a format or just a place to start.</p>${more('See the Lounge', '/lounge/')}</div></div>
  <div class="st-row st-row--r"><figure class="st-wide"><span data-dev>${storeImg('case-corner', { alt: 'A lit corner case with flower and edibles, and black drawers below it', sizes: '(max-width: 900px) 92vw, 700px' })}</span></figure>
    <div><h2 class="d2" data-rise>${hl('Someone who|knows the case.')}</h2><p class="lead">A recommendation here starts with a question. We look at quality, consistency and what you like, then we show you a few options and explain the difference.</p>${more('Your first visit', '/first-visit/')}</div></div>
  <div class="st-keep">${obj('jar', { c: 'st-keep__j', sizes: '(max-width: 900px) 40vw, 300px' })}<div><h2 class="d3">Keep it fresh at home</h2><p>A little care goes a long way once it leaves the shop.</p></div><ul role="list"><li>${icon('jar')}<span>Airtight container, lid on tight</span></li><li>${icon('flower')}<span>Somewhere cool and dark, never the car</span></li><li>${icon('drop')}<span>Steady humidity, so it does not dry out</span></li><li>${icon('shield')}<span>Locked away from children and pets</span></li></ul></div>
</div></section>
<section class="band band--char st-lic"><div class="wrap st-lic__g"><div><p class="eye">New York State license</p><p class="st-lic__n">${esc(brand.license)}</p><p class="lead">Issued by the Office of Cannabis Management. Every product we sell comes from a New York licensed producer, and every sale is to an adult of 21 or over.</p></div>
  <ul role="list" class="st-lic__l"><li>${icon('users')}<p>Listed as Rochester, NY's first majority women owned cannabis dispensary.</p></li><li>${icon('id')}<p>Bring a valid government photo ID, on every visit and for every pickup.</p></li><li>${icon('phone')}<p>${esc(brand.hopeline)}</p></li></ul></div></section>
<section class="band"><div class="wrap">${head({ h: 'Read on.' })}${links3([['Our story', 'From the mills at High Falls to a couch on Lake Ave.', '/our-story/', genImg('story-nursery', s3)], ["Rochester's own", 'Who we are to the people around us.', '/community/', storeImg('mural-wide', s3)], ['Reviews', `${brand.rating} stars from ${brand.reviews} people, and a reply to every one.`, '/reviews/', storeImg('long-couch', { ...s3, style: 'object-position:50% 62%' })]])}</div></section>
${closer({ h: 'Come and see|for yourself.' })}`;

// ------------------------------------------------------------------ Rochester's Own
const falls = `<img src="${asset('img/hero/falls-1344.webp')}" srcset="${[900, 1344, 1920].map((w) => `${asset(`img/hero/falls-${w}.webp`)} ${w}w`).join(', ')}" sizes="100vw" width="1344" height="760" alt="Illustration of High Falls and downtown Rochester at dusk" data-ai="generated" fetchpriority="high" decoding="async">`;
const PANES = [
  [own[0], 'A small, independent shop, owned by women. Not a chain.', 'Our story', '/our-story/'],
  [own[1], 'Come as you are, with whoever you like. Everyone gets the same welcome.', 'The Lounge', '/lounge/'],
  [own[2], 'Listed as a transgender safe space. We mean it on a busy Friday too.', 'Your first visit', '/first-visit/'],
  [own[3], 'A discount for the people who show up first. Bring proof of service.', 'How it works', '/deals/veteran-first-responder/'],
];
const pick = ['Chris Toscano', 'Tyler Delbridge', 'Albert Algarin', 'Sherri Lynn'].map((n) => reviews.find((r) => r.n === n));
const community = `${phero({ c: 'st-hero st-hero--own', h1: `Rochester's *own*`, p: 'One small shop, a short walk from the falls, for the whole city.', img: falls })}
<section class="band st-win" data-noseam><div class="wrap">${head({ h: 'Read the|window.', p: 'Four things we put on the glass, because they should be plain before you walk in.' })}
  <ul role="list" class="st-glass">${PANES.map(([o, d, l, h], i) => `<li class="st-pane" style="--i:${i}" data-seen><span class="st-pane__bg" aria-hidden="true">${storeImg('sales-floor', { sizes: '(max-width: 900px) 100vw, 1440px' })}</span><i class="st-pane__l" aria-hidden="true"></i><div>${icon(o.icon)}<h3>${esc(o.t)}</h3><p>${esc(d)}</p>${more(l, h)}</div></li>`).join('')}</ul></div></section>
<section class="band band--char st-rate"><div class="wrap st-rate__g"><div class="st-rate__n"><p class="st-rate__s" role="img" aria-label="${brand.rating} out of 5 stars on Google">${icon('star').repeat(5)}</p><p class="st-rate__b">${brand.rating}</p><h2 class="d3">${brand.reviews} people wrote.|The owner wrote back.</h2><p class="lead">Every Google review gets a personal reply. Good day or bad, somebody here reads it.</p>${actions(btn('Read the reviews', '/reviews/', { k: 'glass', ic: 'star' }))}</div><div class="st-rate__w">${pick.map(reviewPrint).join('')}</div></div></section>
<section class="st-city" data-noseam><div class="wrap st-city__t"><h2 class="d2" data-rise>${hl('The line on our wall|is the view outside.')}</h2><p class="lead">The skyline in our logo is the city outside our door. <span class="st-fine">Move across it and the lights come on.</span><span class="st-touch">Give it a second and the lights come on.</span></p></div>
  <div class="st-city__s"><i class="st-city__c" aria-hidden="true"></i>${skyline({ c: 'sky' })}<div class="st-city__r">${skyline({ c: 'sky' }).replace(' data-skyline', '')}</div></div>
  <div class="wrap"><ul role="list" class="st-city__f"><li><b>96 ft</b><span>High Falls, the waterfall in the middle of the city, a short walk from our door</span></li><li><b>North</b><span>The way the Genesee runs, past Lake Ave and out to Lake Ontario</span></li><li><b>Two names</b><span>Flour City first, Flower City after. <a href="${url('/our-story/')}">We tell that story here</a></span></li></ul></div></section>
<section class="band st-nb"><div class="wrap st-nb__g"><div class="st-nb__m">${streetMap({ kind: 'wide', title: "Map of the main roads from Greece and Irondequoit to Rochester's Finest at 74 Lake Ave", labels: [['West Ridge Rd', 148, 262, -22], ['East Ridge Rd', 770, 244, 8], ['Lake Ave', 356, 400, 80], ['Driving Park Ave', 120, 516, 2, 'st-min'], ['St Paul St', 566, 560, 72, 'st-min'], ['Greece', 118, 186, 0, 'b st-town'], ['Irondequoit', 806, 186, 0, 'b st-town']] })}<span class="visit__cred">Map data © OpenStreetMap contributors</span></div>
  <div>${head({ h: 'Neighbors,|near and not so near.', p: 'We opened for the city, and for the people who cross the river or come down Ridge Road to get here.' })}<ul role="list" class="st-nb__l">${[['From Greece', 'Ridge Road, then south on Lake Ave', '/dispensary-near-greece-ny/'], ['From Irondequoit', 'Over the river on 104, then south on Lake Ave', '/dispensary-near-irondequoit-ny/'], ['From High Falls', 'Up State St until it becomes Lake Ave', '/dispensary-near-high-falls-rochester/']].map(([t, d, h]) => `<li><a href="${url(h)}">${icon('route')}<span><b>${esc(t)}</b><span>${esc(d)}</span></span>${icon('arrow')}</a></li>`).join('')}</ul></div></div></section>
${closer({ h: 'Say hello|at the counter.' })}`;

const fix = (s) => s.replace(/(<h[123][^>]*>)([^<]*)\|([^<]*)(<\/h[123]>)/g, '$1$2<br>$3$4');

export default () => [
  { path: '/our-story/', section: '/about-us/', title: "Our Story: Flour City to Flower City | Rochester's Finest", description: 'How the Flour City became the Flower City, and how a women-owned dispensary opened on Lake Ave in the fall of 2024. The story behind Rochester\'s Finest.', crumbs: [['About', '/about-us/'], ['Our story', '/our-story/']], bodyClass: 'story st-page', heroOver: true, scripts: ['story.js'],
    main: `${filmScene}${today}${sheet}${ownDoor({ h: 'It is all|on the door.' })}${fix(last)}` },
  { path: '/about-us/', section: '/about-us/', title: "About Us | Rochester's Finest Cannabis Dispensary", description: 'A locally owned, women-owned dispensary at 74 Lake Ave, Rochester NY. Our mission, our five values, our New York license and what to expect when you visit.', crumbs: [['About', '/about-us/']], bodyClass: 'st-page', scripts: ['story.js'], main: fix(about) },
  { path: '/community/', section: '/about-us/', title: "Rochester's Own: Our Community | Rochester's Finest", description: 'Women-owned, LGBTQ+ friendly, a transgender safe space, with veteran and first-responder discounts. Rochester\'s Finest at 74 Lake Ave, near High Falls.', crumbs: [['About', '/about-us/'], ["Rochester's own", '/community/']], bodyClass: 'st-page', scripts: ['story.js'], main: fix(community) },
];

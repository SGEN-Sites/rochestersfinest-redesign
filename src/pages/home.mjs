// home.mjs: gate, ticker, hero, the case, the price you see, the week, staff picks, the couch, the door, the story, brands, reviews, visit, learn.
import { esc, url, asset, icon, obj } from '../lib/html.mjs';
import { btn, more, actions, head, status, capturedNote, faqList, faqLd } from '../lib/parts.mjs';
import { caseCounter, priceScene, dealBoard, vaultCard, standingCard, countdown, picksTable, couchScene, gallery, ownDoor, flourMorph, brandShelf, reviewWall, visitScene, guideCard, guides, faqs } from '../lib/scenes.mjs';
import { brand, menuTotal } from '../content/site.mjs';

const h = (f) => asset('img/hero/' + f);
// On a slow connection everything below the hero waits for the hero photo, so nothing competes with it. Any scroll, touch or key lets it all in.
const hold = `<script>(function(h){if(location.hash||!('contentVisibility' in h.style))return;var i=document.querySelector('.hero__still'),ok=0;if(!i||(i.complete&&i.naturalWidth))return;h.classList.add('hold');function go(){if(ok)return;ok=1;h.classList.remove('hold');dispatchEvent(new Event('resize'))}i.addEventListener('load',go);i.addEventListener('error',go);setTimeout(go,6000);['scroll','touchmove','wheel','keydown'].forEach(function(e){addEventListener(e,go,{once:true,passive:true})})})(document.documentElement)</script>`;
const hero = () => `<section class="hero" data-hero data-dir="${asset('img/hero/')}" data-noseam>
  <div class="hero__bg"><div class="hero__stage"><div class="hero__plate"><picture><source media="(max-width:480px)" srcset="${h('falls-phone-1080.webp')}" width="1080" height="1350"><img class="hero__still" src="${h('falls-1344.webp')}" srcset="${h('falls-900.webp')} 900w, ${h('falls-1344.webp')} 1344w, ${h('falls-1920.webp')} 1920w, ${h('falls-2688.webp')} 2688w" sizes="max(100vw, 150vh)" width="2688" height="1520" alt="High Falls on the Genesee River at dusk, with the Rochester skyline behind the rail bridge" fetchpriority="high" decoding="async" data-ai="generated"></picture></div></div><canvas class="hero__gl" aria-hidden="true"></canvas><div class="hero__shade" aria-hidden="true"></div></div>
  <div class="hero__in wrap">${status('hero__stat')}<h1 class="hero__h"><span class="hero__w">Flower</span> <span class="hero__w">City's</span> <em class="fin hero__fin">Finest</em></h1>
    <div class="hero__row"><p class="lead">A women-owned dispensary at 74 Lake Ave, a short walk from the falls. <span class="lead__x">Come in, sit down, ask anything.</span></p>${actions(btn('Shop now', '/shop/', { ic: 'bag' }), btn('Visit us', '/visit/', { k: 'glass', ic: 'pin' }))}
    <a class="hero__deal" href="${url('/deals/')}" data-deal-link><span class="hero__dl"><small data-today-name>Today</small><b data-today-big>The deal of the day</b><span data-today-what>is on the board</span></span>${icon('arrow')}</a></div></div>
  <canvas class="hero__mist" aria-hidden="true"></canvas><i class="hero__leak" aria-hidden="true"></i>
</section>${hold}`;

export default () => [{
  path: '/', title: "Rochester's Finest Cannabis Dispensary | 74 Lake Ave, Rochester NY", description: 'Women-owned adult-use dispensary at 74 Lake Ave in Rochester, NY, a short walk from High Falls. Flower, pre-rolls, vapes and edibles, with the tax already in the price. Order online for pickup. 21+.',
  bodyClass: 'home', heroOver: true, scripts: ['hero.js'], section: '/',
  headExtra: `<link rel="preload" as="image" href="${h('falls-1344.webp')}" imagesrcset="${h('falls-900.webp')} 900w, ${h('falls-1344.webp')} 1344w, ${h('falls-1920.webp')} 1920w, ${h('falls-2688.webp')} 2688w" imagesizes="max(100vw, 150vh)" media="(min-width:481px)" fetchpriority="high">\n<link rel="preload" as="image" href="${h('falls-phone-1080.webp')}" media="(max-width:480px)" fetchpriority="high">\n`,
  jsonld: [faqLd(faqs.slice(0, 6))],
  main: `${hero()}
<section class="band case" data-noseam><div class="case__objs" aria-hidden="true"><span class="lay lay--jar" data-depth="-.16" data-px="16">${obj('jar', { c: 'float' })}</span><span class="lay lay--roll" data-depth="-.3" data-px="30">${obj('preroll', { c: 'float' })}</span><span class="lay lay--bud" data-depth="-.42" data-px="42">${obj('bud', { c: 'float' })}</span></div>
  <div class="wrap">${head({ h: "What's in|the case?", p: `${menuTotal} items on the live menu, counted ${brand.captured}. Pick a case and it opens already filtered, with products you can add to your order.` })}${caseCounter()}</div></section>
${priceScene()}
<section class="band band--char deals"><div class="wrap">${head({ h: "Good thing it's|*today.*", c: 'head--day', p: 'Every day has its own deal. The one for today is already circled.', side: btn('All the deals', '/deals/', { k: 'glass' }) }).replace('to<i>d</i>ay.', '<span data-today-name>today</span>.')}${dealBoard()}<div class="dcards">${vaultCard()}${standingCard()}${countdown()}</div></div></section>
<section class="band picks"><div class="wrap">${head({ h: 'Circled|in gold.', p: 'This is the World\'s Image Center, so we mark staff picks the way a photographer marks a contact sheet. Three are circled. The others are simply worth a look.', side: btn('Shop the full menu', '/shop/', { k: 'glass', ic: 'bag' }) })}${picksTable()}${capturedNote}</div></section>
${couchScene()}
<section class="band room" data-noseam><div class="wrap">${gallery()}</div></section>
${ownDoor()}
${flourMorph()}
<section class="band shelfband"><div class="wrap">${head({ h: 'On our|shelves.', p: 'Twenty-eight of the names in the cases. Tap one to see everything we have from them.', side: btn('All brands', '/shop/brands/', { k: 'glass' }) })}</div>${brandShelf()}</section>
<section class="band band--char revs"><div class="wrap">${head({ h: '247 people|had something to say.', p: 'And the owner wrote back to every one of them.', side: btn('More reviews', '/reviews/', { k: 'glass' }) })}${reviewWall(5)}</div></section>
${visitScene()}
<section class="band band--char"><div class="wrap"><div class="two two--top learn__g"><div>${head({ h: 'Ask us|anything.', p: 'Or read up first. Plain words, no lecture.' })}${faqList(faqs.slice(0, 5))}${more('All questions and answers', '/faq/')}</div><div class="learn__c">${guides.slice(0, 3).map(guideCard).join('')}${btn('The whole library', '/education/', { k: 'glass', ic: 'book' })}</div></div></div></section>`,
}];

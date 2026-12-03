// parts.mjs: the shared building blocks. Every page uses these, so the site stays one system.
import { esc, url, link, asset, icon, menu, otd, usd, packshot, storeImg, genImg, cls } from './html.mjs';
import { grease, greaseLine } from './svg.mjs';
import { brand, categories, products, weekdays, hours, h12 } from '../content/site.mjs';

// the word "Finest" in the script drawn from the logo. Only ever for that word and short display lines.
// the script's d leans far over its neighbour, so it gets pulled in by hand
export const kern = (t) => t.replace(/d(?=[a-z])/g, '<i>d</i>');
export const fin = (t = 'Finest') => `<em class="fin">${kern(t)}</em>`;
// inline markup for headings: *Finest* becomes the script
export const hl = (s) => esc(s).replace(/\*([^*]+)\*/g, (m, t) => fin(t)).replace(/\|/g, '<br>');

export const btn = (label, href, { k = 'leaf', ic = '', sm = false, ext = false, a = '' } = {}) => `<a class="${cls('btn', 'btn--' + k, sm && 'btn--sm')}" href="${link(href)}"${ext ? ' target="_blank" rel="noopener"' : ''}${a ? ' ' + a : ''}>${ic ? icon(ic) : ''}<span>${esc(label)}</span></a>`;
export const more = (label, href) => `<a class="more" href="${link(href)}">${esc(label)} ${icon('arrow')}</a>`;
export const actions = (...b) => `<div class="acts">${b.join('')}</div>`;

// section heading. k = small label, h = headline (*Finest* allowed, | = line break), p = lead
export const head = ({ k = '', h, p = '', tag = 'h2', c = '', side = '' }) => `<header class="${cls('head', c)}"><div class="head__t">${k ? `<p class="eye">${esc(k)}</p>` : ''}<${tag} class="${tag === 'h1' ? 'd1' : 'd2'}" data-rise>${hl(h)}</${tag}>${p ? `<p class="lead">${p}</p>` : ''}</div>${side ? `<div class="head__s">${side}</div>` : ''}</header>`;

// ---- the shelf tag: the price you see ----
export const tagPrice = (p, { big = false } = {}) => { const now = otd(p.s || p.p, p.kind), was = p.s ? otd(p.p, p.kind) : 0; return `<span class="${cls('ptag', big && 'ptag--big', was && 'ptag--sale')}"><span class="ptag__p">${was ? `<s><span class="sr">Was </span>${usd(was)}</s>` : ''}<b>${usd(now)}</b></span><span class="ptag__t">Tax included</span></span>`; };

// ---- product card: a frame on the contact sheet. Opens that exact product in the menu on our own page. ----
export const pcard = (p, { n = 1, circle = false, h = 'h3' } = {}) => {
  const cat = categories.find((c) => c.slug === p.cat);
  return `<article class="${cls('pcard', circle && 'pcard--pick')}" data-tilt>
  <a class="pcard__a" href="${menu(p.cat, { product: p.cname })}" aria-label="${esc(`${p.name} by ${p.maker}, ${usd(otd(p.s || p.p, p.kind))} with tax. Open in the menu`)}">
    <span class="pcard__pic"><span class="pcard__lift">${packshot(p.id, `${p.name}, ${p.maker}`)}</span>${circle ? grease({ seed: n }) : ''}</span>
    <span class="pcard__edge" aria-hidden="true"><span>${String(n).padStart(2, '0')}</span><span>RF 74 Lake</span><span>${String(n).padStart(2, '0')}A</span></span>
    <span class="pcard__b"><${h} class="pcard__n">${esc(p.name)}</${h}><span class="pcard__m">${esc(p.maker)}</span></span>
    <span class="pcard__x"><span class="pcard__tags">${p.type ? `<span class="tag">${esc(p.type)}</span>` : `<span class="tag">${esc(cat.name)}</span>`}${p.thc ? `<span class="tag">${esc(p.thc)}</span>` : ''}</span><span class="pcard__f">${esc(p.format)}</span></span>
    <span class="pcard__foot">${tagPrice(p)}<span class="pcard__go">${icon('bag')}<span class="sr">Order</span></span></span>
  </a>
</article>`;
};
export const productsBy = (cat) => products.filter((p) => p.cat === cat);
export const product = (id) => products.find((p) => p.id === id);
export const capturedNote = `<p class="fine">Prices and potency are from the live menu on ${esc(brand.captured)}, with tax added the way the register does it. The live menu always has the last word.</p>`;

// a strip of film: sprocket holes and edge print around whatever goes in it
export const film = (inner, { c = '', edge = "ROCHESTER'S FINEST  74 LAKE AVE" } = {}) => `<div class="${cls('film', c)}"><span class="film__edge" aria-hidden="true">${Array.from({ length: 6 }, (_, i) => `<i>${esc(edge)}</i><i>${i + 1}</i>`).join('')}</span><div class="film__in">${inner}</div></div>`;

// ---- page hero (inner pages): one compact height everywhere ----
// img: html of the picture (storeImg/genImg). kind: photo | plain
export const phero = ({ k = '', h1, p = '', img = '', act = '', c = '', obj = '', side = '' }) => `<section class="${cls('phero', img ? 'phero--img' : 'phero--plain', c)}">
  ${img ? `<div class="phero__bg" data-drift>${img}</div>` : ''}
  <div class="phero__in wrap"><div class="phero__t">${k ? `<p class="eye">${esc(k)}</p>` : ''}<h1 class="d1" data-rise>${hl(h1)}</h1>${p ? `<p class="lead">${p}</p>` : ''}${act}</div>${side ? `<div class="phero__s">${side}</div>` : ''}${obj}</div>
</section>`;

// ---- FAQ: each question sits in its own frame ----
export const faqList = (items, { open = 0 } = {}) => `<div class="faq">${items.map(([q, a], i) => `<details class="faq__i"${i === open ? ' open' : ''}><summary><span>${esc(q)}</span>${icon('chev')}</summary><div class="faq__a"><p>${a}</p></div></details>`).join('')}</div>`;
export const faqLd = (items) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });

// ---- deals ----
export const dealLink = (d) => (d.special ? menu('specials', { special: d.special }) : d.brand ? menu('brands', { brand: d.brand }) : menu('specials'));
export const weekOrder = [1, 2, 3, 4, 5, 6, 0].map((d) => weekdays.find((w) => w.d === d));

// ---- hours table (today is marked by site.js) ----
export const hoursTable = () => `<table class="hrs"><caption class="sr">Opening hours</caption><tbody>${[1, 2, 3, 4, 5, 6, 0].map((i) => hours[i]).map((h) => `<tr data-day="${hours.indexOf(h)}"><th scope="row">${h.d}</th><td>${h12(h.o)} to ${h12(h.c)}</td></tr>`).join('')}</tbody></table>`;
// live status, filled in by site.js from New York time
export const status = (c = '') => `<span class="${cls('stat', c)}" data-status><i aria-hidden="true"></i><span data-status-t>Mon to Sat 9 AM to 9 PM</span></span>`;

// ---- closing call to action used at the end of inner pages ----
export const closer = ({ h = 'The couch is free.', p = `Order ahead, or come in and look around. ${esc(brand.street)}, free parking on site.`, a = null } = {}) => `<section class="band closer"><div class="closer__bg" aria-hidden="true">${storeImg('mural-wall', { sizes: '100vw' })}</div><div class="wrap closer__in"><h2 class="d2" data-rise>${hl(h)}</h2><p class="lead">${p}</p>${a || actions(btn('Shop the menu', '/shop/', { ic: 'bag' }), btn('Get directions', brand.maps, { k: 'glass', ic: 'route', ext: true }))}</div></section>`;

// lit glass display case: a counter of compartments with drawers and shelf tags below
export const caseTile = ({ href, name, line, img, count = '', c = '' }) => `<a class="${cls('cell', c)}" href="${href}"><span class="cell__glass"><span class="cell__pic">${img}</span><i class="cell__lamp" aria-hidden="true"></i><i class="cell__shine" aria-hidden="true"></i></span><span class="cell__drawer"><span class="cell__tag"><b>${esc(name)}</b>${count ? `<small>${esc(count)}</small>` : ''}</span><span class="cell__line">${esc(line)}</span><i class="cell__pull" aria-hidden="true"></i></span></a>`;
export const counter = (tiles, c = '') => `<div class="${cls('counter', c)}"><i class="counter__top" aria-hidden="true"></i>${tiles.join('')}</div>`;
export const catTile = (c) => caseTile({ href: url(`/shop/${c.slug}/`), name: c.name, line: c.line, count: `${c.count} on the menu`, img: genImg(c.img, { sizes: '(max-width: 700px) 50vw, 330px' }) });

export { grease, greaseLine, asset, icon };

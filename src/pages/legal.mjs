// legal.mjs: the client's own policies word for word, an accessibility page, the lost page and the old Halloween address.
import { readFileSync } from 'node:fs';
import { esc, url, storeImg, icon } from '../lib/html.mjs';
import { phero, btn, actions, head } from '../lib/parts.mjs';
import { skyline } from '../lib/svg.mjs';
import { brand } from '../content/site.mjs';

const L = JSON.parse(readFileSync(new URL('../content/legal.json', import.meta.url), 'utf8'));
// "Label: rest of the sentence" keeps the bold label the client had
const bold = (t) => { const m = t.match(/^([A-Z][^:.]{3,70}):\s+(.+)$/s); return m ? `<b>${esc(m[1])}:</b> ${esc(m[2])}` : esc(t); };
const body = (rows) => { let h = '', open = false; for (const [k, t] of rows) { if (k !== 'li' && open) { h += '</ul>'; open = false; } if (k === 'li') { if (!open) { h += '<ul>'; open = true; } h += `<li>${bold(t)}</li>`; } else if (/^h/.test(k)) h += `<h2 class="d4" id="s${(h.match(/<h2/g) || []).length + 1}">${esc(t)}</h2>`; else h += `<p>${esc(t)}</p>`; } return h + (open ? '</ul>' : ''); };
const doc = ({ path, h1, title, description, key, p }) => { const rows = L[key].slice(1), upd = rows[0][1], list = rows.filter((r) => /^h/.test(r[0])); return {
  path, title, description, crumbs: [[h1, path]],
  main: `${phero({ h1, p: p + ` <span class="nb">${esc(upd)}.</span>` })}<section class="band" data-noseam><div class="wrap legal"><nav class="legal__nav" aria-label="On this page"><ul role="list">${list.map((r, i) => `<li><a href="#s${i + 1}">${esc(r[1])}</a></li>`).join('')}</ul></nav><div class="prose">${body(rows.slice(1))}<p class="legal__ask">Questions about this page? Call <a href="tel:${brand.tel}">${brand.phone}</a> or ask at ${esc(brand.street)}.</p></div></div></section>` }; };

export default () => [
  doc({ path: '/privacy-policy/', key: 'privacy-policy', h1: 'Privacy policy', p: 'What we collect, why, and what we never do with it.', title: "Privacy Policy | Rochester's Finest Cannabis Dispensary", description: 'How Rochester\'s Finest Cannabis Dispensary, 74 Lake Ave, Rochester NY, collects, uses and protects your information. We do not sell your data.' }),
  doc({ path: '/terms-of-service/', key: 'terms-of-service', h1: 'Terms of service', p: 'Age rules, returns, vape exchanges and the law that applies.', title: "Terms of Service | Rochester's Finest Cannabis Dispensary", description: 'Terms of service for Rochester\'s Finest Cannabis Dispensary in Rochester NY: 21+ age verification, returns and defective vape exchanges, and New York cannabis law.' }),
  doc({ path: '/end-user-license-agreement/', key: 'end-user-license-agreement', h1: 'End user license|agreement', p: 'The agreement for using this website and menu.', title: "End User License Agreement | Rochester's Finest", description: 'The end user license agreement for the website and online menu of Rochester\'s Finest Cannabis Dispensary, 74 Lake Ave, Rochester NY.' }),
  { path: '/accessibility/', title: "Accessibility | Rochester's Finest Cannabis Dispensary", description: 'How this website is built for everyone, how to turn off motion, and how to get help from Rochester\'s Finest at 74 Lake Ave, Rochester NY.', crumbs: [['Accessibility', '/accessibility/']],
    main: `${phero({ h1: 'Everyone gets|a seat.', p: 'How this site is built, and who to call when something gets in your way.' })}<section class="band" data-noseam><div class="wrap"><div class="grid3">
<div class="panel">${icon('search')}<h2 class="d4">Reading the site</h2><p>Text is 14 pixels or larger and set in strong contrast. Pages use real headings, labels and descriptions for screen readers.</p></div>
<div class="panel">${icon('pause')}<h2 class="d4">Less motion</h2><p>If your device asks for reduced motion, the falls hold still, videos stay paused and nothing floats. Every video also has its own pause button.</p></div>
<div class="panel">${icon('arrow')}<h2 class="d4">Keyboard only</h2><p>Menus, the age check, deals tabs and buttons work with Tab, Enter and Escape. A skip link sits at the top of every page.</p></div></div>
<div class="two two--top acc"><div>${head({ h: 'The live menu' })}<p class="lead">The menu and cart are supplied by Dutchie and open inside our pages. If any part of it does not work for you, call us. We will read you the menu and take your order by phone.</p></div><div>${head({ h: 'Tell us' })}<p class="lead">We aim to meet WCAG 2.2 AA, and we fix what we miss. Call <a href="tel:${brand.tel}">${brand.phone}</a> or tell anyone at the counter.</p>${actions(btn('Call us', `tel:${brand.tel}`, { ic: 'phone' }), btn('Contact', '/contact/', { k: 'glass' }))}</div></div></div></section>` },
  { path: '/404', title: "Page Not Found | Rochester's Finest", description: 'That page is not here. Shop the menu, see today\'s deal or get directions to 74 Lake Ave, Rochester NY.', noCrumbs: true, noindex: true,
    main: `<section class="lost" data-noseam><div class="wrap lost__in"><p class="lost__n" aria-hidden="true">4<span>0</span>4</p><h1 class="d2">Wrong turn off Lake Ave.</h1><p class="lead">That page moved or never was. The shop is right where we left it.</p>${actions(btn('Shop the menu', '/shop/', { ic: 'bag' }), btn('Deals today', '/deals/', { k: 'glass', ic: 'tag' }), btn('Get directions', brand.maps, { k: 'glass', ic: 'route', ext: true }))}</div>${skyline({ c: 'lost__sky' })}</section>` },
  { path: '/halloween/', raw: `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Deals | Rochester's Finest</title><meta name="robots" content="noindex"><link rel="canonical" href="https://rochestersfinestcannabis.com/deals/"><meta http-equiv="refresh" content="0; url=${url('/deals/')}"></head><body><p><a href="${url('/deals/')}">See this week's deals</a></p></body></html>` },
];

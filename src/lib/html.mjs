// html.mjs: small helpers shared by every template. No dependencies.
// The site can be served from any base path, so every internal URL goes through url() or asset().
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
let BASE = '/';
let PREVIEW = false;
export const setBase = (b) => { BASE = b.endsWith('/') ? b : b + '/'; };
export const base = () => BASE;
export const setPreview = (v) => { PREVIEW = !!v; };
export const isPreview = () => PREVIEW;

export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const cls = (...a) => a.filter(Boolean).join(' ');
export const url = (p = '/') => (/^(https?:|mailto:|tel:|sms:|#)/.test(p) ? p : BASE + String(p).replace(/^\//, ''));
// link() is url() that leaves finished links (menu(), tel:, https:) alone
export const link = (h) => (/^(https?:|tel:|sms:|mailto:|#)/.test(h) || (BASE !== '/' && h.startsWith(BASE)) ? h : url(h));
export const asset = (p) => BASE + 'assets/' + String(p).replace(/^\//, '');

// ---- deep links into the live menu, always inside this site ----
// menu('flower')                        -> /shop/flower/
// menu('flower', { product: 'cname' })  -> the product, open, in the menu on our page
// menu('brands', { brand: 'fernway' })  -> that brand's products
// menu('specials', { special: 'sale/36350' })
export const menu = (page = '', o = {}) => {
  const p = '/shop/' + (page ? page + '/' : '');
  const q = o.product ? ['dtche[product]', o.product] : o.brand ? ['dtche[path]', 'brands/' + o.brand] : o.special ? ['dtche[path]', 'specials/' + o.special] : o.category ? ['dtche[category]', o.category] : null;
  return url(p) + (q ? `?${encodeURIComponent(q[0])}=${encodeURIComponent(q[1])}#menu` : '');
};

// ---- prices ----
// Online menu prices are listed before tax. City and state tax come to 13% on cannabis and 8% on accessories.
// The register rounds the total up to the next 5 cents (checked at the live checkout on 2026-12-03).
export const RATE = { cannabis: 0.13, accessories: 0.08 };
export const otd = (p, kind = 'cannabis') => { const c = Math.round(p * 100); const tax = Math.round(c * RATE[kind]); return Math.ceil((c + tax) / 5) * 5 / 100; };
export const taxOf = (p, kind = 'cannabis') => Math.round(Math.round(p * 100) * RATE[kind]) / 100;
export const usd = (n, dec = true) => '$' + (dec ? n.toFixed(2) : Number.isInteger(n) ? String(n) : n.toFixed(2));

// ---- images ----
const SIZES = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/img-sizes.json'), 'utf8'));
const STORE = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/store-media.json'), 'utf8'));
export const imgSize = (rel) => SIZES[rel] || [0, 0];
// the client's own photos
export const storeImg = (name, { alt = '', c = '', sizes = '100vw', eager = false, style = '' } = {}) => {
  const v = STORE[name]; if (!v) throw new Error('no store photo: ' + name);
  const [W, H] = v[0];
  return `<img${c ? ` class="${esc(c)}"` : ''}${style ? ` style="${esc(style)}"` : ''} src="${asset(`img/store/${name}-${v[Math.min(1, v.length - 1)][0]}.webp`)}" srcset="${v.map(([w]) => `${asset(`img/store/${name}-${w}.webp`)} ${w}w`).join(', ')}" sizes="${esc(sizes)}" width="${W}" height="${H}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
};
// generated mood images (always marked data-ai, never used as a picture of the real shop, staff or products)
export const genImg = (name, { alt = '', c = '', sizes = '100vw', eager = false, style = '' } = {}) => {
  const ws = Object.keys(SIZES).filter((k) => k.startsWith(`gen/${name}-`)).map((k) => SIZES[k]).sort((a, b) => b[0] - a[0]);
  if (!ws.length) throw new Error('no generated image: ' + name);
  const [W, H] = ws[0];
  return `<img${c ? ` class="${esc(c)}"` : ''}${style ? ` style="${esc(style)}"` : ''} src="${asset(`img/gen/${name}-${ws[Math.min(1, ws.length - 1)][0]}.webp`)}" srcset="${ws.map(([w]) => `${asset(`img/gen/${name}-${w}.webp`)} ${w}w`).join(', ')}" sizes="${esc(sizes)}" width="${W}" height="${H}" alt="${esc(alt)}" data-ai="generated" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
};
// floating cut-out objects (jar, preroll, bud, film, cart)
export const obj = (name, { c = '', sizes = '(max-width: 700px) 27vw, 420px', style = '' } = {}) => {
  const [W, H] = SIZES[`obj/${name}-900.webp`]; const [w2] = SIZES[`obj/${name}-480.webp`];
  return `<img class="${cls('obj', 'obj--' + name, c)}"${style ? ` style="${esc(style)}"` : ''} src="${asset(`img/obj/${name}-480.webp`)}" srcset="${asset(`img/obj/${name}-480.webp`)} ${w2}w, ${asset(`img/obj/${name}-900.webp`)} ${W}w" sizes="${esc(sizes)}" width="${W}" height="${H}" alt="" data-ai="generated" loading="lazy" decoding="async" fetchpriority="low">`;
};
export const packshot = (id, alt = '') => { const [W, H] = SIZES[`products/${id}.webp`]; return `<img class="pack" src="${asset(`img/products/${id}.webp`)}" width="${W}" height="${H}" alt="${esc(alt)}" loading="lazy" decoding="async">`; };

// ---- icons: one stroke family, 24 grid ----
const P = {
  arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  'arrow-ne': '<path d="M7 17 17 7M8 7h9v9"/>',
  'arrow-l': '<path d="M20 12H5M11 6l-6 6 6 6"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  bag: '<path d="M5.5 8h13l1 12.5h-15z"/><path d="M9 10.5V7a3 3 0 0 1 6 0v3.5"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  route: '<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H16a3.5 3.5 0 0 0 0-7H8a3.5 3.5 0 0 1 0-7h7.5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  pin: '<path d="M12 21s-7-6.4-7-12a7 7 0 0 1 14 0c0 5.6-7 12-7 12z"/><circle cx="12" cy="9" r="2.6"/>',
  star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1.1 5.9L12 16.8l-5.3 2.9 1.1-5.9-4.3-4.1 5.9-.8z" fill="currentColor" stroke="none"/>',
  flower: '<path d="M12 21v-8"/><path d="M12 13c-3 0-5.5-2-6-5 2 0 3.5.6 4.5 1.6C10 7 10.600 5 12 3c1.400 2 2 4 1.500 6.600C14.500 8.600 16 8 18 8c-.5 3-3 5-6 5z"/><path d="M12 18c-1.500-1.600-3.400-2.200-5.500-2M12 18c1.500-1.600 3.400-2.200 5.500-2"/>',
  roll: '<path d="M4 20 15.500 6.500c.7-.8 1.900-.9 2.700-.2.8.7.9 1.900.2 2.700L6.500 20.500z"/><path d="m8.500 14.800 2.700 2.300"/><path d="m18.500 5.500 1.500-2"/>',
  vape: '<rect x="9" y="2.500" width="6" height="5" rx="1"/><rect x="8" y="7.500" width="8" height="14" rx="1.500"/><path d="M10.500 11h3"/>',
  jar: '<rect x="6" y="7.500" width="12" height="13" rx="2.500"/><path d="M7.500 4h9v3.500h-9z"/><path d="M9 13.500c1.500-1.300 4.500-1.300 6 0"/>',
  bar: '<rect x="5" y="4" width="14" height="16" rx="1.500"/><path d="M12 4v16M5 9.300h14M5 14.600h14"/>',
  drop: '<path d="M12 3s6 6.600 6 11a6 6 0 0 1-12 0c0-4.400 6-11 6-11z"/>',
  grind: '<ellipse cx="12" cy="7" rx="7.500" ry="3"/><path d="M4.500 7v4.500c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3V7"/><path d="M4.500 12v4.500c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3V12"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.500"/><rect x="13" y="4" width="7" height="7" rx="1.500"/><rect x="4" y="13" width="7" height="7" rx="1.500"/><rect x="13" y="13" width="7" height="7" rx="1.500"/>',
  tag: '<path d="M4 4h8l8 8-8 8-8-8z"/><circle cx="8.500" cy="8.500" r="1.400"/>',
  couch: '<path d="M5 11V7.500A2.500 2.500 0 0 1 7.500 5h9A2.500 2.500 0 0 1 19 7.500V11"/><path d="M3 12.500a2 2 0 0 1 4 0V15h10v-2.500a2 2 0 0 1 4 0V18H3z"/><path d="M5.500 18v2M18.500 18v2"/>',
  book: '<path d="M4 5.500c2.700-1 5.300-1 8 .8 2.700-1.800 5.300-1.800 8-.8V19c-2.700-1-5.300-1-8 .8-2.700-1.800-5.300-1.800-8-.8z"/><path d="M12 6.300v13.500"/>',
  car: '<path d="M4 16v-3.500l2-5.500h12l2 5.500V16"/><path d="M3.500 16h17v2.500h-3V16M6.500 16v2.500h-3"/><path d="M7 12.500h10"/>',
  id: '<rect x="3" y="5.500" width="18" height="13" rx="2"/><circle cx="8.500" cy="11" r="2"/><path d="M5.500 16c.6-1.600 1.600-2.300 3-2.300s2.400.7 3 2.300M14 10h4M14 13.500h4"/>',
  shield: '<path d="M12 3l7 3v6c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9V6z"/>',
  heart: '<path d="M12 20s-7.500-4.600-7.500-10A4.200 4.200 0 0 1 12 7.600 4.200 4.200 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  insta: '<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.300" cy="6.700" r=".9" fill="currentColor"/>',
  wifi: '<path d="M4 9.500c5-4.700 11-4.700 16 0M7 13c3.200-2.900 6.800-2.900 10 0M10 16.300c1.300-1.100 2.700-1.100 4 0"/><circle cx="12" cy="19" r=".8" fill="currentColor"/>',
  gift: '<rect x="4" y="9" width="16" height="11.500" rx="1.500"/><path d="M3 9h18M12 9v11.500M12 9c-5 0-5.500-5-2.800-5S12 9 12 9zM12 9c5 0 5.500-5 2.800-5S12 9 12 9z"/>',
  search: '<circle cx="11" cy="11" r="6.500"/><path d="m20 20-4.200-4.200"/>',
  play: '<path d="M8 5.500v13l10.500-6.500z"/>',
  pause: '<path d="M8 5h3v14H8zM13 5h3v14h-3z"/>',
  mail: '<rect x="3" y="5.500" width="18" height="13" rx="2"/><path d="m3.500 7 8.500 6.500L20.500 7"/>',
  users: '<circle cx="9" cy="8.500" r="3"/><path d="M3.500 19c.5-3.500 2.500-5.200 5.500-5.200s5 1.700 5.500 5.200"/><path d="M15.500 5.800a3 3 0 0 1 0 5.400M17 14.200c2 .6 3.200 2.200 3.500 4.800"/>',
};
export const icon = (n, c = '') => `<svg class="ico${c ? ' ' + c : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n] || ''}</svg>`;

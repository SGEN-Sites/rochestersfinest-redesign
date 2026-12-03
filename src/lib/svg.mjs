// svg.mjs: the drawn devices. All generated here, no stock art.
//  skyline(): Rochester as one line, the way it runs along the shop's own wall, with windows the cursor can light
//  grease(): a hand-drawn grease-pencil circle, the way a photographer marks a contact sheet
//  streetMap(): the real streets and the Genesee River around 74 Lake Ave (OpenStreetMap data, see private/tools/make-map.mjs)
import fs from 'node:fs';
import path from 'node:path';
import { esc } from './html.mjs';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const MAP = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/map.json'), 'utf8'));
const r1 = (n) => Math.round(n * 10) / 10;

export function skyline({ c = 'sky' } = {}) {
  const g = 300; const b = []; const win = [];
  const box = (x, w, h, extra = '') => b.push(`<path d="M${x} ${g}V${g - h}h${w}V${g}Z"/>${extra}`);
  const grid = (x, y, cols, rows, dx, dy, w = 5, h = 8) => { for (let i = 0; i < cols; i++) for (let k = 0; k < rows; k++) win.push([x + i * dx, y + k * dy, w, h]); };
  // the mills: long stone blocks, small windows, one stack
  box(0, 96, 74); grid(12, g - 60, 6, 3, 14, 18); box(96, 70, 96); grid(106, g - 82, 4, 4, 15, 19);
  b.push(`<path d="M170 ${g}V${g - 62}l22 -16v16l22 -16v16l22 -16v78Z"/>`); b.push(`<path d="M182 ${g - 70}V${g - 138}h12v60"/>`);
  // the clock-disc tower
  box(262, 84, 148); grid(272, g - 136, 5, 8, 15, 17); b.push(`<path d="M254 ${g - 148}h100v-16h-100Z"/><path d="M272 ${g - 164}h64v-9h-64Z"/>`);
  // the tall slab
  box(372, 92, 236); for (let i = 1; i < 8; i++) b.push(`<path class="thin" d="M${372 + i * 11.500} ${g - 222}V${g - 12}"/>`); grid(379, g - 214, 4, 11, 23, 18, 5, 9);
  // stepped tower with a crown
  b.push(`<path d="M486 ${g}V${g - 150}h14v-28h14v-18h48v18h14v28h14V${g}Z"/><path d="M520 ${g - 196}q18 -26 36 0"/>`); grid(500, g - 138, 6, 7, 14, 18);
  box(604, 60, 88); grid(614, g - 76, 3, 4, 16, 18);
  // the winged tower: four wings lifting off a deco top
  b.push(`<path d="M682 ${g}V${g - 142}h12v-24h54v24h12V${g}Z"/><path d="M706 ${g - 166}V${g - 176}h30v10"/>`);
  b.push(`<path d="M709 ${g - 176}c-22 -6 -30 -26 -28 -50c12 10 24 20 32 40M733 ${g - 176}c22 -6 30 -26 28 -50c-12 10 -24 20 -32 40M716 ${g - 176}c-8 -16 -6 -34 2 -48c6 12 8 24 6 48M726 ${g - 176}c8 -16 6 -34 -2 -48"/>`); grid(692, g - 130, 5, 7, 14, 17);
  box(780, 66, 104); grid(790, g - 92, 4, 5, 14, 17);
  // the film company's tower: stepped, mansard roof, mast
  b.push(`<path d="M866 ${g}V${g - 168}h10v-26h10v-14l10 -22h36l10 22v14h10v26h10V${g}Z"/><path d="M914 ${g - 230}v-40M908 ${g - 246}h12"/>`); grid(878, g - 156, 6, 8, 13, 18);
  box(984, 50, 70); grid(992, g - 58, 3, 3, 14, 17);
  // the triple-arch bridge over the river
  b.push(`<path d="M1040 ${g - 34}H1346"/><path d="M1052 ${g - 14}C1076 ${g - 78} 1112 ${g - 78} 1134 ${g - 14}M1134 ${g - 14}C1164 ${g - 112} 1222 ${g - 112} 1252 ${g - 14}M1252 ${g - 14}C1274 ${g - 78} 1310 ${g - 78} 1334 ${g - 14}"/>`);
  for (const [a, w, h] of [[1052, 82, 48], [1134, 118, 73], [1252, 82, 48]]) for (let i = 1; i < 6; i++) { const t = i / 6, y = g - 14 - 4 * h * t * (1 - t); b.push(`<path class="thin" d="M${r1(a + w * t)} ${r1(y)}V${g - 34}"/>`); }
  // houses and trees on the west side
  let x = 1362; for (const [w, h] of [[46, 44], [40, 58], [52, 40], [44, 54]]) { b.push(`<path d="M${x} ${g}V${g - h}l${w / 2} -18l${w / 2} 18V${g}Z"/>`); win.push([x + w / 2 - 9, g - h + 12, 6, 9], [x + w / 2 + 4, g - h + 12, 6, 9]); x += w + 4; }
  b.push(`<path d="M1572 ${g}v-34M1572 ${g - 30}c-22 0 -26 -34 0 -46c26 12 22 46 0 46Z"/>`);
  return `<svg class="${c}" viewBox="0 0 1600 306" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false" data-skyline><g class="sky__b" fill="#111" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${b.join('')}<path d="M0 ${g}H1600"/></g><g class="sky__w">${win.map(([a, y, w, h]) => `<rect x="${r1(a)}" y="${r1(y)}" width="${w}" height="${h}" rx="1"/>`).join('')}</g></svg>`;
}

// a loose double loop, drawn by a wobbling ellipse so no two marks look the same
export function grease({ c = 'grease', seed = 1, turns = 1.700, w = 320, h = 240 } = {}) {
  const pts = []; const N = 64; const s = seed * 1.700;
  for (let i = 0; i <= N; i++) { const t = i / N, a = -2.300 + t * Math.PI * 2 * turns; const k = 1 - .045 * Math.sin(a * 1.500 + s) - .03 * Math.cos(a * 2.300 + s * 2) - t * .05; pts.push([w / 2 + Math.cos(a) * (w / 2 - 12) * k + Math.sin(s + t * 3) * 4, h / 2 + Math.sin(a) * (h / 2 - 12) * k + Math.cos(s + t * 4) * 4]); }
  let dd = `M${r1(pts[0][0])} ${r1(pts[0][1])}`; for (let i = 1; i < pts.length - 1; i += 1) { const [x, y] = pts[i], [nx, ny] = pts[i + 1]; dd += `Q${r1(x)} ${r1(y)} ${r1((x + nx) / 2)} ${r1((y + ny) / 2)}`; }
  return `<svg class="${c}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path pathLength="1" d="${dd}" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;
}
export const greaseLine = (c = 'gline') => `<svg class="${c}" viewBox="0 0 300 22" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path pathLength="1" d="M4 13C58 5 120 8 176 9s90 1 118 -3M22 18c70 -6 150 -5 236 -5" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`;

// street map. kind: near | wide. routes: [{ d: [[lat,lng],...], c }] are drawn on top in order.
export function streetMap({ kind = 'near', c = 'smap', labels = [], title = '', pins = true } = {}) {
  const m = MAP[kind]; const P = m.paths; const rw = r1(78 / m.mPerPx);
  const lab = labels.map(([t, x, y, a = 0, k = '']) => `<text class="smap__t ${k}" x="${x}" y="${y}"${a ? ` transform="rotate(${a} ${x} ${y})"` : ''}>${esc(t)}</text>`).join('');
  const [sx, sy] = m.store, [fx, fy] = m.falls;
  return `<svg class="${c}" viewBox="0 0 ${m.w} ${m.h}" role="img" aria-label="${esc(title || "Street map showing Rochester's Finest at 74 Lake Ave and High Falls on the Genesee River")}" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke-linejoin="round" stroke-linecap="round"><path class="smap__river" d="${P.river}" stroke-width="${rw}"/><path class="smap__flow" d="${P.river}" stroke-width="${r1(rw * .22)}"/><path class="smap__r3" d="${P.tertiary}"/><path class="smap__r2" d="${P.secondary}"/><path class="smap__r1" d="${P.primary}"/><path class="smap__r0" d="${P.motorway}"/><path class="smap__rail" d="${P.rail}"/></g>${lab}${pins ? `<text class="smap__t g" x="${fx + 42}" y="${fy + 34}" style="text-anchor:start">High Falls</text><text class="smap__t b" x="${sx - 32}" y="${sy - 34}" style="text-anchor:end">74 Lake Ave</text>` : ''}${pins ? `<g class="smap__falls" transform="translate(${fx} ${fy})"><circle r="26"/><circle r="8"/></g><g class="smap__pin" transform="translate(${sx} ${sy})"><circle class="smap__ring" r="44"/><circle class="smap__ring" r="44"/><path d="M0 0C-7 -14 -21 -25 -21 -42a21 21 0 0 1 42 0c0 17 -14 28 -21 42z"/><circle cx="0" cy="-42" r="8"/></g>` : ''}</svg>`;
}
export const mapMeta = MAP;

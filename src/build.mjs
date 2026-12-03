// build.mjs: render every page module in src/pages into a static site. Node builtins only.
//   node src/build.mjs [--out dist] [--base /] [--preview] [--only home,shop]
// Each src/pages/*.mjs default-exports build() -> [{ path, title, description, main, ...page options }].
import fs from 'node:fs';
import path from 'node:path';
import { setBase, setPreview, url, base, esc } from './lib/html.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : d; };
const OUT = path.resolve(ROOT, opt('--out', 'dist'));
const PREVIEW = args.includes('--preview');
setBase(opt('--base', '/')); setPreview(PREVIEW);
const ONLY = (opt('--only', '') || '').split(',').filter(Boolean);
const t0 = Date.now();
const { page, ORIGIN } = await import('./lib/layout.mjs');

fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });

// ---- assets ----
const copyDir = (s, d) => { fs.mkdirSync(d, { recursive: true }); for (const f of fs.readdirSync(s)) { if (f === '.DS_Store') continue; const a = path.join(s, f), b = path.join(d, f); fs.statSync(a).isDirectory() ? copyDir(a, b) : fs.copyFileSync(a, b); } };
copyDir(path.join(ROOT, 'src/assets'), path.join(OUT, 'assets'));
// Styles 00 to 19 are shared and go in site.css. Every later file is one group of pages, and a page only links the groups whose classes it uses.
const sheets = fs.readdirSync(path.join(ROOT, 'src/styles')).filter((f) => f.endsWith('.css')).sort().map((f) => ({ f, css: fs.readFileSync(path.join(ROOT, 'src/styles', f), 'utf8') }));
const core = sheets.filter((s) => parseInt(s.f, 10) < 20), groups = sheets.filter((s) => parseInt(s.f, 10) >= 20);
const STATE = /^(is-|has-|js$|hold$|entered$|age-ok$|reveal-all$|sheet-up$|\w+-open$)/, cl = (t) => [...t.matchAll(/\.(-?[a-zA-Z_][\w-]*)/g)].map((m) => m[1]).filter((n) => !STATE.test(n));
const rules = (t) => [...t.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{/g)].flatMap((m) => m[1].split(/,(?![^(]*\))/)).map((x) => x.trim()).filter((x) => x && !/^(@|from$|to$|[\d.]+%$)/.test(x)).map((x) => { const out = cl(x.replace(/:has\(([^()]*)\)/g, ' $1').replace(/\([^()]*\)/g, '')); return out.length ? { every: out } : { some: cl(x) }; });
groups.forEach((g) => { g.rules = rules(g.css); g.out = g.f.replace(/^\d+-/, ''); });
fs.mkdirSync(path.join(OUT, 'assets/css'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'assets/css/site.css'), core.map((s) => `/* ${s.f} */\n` + s.css).join('\n').replace(/\n{2,}/g, '\n')); groups.forEach((g) => fs.writeFileSync(path.join(OUT, 'assets/css', g.out), g.css.replace(/\n{2,}/g, '\n')));
const withStyles = (html) => { const used = new Set([...html.matchAll(/\sclass="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/))); const need = groups.filter((g) => g.rules.some((r) => (r.every ? r.every.every((n) => used.has(n)) : r.some.some((n) => used.has(n))))); return html.replace(/<link rel="stylesheet" href="([^"]*)site\.css">/, (m, b) => m + need.map((g) => `<link rel="stylesheet" href="${b}${g.out}">`).join('')); };
fs.mkdirSync(path.join(OUT, 'assets/js'), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, 'src/scripts'))) if (f.endsWith('.js')) fs.copyFileSync(path.join(ROOT, 'src/scripts', f), path.join(OUT, 'assets/js', f));

// ---- pages ----
const dir = path.join(ROOT, 'src/pages'); const mods = fs.readdirSync(dir).filter((f) => f.endsWith('.mjs') && !f.startsWith('_')).sort();
const written = [], seen = new Map(), problems = [];
const write = (p) => { const rel = p.path === '/' ? 'index.html' : p.path === '/404' ? '404.html' : p.path.slice(1) + 'index.html'; const file = path.join(OUT, rel); fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, p.raw || withStyles(page(p))); written.push({ path: p.path, file: rel, title: p.title, group: p.group || '', hide: !!p.raw || p.path === '/404' }); };
for (const f of mods) {
  if (ONLY.length && !ONLY.includes(f.replace(/\.mjs$/, ''))) continue;
  let list; try { list = await (await import(path.join(dir, f))).default(); } catch (e) { problems.push(`${f}: ${e.stack || e.message}`); continue; }
  for (const p of list) { if (seen.has(p.path)) { problems.push(`${f}: duplicate path ${p.path} (also in ${seen.get(p.path)})`); continue; } seen.set(p.path, f); if (!/\/$/.test(p.path) && p.path !== '/404') problems.push(`${f}: ${p.path} needs a trailing slash`); write(p); }
}

// ---- the HTML site map: every page this build wrote, grouped ----
if (!ONLY.length) {
  const G = [['Shop', (p) => p.startsWith('/shop/') || ['/gift-cards/', '/pickup/'].includes(p)], ['Deals', (p) => p.startsWith('/deals/') || p === '/the-price-you-see/'], ['The store', (p) => ['/lounge/', '/first-visit/', '/events/', '/visit/', '/contact/', '/reviews/'].includes(p) || p.startsWith('/dispensary-near')], ['About', (p) => ['/about-us/', '/our-story/', '/community/'].includes(p)], ['Learn', (p) => ['/education/', '/faq/', '/beginners-guide/', '/understanding-cannabinoids/', '/terpene-profile/'].includes(p) || /^\/(understanding-different|the-benefits|cbd-for)/.test(p)], ['The rest', () => true]];
  const left = written.filter((w) => !w.hide); const name = (t) => esc(String(t).split(' | ')[0]); const used = new Set();
  const cols = G.map(([h, fn]) => { const it = left.filter((w) => !used.has(w.path) && fn(w.path)); it.forEach((w) => used.add(w.path)); return it.length ? `<div class="smapg"><h2 class="d4">${h}</h2><ul role="list">${it.map((w) => `<li><a href="${url(w.path)}">${name(w.title)}</a></li>`).join('')}</ul></div>` : ''; }).join('');
  write({ path: '/sitemap/', title: "Site map | Rochester's Finest Cannabis Dispensary", description: "Every page on the Rochester's Finest Cannabis Dispensary website.", crumbs: [['Site map', '/sitemap/']], main: `<section class="phero phero--plain"><div class="phero__in wrap"><div class="phero__t"><h1 class="d1">Every page.</h1><p class="lead">${left.length + 1} pages, in one place.</p></div></div></section><section class="band"><div class="wrap smapw">${cols}</div></section>` });
}
fs.writeFileSync(path.join(OUT, 'robots.txt'), PREVIEW ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${written.filter((w) => !w.hide).map((w) => `<url><loc>${ORIGIN}${w.path}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, '.nojekyll'), ''); fs.writeFileSync(path.join(OUT, 'pages.json'), JSON.stringify(written.map(({ path: p, file, title }) => ({ path: p, file, title })), null, 1));
if (problems.length) console.error('BUILD PROBLEMS:\n' + problems.join('\n'));
console.log(`built ${written.length} pages into ${path.relative(ROOT, OUT) || '.'} (base ${base()}${PREVIEW ? ', preview' : ''}) in ${Date.now() - t0} ms`);
if (problems.length) process.exit(1);

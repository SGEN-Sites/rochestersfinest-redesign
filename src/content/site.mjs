// site.mjs: every fact the templates print. Sources: the client's live site and live menu, captured 2026-12-03,
// and the brand book. Nothing here is invented; anything still to confirm is marked "confirm" in facts/client-facts.json.

export const brand = {
  name: "Rochester's Finest Cannabis Dispensary",
  short: "Rochester's Finest",
  street: '74 Lake Ave', city: 'Rochester', state: 'NY', zip: '14608',
  phone: '(585) 286-9995', tel: '+15852869995',
  maps: 'https://maps.app.goo.gl/9sWxCbt2D2B5Fp897',
  lat: 43.166118, lng: -77.623993,
  instagram: 'https://www.instagram.com/rochestersfinest/', handle: '@rochestersfinest',
  license: 'OCM-RETL-24-000080',
  rating: '4.8', reviews: 247,
  origin: 'https://rochestersfinestcannabis.com',
  legalLine: 'For adults 21+ · Keep out of reach of children and pets · Please consume responsibly.',
  warning: 'Adult-use cannabis products are for use only by persons 21 years and older. Keep out of reach of children and pets. Using cannabis while pregnant or chest/breastfeeding passes THC to your baby and may be harmful; there is no known safe amount. Cannabis can impair concentration, coordination, and judgment. Do not operate a vehicle or machinery under the influence. There may be health risks associated with consumption, and cannabis can be addictive. In case of accidental ingestion or overconsumption, contact the Poison Center at 1-800-222-1222 or call 9-1-1. Please consume responsibly.',
  hopeline: 'For help and hope 24/7, call HOPEline at 1-877-8-HOPENY (467369) or text HOPENY (467369), toll-free and confidential.',
  captured: 'December 3, 2026',
};

// 0 = Sunday
export const hours = [
  { d: 'Sunday', s: 'Sun', o: 10, c: 18 }, { d: 'Monday', s: 'Mon', o: 9, c: 21 }, { d: 'Tuesday', s: 'Tue', o: 9, c: 21 }, { d: 'Wednesday', s: 'Wed', o: 9, c: 21 },
  { d: 'Thursday', s: 'Thu', o: 9, c: 21 }, { d: 'Friday', s: 'Fri', o: 9, c: 21 }, { d: 'Saturday', s: 'Sat', o: 9, c: 21 },
];
export const h12 = (h) => `${h % 12 === 0 ? 12 : h % 12} ${h < 12 ? 'AM' : 'PM'}`;

// slug = our page, menu = the category slug inside the live menu, count = items on the live menu on the capture date
export const categories = [
  { slug: 'flower', menu: 'flower', name: 'Flower', one: 'flower', icon: 'flower', img: 'case-flower', count: 199, line: 'Jars, eighths, halves and full ounces.' },
  { slug: 'pre-rolls', menu: 'pre-rolls', name: 'Pre-Rolls', one: 'pre-roll', icon: 'roll', img: 'case-pre-rolls', count: 247, line: 'Singles, packs and infused.' },
  { slug: 'vapes', menu: 'vaporizers', name: 'Vapes', one: 'vape', icon: 'vape', img: 'case-vapes', count: 203, line: 'Cartridges, pods and all-in-ones.' },
  { slug: 'concentrates', menu: 'concentrates', name: 'Concentrates', one: 'concentrate', icon: 'jar', img: 'case-concentrates', count: 47, line: 'Rosin, resin, badder and diamonds.' },
  { slug: 'edibles', menu: 'edibles', name: 'Edibles', one: 'edible', icon: 'bar', img: 'case-edibles', count: 113, line: 'Chocolate, gummies, tablets and drinks.' },
  { slug: 'tinctures-topicals', menu: 'tinctures', name: 'Tinctures & Topicals', one: 'tincture', icon: 'drop', img: 'case-tinctures', count: 7, line: 'Drops to measure, balms to rub in.' },
  { slug: 'accessories', menu: 'accessories', name: 'Accessories', one: 'accessory', icon: 'grind', img: 'case-accessories', count: 83, line: 'Papers, grinders, glass and lighters.' },
];
export const menuTotal = 899;

// products: real items from the live menu on the capture date. p = menu price before tax, s = sale price before tax.
// each product's own id in the live menu, so a card opens that exact product inside our menu page
const CN = {
  'ejay-jelly-pancake': 'ejay-jelly-pancake-1g-cured-hash-resin-vape', 'ejay-super-sour-d': 'ejay-super-sour-d-1g-cured-hash-resin-vape', 'wyld-elderberry': 'elderberry-2-1-cbn-indica-enhanced-gummies-15017',
  'orange-z': 'grassroots-orange-z-s-3-5g-flower', 'dark-heart-blue': 'blackened-blue-whole-flower-80189', 'dark-heart-delphi': 'dark-heart-collection-delphi-diesel-whole-flower-3-5g-5758', 'sour-diesel-jar': 'east-coast-sour-diesel-premium-3-5g-87591',
  'cherry-pie': 'the-plug-pack-cherry-pie-i-28g-flower', 'apple-fritter': 'florist-farms-apple-fritter-1g-live-resin-infused-preroll', 'alien-og': 'alien-og-hybrid-1-gram-pre-roll-83222', 'alpine-strawberry': 'fernway-alpine-strawberry-s-2g-pro-vape',
  'select-briq': 'briq-2-flavor-series-papayahuasca-2g-60399', 'stiiizy-blue-dream': 'blue-dream-original-thc-pod-1g-84854', 'gron-dark-mini': '1-1-dark-chocolate-mini-bar-cbn-thc-sleepy-indica-39960', 'gron-milk': '3-1-milk-chocolate-cbg-thc-daytime-sativa-77717',
  'mfny-cabo': 'cabo-rush-x-superboof-live-resin-gummies-10-pk-98426', 'grape-ape-rosin': 'grape-ape-live-rosin-jar-2g-43699', 'ny-honey-sugar': 'new-york-honey-1g-cured-sugar-jungle-juice-31263', 'everyday-drops': 'ayrloom-low-dose-everyday-drops-1-3-150mg-thc-450mg-cbd',
  'bison-salve': 'salve-3-1-thc-cbd-6451', 'grinder-black': 'aluminum-grinder-black', 'elements-papers': 'elements-ultra-thin-papers-king-size-slim', 'finest-lighter': 'bic-lighter-rochester-s-finest-green',
};
const P = (id, cat, name, maker, format, type, thc, p, s, _c, extra = {}) => ({ id, cat, name, maker, format, type, thc, p, s, cname: CN[id], kind: cat === 'accessories' ? 'accessories' : 'cannabis', ...extra });
export const products = [
  P('ejay-jelly-pancake', 'vapes', 'Jelly Pancake', 'Magic Garden · EJAY', '1g hash resin vape', 'Indica', '63.95% THC', 80, 56, '', { staff: true, note: 'The shop’s own menu marks this one as a staff pick.' }),
  P('wyld-elderberry', 'edibles', 'Elderberry 2:1', 'Wyld', '100 mg THC, 10 pieces', 'Indica', '100 mg THC', 27, 18.9, '', { staff: true, note: 'THC and CBN together, real elderberry.' }),
  P('ejay-super-sour-d', 'vapes', 'Super Sour D', 'Magic Garden · EJAY', '1g hash resin vape', 'Sativa', '62.88% THC', 80, 56, '', { staff: true, note: 'The sativa side of the same line.' }),
  P('orange-z', 'flower', 'Orange Z', 'Grassroots', '3.5g flower', 'Sativa', '28.21% THC', 35.4, null, ''),
  P('dark-heart-blue', 'flower', 'Blackened Blue', 'Dark Heart', '3.5g flower', 'Sativa', '26.84% THC', 45, null, ''),
  P('dark-heart-delphi', 'flower', 'Delphi Diesel', 'Dark Heart', '3.5g flower', 'Sativa', '28.14% THC', 45, null, ''),
  P('sour-diesel-jar', 'flower', 'East Coast Sour Diesel', 'Rolling Green', '3.5g flower', 'Sativa hybrid', '32.51% THC', 53, null, ''),
  P('cherry-pie', 'flower', 'Cherry Pie', 'The Plug Pack', '28g flower', 'Indica', '29.54% THC', 100, null, ''),
  P('apple-fritter', 'pre-rolls', 'Apple Fritter', 'Florist Farms', '1g infused pre-roll', 'Hybrid', '38% THC', 16, null, ''),
  P('alien-og', 'pre-rolls', 'Alien OG', 'PUFF Pre-Rolls', '1g pre-roll', 'Hybrid', '32.1% THC', 12, null, ''),
  P('alpine-strawberry', 'vapes', 'Alpine Strawberry', 'Fernway', '2g Pro vape', 'Hybrid', '87.31% THC', 83, null, ''),
  P('select-briq', 'vapes', 'Papayahuasca', 'Select BRIQ 2', '2g all-in-one vape', 'Indica', '85% THC', 60, 54, ''),
  P('stiiizy-blue-dream', 'vapes', 'Blue Dream', 'STIIIZY', '1g pod', 'Sativa', '80.87% THC', 40, null, ''),
  P('gron-dark-mini', 'edibles', 'Dark Chocolate Mini Bar', 'Grön', '1:1 CBN and THC', 'Indica', '100 mg THC', 14, 12.6, ''),
  P('gron-milk', 'edibles', 'Milk Chocolate 3:1', 'Grön', 'CBG and THC bar', 'Sativa', '100 mg THC', 22, null, ''),
  P('mfny-cabo', 'edibles', 'Cabo Rush x Superboof', 'MFNY', '10 live resin gummies', 'Hybrid', '100 mg THC', 22.12, null, ''),
  P('grape-ape-rosin', 'concentrates', 'Grape Ape', 'Heavy Hitters', '2g live rosin jar', 'Indica', '70% THC', 150, null, ''),
  P('ny-honey-sugar', 'concentrates', 'Jungle Juice', 'New York Honey', '1g cured sugar', 'Hybrid', '73.14% THC', 40, null, ''),
  P('everyday-drops', 'tinctures-topicals', 'Everyday Drops 1:3', 'ayrloom', 'Tincture, THC and CBD', '', '150 mg THC', 30.09, null, ''),
  P('bison-salve', 'tinctures-topicals', 'Salve 3:1', 'Bison Botanics', 'Topical, CBD and THC', '', '300 mg THC', 50, null, ''),
  P('grinder-black', 'accessories', 'Aluminum Grinder', 'Human Grade', 'Four piece, black', '', '', 13.89, null, ''),
  P('elements-papers', 'accessories', 'Ultra Thin Papers', 'Elements', 'King size slim', '', '', 2.31, null, ''),
  P('finest-lighter', 'accessories', "Rochester's Finest Lighter", 'BIC', 'Green', '', '', 2.78, null, ''),
];

// ---- deals, from the live menu's own specials on the capture date ----
// link: the in-site menu page that shows exactly those products
export const weekdays = [
  { d: 1, name: 'Monday', deal: 'MyHi Mondays', big: '20% off', what: 'all MyHi products', line: 'Stir sticks and drops you add to your own drink.', brand: 'my-hi', cta: 'Shop MyHi' },
  { d: 2, name: 'Tuesday', deal: 'Florist Farms Tuesday', big: 'Buy one, get one 20% off', what: 'all Florist Farms pre-rolls and vapes', line: 'Mix and match across both cases.', brand: 'florist-farms', cta: 'Shop Florist Farms', product: 'apple-fritter' },
  { d: 3, name: 'Wednesday', deal: 'Clear the Vault', big: 'Up to 30% off', what: 'dated stock in the vault', line: 'No single brand has Wednesday, so the vault gets the day.', special: 'sale/36350', cta: 'Open the vault' },
  { d: 4, name: 'Thursday', deal: 'Heavy Hitters Thursday', big: '25% off', what: 'all Heavy Hitters', line: 'Rosin jars, vapes and infused pre-rolls.', brand: 'heavy-hitters', cta: 'Shop Heavy Hitters', product: 'grape-ape-rosin' },
  { d: 5, name: 'Friday', deal: 'Fernway Fridays', big: 'Buy one, get one 20% off', what: 'Fernway vapes', line: 'Two for the weekend.', brand: 'fernway', cta: 'Shop Fernway', product: 'alpine-strawberry' },
  { d: 6, name: 'Saturday', deal: 'Puff, two by two', big: 'Buy one, get one for 5¢', what: 'Puff 1g infused pre-rolls', line: 'It runs every day. Saturday is when most people find out.', brand: 'puff-pre-rolls', cta: 'Shop Puff', product: 'alien-og' },
  { d: 0, name: 'Sunday', deal: 'Wyld Sunday', big: 'Buy one, get one for a penny', what: 'all Wyld gummies', line: 'An every-day deal, and a good one for a slow Sunday.', brand: 'wyld', cta: 'Shop Wyld', product: 'wyld-elderberry' },
];
export const vault = [
  { days: 90, off: 10, special: 'sale/36352', line: '90 days from its date' },
  { days: 60, off: 20, special: 'sale/36351', line: '60 days from its date' },
  { days: 30, off: 30, special: 'sale/36350', line: '30 days from its date' },
];
// standing = every day until it ends. end dates are shown only where the live special has one.
export const standing = [
  { big: '20% off', what: 'Rythm and Good Green', special: 'sale/41313' },
  { big: '25% off', what: 'House of Trees', special: 'offer/41765' },
  { big: '$5 off', what: 'select Major 3.5g flower', special: 'sale/44168' },
  { big: '$7 off', what: 'all Cultured 3.5g flower', special: 'sale/44169' },
  { big: '$6.50 off', what: 'Voice of the Plant 3.5g flower', special: 'sale/44170' },
  { big: '50% off', what: 'a Revival all-in-one dab device when you buy any 1g Revival rosin jar', special: 'offer/42004' },
  { big: 'Bundle', what: 'a STIIIZY pod with a Pro battery', special: 'offer/35016' },
  { big: 'Get one for 5¢', what: 'Puff 1g infused pre-rolls, when you buy one', special: 'offer/39737' },
  { big: 'Get one for 5¢', what: 'Puff infused 5-packs, when you buy one', special: 'offer/39738', end: 'Through December 31, 2026' },
  { big: 'Get one for 1¢', what: 'all Wyld gummies, when you buy one', special: 'offer/39437', end: 'Through February 28, 2027' },
  { big: '$10', what: 'I Am Goodness Milk Chocolate Buttons', special: 'sale/44463', end: 'Through December 11, 2026' },
];
export const dimeDays = [
  { date: 'December 10', iso: '2026-12-10', what: 'Buy one Dime vape, get one for $1' },
  { date: 'December 20', iso: '2026-12-20', what: 'Buy one Dime vape, get one 50% off' },
  { date: 'December 30', iso: '2026-12-30', what: 'Buy one Dime vape, get one 50% off' },
];
// the three named deals from the current website
export const named = [
  { name: 'Dank Daily Drops', off: '20% off', sub: 'The Green Drop' },
  { name: 'Baked Bargain', off: '50% off', sub: 'Half-Baked Savings' },
  { name: 'Top-Shelf Takeover', off: '35% off', sub: 'From the top shelf down' },
];

export const brands = [
  ['Fernway', 'fernway'], ['Heavy Hitters', 'heavy-hitters'], ['Florist Farms', 'florist-farms'], ['Grassroots', 'grassroots'], ['Jaunty', 'jaunty'], ['Find.', 'find'], ['ayrloom', 'ayrloom'], ['Grön', 'gron'],
  ['Wyld', 'wyld'], ['STIIIZY', 'stiiizy'], ['Select', 'select'], ['MFNY', 'mfny'], ['Dime Industries', 'dime-industries'], ['Dark Heart', 'dark-heart'], ['MyHi', 'my-hi'], ['High Peaks', 'high-peaks'],
  ['New York Honey', 'new-york-honey'], ['Rolling Green Cannabis', 'rolling-green-cannabis'], ['Bison Botanics', 'bison-botanics'], ['1906', '1906'], ['Off Hours', 'off-hours'], ['Cultured', 'cultured'], ['RAW', 'raw'], ['Elements Papers', 'elements-papers'], ['Bic', 'bic'], ['Gear Premium', 'gear-premium'], ['Zig-Zag', 'zig-zag'], ['PAX', 'pax'],
];

// Google reviews, word for word from the client's site
export const reviews = [
  { n: 'Liv S', t: "Amazing dispensary! The staff is always incredibly nice and helpful, and this is hands down the most well stocked place I've been to. They have a great selection and I have never been let down by one of their recommendations! Whether you are just starting out with marijuana or already have a high tolerance, they'll have whatever you might need!" },
  { n: 'Chris Toscano', t: 'Very clean! Love the look and smell display style and staff is VERY knowledgeable' },
  { n: 'Jose Reyes', t: 'Best dispensary in roc fo sure. I spent a good amount and hooked me up. I love walking in and looking at menu flower screen lol nice vibe. Thank you so much guys' },
  { n: 'Sabrina', t: 'Every time I go it’s always a good atmosphere. They have a good variety and all the staff are very nice. Courtney is my favorite her spirit is fun and she is always very kind and bubbly we have to much fun.' },
  { n: 'Tyler Delbridge', t: 'Great store w great prices and options' },
  { n: 'Sherri Lynn', t: 'Very helpful and super nice staff' },
  { n: 'Albert Algarin', t: 'Great place great deals!' },
  { n: 'Kutta Mack', t: 'Best in ny' },
];

export const own = [
  { icon: 'users', t: 'Women-owned', d: 'A small, independent shop. Not a chain.' },
  { icon: 'heart', t: 'LGBTQ+ friendly', d: 'Come as you are. Everyone gets the same welcome.' },
  { icon: 'shield', t: 'Trans safe space', d: 'Listed as a transgender safe space, and meant.' },
  { icon: 'star', t: 'Veterans & first responders', d: 'A discount for the people who show up first.' },
];

// the education library: kept URLs from the current site
export const guides = [
  { path: '/beginners-guide/', t: "The beginner's guide", d: 'THC, formats, labels and how to start slow.', img: 'case-flower', min: 6 },
  { path: '/understanding-cannabinoids/', t: 'Understanding cannabinoids', d: 'THC, CBD and the lesser-known ones, in plain words.', img: 'learn-cannabinoids', min: 5 },
  { path: '/terpene-profile/', t: 'Terpenes, by nose', d: 'Why one jar smells like citrus and the next like pine.', img: 'learn-terpenes', min: 5 },
  { path: '/understanding-different-cannabis-strains-indica-sativa-and-hybrid-explained-2/', t: 'Indica, sativa, hybrid', d: 'What the three words tell you, and what they do not.', img: 'learn-strains', min: 5 },
  { path: '/the-benefits-of-cbd-oil-a-comprehensive-guide-to-its-uses-and-effects-2/', t: 'CBD oil, explained', d: 'What it is, how labels work and what to ask.', img: 'learn-cbd', min: 6 },
  { path: '/cbd-for-stress-relief-how-cannabidiol-can-help-you-find-calm-in-a-hectic-world-2/', t: 'CBD and everyday routines', d: 'What people ask about CBD, and what the research says so far.', img: 'case-tinctures', min: 5 },
];

export const faqs = [
  ['Do I need to bring ID?', 'Yes. You must be 21 or older, and every visit and every pickup needs a valid government photo ID.'],
  ['Is tax included in the price?', 'In the store, the price on the shelf tag already includes tax. The online menu lists prices before tax and adds it at checkout. Product cards on this site show the whole number, so you know what you will pay.'],
  ['How does online ordering work?', 'Pick your items in the menu, check out as a guest or with an account, and come in with your photo ID. Orders are usually ready in 10 to 20 minutes.'],
  ['Can I order after you close?', 'Yes. Place the order any time and pick it up when we open.'],
  ['How can I pay?', 'Cash, debit (with a fee of up to $3) or pay by bank online with no fee. There is an ATM in the store.'],
  ['Do you deliver?', 'Not at the moment. Online orders are for pickup at 74 Lake Ave.'],
  ['Is there parking?', 'Yes. There is plenty of free parking on site.'],
  ['I have never done this before. Is that a problem?', "Not at all. Tell us it's your first time, pull up a couch and ask anything. Nobody will rush you."],
  ['Do you have discounts for veterans and first responders?', 'Yes. Bring proof of service and ask at the counter.'],
  ['What are your hours?', 'Monday to Saturday 9 AM to 9 PM, and Sunday 10 AM to 6 PM.'],
];

// navigation
export const nav = [
  { label: 'Shop', path: '/shop/', mega: 'shop' },
  { label: 'Deals', path: '/deals/', mega: 'deals' },
  { label: 'The Lounge', path: '/lounge/' },
  { label: 'About', path: '/about-us/', mega: 'about' },
  { label: 'Learn', path: '/education/', mega: 'learn' },
  { label: 'Visit', path: '/visit/' },
];
export const footerCols = [
  { h: 'Shop', links: [['Full menu', '/shop/'], ...categories.map((c) => [c.name, `/shop/${c.slug}/`]), ['Brands', '/shop/brands/'], ['Specials', '/shop/specials/'], ['Gift cards', '/gift-cards/']] },
  { h: 'Deals', links: [['Deals by weekday', '/deals/'], ['Clear the Vault', '/deals/clear-the-vault/'], ['Veterans & first responders', '/deals/veteran-first-responder/'], ['Green Wednesday', '/deals/green-wednesday/'], ['The price you see', '/the-price-you-see/']] },
  { h: 'Visit', links: [['Hours & directions', '/visit/'], ['The Lounge', '/lounge/'], ['Your first visit', '/first-visit/'], ['How pickup works', '/pickup/'], ['Events', '/events/'], ['Contact', '/contact/']] },
  { h: 'About', links: [["About Rochester's Finest", '/about-us/'], ['Our story', '/our-story/'], ["Rochester's own", '/community/'], ['Reviews', '/reviews/']] },
  { h: 'Learn', links: [['Education library', '/education/'], ...guides.slice(0, 5).map((g) => [g.t, g.path]), ['FAQ', '/faq/']] },
  { h: 'Nearby', links: [['From Greece', '/dispensary-near-greece-ny/'], ['From Irondequoit', '/dispensary-near-irondequoit-ny/'], ['From High Falls', '/dispensary-near-high-falls-rochester/']] },
];

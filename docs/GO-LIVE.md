# Going live

The preview is hidden from search engines. The real build is not. Nothing else changes between the two.

## 1. Build and host

```bash
npm run build     # makes dist/
```

`dist/` is plain files. It runs on any static host, or its pages can be moved into a CMS one for one. Serve text compressed and give `/assets/` a long cache time.

## 2. Addresses

Every address that search engines know keeps working: `/`, `/shop/`, `/about-us/`, `/education/`, `/beginners-guide/`, `/understanding-cannabinoids/`, `/terpene-profile/`, the strains guide, the two CBD guides and the three policy pages. Add a permanent redirect from `/halloween/` to `/deals/`, and from addresses without a final slash to the same address with one.

## 3. The menu

The menu and cart are the shop's own Dutchie menu, opened inside our pages. Nothing needs to move. Four settings are worth changing in the Dutchie account:

1. **Show prices with tax included**, if the plan allows it. The shelf tags in the shop already do. Then the website, the menu and the shelf all say the same number.
2. **Pickup types.** In-store pickup is on. Curbside is off, so the site says "call ahead for curbside". Turn it on and the wording can be simpler.
3. **The public address of the hosted menu.** Ask Dutchie to match it to the shop's current name.
4. **Specials.** Deal buttons open specific specials. When a special is replaced, update its number in `src/content/site.mjs` (the last part of its address in the menu).

## 4. Forms

The newsletter and contact forms are display only in this preview. They send nothing and store nothing. Connect them to the shop's email service, and add an address on the shop's own domain.

## 5. Compliance

Every page carries the license number, the HOPEline, the warning text and the 21+ line. The copy avoids health claims and the words New York does not allow in adverts. Have the shop's compliance contact read the deal names, the age check and the two CBD guides before launch.

## 6. First week

- Point the website button, the menu button and the order link in Google Business Profile at the new pages.
- Turn on analytics for four actions: opens the menu, calls, asks for directions, opens a deal.
- Send the new site map to Google Search Console.
- Refresh the product cards and the item count (both show the date they were taken).

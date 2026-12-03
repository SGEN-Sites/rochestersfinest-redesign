# Rochester's Finest Cannabis Dispensary: website redesign concept

A full redesign concept for Rochester's Finest Cannabis Dispensary, 74 Lake Ave, Rochester, New York. **This is a design preview, not the official website.**

**Open the preview: https://sgen-sites.github.io/rochestersfinest-redesign/** (hidden from search engines)

## The idea

Rochester at dusk: proud, warm, a neighbor behind the counter, a couch and a conversation.

- **High Falls opening.** The hero is one picture cut into layers and animated in code. Water runs down the falls, mist drifts in front of the headline, gulls cross the gorge, clouds throw shadows on the buildings, and a freight train crosses the bridge about every half minute. Move over the skyline and the windows light up.
- **The price you see.** In the shop, the tag already includes tax. Online menus usually hide it until checkout. Product cards here show the whole number, with a worked example and a small calculator.
- **Pull up a couch.** The lounge is built from the shop's real photos in layers: the painted wall behind, the couch in front, the lit cases at the side.
- **Flour City to Flower City.** The story scrolls from the mills below the falls to the nurseries to the shop opening on Lake Ave in 2024.
- **Developed in Rochester.** This is the World's Image Center, so photos and products sit on film and staff picks are circled in gold grease pencil.
- **Shopping is one tap away.** Every category button opens the shop's own live Dutchie menu, inside this site, already filtered to that category, with a working cart.

## What is in it

43 pages: the live menu with a page for every category, brands and specials; deals by weekday, Clear the Vault, Green Wednesday and the veteran and first-responder discount; The Price You See; gift cards; how pickup works; the Lounge, first visit, events, visit, contact and reviews; our story, about and community; the education library at its current addresses; three pages for nearby neighborhoods; FAQ; policies; accessibility; site map.

On every page: a 21+ age check that also points people where they want to go, live open or closed status in New York time, and a bar at the bottom with Shop Now, Call, Directions and Today's Hours.

## Build it

Node 20 or newer, nothing to install.

```bash
npm run build      # the real site, in dist/
npm run preview    # the hidden preview, in dist-preview/
```

| folder | what is in it |
|---|---|
| `src/pages` | one file per group of pages |
| `src/lib` | the page shell, shared pieces and the larger scenes |
| `src/content` | everything the site says: hours, deals, products, brands, reviews, policies |
| `src/styles`, `src/scripts` | plain CSS and JavaScript, no framework |
| `facts/client-facts.json` | every claim on the site and where it comes from |
| `docs` | going live, and a list of every generated picture |

## Pictures and marks

Photos of the shop, the logo and the product pictures belong to their owners and are shown here for this proposal only. Generated illustrations are listed in `docs/IMAGERY.md` and marked in the page code and inside each file. Map data © OpenStreetMap contributors.

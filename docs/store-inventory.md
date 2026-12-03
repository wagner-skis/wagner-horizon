# Wagner Skis — store inventory

Read from the live store **wagner-skis.myshopify.com** via the Shopify Admin API (`shopify store execute`, read-only) on 2026-12-03. Phase 0 of the [build plan](design-concepts/BUILD-PLAN.md).

## At a glance

| Item | Count |
| --- | --- |
| Products (all statuses) | 617 |
| — Active | 311 |
| — Archived | 286 |
| — Draft | 20 |
| Graphic products (5 graphic types) | 472 |
| Collections | 20 |
| Factory Ski products | 5 (18 length variants) |
| Blog | 1 (`journal`) |
| Articles | 421 |
| Journal tags | 19 |
| Pages | 35 |
| Menus | 8 |

## Products by type

| Count | Product type | Notes |
| ---: | --- | --- |
| 179 | Artist Series Graphic | graphic |
| 141 | Custom Inspiration | graphic |
| 105 | Stock Graphics | graphic |
| 24 | Wood Veneer | graphic |
| 23 | James Niehues Collection | graphic |
| 19 | (none) |  |
| 19 | OPTIONS_HIDDEN_PRODUCT | hidden / utility — exclude from shop grids, search, recs |
| 17 | Skis |  |
| 15 | Bindings |  |
| 14 | Softgoods |  |
| 11 | Bindings - Custom Skis |  |
| 8 | Materials Upgrade | hidden / utility — exclude from shop grids, search, recs |
| 7 | Merchandise |  |
| 7 | Tuning and Mounting Service |  |
| 5 | Mug |  |
| 5 | Factory Skis |  |
| 5 | T-Shirt |  |
| 3 | Deposit | hidden / utility — exclude from shop grids, search, recs |
| 3 | Package | hidden / utility — exclude from shop grids, search, recs |
| 2 | Bundle | hidden / utility — exclude from shop grids, search, recs |
| 1 | Deposit - Hidden | hidden / utility — exclude from shop grids, search, recs |
| 1 | Home Decor |  |
| 1 | Hats |  |
| 1 | Sweatshirt |  |
| 1 | Hoodie |  |

**Graphic types** (Artist Series Graphic, Custom Inspiration, James Niehues Collection, Stock Graphics, Wood Veneer) total **472** products.

## Collections (with product counts)

| Count | Handle | Title |
| ---: | --- | --- |
| 412 | `graphics` | Graphics |
| 175 | `artist-series` | Artist Series |
| 137 | `custom-inspiration` | Custom Graphics Inspiration |
| 105 | `house-graphics` | House Graphics |
| 38 | `featured-graphics` | Featured Graphics |
| 32 | `accessories` | Merchandise |
| 24 | `wood-veneers` | Wood Veneers |
| 17 | `james-niehues-collection` | James Niehues Collection |
| 14 | `bindings` | Bindings |
| 10 | `art-games` | Lifestyle |
| 8 | `apparel` | Apparel |
| 6 | `cie-hoover-figurative` | Cie Hoover |
| 5 | `ski-tunes` | The Wagner Spa Tune |
| 5 | `factory-skis` | Wagner Factory Skis |
| 4 | `watershed-series` | Watershed Series |
| 3 | `ski-packages` | Wagner Custom Skis |
| 3 | `gift-skis` | Gift Wagner Custom Skis |
| 3 | `gift-wagner-factory-skis` | Gift Wagner Factory Skis |
| 3 | `hats-beanies` | Hats & Beanies |
| 3 | `travel` | Travel |

> No `shop` collection exists yet (planned new work in phase 4).

## Factory Ski products & length variants

All 5 use the `product.factory-ski` template (`templateSuffix: factory-ski`).

| Handle | Title | Length variants | Variant titles |
| --- | --- | ---: | --- |
| `summit-107-off-piste-resort` | Summit 107: Off-Piste Resort | 4 | 165 cm, 172 cm, 179 cm, 186 cm |
| `summit-106-50-50` | Summit 106: 50/50 | 4 | 165 cm, 172 cm, 179 cm, 186 cm |
| `summit-97-all-mountain-resort` | Summit 97: All-Mountain Resort | 4 | 161 cm, 168 cm, 175 cm, 182 cm |
| `summit-105-touring` | Summit 105: Touring | 4 | 164 cm, 171 cm, 178 cm, 185 cm |
| `summit-91-on-piste-all-terrain` | Summit 91: On-Piste All Terrain | 2 | 175 cm, 182 cm |

## Journal tags (article counts)

Blog `journal` — 421 articles, 19 tags.

| Count | Tag |
| ---: | --- |
| 70 | graphics-inspiration |
| 65 | skiing-pod |
| 63 | hard-goods |
| 51 | athletes-creators |
| 48 | fitness-nutrition |
| 45 | adventure-travel |
| 20 | snow-safety |
| 17 | Home Page |
| 14 | media-and-testimonials |
| 12 | factory-tour |
| 10 | Telluride |
| 10 | buyers-guide |
| 8 | how-to-custom-graphics |
| 8 | wagner-family-and-employees |
| 7 | TML |
| 5 | gorsuch |
| 4 | ski butlers |
| 2 | Artist Series |
| 1 | Yard Sale |

## Pages (with template)

35 pages. Template column shows the `templateSuffix`; `(default)` means `page.json`.

| Title | Handle | Template |
| --- | --- | --- |
| Employment | `employment-1` | `(default)` |
| Shop | `shop` | `(default)` |
| About Us | `about-us` | `about-us` |
| Your Call Has Been Scheduled | `call-scheduled` | `call-confirmation` |
| Gorsuch Store | `gorsuch-store` | `campaign-gorsuch` |
| Ski Butlers | `ski-butlers` | `campaign-gorsuch` |
| Telluride | `telluride` | `campaign-telluride` |
| Tordrillo Mountain Lodge | `tordrillo-mountain-lodge` | `campaign-tordrillo-lodge` |
| Cie Hoover | `cie-hoover` | `cie-hoover` |
| Wagner Custom Skis | `wagner-custom-skis` | `custom-skis-lp` |
| Employment temp copy | `employment-temp-copy` | `employment-temp-copy` |
| Wagner Factory Skis | `wagner-factory-skis` | `factory-skis-lp` |
| Topsheet Galleries | `topsheet-gallery` | `galleries` |
| Join the Tribe! | `newsletter-sign-up` | `join-the-tribe` |
| Artist Series Graphics – California Ski Company | `caliskico-artist-series-graphics` | `list-collections` |
| House Graphics – California Ski Company | `caliskico-house-graphics` | `list-collections` |
| Frequently Asked Questions | `faq` | `list-collections` |
| Artist Series Graphics – Gorsuch | `gorsuch-artist-series-graphics` | `list-collections` |
| House Graphics – Gorsuch | `gorsuch-house-graphics` | `list-collections` |
| Artist Series Graphics – Granite Chief | `granite-chief-artist-series-graphics` | `list-collections` |
| House Graphics – Granite Chief | `granite-chief-house-graphics` | `list-collections` |
| Your Ski Details are Confirmed | `ski-confirmed` | `list-collections` |
| Start Your Custom Ski Journey | `ski-talk` | `list-collections` |
| Get Fitted | `skierdna` | `list-collections` |
| Spa Tune Form | `spa-tune-form` | `list-collections` |
| What's Inside Custom Skis | `whats-inside` | `list-collections` |
| Skier DNA | `skier-dna` | `page` |
| Graphics Gallery – California Ski Company | `caliskico` | `shogun` |
| We do not sell your personal information! | `ccpa-opt-out` | `shogun` |
| Graphics Gallery – Gorsuch | `gorsuch` | `shogun` |
| Graphics Gallery – Granite Chief | `granite-chief` | `shogun` |
| Our Guarantee | `our-guarantee` | `shogun` |
| Employment | `employment` | `shogun.default` |
| Why Factory? | `why-factory` | `shogun.default` |
| Skier Dna Confirmed! | `skier-dna-confirmed` | `skier-dna-confirmed-temp` |

## Menus

8 menus. The 2026 build uses `2026-menu-left`.

| Handle | Title | Top-level items |
| --- | --- | ---: |
| `main-menu` | Main menu | 5 |
| `footer` | FINE DETAILS | 3 |
| `2022-menu-left` | 2022 Menu Left | 4 |
| `2022-menu-right` | 2022 Menu Right | 2 |
| `empty-cart-wayfinding` | Empty Cart Wayfinding | 2 |
| `2022-footer-menu` | 2022 Footer Menu | 4 |
| `customer-account-main-menu` | Customer account main menu | 2 |
| `2026-menu-left` | 2026 Menu Left | 4 |

## Graphic products NOT in the `graphics` collection

**62** of the 472 graphic-typed products are not in the `graphics` collection (which holds 412). Brian decides which belong in the gallery. Full list: [graphics-outside-graphics-collection.csv](graphics-outside-graphics-collection.csv).

By type: Custom Inspiration (56), James Niehues Collection (6).

| Handle | Title | Product type | Status |
| --- | --- | --- | --- |
| `adam-bomb` | Adam Bomb | Custom Inspiration | ARCHIVED |
| `ajax` | Ajax | Custom Inspiration | ACTIVE |
| `alaska-spines` | Alaska Spines | Custom Inspiration | ARCHIVED |
| `andreas-lie-series` | Andreas Lie | Custom Inspiration | ACTIVE |
| `anna-leigh-moore` | Anna Leigh Moore | Custom Inspiration | ACTIVE |
| `arapahoe-basin` | Arapahoe Basin | Custom Inspiration | ARCHIVED |
| `birds-nest` | Bird's Nest | Custom Inspiration | ACTIVE |
| `blue-ringed-octopus` | Blue Ringed Octopus | Custom Inspiration | ARCHIVED |
| `blue-smoke` | Blue Smoke | Custom Inspiration | ACTIVE |
| `buttons` | Buttons | Custom Inspiration | ACTIVE |
| `dawn-gerety` | Dawn Gerety | Custom Inspiration | ACTIVE |
| `day-night` | Day/Night | Custom Inspiration | ARCHIVED |
| `dogs` | Pets | Custom Inspiration | ACTIVE |
| `famous-works-of-art` | Famous Works of Art | Custom Inspiration | ACTIVE |
| `god-of-thunder` | God of Thunder | Custom Inspiration | ARCHIVED |
| `grant-brittain` | Grant Brittain | Custom Inspiration | ACTIVE |
| `grapefruits` | Grapefruits | Custom Inspiration | ACTIVE |
| `grateful-dead` | Grateful Dead | Custom Inspiration | ACTIVE |
| `herons` | Herons | Custom Inspiration | ACTIVE |
| `ian-mcmullen` | Ian McMullen | Custom Inspiration | ARCHIVED |
| `kane-scheidegger-series` | Kane Scheidegger | Custom Inspiration | ACTIVE |
| `karen-eastman` | Karen Eastman | Custom Inspiration | ACTIVE |
| `katsushika-hokusai` | Katsushika Hokusai | Custom Inspiration | ARCHIVED |
| `kelsey-dzintars` | Kelsey Dzintars | Custom Inspiration | ACTIVE |
| `ketel-one` | Ketel One | Custom Inspiration | ARCHIVED |
| `knitted` | Knitted | Custom Inspiration | ARCHIVED |
| `koi` | Koi | Custom Inspiration | ARCHIVED |
| `matt-kroll` | Matt Kroll | Custom Inspiration | ACTIVE |
| `matterhorn` | Jack Plantz | Custom Inspiration | ACTIVE |
| `mountain-sunsets` | Mountain Sunsets | Custom Inspiration | ACTIVE |
| `neil-kohney` | Neil Kohney | Custom Inspiration | ARCHIVED |
| `neural-pathways` | Neural Pathways | Custom Inspiration | ACTIVE |
| `neurons-and-mountains` | Neurons and Mountains | Custom Inspiration | ARCHIVED |
| `oregon-coast` | Oregon Coast | Custom Inspiration | ARCHIVED |
| `patagonia-heli-ski` | Patagonia Heli Ski | Custom Inspiration | ARCHIVED |
| `picnic` | Picnic | Custom Inspiration | ACTIVE |
| `playland` | Playland | Custom Inspiration | ACTIVE |
| `poolside` | Poolside | Custom Inspiration | ACTIVE |
| `roger-mason` | Roger Mason | Custom Inspiration | ACTIVE |
| `samuel-ashner` | Samuel Ashner | Custom Inspiration | ARCHIVED |
| `sci-fi` | Sci-Fi | Custom Inspiration | ACTIVE |
| `scramble-campbell` | Scramble Campbell | Custom Inspiration | ACTIVE |
| `sherwood-smith` | Sherwood Smith | Custom Inspiration | ACTIVE |
| `sneffels-and-black-canyon` | Sneffels and Black Canyon | Custom Inspiration | ACTIVE |
| `snowy-owl` | Snowy Owl | Custom Inspiration | ACTIVE |
| `space` | Space | Custom Inspiration | ACTIVE |
| `stickers` | Stickers | Custom Inspiration | ACTIVE |
| `story-time` | Story Time | Custom Inspiration | ACTIVE |
| `surfer-girl` | Surfer Girl | Custom Inspiration | ACTIVE |
| `sweetwater-brewing-company` | SweetWater Brewing Company | Custom Inspiration | ACTIVE |
| `tattoo` | Tattoo | Custom Inspiration | ACTIVE |
| `teal-sunset` | Teal Sunset | Custom Inspiration | ARCHIVED |
| `trojan-skeleton` | Trojan Skeleton | Custom Inspiration | ARCHIVED |
| `watershed` | Watershed | Custom Inspiration | ACTIVE |
| `wayne-mckenzie` | Wayne McKenzie | Custom Inspiration | ARCHIVED |
| `yetis` | Yetis | Custom Inspiration | ACTIVE |
| `alta-snowbird-factory-skis` | Alta/Snowbird - Factory Skis | James Niehues Collection | ACTIVE |
| `jackson-hole-factory-skis` | Jackson Hole - Factory Skis | James Niehues Collection | ACTIVE |
| `snowmass-factory-skis` | Snowmass - Factory Skis | James Niehues Collection | ACTIVE |
| `telluride-front-side-factory-skis` | Telluride Front Side - Factory Skis | James Niehues Collection | ACTIVE |
| `telluride-ski-resort-factory-skis` | Telluride Ski Resort - Factory Skis | James Niehues Collection | ACTIVE |
| `whistler-blackcomb-factory-skis` | Whistler/Blackcomb - Factory Skis | James Niehues Collection | ACTIVE |


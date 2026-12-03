# Wagner Horizon build plan: from page concepts to the Shopify theme

Dec 3, 2026 · @BL

## Summary

wagner-horizon already has about half the plumbing the concepts need, so the build is mostly new sections plus a data model, done in 12 phases (0 to 11). The concepts live on the [Wagner Skis: Page Concepts canvas](https://claude.ai/artifact/Ut15PxwSAoASX7vnf93BD6); this plan maps every page there onto the theme at `~/Documents/Development/Wagner/wagner-horizon` (Horizon 3.4.0 fork, store wagner-skis.myshopify.com).

**Already in the theme and reused:**

- Horizon header with mega menu, mobile drawer, cart drawer, predictive search
- `main-collection` with the graphic viewer, `product-information`, blog and article sections
- `product.factory-ski` template with the `ski-configurator` block (graphics, flex, FLOW, bindings, trip date)
- `skier-dna` section with its Cloudflare backend (designs saved as `skier_dna_design` metaobjects, `skier_dna.*` customer metafields, Klaviyo sync)
- `custom_builds` and `testimonials` metaobjects, and the graphics metafields under `headless.*` (artist, graphic name, gallery, total made)

**New work, in counts:**

| Item | Count | Where it is listed |
| --- | --- | --- |
| Custom sections (`custom-*`) | 37, plus 12 blocks | New sections and blocks |
| Metaobject types (new) | 12 (plus 3 existing extended: `material_library`, `testimonials`, `custom_builds`) | Data model |
| Metafields (new) | 34 | Data model |
| Templates (new or replaced) | 16 (7 new, 9 updated) | Templates |
| Integrations to wire | 7 | Apps and logic |
| Decisions needed from Wagner | 28 (1 already resolved) | Information needed |

**Before Claude Code writes any Liquid:** connect it to wagner-skis.myshopify.com with the Admin scopes in phase 0, export the store's current metafield and metaobject definitions, resolve the `custom` vs `sensus` `short_description` mismatch, and get answers to the open items at the end of this plan.

The Shopify connector in this chat points at a different store (B Tiny), so the store inventory in phase 0 is a Claude Code task, not something checked here.

## What exists today, and what each concept page maps onto

Every concept page has a home in the theme; 11 extend something that exists and 4 need a new page template.

| Concept board | Theme today | Action |
| --- | --- | --- |
| Home (`Main`) | `index.json`: hero, `section`, `custom-builds-carousel`, `custom-testimonials-carousel`, collection and product lists, `featured-blog-posts` | Restyle; add 6 new sections (what we control, build in four turns, field logs, press strip, made-for-one band, closing CTA) |
| Skier DNA (`SkierDNA`, 2 phone boards) | `page.skier-dna.json` + `skier-dna` section + `skier-dna.js` + backend | Keep the 5-act engine and backend; restyle to the concept; add "first sketch" exploration (specs, materials, graphics) in Act 5 |
| Custom Skis (`Commission`) | Nothing specific (`page.json`) | New `page.custom-skis` template with 12 sections |
| Design spec (`SkiFile`) and ski file app (`SkiFileBuild`) | Nothing | New `page.ski-file` template reading the logged-in customer's metafields and `commission` metaobjects; payment through a draft order invoice |
| The Factory (`Atelier`) | Nothing | New `page.factory` template |
| Ski Designers | Nothing | New `page.ski-designers` template driven by a `ski_designer` metaobject |
| Graphics gallery and detail | `collection.graphics.json` + `graphic-viewer.js` in `main-collection`; graphics are products with `headless.*` metafields | Extend the viewer with series chips, counts and "available on"; new `product.graphic` template (no buy buttons, colorways, artist, use-on-my-skis links) |
| Factory Skis lineup | `collection.factory-skis.json` | New sections: lineup drawing, model showcase tabs, terrain map, compare table; specs from variant metafields |
| Factory ski builder | `product.factory-ski.json` + `ski-configurator` block | Rebuild the block UI as stage + step panel; add planform/profile/construction views, mounting choice, boot sole length; keep its cart properties |
| Journal home, desk, story | `blog.json`, `article.json`, `main-blog`, `blog-tag-filter`, `main-blog-post` | New journal sections; desks driven by a `journal_desk` metaobject over tags; article metafields for series, podcast and related topsheets |
| Shop and Bindings | `collection.json`, `main-collection`, product cards, quick add | New `collection.shop` template (grouped categories, sticky chips, guides); keep `collection.json` for single categories with a guide block |
| Product pages (binding, beanie, tee) | `product.json` with `product-information`, variant picker, swatches, buy buttons, recommendations | Add mounting choice, boot sole length, badges, story band; "Complete the setup" from the existing `complementary_products` metafield |
| Site navigation and dropdowns | `header-group.json` (menu `2026-menu-left`), `header-menu.js`, `header-drawer.js` | Restructure the menu to 6 items with mega panels and feature cards; add account icon; restyle the drawer |
| Site footer | `footer-group.json` (3 columns, payments, policies) | 4 link columns + visit block + social, from menus and theme settings |
| Cart drawer | `cart-drawer.js`, `main-cart` | Restyle; show line properties (graphic, flex, mount choice, boot sole length) and the free-mounting note |

## Global foundations (build these first)

Everything else inherits from five foundations; the concept's shared stylesheet (`wagner-site.css` on the canvas) is the reference for all of them.

**1. Design tokens and fonts**

| Token | Concept value | Theme home |
| --- | --- | --- |
| Night (ink, dark sections) | #0b1118 | Color scheme 2 (dark) background; `--wagner-ink` updated |
| Paper (page) | #f3f4f2 | Color scheme 1 background |
| Mist (text on night) | #eceeea | Scheme 2 foreground |
| Card | #fafaf8 | Scheme 3 background |
| Line | #d5d9db | Scheme 1 border |
| Slate (secondary text) | #59616a | `--wagner-slate` (new) |
| Navy (focus, links) | #1a3a5c | Existing `--wagner-navy` |
| Alpenglow (single live mark) | #e8794a | `--wagner-alpen` (new); cart badge, waist marks, progress bars |
| Display serif | Instrument Serif | Self-host woff2 in `assets/` (Open Font License), add to `wagner-fonts.css`; heading font setting |
| Text | DIN Next LT Pro | Already preloaded in `snippets/fonts.liquid` |
| Labels | Fragment Mono, 11 to 12 px, 0.16 to 0.2em tracking, uppercase | Self-host woff2; `.wagner-eyebrow` updated to use it |
| Motion | 650 ms cubic-bezier(0.2, 0.7, 0.2, 1); 180 ms for hovers | `--wagner-ease`, `--wagner-slow`, `--wagner-fast` in `wagner-brand.css` |

**2. Brand layer in `wagner-brand.css`** (additive, per the theme's CLAUDE.md)

- Grind pattern: upload the 6 grind SVGs (chevron light/dark, line light/dark, cross, glint) to `assets/`; add `.wagner-grind`, `.wagner-grind--night`, `.wagner-grind-glint` with the scroll draw-in.
- Scroll reveal `.wagner-rise` (animation-timeline: view()), guarded by `prefers-reduced-motion`.
- Square corners: set button and input radius settings to 0.
- Monochrome photography: `.wagner-bw` filter class for mood photos; skis and graphics stay in color.

**3. Responsive layer** (from the concept's phone pass)

- Fluid type: large headings use clamp() sized from their 1440 px value (about 38% minimum, never under 28 px).
- Gutters: 48 px desktop to 20 px phone; section spacing scales to 40% on phones.
- Grids: 3+ columns to 2 at 900 px and 1 at 560 px; picture grids (graphics, products, artists) stay at 2 columns on phones.
- Tables become labeled cards under 900 px; wide comparison tables scroll in their own box.
- Tap targets 44 px minimum; nothing wider than the screen. Test every section at 375 px (the theme's own definition of done).

**4. Header and mega menu**

- Menu `2026-menu-left` restructured to 6 items: Custom Skis, Factory Skis, Graphics, Shop, The Factory, Journal. Ski Designers is reached through the Talk to a Ski Designer button and the phone menu.
- Each item with children opens a full-width panel: up to 3 link columns (second-level items are column titles, third-level items are links) plus one feature card from a `mega_menu_feature` metaobject.
- Right side: account icon (My Ski File), cart icon with count, Talk to a Ski Designer (hidden under 1360 px), Get Fitted button.
- Under 1180 px: logo, cart, Get Fitted, Menu. The drawer shows the same tree as expandable rows, then Get Fitted, Talk to a Ski Designer, My Ski File, phone, address and hours.
- Themes: light, dark, and transparent over the home hero (`scheme-6`, already wired).

**5. Footer and cart drawer**

- Footer: brand line, 3 menus (Skis, Learn, Service), visit block (address, hours, phone link), social and legal row. Phone, address and hours come from theme settings, so they are edited once.
- Cart drawer: restyle to the concept; render line item properties (graphic, colorway, flex, FLOW, mounting choice, boot sole length, trip date) as readable lines; show the free-mounting note when a binding is in the cart.

## Data model: what to create in Shopify

Content that repeats or that Wagner staff edit lives in metaobjects and metafields, never hardcoded in sections; create definitions through the Admin API in phase 3, before any section reads them. All new metafields use the `wagner` namespace (articles use `journal`, factory ski variants use `specs`) so nothing collides with the existing `custom`, `sensus` and `headless` keys. Every metaobject needs Online Store access turned on.

**New metaobject types (13)**

| Type | Fields | Feeds |
| --- | --- | --- |
| `ski_model` | name, number ("97"), category, tagline, story (rich text), core, structure, shape, best\_for, planform (JSON: tip, waist and tail positions, rocker heights), terrain\_x and terrain\_y (0 to 1), product (product reference) | Factory lineup, compare table, terrain map, builder drawings, mega menu |
| `ski_designer` | name, role, portrait, bio, home mountain, specialties (list), booking URL, email | Ski Designers page, Skier DNA host, process step 02, ski file |
| `factory_builder` | name, role, photo, bio | The Factory page, process step 05 "Who", birth photos |
| `process_step` | number, title, body, who, you\_get, duration, image, CTA label, CTA URL | Custom Skis walkthrough (7 entries), home "four turns" |
| `material` | name, layer position, role, description, included in (list: Essential, Silver, Ultra, FLOW), image | Layer explainer, builder construction view, packages, Skier DNA material library (moved out of section JSON) |
| `faq` | question, answer (rich text), topics (list: custom, factory, shop, shipping, ski file) | FAQ blocks on any page, buying guides |
| `field_log` | number, title, location, ski designer (reference), video URL, poster image, date, summary | Home field logs |
| `press_mention` | outlet, headline, URL, logo, date | Home press strip, Custom Skis proof cards |
| `journal_desk` | name, intro, tags (list), bridge eyebrow, bridge text, bridge label, bridge URL, sort | Journal desk nav, desk pages, archive filter |
| `mega_menu_feature` | menu item title, eyebrow, title, image, URL, CTA label | Feature card in each mega panel |
| `product_story` | eyebrow, title, body, image, link label, link URL | Story band on product pages and shop groups |
| `buying_guide` | title, intro, items (list of `faq`), CTA label, CTA URL | "Choosing a binding", Spa Tune steps, size help |
| `commission` | number, customer, Skier DNA design (reference), ski designer, stage, proposal PDF, spec (JSON), planform, profile and layup images, price lines (JSON), invoice URL, build date, ship date, birth photo, boots received, tracking URL | Ski file app, design spec page |

Existing types to keep and extend: `custom_builds`, `testimonials`, `skier_dna_design` (owned by the Skier DNA backend), and the artist type behind `headless.artist_relationship` (verify its name and fields in phase 0; add portrait, location and journal article if missing).

**New metafields (34)**

| Owner | Key | Type | Purpose |
| --- | --- | --- | --- |
| Variant (factory ski length) | `specs.tip_mm` | number\_integer | Tip width per length |
| Variant | `specs.waist_mm` | number\_integer | Waist width |
| Variant | `specs.tail_mm` | number\_integer | Tail width |
| Variant | `specs.radius_m` | number\_decimal | Turn radius |
| Product (factory ski) | `wagner.ski_model` | metaobject\_reference (`ski_model`) | Model data for lineup and builder |
| Product (graphic) | `wagner.factory_eligible` | boolean | Shows "Use on Factory Skis" |
| Collection (graphic series) | `wagner.series_blurb` | multi\_line\_text | Series intro in gallery |
| Collection | `wagner.available_on` | single\_line\_text (choices: custom\_and\_factory, custom\_only) | "Available on" line and CTAs |
| Collection | `wagner.factory_upcharge` | money | +$100 / +$300 shown in builder and gallery |
| Product (shop) | `wagner.badges` | list.single\_line\_text | Card and product badges |
| Product | `wagner.story` | metaobject\_reference (`product_story`) | Story band |
| Product (binding) | `wagner.binding_type` | single\_line\_text (resort, hybrid, touring) | Sub-filter and eyebrow |
| Product (binding) | `wagner.max_release_value` | single\_line\_text | "Max release 13" on cards and specs |
| Product (binding) | `wagner.brake_widths` | list.number\_integer | Specs and brake check against waist |
| Product (binding) | `wagner.free_mounting` | boolean | Mounting choice and cart note |
| Product (apparel) | `wagner.fit_note` | single\_line\_text | Under the size picker |
| Product (apparel) | `wagner.care` | multi\_line\_text | Fit and care accordion |
| Product (Spa Tune) | `wagner.included_steps` | list.single\_line\_text | "What's included" list |
| Product | `wagner.ships_in` | single\_line\_text | Stock and shipping line |
| Collection (shop category) | `wagner.shop_group` | single\_line\_text (Ski gear, Wagner goods) | Grouping on the shop page and menu |
| Collection | `wagner.tagline` | single\_line\_text | Category intro line |
| Collection | `wagner.guide` | metaobject\_reference (`buying_guide`) | Category guide block |
| Collection | `wagner.story` | metaobject\_reference (`product_story`) | Story card inside the grid |
| Collection | `wagner.sort_order` | number\_integer | Order of groups on the shop page |
| Product (custom ski package) | `wagner.package_includes` | list.single\_line\_text | Package cards |
| Product (custom ski package) | `wagner.package_tagline` | single\_line\_text | "The base for every Wagner" |
| Article | `journal.dek` | multi\_line\_text | Standfirst under the title |
| Article | `journal.series` | single\_line\_text | "Ski Buyer's Guide" course rail |
| Article | `journal.series_part` | number\_integer | Part number in the series |
| Article | `journal.podcast_episode` | single\_line\_text | "S8 · E9" |
| Article | `journal.audio_url` | url | Podcast player |
| Article | `journal.related_products` | list.product\_reference | "Her topsheets" rail, gear in a story |
| Article | `journal.photo_credit` | single\_line\_text | Byline credit |
| Customer | `wagner.commissions` | list.metaobject\_reference (`commission`) | Ski file list of pairs |

Reused as they are: `shopify--discovery--product_recommendation.complementary_products` ("Complete the setup"), `headless.*` on graphic products (graphic name, artist, gallery, total made, coming soon), `skier_dna.*` and `skier_dna.designs` on customers, `reviews.*`.

**Collections, menus, tags and settings**

| Kind | Item | Action |
| --- | --- | --- |
| Collection | `shop` | New automated collection of all gear (bindings, apparel, hats-beanies, art-games, travel, ski-tunes) |
| Collection | `art-games` | Retitle "Après & Home"; keep the handle so links survive |
| Collection | `bindings` | Keep (hardcoded in `ski-configurator`); tag products `resort`, `touring` |
| Collection | `ski-packages` | Keep; its 3 products carry the package metafields |
| Collection | Graphic series (house-graphics, artist-series, james-niehues-collection, wood-veneers, custom-inspiration) | Add series metafields |
| Menu | `2026-menu-left` | Rebuild as 6 items with 2 levels of children |
| Menus | `footer-skis`, `footer-learn`, `footer-service`, `footer-legal` | New |
| Blog tags | `desk:workshop`, `desk:topsheets`, `desk:people`, `desk:mountains`, `desk:training`, `desk:podcast` | Add alongside today's 9 tags; `journal_desk` maps each desk to its tags |
| Theme settings | Phone, address, hours, Calendly URL, Klaviyo list IDs, free-shipping threshold, Skier DNA API base URL | One place, read by header drawer, footer, cart and contact blocks |
| Line item properties | Graphic, Colorway, Flex, FLOW, Bindings, Mounting, Boot sole length, Trip date | Keep the names the configurator already sends; add Mounting and Boot sole length |

## New sections and blocks

37 new sections and 12 new blocks, all following the theme's own conventions: `custom-` sections and `_custom-` private blocks, preset category "Wagner", plain English schema labels, styles in `{% stylesheet %}` or `wagner-brand.css`, and new scripts as `Component` web components registered in `snippets/scripts.liquid`. Sections marked shared are built once and placed on several pages.

**Sections**

| # | Section | Pages | Content and settings | Data |
| --- | --- | --- | --- | --- |
| 1 | `custom-page-hero` (shared) | Custom Skis, The Factory, Ski Designers, Shop, Factory Skis | Photo or night background, eyebrow, title with italic second line, intro, 2 buttons, grind band toggle, price line | Section settings |
| 2 | `custom-sticky-cta` (shared) | Custom Skis, Factory Skis, Skier DNA landing | Sticks after the hero; Get Fitted, Schedule a Call, price and phone; collapses to 2 buttons on phones | Theme settings |
| 3 | `custom-quote-band` (shared) | Home, Custom Skis, The Factory | Large serif quote, name, role, background photo | Section settings |
| 4 | `custom-faq` (shared) | Custom Skis, Factory Skis, Shop, ski file | Accordion of FAQs filtered by topic | `faq` metaobjects |
| 5 | `custom-newsletter` (shared) | Journal pages, footer area | The Dispatch sign-up | Klaviyo list ID setting |
| 6 | `custom-what-we-control` | Home | Snow and terrain chips that change the 5 tuning levers and their explanations; sticky intro on large screens | Section blocks per lever |
| 7 | `custom-build-turns` | Home | 4 numbered steps | `process_step` (first 4) or blocks |
| 8 | `custom-field-logs` | Home | Featured video log plus a list of 4 | `field_log` |
| 9 | `custom-press-strip` | Home | "As covered by" outlets | `press_mention` |
| 10 | `custom-statement-band` | Home, The Factory | Full-width photo with "Made for one skier" and the drift animation | Section settings |
| 11 | `custom-closing-cta` | Home, Shop, Custom Skis | Headline, spec stamp line, 2 buttons | Section settings |
| 12 | `custom-audience-grid` | Custom Skis | "Custom is not for experts": 4 skier types | Blocks |
| 13 | `custom-comparison-table` | Custom Skis | Off the shelf vs Wagner, 7 rows; cards on phones | Blocks |
| 14 | `custom-process-walkthrough` | Custom Skis | 7 steps with Who, You get, How long, image, CTA | `process_step` |
| 15 | `custom-layer-explainer` | Custom Skis, Factory Skis | Exploded layer list, planform, profile, flex cards | `material` + images |
| 16 | `custom-packages` | Custom Skis | Essential, Silver, Ultra cards plus upgrade descriptions | `ski-packages` products + `material` |
| 17 | `custom-promise-proof` | Custom Skis | "More fun. Guaranteed." plus Forbes, Blister, owner cards | `press_mention`, `testimonials` |
| 18 | `custom-topsheet-tiers` | Custom Skis | Series cards with prices and the +$500 one-off graphic | Graphic series collections |
| 19 | `custom-contact-cards` | Custom Skis, Ski Designers | Phone, place a deposit, gift | Theme settings |
| 20 | `custom-ski-file` | Ski file | App shell: pairs and designs list, stage tracker, spec and price, approve and pay, boots, messages, profile | `commission`, `skier_dna.designs`, customer |
| 21 | `custom-design-spec` | Ski file (proposal view) | Dimensions, planform, profile, build, layup, how they'll ride, pricing | `commission` |
| 22 | `custom-factory-chapters` | The Factory | Alternating photo and text chapters | Blocks |
| 23 | `custom-team-grid` | The Factory, Ski Designers | People cards | `factory_builder`, `ski_designer` |
| 24 | `custom-designer-profiles` | Ski Designers | Designer bios with book-a-call | `ski_designer` |
| 25 | `custom-lineup-hero` | Factory Skis | 5 skis drawn to scale from their specs | `ski_model` + variant specs |
| 26 | `custom-model-showcase` | Factory Skis | Model tabs, planform drawing, story, spec list, Build CTA | `ski_model` |
| 27 | `custom-terrain-map` | Factory Skis | Firm to soft, lift to touring map; clicks select a model | `ski_model` terrain\_x, terrain\_y |
| 28 | `custom-model-compare` | Factory Skis | 5-column compare; scrolls in its own box on phones | `ski_model` + variant specs |
| 29 | `custom-journal-masthead` | Journal home | Large title, season line, counts, desk nav | `journal_desk` |
| 30 | `custom-journal-cover` | Journal home | Cover story plus "In this issue" list | Article picker + latest articles |
| 31 | `custom-journal-series` | Journal home, Workshop desk | Course rail of a series | `journal.series`, `journal.series_part` |
| 32 | `custom-journal-podcast` | Journal home, podcast desk | Episode list and player | `journal.podcast_episode`, `journal.audio_url` |
| 33 | `custom-journal-archive` | Journal home | Desk and length filters, search, index rows, load more | Articles, tags |
| 34 | `custom-journal-desk-header` | Desk pages (blog tag views) | Desk switcher, title, intro, topic chips, latest story, bridge CTA | `journal_desk` |
| 35 | `custom-shop-groups` | Shop | Category tiles, sticky chips with counts, grouped grids with story cards | Shop collections + collection metafields |
| 36 | `custom-category-guide` | Bindings, Spa Tune, Apparel | Guide block ("Three questions. Or one phone call.") | `buying_guide` |
| 37 | `custom-product-story` | Product pages | Story band under the buy area | `wagner.story` |

**Blocks**

| # | Block | Goes in | Purpose |
| --- | --- | --- | --- |
| 1 | `_custom-mega-feature` | Header menu | Feature card in a mega panel |
| 2 | `_custom-header-actions` | Header | Account icon, Talk link, Get Fitted |
| 3 | `_custom-graphic-details` | `product.graphic` | Series, artist, colorways, available on, use-on-my-skis CTAs, prev and next within series |
| 4 | `custom-mounting-choice` | Product (bindings) | Mount on new skis, on skis I own, or unmounted; writes the Mounting property |
| 5 | `custom-badges` | Product, product card | Badges from `wagner.badges` and sold out |
| 6 | `custom-stock-line` | Product | Stock, ships-in, returns, questions rows |
| 7 | `custom-option-guard` | Product | Add button says what is missing ("Choose a size") |
| 8 | `_custom-article-reading-bar` | Article | Sticky bar: desk, title, read time, progress, save, share |
| 9 | `_custom-article-toc` | Article | "In this story" from the article's headings |
| 10 | `_custom-related-rail` | Article | "Her topsheets" or gear rail from `journal.related_products` |
| 11 | `custom-next-story` | Article | Next in desk plus 3 related |
| 12 | `_custom-line-properties` | Cart drawer, cart page | Readable line properties and the mounting note |

The boot sole length field reuses Horizon's `product-custom-property` block. The graphics gallery extends `main-collection` and `graphic-viewer.js` (series chips, counts, available-on line) instead of a new section. The factory builder is a rebuild of the existing `ski-configurator` block's markup and script, keeping its settings and cart properties.

## Templates and assignments

7 new templates and 9 updated ones; journal desk pages need no template of their own because Shopify renders tag views with `blog.json`, and the journal sections switch layout on `current_tags`.

| Template | New or updated | Sections, in order | Assigned to |
| --- | --- | --- | --- |
| `index.json` | Updated | hero (with slideshow controls), quote band, what we control, statement band (Built in Telluride), build turns, Factory Skis feature, topsheet feature, why custom, owner stories (`custom-testimonials-carousel`), field logs, statement band (Made for one skier), press strip, closing CTA | Home |
| `page.custom-skis.json` | New | page hero, sticky CTA, audience grid, comparison table, process walkthrough, layer explainer, packages, promise and proof, quote band, topsheet tiers, FAQ (topic custom), contact cards | Page "Custom Skis" |
| `page.factory.json` | New | page hero, factory chapters, statement band, team grid, quote band, closing CTA | Page "The Factory" |
| `page.ski-designers.json` | New | page hero, designer profiles, team grid, contact cards | Page "Ski Designers" |
| `page.ski-file.json` | New | ski file (login required; logged-out view shows sign-in and Get Fitted) | Page "My Ski File" |
| `page.design-spec.json` | New | design spec (reads the commission from `?c=` handle and checks it belongs to the customer) | Page "Design spec" |
| `page.skier-dna.json` | Updated | skier-dna (restyled; Act 5 exploration) | Page "Get Fitted" |
| `collection.shop.json` | New | page hero, shop groups, FAQ (topic shop), closing CTA | Collection `shop` |
| `collection.json` | Updated | page hero, `main-collection` (sub-filter chips, sort), category guide, product story card, "Also in the shop" tiles | Bindings, Apparel, Hats & Beanies, Après & Home, Travel, Spa Tune |
| `collection.factory-skis.json` | Updated | page hero, lineup hero, model showcase, terrain map, model compare, Factory vs Custom, layer explainer (standard and FLOW), FAQ (topic factory), closing CTA | Collection `factory-skis` |
| `collection.graphics.json` | Updated | page hero, `main-collection` with the extended graphic viewer | 5 graphic series collections and `graphics` |
| `product.graphic.json` | New | `product-information` with `_custom-graphic-details` (no buy buttons), more from this series | Every graphic product (bulk set `templateSuffix` = `graphic` through the Admin API) |
| `product.json` | Updated | `product-information` (gallery, badges, variant picker, option guard, mounting choice, boot sole length, quantity, buy buttons, stock line, accordions), product story, complementary products, closing CTA | All shop products |
| `product.factory-ski.json` | Updated | `product-information` with the rebuilt configurator | 5 Factory Ski products |
| `blog.json` | Updated | journal masthead or desk header, journal cover, series rail, podcast, archive, newsletter | Blog `journal` and its tag views |
| `article.json` | Updated | `main-blog-post` with reading bar, table of contents, related rail, author note; next story; newsletter | Journal articles |

Header and footer stay in their section groups (`header-group.json`, `footer-group.json`); the Skier DNA and builder pages hide the full menu with a header setting so the flows stay focused.

## Apps, integrations and logic outside the theme

Seven pieces of logic sit outside Liquid; the theme only displays their results, so each needs an owner and a working endpoint before its page can be finished.

| # | Integration | What it does | State today | Work to do |
| --- | --- | --- | --- | --- |
| 1 | Skier DNA backend (`skier-dna-backend`, Cloudflare Workers) | Personalities, saved designs (`skier_dna_design`), progressive sync to customer metafields and Klaviyo | Built; `/api/designs` not live yet | Deploy; set `api_base_url` in the section; add the Act 5 exploration data (graphics from collections, materials from `material` metaobjects) |
| 2 | Wagner design app | Produces the real spec, planform, profile and layup images (as in the proposal PDF) | Internal to Wagner | Agree an endpoint or export so the backend can attach spec and images to a `commission`; until then staff upload images to the metaobject |
| 3 | Commissions and payment | A proposal becomes a `commission` with price lines and a draft order; the customer pays from the ski file; payment moves the stage to "In the press" | Not built | Backend creates the draft order and stores its invoice URL; an `orders/paid` webhook updates the stage; staff update later stages in admin |
| 4 | Booking calls | Talk to a Ski Designer and Schedule a Call | Calendly URL setting exists in `skier-dna` | One Calendly link per `ski_designer`; pass the design ID so the call opens with the design |
| 5 | Klaviyo | The Dispatch, Skier DNA list, back-in-stock "Notify me", abandoned fitting flows | Skier DNA list wired | Add list IDs for the Dispatch and back in stock; build the flows |
| 6 | Ski file messages | Customer and ski designer conversation inside the ski file | Not built | Choose a helpdesk with an API (Gorgias, Shopify Inbox or email through the backend); the section reads the thread for the logged-in customer |
| 7 | Podcast audio | Episode player on journal pages | Episodes are articles today | Store each episode's player URL in `journal.audio_url`; embed the host's player |

**Rules the theme logic must follow**

- **Graphics never go in the cart on their own.** `product.graphic` renders no buy buttons; "Use on my Custom Skis" opens Get Fitted with `?graphic=<handle>&colorway=<variant>`, and "Use on Factory Skis" opens the right Factory Ski with the same parameters; the configurator preselects from them.
- **Wood Veneers and Custom Graphics stay off Factory Skis.** The configurator only lists series whose `wagner.available_on` is `custom_and_factory`, and the upcharge comes from `wagner.factory_upcharge`.
- **Factory price math:** variant price (length) + series upcharge + FLOW product + binding product; flex is free. The same total shows in the step panel, the sticky bar on phones and the cart.
- **Bindings:** the mounting choice and boot sole length travel as line item properties; when bindings are in a cart with Wagner skis, the cart shows the free-mounting note.
- **Ski file access:** the page reads the logged-in `customer` (works with new customer accounts on the storefront); a design spec opens only if its `commission` belongs to that customer; logged-out visitors see sign in and Get Fitted.
- **Desks:** a journal desk is a `journal_desk` entry listing tags; a story's desk is the first matching desk in their sort order, so one tag change moves a story.
- **Model data has one home:** widths and radius live on each Factory Ski length variant; the lineup, compare table, builder drawings and mega menu all read the same fields.

## Build sequence for Claude Code

12 phases, in this order because every page reads the foundations and the data model first. Claude Code builds on a development theme and a git branch; Brian reviews each phase on the preview link before the next one starts. Dates are proposed targets and assume the decisions in the next section land on their dates.

| Phase | Work | Owner | Target | Done when |
| --- | --- | --- | --- | --- |
| 0. Setup | Connect Claude Code to the Shopify CLI and the Admin API (scopes: themes, products, collections, metaobject definitions and entries, metafield definitions, files, content for blogs, online store navigation, customers read, draft orders); pull the theme; create branch `wagner-site-build` and development theme `Wagner Horizon build`; export all definitions to `.shopify/metafields.json`; write a store inventory (products, variants, collections, blogs, tags, menus) to `docs/store-inventory.md`; fix the `custom.short_description` and `sensus` namespace mismatch; copy the concept boards and this plan into `docs/design-concepts/` | Claude Code, Brian | December 5, 2026 | `shopify theme dev` runs on the branch; inventory file lists every product and collection; namespace fix verified on 3 products |
| 1. Foundations | Color schemes and type tokens in `settings_schema.json`; brand layer in `wagner-brand.css`; responsive utilities (grids, hide on phone, scroll boxes, table to cards) | Claude Code | December 8, 2026 | A hidden style page shows type scale, buttons, chips and grids correctly at 390, 768, 1280 and 1440 pixels |
| 2. Header, footer, cart | Mega menu with feature cards, header actions, phone menu sheet with accordions, footer, cart drawer line properties; menu handle moved from code to a header setting | Claude Code | December 11, 2026 | Same menu on desktop and phone; menu works with keyboard only; Theme Check reports zero errors |
| 3. Data model | Create 13 metaobject definitions and 34 metafield definitions through the Admin API with storefront access on; seed entries from the concept content | Claude Code, Brian | December 14, 2026 | Every definition exists in admin; seed counts match the data model table; `metafields.json` committed |
| 4. Shop | `collection.shop`, `collection.json`, `product.json`, product blocks, category guide, product story | Claude Code | December 18, 2026 | Add to cart works for every shop category; mounting choice shows in the cart; sold out variants show Notify me |
| 5. Graphics | `product.graphic` with bulk template assignment, graphic viewer extension, deep link parameters | Claude Code | December 21, 2026 | No graphic product shows a buy button; `?graphic=` preselects the graphic in the configurator and in Get Fitted |
| 6. Factory Skis | Lineup sections, terrain map, compare, rebuilt configurator | Claude Code | January 9, 2027 | Price for 20 test builds (5 models by 4 options) matches a hand-checked sheet; cart properties are identical to today's so fulfillment does not change |
| 7. Custom pages | `page.custom-skis`, `page.factory`, `page.ski-designers` and their sections, sticky call to action | Claude Code | January 16, 2027 | Every zone from the live Custom Skis page is present; sticky bar appears only after the hero |
| 8. Journal | `blog.json`, `article.json`, desks, series, podcast, archive | Claude Code | January 23, 2027 | Every existing article lands in exactly one desk; series rail and podcast player render with real entries |
| 9. Home | `index.json` sections | Claude Code | January 27, 2027 | Home matches the concept at 390 and 1440 pixels; Lighthouse mobile performance score of 85 or higher |
| 10. Skier DNA and ski file | Restyled Skier DNA, ski file, design spec; backend deploy and commission flow | Claude Code, Brian | February 10, 2027 | A test customer completes Get Fitted, sees the design in the ski file, approves a proposal and pays a test draft order that moves the stage |
| 11. Quality check and launch | Theme Check, accessibility pass, redirects for changed URLs, analytics events, Pete Wagner walkthrough, publish | Brian, Pete Wagner | February 17, 2027 | Zero Theme Check errors; no 404s from the old site map; Pete Wagner signs off; theme published |

**Rules for every phase**

- One phase per branch merge; never edit the live theme directly.
- Every new section ships with a preset in the "Wagner" category, so staff can add it from the editor.
- No content is hardcoded that the data model already stores; read it from the metaobject or metafield.
- Each phase ends with screenshots at 390 and 1440 pixels attached to the review.

## Decisions and information needed

28 items (24 here, 4 more in the store inventory section below). Each one blocks the phase named in the last column; the concepts use placeholder values until the owner answers.

| # | Decision or information | Owner | Due | Blocks |
| --- | --- | --- | --- | --- |
| 1 | Resolved December 3, 2026: the store runs new customer accounts, so the ski file can read the logged-in customer | Brian | December 5, 2026 | Phase 0 |
| 2 | Launch in stages (shop and graphics first) or all at once, and the target launch date | Brian with Pete Wagner | December 10, 2026 | Phase 0 |
| 3 | FLOW upgrade price on Factory Skis: $300 or $350 | Pete Wagner | December 10, 2026 | Phase 6 |
| 4 | Factory graphic pricing: house graphics included or +$100, and the upcharge per series | Pete Wagner | December 10, 2026 | Phase 5 |
| 5 | One-off custom graphic price: confirm +$500 | Pete Wagner | December 10, 2026 | Phase 7 |
| 6 | Essential, Silver and Ultra package contents and prices | Pete Wagner | December 10, 2026 | Phase 7 |
| 7 | Guarantee terms behind "More fun. Guaranteed." (window, what is covered, how a claim works) | Pete Wagner | December 10, 2026 | Phase 7 |
| 8 | Custom Skis deposit amount and refund terms | Pete Wagner | December 10, 2026 | Phase 7 |
| 9 | Current lead times for Custom Skis and Factory Skis | Pete Wagner | December 10, 2026 | Phase 4 |
| 10 | Shipping and returns terms for skis, bindings, apparel and tuning | Pete Wagner | December 10, 2026 | Phase 4 |
| 11 | Binding specifications per product (release value range, brake widths, weight) | Brian with Pete Wagner | December 12, 2026 | Phase 4 |
| 12 | Mounting rules: free only with new Wagner skis, or also on skis the customer owns, and the price if not free | Pete Wagner | December 12, 2026 | Phase 4 |
| 13 | Ski designer roster, bios, photos and one Calendly link each | Pete Wagner | December 12, 2026 | Phase 7 |
| 14 | Journal desk names and the tags that map to each desk | Brian | December 12, 2026 | Phase 8 |
| 15 | Rocker and profile data for each Factory Ski model and length | Pete Wagner | December 17, 2026 | Phase 6 |
| 16 | Artist credit and disclosure wording for Gizem Akdag's series | Pete Wagner | December 17, 2026 | Phase 5 |
| 17 | Consent to show customers' one-off custom graphics in the gallery | Pete Wagner | December 17, 2026 | Phase 5 |
| 18 | Photo credits and usage rights for field, factory and athlete photos | Brian | December 17, 2026 | Phase 7 |
| 19 | Press list and permission to quote Forbes, Blister and other outlets | Brian | December 17, 2026 | Phase 7 |
| 20 | Owner testimonials: names, photos and written consent | Pete Wagner | December 17, 2026 | Phase 7 |
| 21 | Podcast audio host and player embed | Brian | December 17, 2026 | Phase 8 |
| 22 | Commission payment method: draft order invoices or a deposit product | Brian with Pete Wagner | December 17, 2026 | Phase 10 |
| 23 | Ski file messaging tool: Gorgias, Shopify Inbox or email through the backend | Brian | January 5, 2027 | Phase 10 |
| 24 | Wagner design app hand-off: an export endpoint, or staff upload spec images to each commission | Pete Wagner with Brian | January 5, 2027 | Phase 10 |

**Next actions**

1. Brian sends items 2 through 13 to Pete Wagner by December 5, 2026.
2. Brian connects Claude Code to the Shopify store and opens phase 0 by December 5, 2026.
3. Claude Code posts the store inventory and the phase 0 checks for review by December 5, 2026.

## Store inventory and plan corrections (December 3, 2026)

Read from the live Wagner Skis store through the Shopify Admin API. The store changes 12 items in this plan and adds 4 decisions.

**Store at a glance**

| Item | Count or state |
| --- | --- |
| Products | 617 (472 are graphics; vendors Wagner Skis and Printify) |
| Collections | 20 (no `shop` collection exists) |
| Factory Ski products | 5 with 18 length variants; all use `product.factory-ski` |
| Journal | 1 blog (`journal`), 421 articles, 19 tags |
| Pages | 35 |
| Live theme | "Wagner 2022"; `wagner-horizon/main` is unpublished, connected to GitHub (wagner-skis/wagner-horizon) and current; it is the build target |
| Customer accounts | New customer accounts |
| Menus | 8, including `2026-menu-left` |

**Corrections to the plan**

| # | Finding in the store | Change to the plan |
| --- | --- | --- |
| 1 | `material_library` metaobject already exists with 23 entries and damp, flex, speed and weight factors | Reuse it instead of creating `material`; new metaobject types drop from 13 to 12 |
| 2 | `testimonials` (2 entries) and `custom_builds` (3 entries) already exist | Extend both; seed more entries |
| 3 | Only `skier_dna.designs` has a customer metafield definition | Create definitions for the other `skier_dna` customer fields in phase 3 |
| 4 | No variant metafield definitions for ski specs | Create width and radius definitions and fill all 18 Factory Ski variants in phase 3 |
| 5 | No collection metafield definitions | Create the collection fields the shop and graphics pages read |
| 6 | Only `headless.available_graphics` has a product definition; the other `headless` graphic fields the theme reads have none | Create definitions for every `headless` field the theme reads, so staff can edit them in admin |
| 7 | `custom.short_description` is the defined field; nothing is defined under `sensus` | The namespace fix is theme-side: every read uses `custom.short_description` |
| 8 | Hidden product types exist: Deposit, Deposit - Hidden, Materials Upgrade, OPTIONS\_HIDDEN\_PRODUCT, Bundle, Package | Shop grids, search and recommendations exclude these types |
| 9 | Printify supplies print-on-demand apparel | Stock line shows the print-on-demand ships-in time for Printify products |
| 10 | 472 graphic products, but the `graphics` collection holds 412 | Claude Code lists the 60 outside the collection; Brian decides which belong in the gallery |
| 11 | Gift collections exist: Gift Wagner Custom Skis (3) and Gift Wagner Factory Skis (3) | Add a Gifts group to the shop page and link the contact card "Gift" to them |
| 12 | 12 of the 19 journal tags are topics (graphics-inspiration, skiing-pod, hard-goods, athletes-creators, fitness-nutrition, adventure-travel, snow-safety, media-and-testimonials, factory-tour, buyers-guide, how-to-custom-graphics, wagner-family-and-employees); 7 are campaign or feature tags | Desks map to the 12 topic tags; `skiing-pod` feeds the podcast desk |

**Pages the concepts do not cover**

| Group | Pages |
| --- | --- |
| Dealer graphics galleries | Gorsuch, California Ski Company, Granite Chief (gallery, house graphics, artist series: 9 pages) |
| Campaign pages | Tordrillo Mountain Lodge, Telluride, Gorsuch Store, Ski Butlers, Cie Hoover |
| Duplicates | `skierdna` (Get Fitted) and `skier-dna`; `employment`, `employment-1` and `employment-temp-copy` |
| Utility pages | Ski talk, Spa Tune form, What's Inside, FAQ, newsletter sign-up, call scheduled, ski confirmed, Skier DNA confirmed, About Us, Topsheet Galleries |

**Decisions added**

| # | Decision | Owner | Due | Blocks |
| --- | --- | --- | --- | --- |
| 25 | Shop page as a new `shop` collection or as the existing `shop` page with its own template | Brian | December 8, 2026 | Phase 4 |
| 26 | Dealer graphics galleries: rebuild on the new gallery template or retire with redirects | Brian with Pete Wagner | December 12, 2026 | Phase 5 |
| 27 | Duplicate pages: which Skier DNA page and which Employment page stay; the rest redirect | Brian | December 12, 2026 | Phase 10 |
| 28 | Campaign pages: keep, rebuild or redirect each of the 5 | Brian with Pete Wagner | December 17, 2026 | Phase 11 |

## Existing pages that need a home in wagner-horizon

12 pages have no content of their own: their layout lives in templates that exist only in the current live theme. Each needs a `wagner-horizon` template or a redirect before publish, or it shows blank.

| Page | Proposed outcome |
| --- | --- |
| Wagner Custom Skis, Wagner Factory Skis | Move to `page.custom-skis` and the Factory Skis collection (phases 6 and 7) |
| Shop | Decision 25 |
| About Us | Redirect to The Factory page |
| Topsheet Galleries | Redirect to the graphics gallery |
| Skier DNA Confirmed, Your Call Has Been Scheduled, Join the Tribe | `page.confirmation` template |
| Tordrillo Mountain Lodge, Telluride, Gorsuch Store, Ski Butlers, Cie Hoover | Decision 28 |
| Employment temp copy | Redirect to Employment |

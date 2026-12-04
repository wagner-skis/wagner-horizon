# SEED needs — site chrome (header + footer)

Everything the header and footer need in the store (menus, menu items, metaobject entries, theme settings) to match the boards. Grouped by header / footer. Nothing here changes store data yet — Stage 2 only, after Brian approves.

---

## HEADER

### Shopify menu: `2026-menu-left` (main nav)
Source: SiteNav.dc.html `NAV` array, lines 91–113. Link translation per `content/README.md`.

Top-level items, in order (title → URL):

1. `Custom Skis` → `/pages/wagner-custom-skis`
   - Submenu col "Custom skis": `How custom works` → `/pages/wagner-custom-skis`; `Pricing and packages` → `/pages/wagner-custom-skis#packages`; `See a real design spec` → `/pages/design-spec`; `Gift custom skis` → `#`
   - Submenu col "Get started": `Get fitted: Skier DNA` → `/pages/skierdna`; `Talk to a Ski Designer` → `/pages/ski-designers`; `Place a deposit` → `#`
2. `Factory Skis` → `/collections/factory-skis`
   - col "The Summit lineup": `Summit 91 · On-Piste`, `Summit 97 · All-Mountain`, `Summit 105 · Touring`, `Summit 106 · 50/50`, `Summit 107 · Off-Piste` (all → `/collections/factory-skis`)
   - col "Shop": `Build your Factory skis` → `/products/summit-91-on-piste-all-terrain` (FactoryBuilder); `Compare the five` → `/collections/factory-skis#compare`; `Gift Factory skis` → `#`
3. `Graphics` → `/collections/graphics`
   - col "Browse by series": `All graphics`, `House Graphics`, `Artist Series`, `James Niehues Collection` (→ `/collections/graphics`)
   - col "Custom skis only": `Wood Veneers`, `Custom Graphics` (→ `/collections/graphics`); `Design your own graphic` → (JournalArticle) `/blogs/journal/(article)`
4. `Shop` → `/collections/shop`
   - col "Ski gear": `Bindings`, `Resort bindings`, `Touring bindings` → `/collections/bindings`; `Travel and straps`, `Spa Tune` → `/collections/shop`
   - col "Wagner goods": `Apparel`, `Hats and beanies`, `Après and home`, `Shop everything` → `/collections/shop`
5. `The Factory` → `/pages/the-factory` (no submenu)
6. `Journal` → `/blogs/journal`
   - col "Desks": `Workshop`, `Topsheets`, `People`, `Mountains`, `Training` → `/blogs/journal/tagged/(desk)`
   - col "Start here": `The Ski Buyer's Guide`, `Next Level Skiing podcast` → `/blogs/journal/tagged/(desk)`; `The Dispatch newsletter` → `/blogs/journal`
7. `Ski Designers` → `/pages/ski-designers` — **phone-only on the board** (`mobileOnly`, SiteNav 113). A single Shopify menu cannot hide this on desktop only; flag for a theme-side rule or accept it showing on desktop.

### Metaobject: `mega_menu_feature` (dropdown feature cards)
Read by `snippets/custom-mega-feature.liquid`, matched on `menu_item_title`. Fields: `menu_item_title`, `eyebrow`, `title`, `cta_label`, `url`, `image`. Source: SiteNav NAV `f:` (lines 95, 99, 103, 107, 112).

| menu_item_title | eyebrow | title | cta_label | url | image (alt / need) |
|---|---|---|---|---|---|
| Custom Skis | `From $2,095` | `Designed around you, built by hand in Telluride.` | `How it works` | `/pages/wagner-custom-skis` | `/_blob/51c46f…` — needs image |
| Factory Skis | `From $1,550` | `Five proven shapes, ready in days [CONFIRM].` | `Build yours` | `/products/summit-91-on-piste-all-terrain` | `/_blob/4c4430…` — needs image |
| Graphics | `204 topsheets` | `Choose yours when we build your skis.` | `See every graphic` | `/collections/graphics` | `/_blob/dc3fff…` — needs image |
| Shop | `Free mounting` | `Bindings mounted free on Wagner skis.` | `Shop bindings` | `/collections/bindings` | `/_blob/d254b0…` — needs image |
| Journal | `Cover story` | `Artist Series 2026: Danielle Adams` | `Read the story` | `/blogs/journal/(article)` | `/_blob/fcbed8…` — needs image |

Keep the literal `[CONFIRM]` in the Factory title until Pete Wagner confirms the lead time; do not invent a number.

### Theme settings → Settings → Wagner → Contact / Calls to action
Current defaults are wrong for the board. Set:
- `wagner_phone` = `(970) 728-0107`  (currently `970-728-0107`; board SiteNav 20 / SiteFooter 36)
- `wagner_phone_tel` = `+19707280107`  (currently `9707280107`; board href `tel:+19707280107`)
- `wagner_address` = `620 Mountain Village Blvd, Unit 1B\nMountain Village, CO 81435`  (currently `200 South Fir Street / Telluride, CO 81435`; board SiteFooter 36. Header sheet shows `Mountain Village, Colorado`, SiteNav 83 — confirm which line form for the drawer.)
- `wagner_hours` = board header `Mon to Fri, 9 to 5` (SiteNav 83) / footer `Mon to Fri, 9 AM to 5 PM` (SiteFooter 36) (currently `Mon–Fri · 9–5 MT`)
- `wagner_map_url` = update to the Mountain Village address
- `wagner_talk_url` = `/pages/ski-designers`  (blank now → liquid default `/pages/ski-talk`, wrong per README)
- `wagner_get_fitted_url` = blank OK (defaults to `/pages/skierdna`, correct)

### Logo
- Needs both a light-background logo and a white logo so the header can swap by theme (board SiteNav 42/131). Store currently has only `wagner-logo-white.png` (settings_data 12).

---

## FOOTER

### Shopify menu: `footer-skis` (heading "Skis")
Source: SiteFooter 26–28.
1. `Custom Skis` → `/pages/wagner-custom-skis`
2. `Factory Skis` → `/collections/factory-skis`
3. `Graphics` → `/collections/graphics`
4. `Shop gear and goods` → `/collections/shop`
5. `Bindings` → `/collections/bindings`
6. `Gift cards` → `#`

### Shopify menu: `footer-learn` (heading "Learn")
Source: SiteFooter 29–31.
1. `Journal` → `/blogs/journal`
2. `Ski Buyer's Guide` → `/blogs/journal/tagged/(desk)` (curly apostrophe)
3. `Next Level Skiing` → `/blogs/journal/tagged/(desk)`
4. `The Factory` → `/pages/the-factory`
5. `Ski Designers` → `/pages/ski-designers`

### Shopify menu: `footer-service` (heading "Service")
Source: SiteFooter 32–34.
1. `My Ski File` → `/pages/my-ski-file`
2. `FAQs` → `#`
3. `Our guarantee` → `#`
4. `Spa Tune` → `/collections/shop`
5. `Shipping` → `#`

### Footer brand block (new) — logo + tagline
Not a menu; a footer block/setting. Source SiteFooter 24.
- Logo: white logo, alt `Wagner Custom`
- Tagline (serif): `Skis designed for you, built by hand at the base of the lifts in Telluride.`

### Footer bottom legal/social links (board bottom bar)
Source SiteFooter 41. Board is a flat inline row of named links (theme currently shows a Shopify policy popover + social in the newsletter group). If building a `footer-legal` menu:
1. `Instagram` → `#` (real: instagram.com/wagnerskis)
2. `YouTube` → `#` (real: youtube.com/@wagnerskis)
3. `Facebook` → `#` (real: facebook.com/wagnercustomskis)
4. `Privacy` → `#`
5. `Do not sell my information` → `#`
6. `Careers` → `#`

### Copyright
- Board: `© 2026 Wagner Custom Skis` (SiteFooter 40). Theme prints `© {year} {{ shop.name }}` — ensure `shop.name` = `Wagner Custom Skis`.

---

## Open items needing Brian / Pete (screenshots or values)
- Factory feature-card lead time `[CONFIRM]` (SiteNav 99).
- Confirm the board header has intentionally **no announcement bar** (theme ships a `Lorem Ipsum` placeholder — must not go live).
- Confirm whether the footer **newsletter "The Dispatch"** column stays (not on the board's 5-column layout).
- Confirm address line form for the header drawer (`Mountain Village, Colorado`) vs footer (`Mountain Village, CO 81435`).
- All `/_blob/` dropdown feature images are not available from the files — Brian to supply matching photos from Shopify Files, or they stay empty (text-only card still renders).

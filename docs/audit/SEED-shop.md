# Seed needs — Shop, Bindings/categories, Product

Verbatim from the Shop/ShopProduct boards (never reworded). Store handles marked "confirm handle" against `docs/store-inventory.md`. Use `material_library` not `material` (no materials here). Keep all `[BRACKET]` text.

---

## Shop page

### Collection metafields — the 6 shop categories
Each category collection carries: `wagner.shop_group` (single_line_text: `Ski gear` | `Wagner goods`), `wagner.sort_order` (number_integer), `wagner.tagline` (single_line_text), and optionally `wagner.story` (→ product_story) and `wagner.guide` (→ buying_guide). Set the collection **description** to the same tagline so `collection.json` intro matches. Source: `Shop.dc.html` CATS, lines 239–245.

| Collection (confirm handle) | `shop_group` | `sort_order` | `tagline` (= description) |
| --- | --- | --- | --- |
| Bindings (`bindings`) | Ski gear | 1 | Marker and Salomon, resort and touring. Mounted free when they go on Wagner skis. |
| Travel (`travel`?) | Ski gear | 2 | Get your skis there in one piece. |
| Spa Tune (`ski-tunes`?) | Ski gear | 3 | Factory condition again, from the people who built them. Wagner skis only. |
| Apparel (`apparel`?) | Wagner goods | 1 | Tees and a crewneck, printed to order. |
| Hats & Beanies (`hats-beanies`?) | Wagner goods | 2 | The beanie the factory wears, in thirteen colors. |
| Après & Home (`art-games`, retitle) | Wagner goods | 3 | Shot skis and sabers from retired Wagners, and a few things for the cabin. |

(sort_order is per-group; theme iterates group then sort_order 1..12.)

### Shop collection + template
- New collection `shop` (decision 25 open) → assign `collection.shop.json`. Source: README map line 32, BUILD-PLAN corrections #25.
- Hero copy to set on `collection.shop.json` → `custom-page-hero`: eyebrow **The Shop**; H1/title **The Shop** (board `h1`, Shop.md §1); intro **Gear we ski on and things we make, from the factory in Telluride.** (Shop.md §1 / board line 137). Currently theme has different copy.

### Shop hero info list (new content, no metaobject — section settings or blocks)
From Shop.md §1 / board lines 60–62:
- `Bindings` — Mounted free on Wagner skis, by hand in Telluride.
- `Shipping` — Ships from Telluride [CONFIRM timing and free-shipping threshold].
- `Questions` — (970) 728-0107 (`tel:+19707280107`), a real person at the factory.

### product_story — shop group story cards (collection `wagner.story`)
Shop grid story cards. Source: `Shop.dc.html` STORY const, lines 271–273. Fields: eyebrow, title, link_label/link_url (card shows eyebrow+title+link; body optional).
- `story-bindings-shop`: eyebrow **Mounted in Telluride**; title **Buy the binding. We mount it free.**; body **On new Wagners or the pair you already own. Send your boots and we set them to your sole length.**
- `story-apres-shop`: eyebrow **Second life**; title **Retired Wagners make the best shot skis.**; body **Our stock changes. Call and we'll send photos of what's on the bench, or turn your own old pair into one.**

> Note: the **product-page** story bands (below) use *different* copy for bindings/après than these shop cards. Either keep two product_story entries per category, or confirm which copy wins.

---

## Bindings / category pages (`collection.json`)

### buying_guide — binding guide (collection `wagner.guide`)
Source: Shop.dc.html §5, lines 155–168. Fields: title, intro, items (list → faq), cta_label, cta_url.
- handle `binding-guide`
- title: **Three questions. Or one phone call.** (board H2 `Three questions.` + italic `Or one phone call.`)
- intro: **Your ski designer sets the release value from your height, weight and ability, and mounts your bindings to your boots in Telluride.**
- cta_label: **Talk to a Ski Designer** → cta_url `/pages/ski-designers`
- items (3 faq entries):
  1. Q **Only lifts?** — A **A resort binding. Squire 10 or 11 and Strive 12 for most skiers; Griffon 13, Comp 12, Strive 14 and Jester as you get heavier, faster or more aggressive.**
  2. Q **Lifts and skins?** — A **The Salomon Shift 2: a full alpine binding that also walks uphill.**
  3. Q **Mostly earning turns?** — A **The Salomon T MTN: under 400 grams with brakes, built for the skin track.**
- Section eyebrow (custom-category-guide setting): **Choosing a binding** (board §5). Board renders this as a dark band with the 3 Q/A as a definition list + Talk CTA — the theme section currently renders a light numbered list; adjust scheme/layout.

### Spa Tune guide (tune category) — NOT YET BUILT
Board §6 "What a Spa Tune includes" (numbered steps) has no section on `collection.json`. Either seed a `buying_guide` from the Spa Tune steps (see `wagner.included_steps` below) or build a tune includes band. Flag for Brian.

### Category-page bands missing on `collection.json` (build, no seed)
- Sticky category chip bar (6 categories, counts) — Shop board §3.
- "Also in the shop" tiles (other 5 categories) — Shop board §7 / lines 181–192.
- Closing CTA — Shop board §8 / lines 195–200: stamp-less bordered box, `The best thing we sell is not on this page`, `Skis designed for you.` + italic `Bindings mounted free.`, buttons **Get Fitted** → `/pages/skierdna`, **Factory Skis** → `/collections/factory-skis`.

---

## Product pages (`product.json`)

### product_story — per-category story bands (product `wagner.story`)
Source: `ShopProduct.dc.html` STORIES const, lines 243–249. Fields: eyebrow, title, body, image (alt given), link_label, link_url. Dark scheme, b/w image.

| handle | eyebrow | title | body | image alt (→ IMAGE-NEEDS) | link_label | link_url |
| --- | --- | --- | --- | --- | --- | --- |
| `story-bindings` | The mounting bench | Mounted by the people who built your skis. | We drill and mount by hand in Telluride, set to your boots and your release value, then test before your skis leave the factory. | A Wagner builder holding a finished pair in the factory | Inside the factory | /pages/the-factory |
| `story-apparel` | Worn at the factory | The uniform of a very small ski company. | Printed to order, so nothing sits in a warehouse. The same tees the crew wears on the bench. | The Wagner team outside a cabin in the snow | Meet the crew | /pages/the-factory |
| `story-hats` | Worn at the factory | Warm heads, made in the USA. | The Any Day Beanie and the trucker are made in the USA. The Hargreave Cap is named for Scott Hargreave, our factory manager. | The Wagner team outside a cabin in the snow | Meet the crew | /pages/the-factory |
| `story-apres` | Second life | Every retired Wagner has one more job. | Shot skis and sabers are cut from skis that already did their time. Ask about turning your own old pair into one. | A builder at work in the Wagner factory | Call the factory | tel:+19707280107 |
| `story-travel` | Get there | Your skis deserve the trip too. | Pack them right and they arrive the way they left the factory. | Skiers on a chairlift above the mountains | Shop Factory Skis | /collections/factory-skis |
| `story-tune` | Spa Tune | Back to the bench they were built on. | Same factory, same structure, same bevels. We only tune Wagner skis. | A Wagner builder hand-finishing a ski | Inside the factory | /pages/the-factory |

Assign the matching category story to every product in that category.

### Product metafields
Source: `ShopProduct.dc.html` data (S.items) + renderVals (lines 105–167) + S.items `b`/`din`/`d`.

**`wagner.badges` (list.single_line_text)** — board `b` arrays:
- All 9 bindings (`marker-griffon-bindings`, `marker-jester-id-bindings`, `marker-squire-10-bindings`, `marker-squire-bindings`, `marker-xcomp-12-gw-bindings`, `salomon-shift-bindings`, `salomon-strive-14-gw`, `salomon-strive-12`, `copy-of-salomon-t-mtn-brake-bindings`): **Mounted free on Wagner skis**
- `wagner-custom-trucker-hat`, `powkiller-beanie`: **Made in the USA**
- `hargreave-cap`: **Named for our factory manager**
- `wagner-custom-ski-saber`, `wagner-custom-shot-ski`: **Made from retired Wagner skis**
- all others: none

**`wagner.binding_type` (single_line_text)** — drives mounting-choice detection + eyebrow:
- resort: marker-griffon-bindings, marker-jester-id-bindings, marker-squire-10-bindings, marker-squire-bindings, marker-xcomp-12-gw-bindings, salomon-strive-14-gw, salomon-strive-12 → **resort**
- salomon-shift-bindings → **hybrid**
- copy-of-salomon-t-mtn-brake-bindings → **touring**

**`wagner.max_release_value` (single_line_text)** — board `din` (Specifications accordion):
- Griffon **13**, Squire 10 **10**, Squire 11 **11**, Comp 12 **12**, Shift **10 or 13**, Strive 14 **14**, Strive 12 **12**, Jester **[CONFIRM]**, T MTN **[CONFIRM]**

**`wagner.brake_widths`** — all bindings: **[CONFIRM by ski width]** (board Specifications row)

**`wagner.fit_note` (apparel)** — **Unisex fit, true to size.** (board line 94; size-guide link `#` / `[CONFIRM measurements]`)

**`wagner.care` (apparel, Fit and care accordion)** — **Unisex fit. Machine wash cold, inside out; tumble dry low. [CONFIRM care with the print partner]** (board line 129)

**`wagner.included_steps` (tune products `ski-tune-no-shipping`, `ski-tune-return-shipping-only`)** — board bullet parse (lines 128, S.items `d`):
Repair any base damage · Grind skis flat · Reinstall factory structure to bases · Deburr and sharpen edges · Reinstall factory specified edge bevels · Clean up topsheet (this includes buffing out the topsheet-sidewall interface and repairing/cleaning cuts) · Wax and Polish · (return-shipping variant adds) FedEx Ground shipping to a location in the US (lower 48)

**`wagner.ships_in` (single_line_text)** — stock line; board value unknown → **[CONFIRM] days** per product (binding variant: "Mounted and shipped with your skis, or ships in [CONFIRM] days.", board line 164).

**`complementary_products` (existing discovery metafield) — "Complete the setup" / "Goes well with"** — board PAIRS, line 250:
- bindings → ballistic-ski-travel-case, ski-tune-return-shipping-only, backcountry-ski-strap, powkiller-beanie
- apparel → powkiller-beanie, hargreave-cap, wgnr-crewneck-sweatshirt, unisex-jersey-short-sleeve-tee
- hats → unisex-jersey-short-sleeve-tee, hargreave-cap, wgnr-crewneck-sweatshirt, velcro-ski-straps
- apres → wagner-custom-ski-saber, high-alpine-cuisine-cookbook, enamel-camping-mug, buy-the-shop-a-6-pack
- travel → velcro-ski-straps, backcountry-ski-strap, salomon-shift-bindings, powkiller-beanie
- tune → ballistic-ski-travel-case, velcro-ski-straps, powkiller-beanie, buy-the-shop-a-6-pack

### Variant option display names (board OPTNAME, line 238/210)
- `salomon-shift-bindings`: rename option **Size → Release value**
- `wagner-custom-shot-ski`: rename option **Color → Topsheet**

### Product title short-names (board TITLE, line 237/209) — optional display override
Discreet Wagner Logo Tee Unisex → **Discreet Logo Tee**; Wagner Cutout Logo Unisex Tee → **Cutout Logo Tee**; Wagner Custom Ski Saber → **Ski Saber**; Wagner Custom Shot Ski → **Shot Ski**; Wagner Custom Dead Mug → **Dead Head Camp Mug**; Wagner Custom Trucker Hat → **Wool Trucker Hat**. (Board renames; theme uses real product titles — confirm whether to rename products or ignore.)

### Pitch lines (board PITCH, line 251) — short lede under badges
- bindings: **Ordered with Wagner skis, or for a pair you already own, we mount it in Telluride at no charge.**
- apparel: **Rep the factory. Printed to order and shipped to you.**
- hats / apres / travel / tune: empty (falls back to first description paragraph)

### Mounting choice copy (board MOUNTS, line 131) — fix `custom-mounting-choice` defaults
- **On new Wagner skis I'm ordering** — We mount them before your skis ship. Add your skis to the same cart, or tell your ski designer. — *Free*
- **On Wagner skis I already own** — Send us your skis and boots, or drop them at the factory. — *Free*
- **Ship unmounted** — For a shop near you to mount. [CONFIRM option] — *(no price)*
- Boot sole length placeholder: **Printed on your boot heel, e.g. 305**

---

## Template assignments
- `shop` collection → `collection.shop.json` (decision 25).
- Bindings, Apparel, Hats & Beanies, Après & Home, Travel, Spa Tune collections → `collection.json`.
- All shop products (incl. Beanie `powkiller-beanie`, Tee `unisex-jersey-short-sleeve-tee`) → `product.json`.

## Not a board requirement (theme-only, decide keep/remove)
- `custom-faq` (topic `shop`) on `collection.shop.json` — board Shop has no FAQ. If kept, needs `faq` metaobjects with topic `shop` (none specified on the board).
- Grind band on the Shop hero — board hero has none.

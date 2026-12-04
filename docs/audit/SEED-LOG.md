# SEED-LOG

Record of store-data mutations run under the approved SEED-PLAN (AUDIT-DECISIONS.md "Seed plan approval"). One section per metaobject/metafield type. Store: wagner-skis.myshopify.com. Rules in force: update-don't-duplicate; seed only board/content values (bracket placeholders otherwise); no image uploads; hold the 412-product `templateSuffix=graphic` bulk-assign and all page/menu/template assignments for launch.

Dates are absolute. "Verified" = read back via Admin API after the write.

---

## ski_model — 2026-12-03 — UPDATED (5 existing entries, no creates)

Definition already existed with 5 entries (summit-91/97/105/106/107). Compared every field against SEED-factory-skis.md (board `const MODELS` + `const STORY`).

- **12 of 13 fields already matched the board** on all 5 entries: `name`, `number`, `category`, `tagline`, `core`, `structure`, `shape`, `best_for`, `planform`, `terrain_x`, `terrain_y`, `product`. Left untouched. (`summit-107.shape` keeps its `[CONFIRM]` marker, per the fragment.)
- **`story` was a placeholder** on all 5 (tagline + best_for concatenated). Updated to the verbatim board `STORY[n]` copy (rich_text, single paragraph).

Mutation: one `metaobjectUpdate` request, 5 aliased updates, `fields:[{key:"story",...}]` only. Result: 5/5 success, `userErrors: []`, read-back confirmed on each.

| Handle | Metaobject ID | story updated |
| --- | --- | --- |
| summit-91 | 656912351285 | ✓ "Built for the days the snow is hard and the sky is dry…" |
| summit-97 | 656912384053 | ✓ "The 97 mm waist is the all-mountain sweet spot…" |
| summit-105 | 656912416821 | ✓ "A dedicated touring ski…" |
| summit-106 | 656912449589 | ✓ "Light enough to skin to the summit…" |
| summit-107 | 656912482357 | ✓ "The smooth, stable wide-body for everything off the groomer…" |

Gates cleared: the 4 custom factory sections (lineup hero, model showcase, terrain map, model compare) + the builder's model data now read full model stories.

---

## Field-definition audit (ski_designer / factory_builder) — 2026-12-03 — NO CHANGE

Investigated the request to "add missing fields." Finding: **no fields were missing.** The rich designer-card fields (`years_at_wagner`, `how_they_ski`, `loves_designing`, own-ski length/waist/radius) are **section block settings** in `custom-designer-profiles.liquid` (already defaulted with `[BRACKET]` placeholders), not metaobject fields. The factory stages are section settings in `custom-factory-story.liquid` (`stage_kicker_i`/`stage_name_i`/`stage_body_i`). The only section that reads the `ski_designer`/`factory_builder` metaobjects is `custom-team-grid.liquid`, which uses `name`, `role`, `portrait`/`photo`, `bio` — all already defined. No definition changes made (would have added keys nothing reads).

---

## mega_menu_feature — 2026-12-03 — UPDATED 2 + CREATED 3

Read by `snippets/custom-mega-feature.liquid`, matched on `menu_item_title`. Definition publishable+enabled; existing entries ACTIVE. Seeded verbatim board copy (SEED-chrome.md, SiteNav NAV `f:`). `image` left blank on all (board uses `/_blob/…` — Brian's; → IMAGE-NEEDS). `[CONFIRM]` kept in Factory title. Journal `url` set to `/blogs/journal` (specific cover-story article handle pending).

| menu_item_title | action | ID | eyebrow / title / cta / url |
| --- | --- | --- | --- |
| Custom Skis | updated | 656908353589 | From $2,095 / Designed around you, built by hand in Telluride. / How it works / /pages/wagner-custom-skis |
| Factory Skis | updated | 656908386357 | From $1,550 / Five proven shapes, ready in days [CONFIRM]. / Build yours / /products/summit-91-on-piste-all-terrain |
| Graphics | created ACTIVE | 656946069557 | 204 topsheets / Choose yours when we build your skis. / See every graphic / /collections/graphics |
| Shop | created ACTIVE | 656946102325 | Free mounting / Bindings mounted free on Wagner skis. / Shop bindings / /collections/bindings |
| Journal | created ACTIVE | 656946135093 | Cover story / Artist Series 2026: Danielle Adams / Read the story / /blogs/journal |

All 5 header dropdowns now have feature cards (images pending). userErrors: [] on all.

---

## product_story — 2026-12-03 — CREATED 6 (was 0)

Product-page story bands (SEED-shop.md §product_story, ShopProduct STORIES). Fields eyebrow/title/body/link_label/link_url verbatim; `image` blank (→ IMAGE-NEEDS). All ACTIVE, userErrors: [].

| handle | ID | title |
| --- | --- | --- |
| story-bindings | 656946430005 | Mounted by the people who built your skis. |
| story-apparel | 656946462773 | The uniform of a very small ski company. |
| story-hats | 656946495541 | Warm heads, made in the USA. |
| story-apres | 656946528309 | Every retired Wagner has one more job. |
| story-travel | 656946561077 | Your skis deserve the trip too. |
| story-tune | 656946593845 | Back to the bench they were built on. |

Pending: the 2 **shop-page** product_story cards (story-bindings-shop, story-apres-shop) use different copy — SEED-shop.md flags "confirm which copy wins" before seeding those.

## press_mention — 2026-12-03 — CREATED 6 (was 0)

Home S10 "As covered by" (home.md). Board is a quiet row of outlet names; only `outlet` is supplied on the board, so seeded `outlet` only — `url`/`headline`/`logo`/`date` left blank (optional; URLs pending from Brian). All ACTIVE, userErrors: [].

Bloomberg (656946626613) · Gentlemen's Journal (656946659381) · Gear Junkie (656946692149) · Blister (656946724917) · Teton Gravity Research (656946757685) · Unofficial Networks (656946790453)

## process_step — 2026-12-03 — CREATED 7 (was 0)

Custom-skis "Seven steps" walkthrough (Commission.md §4). Fields number/title/body/who/you_get verbatim; `duration` = `[TIME]` placeholder on all 7 (board value not supplied); step 5 `who` = `[BUILDER NAMES]` (kept); `image` blank (→ IMAGE-NEEDS). CTAs mapped to store URLs (skierdna, ski-designers, design-spec, the-factory). All ACTIVE, userErrors: [].

01 Get fitted (656947183669) · 02 Talk to your ski designer (656947216437) · 03 Your design spec (656947249205) · 04 Your boots, your bindings (656947281973) · 05 Built in Telluride (656947314741) · 06 Born and delivered (656947347509) · 07 First week, and every season after (656947380277)

## faq + buying_guide — 2026-12-03 — CREATED 3 faq + 1 buying_guide (was 0 each)

Binding guide (SEED-shop.md §buying_guide). Created 3 `faq` entries (question + rich-text answer + topics `["bindings"]`), then `buying_guide` `binding-guide` referencing them via `items`. Verbatim copy; cta → /pages/ski-designers. All ACTIVE, userErrors: [].

- faq: Only lifts? (656947413045) · Lifts and skins? (656947445813) · Mostly earning turns? (656947478581)
- buying_guide binding-guide (656947511349) → items = the 3 faq ids

---

## Collection metafields — 2026-12-03 — NO CHANGE (Brian: keep live copy)

Read back all 6 shop-category collections (bindings, travel, ski-tunes, apparel, hats-beanies, art-games). **`wagner.shop_group`, `wagner.sort_order`, `wagner.tagline` were already populated** with store-specific copy that differs from SEED-shop.md board copy (taglines reworded; live `sort_order` is a global 1–6, board is per-group 1–3). Presented the 6-row diff; Brian chose **keep live copy** → no writes. Descriptions untouched (never in scope). Board copy remains available in SEED-shop.md §9 if a future pass wants to switch.

---

## Product metafields — 2026-12-03 — SEEDED 82 values across 43 products (all were empty; additive)

SEED-shop.md §2 (ShopProduct board). Read-first confirmed every target field null before writing; `wagner.binding_type` was **already set correctly on all 14 bindings** (matches board) → left untouched. All writes via `metafieldsSet`, 4 batches, `userErrors: []` on each.

- **`wagner.story`** (metaobject_reference) → **43 products**, each pointed at its category `product_story`: bindings→656946430005 (14), travel→656946561077 (3), tune→656946593845 (5), apparel→656946462773 (8), hats→656946495541 (3), après→656946528309 (10). (Assigned to every product in each category per board.)
- **`wagner.badges`** (list.single_line_text) → **14**: 9 board-named bindings = `["Mounted free on Wagner skis"]`; trucker + powkiller beanie = `["Made in the USA"]`; hargreave-cap = `["Named for our factory manager"]`; ski-saber + shot-ski = `["Made from retired Wagner skis"]`. (Non-board bindings — kingpin, sth2, warden 11/13, non-copy t-mtn — got no badge, per board list.)
- **`wagner.max_release_value`** (single_line) → **7**: Griffon 13, Squire-10 10, Squire(11) 11, X-Comp 12, Shift "10 or 13", Strive-14 14, Strive-12 12.
- **`wagner.included_steps`** (list.single_line) → **2** named tunes: `ski-tune-no-shipping` = 7 base steps; `ski-tune-return-shipping-only` = 7 + "FedEx Ground shipping to a location in the US (lower 48)".
- **`wagner.fit_note`** (single_line) → **8 apparel** = "Unisex fit, true to size." (incl. ski-shop-apron — additive, reversible if wrong.)
- **`wagner.care`** (multi_line) → **8 apparel** = "Unisex fit. Machine wash cold, inside out; tumble dry low. [CONFIRM care with the print partner]" (board copy, embedded confirm kept visible).

Gate cleared: product-page story bands, badge row, release-value spec and tune-includes list now read real data for all shop products.

**Held this pass (placeholder-only or board-silent — not written into live product data):**
- `wagner.ships_in` — board value unknown ("[CONFIRM] days"); not seeding a placeholder into product data.
- `wagner.brake_widths` — board "[CONFIRM by ski width]" but definition is `list.number_integer` (type mismatch).
- `wagner.max_release_value` for **Jester** (`marker-jester-id-bindings`) and **T MTN** (`copy-of-salomon-t-mtn-brake-bindings`) — board "[CONFIRM]".
- `wagner.included_steps` for the other 3 tune variants (`ski-tune-shipping-both-ways`, `ski-tune-locals-deal`, `ski-tune-ski-instructor-patroller`) — board specifies only the 2.

---

## complementary_products — 2026-12-03 — SEEDED 43 products (all were empty; additive; Brian approved)

Shopify native discovery metafield (`shopify--discovery--product_recommendation` / `complementary_products` / `list.product_reference`) — feeds the live storefront's "pairs well with" via the Search & Discovery app. Read-first confirmed all 43 null. Applied SEED-shop.md board PAIRS by category (each product gets its category's 4-item set, **self-reference removed** where a product appeared in its own set). `metafieldsSet`, 2 batches, `userErrors: []`.

| Category | Complementary set (board PAIRS) |
| --- | --- |
| Bindings (14) | ballistic-ski-travel-case, ski-tune-return-shipping-only, backcountry-ski-strap, powkiller-beanie |
| Apparel (8) | powkiller-beanie, hargreave-cap, wgnr-crewneck-sweatshirt, unisex-jersey-short-sleeve-tee |
| Hats (3) | unisex-jersey-short-sleeve-tee, hargreave-cap, wgnr-crewneck-sweatshirt, velcro-ski-straps |
| Après (10) | wagner-custom-ski-saber, high-alpine-cuisine-cookbook, enamel-camping-mug, buy-the-shop-a-6-pack |
| Travel (3) | velcro-ski-straps, backcountry-ski-strap, salomon-shift-bindings, powkiller-beanie |
| Tune (5) | ballistic-ski-travel-case, velcro-ski-straps, powkiller-beanie, buy-the-shop-a-6-pack |

Self-refs trimmed to 3 items on: backcountry-ski-strap, velcro-ski-straps (travel); unisex-jersey-short-sleeve-tee, wgnr-crewneck-sweatshirt (apparel); hargreave-cap (hats); high-alpine-cuisine-cookbook, enamel-camping-mug, wagner-custom-ski-saber, buy-the-shop-a-6-pack (après).

---

## Graphics series metafields — 2026-12-03 — SEEDED 5 series_blurb + graphics description (additive)

SEED-graphics.md. All 5 series collection handles exist (house-graphics, artist-series, james-niehues-collection, wood-veneers, custom-inspiration). Read-first findings:
- **`wagner.available_on`** — already set correctly on all 5 (house/artist/niehues `custom_and_factory`; wood/custom `custom_only`). **Left untouched.**
- **`wagner.factory_upcharge`** (money) — already set with **real values**, not `[CONFIRM]`: House **$0.00**, Artist **$100.00**, Niehues **$300.00** (wood/custom null). **Decision #4 appears already resolved in-store** — left untouched. ⚠️ Flag to Brian to confirm these are intended.
- **`wagner.series_blurb`** (multi_line) — was null on all 5 → **SEEDED** verbatim board copy:
  - house-graphics: "Drawn in-house by Wagner's own designers, many in several colorways."
  - artist-series: "Topsheets by guest artists: painters, illustrators and photographers who ski."
  - james-niehues-collection: "Trail maps and landscape sketches by the man behind the maps."
  - wood-veneers: "Real wood topsheets, some cut from barns and trees with a story."
  - custom-inspiration: "Graphics made for other skiers. For inspiration: your ski designer can make yours."
- **`graphics` collection description** — was empty → **SET** to the board "All" blurb: "House graphics, guest artists, James Niehues trail maps, real wood veneers, and graphics made for other skiers." (series heading band uses this when no series is selected). Series collections' own existing descriptions untouched.

`metafieldsSet` (5) + `collectionUpdate` (1), `userErrors: []`.

**Still held on graphics:** `templateSuffix=graphic` bulk-assign (412 products — held for launch per governing task); `wagner.factory_eligible` (Product boolean — can derive from series `available_on`, not seeded); `headless.*` graphic product fields (only `headless.available_graphics` has a definition — others need defs before seeding); which 60 extra graphics belong (#10).

---

## Held / gated (not seeded this pass)

- **testimonials** (2 exist) — owner quotes are `[3 OWNER QUOTES]` placeholders (Pete). Not seeded.
- **ski_designer / factory_builder** — team-grid reads name/role/portrait/bio (defined), but names are `[NAME]`/placeholder; ski_designer booking URLs due 2026-12-12. Page cards themselves are block-driven (already placeholder-scaffolded). Not seeded.
- **field_log** — home S9; needs designer refs + posters (Brian). Not seeded.
- **journal_desk** (6 exist) — desk↔tag mapping is open decision #14 (due Dec 12). Not touched.
- **material_library** (23 exist) — the 6-layer "What goes inside" mapping needs a `role_short` field the definition lacks + the `custom-layer-explainer` section still reads `material` (decision #7 is a Stage-2 code fix). Not touched.
- **Variant/display config** (SEED-shop.md §: Shift option rename Size→Release value, Shot-ski Color→Topsheet; product title short-names; `wagner.pitch` lines [no definition]; mounting-choice copy) — not metafield seeds; separate task.
- **412-product `templateSuffix=graphic`, page/menu/template assignments** — held for launch per governing task.


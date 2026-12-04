# SEED-PLAN — Stage 1 consolidation

What must be created in Shopify admin / the backend (not theme code) before the built sections render their board content. This is the master index; **verbatim copy, field names and per-entry values live in the per-batch `SEED-*.md` fragments** cited beside each item. Nothing here has been seeded — Stage 1 is read-only.

Owners per BUILD-PLAN: **Pete** = ski spec, materials, designers, guarantee/deposit/pricing terms. **Brian** = editorial (journal, press, field logs, imagery, graphic decisions). Backend integrations (Skier DNA, commission, messaging, Klaviyo) are separate builds (LAUNCH-CHECKLIST §5).

---

## 1. Metaobject types to define + seed

| Type | Used by (pages) | Fragment | Notes |
| --- | --- | --- | --- |
| `ski_model` (5: summit-91/97/105/106/107) | factory-skis, factory-ski-builder | SEED-factory-skis.md | Every field transcribed verbatim (name, number, category, tagline, story, core, structure, shape, best_for, planform JSON, terrain_x/y, product ref). Gates all 4 custom factory sections. |
| `material_library` (~23 layers; board shows 6 named) | custom-skis (layers), factory-skis (In every pair) | SEED-factory-people.md, SEED-factory-skis.md | **Confirm existing entries' type in admin.** See §5 code bug — sections query `material`, not `material_library`. |
| `process_step` (7 steps) | custom-skis (process walkthrough) | SEED-factory-people.md (stages), custom-skis.md | number/title/body/who/you_get/duration/image/optional CTA. |
| `ski_designer` (3 cards: Anna + 2) | ski-designers, home field logs | SEED-factory-people.md | Board card needs extra fields: years_at_wagner, how_they_ski, loves_designing, own-ski length/waist/radius, booking_url. |
| `factory_builder` (4 process stages / team) | factory (team strip) | SEED-factory-people.md | Verbatim copy + image alts. |
| `mega_menu_feature` (Custom/Factory/Graphics/Shop/Journal) | header dropdowns | SEED-chrome.md | Dropdown feature cards missing until seeded; Shop card copy "Bindings mounted free on Wagner skis." confirmed. |
| `journal_desk` (6 desks) | journal-home, journal-desk | SEED-journal.md | Verbatim names/intros + BRIDGE bridge copy. Desk↔tag mapping = open decision #14 (due Dec 12). |
| `press_mention` (6: Bloomberg, Gentlemen's Journal, Gear Junkie, Blister, Teton Gravity Research, Unofficial Networks) | home press strip, custom-skis promise | home.md, custom-skis.md | name + url (+ optional logo). |
| `field_log` (entries) | home field logs | home.md | video/poster/designer; home S9 renders nothing until seeded. |
| `testimonials` | home owner stories | home.md | Carousel renders nothing until seeded; also confirm carousel vs board's 3-up grid. |
| `buying_guide` (bindings / Spa Tune) | bindings category guide | SEED-shop.md | title/intro/CTA + 3 Q&A. |

---

## 2. Collection + product metafields

| Field(s) | Scope | Fragment |
| --- | --- | --- |
| `wagner.series_blurb`, `wagner.available_on` (custom_and_factory\|custom_only), `wagner.factory_upcharge` | 5 graphic series collections | SEED-graphics.md |
| `wagner.shop_group`, `sort_order`, `tagline` | 6 shop category collections | SEED-shop.md |
| `wagner.badges`, `binding_type`, `max_release_value`, `brake_widths`, `fit_note`, `care`, `included_steps`, `ships_in`, `complementary_products` | shop / bindings / apparel products | SEED-shop.md |
| `journal.*` (dek, series, series_part, podcast_episode, audio_url, related_products, photo_credit) | journal articles | SEED-journal.md | (podcast audio host = open decision #21, due Dec 17) |
| Graphics: `templateSuffix=graphic` bulk-assign; artist = `product.vendor`; colorways = variants | ~472 graphic products | SEED-graphics.md | which 60 of 472 belong = open decisions #10/#26 |

---

## 3. Imagery (Brian) — board uses `/_blob/…` not available to agents; alts captured in fragments

Home hero (3 slideshow frames), "Built in Telluride" factory banner + builder name/ski no., "Without the wait" factory-skis photo, topsheet-fence banner, "Made for one skier" powder photo, owner photos (with permission), field-log posters. Custom-skis: Pete Wagner team photo (~2400×1058), 4 topsheet-chooser portraits (3:4), process-step + layer images. Factory: materials/provenance/San Juans, team photos. Graphics: 204 topsheet renders + colorway swatches. Journal: Danielle Adams cover + article images. Flows: Anna portrait, spec renders, exploded layup, terrain cards. Shop/product: 6 story-band photos. Chrome: dropdown feature + brand/footer images. → candidate `docs/IMAGE-NEEDS.md` (not yet created).

---

## 4. Template / page / menu assignments (do at launch — LAUNCH-CHECKLIST §2)

Page handles: `wagner-custom-skis`→page.custom-skis, `the-factory`→page.factory, `ski-designers`→page.ski-designers, contact→page.contact, create `ski-file` + `design-spec` pages. Collections: factory-skis, shop, graphics (template `graphic`). Menus: `2026-menu-left`, `footer-skis`/`learn`/`service` (contents only verifiable in admin — enumerated in SEED-chrome.md). Confirm linked handles resolve: `/pages/skierdna`, `/pages/ski-designers`, `/collections/factory-skis`, `/blogs/journal`, `/pages/factory-tour`.

---

## 5. Code/data issues surfaced during Stage 1 (Stage 2 fixes, not seeding)

- **`custom-layer-explainer` reads the wrong metaobject** — `shop.metaobjects.material` (lines 14 & 43) must be `material_library`. Flagged on both custom-skis.md and factory-skis.md. Renders empty until fixed **and** seeded.
- **`/pages/ski-talk` → `/pages/ski-designers`** — "Talk to a Ski Designer" / "Schedule a Call" links point at `/pages/ski-talk` across the custom-skis hero/sticky/contact and the header Talk link; README maps them to `/pages/ski-designers`. Confirm the handle, then fix everywhere.
- **Wrong Wagner chrome defaults** — drawer/footer address `200 South Fir Street` should be `620 Mountain Village Blvd, Unit 1B, Mountain Village, CO 81435`; phone/tel/hours defaults wrong (SEED-chrome.md).
- **Bracketed copy must stay visible** until Pete/Brian supply: `[GUARANTEE TERMS]`, `[DEPOSIT AMOUNT AND TERMS]`, `[LEAD TIME IN WEEKS]`, `[CHANGE POLICY]`, `[BOOKING POLICY]`, `[3 OWNER QUOTES…]`, factory-skis/builder/shop/journal `[CONFIRM …]` items.

---

## 6. Open product/content decisions blocking Stage 2 (BUILD-PLAN)

FLOW price +$300 vs +$350 (#3); house-graphics included vs +$100 + per-series Factory upcharge (#4); +$500 one-off graphic (#5); Gizem Akdag credit (#16); consent to show customers' custom graphics (#17); which extra products/dealer galleries belong (#10/#26); desk↔tag map (#14); podcast audio host (#21); Skier DNA ski-math model + default units; commission.spec JSON key shape (incl. a ride-narrative field the model lacks); messaging tool (#23); payment/draft-order (#3). Hero copy direction for custom-skis (keep "first answer → first chair" vs board "Your custom pair starts here").

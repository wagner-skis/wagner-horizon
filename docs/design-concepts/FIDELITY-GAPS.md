# Fidelity gaps after phases 0 to 11 (checked December 3, 2026)

The theme structure is in place; the pages do not yet match the concept boards. The plan listed sections and data sources but not the copy itself, so pages were filled with invented copy or left as headings. `docs/design-concepts/content/` now holds every board's copy word for word. Phase 12 makes every page match it.

## What is wrong

| # | Problem | Example | Fix |
| --- | --- | --- | --- |
| 1 | Copy was invented instead of taken from the boards | Custom Skis hero says "Your skis, built around you" and "From $1,750"; the board says "From your first answer / to your first chair." and "From $2,095" | Replace all section settings with the copy in content/*.md |
| 2 | 6 planned sections were never built and were replaced by an empty `custom-feature-grid` | `custom-audience-grid`, `custom-comparison-table`, `custom-packages`, `custom-topsheet-tiers`, `custom-quote-band`, `custom-factory-chapters` | Build them as listed in BUILD-PLAN.md, "New sections and blocks" |
| 3 | Sections render only a heading because their templates hold no blocks | page.custom-skis.json: audience, packages, tiers have zero blocks | Add one block per card, row or step from the content file |
| 4 | 9 of the 13 new metaobject types have 0 entries | faq, ski_designer, factory_builder, process_step, press_mention, product_story, field_log, buying_guide, commission (commission stays empty until real orders) | Seed every entry the boards show (for example the 7 process steps in Commission.md, Section 4) |
| 5 | A new `material` type was created although `material_library` (23 entries) already exists | | Point every section at `material_library`; remove `material` only after Brian approves |
| 6 | Links point at guessed URLs | "Talk to a Ski Designer" goes to /pages/ski-talk; the board sends it to the Ski Designers page | Use the link translation in content/README.md |

## Order for phase 12

1. Custom Skis (Commission.md)
2. Home (Main.md)
3. The Factory (Atelier.md) and Ski Designers (SkiDesigners.md)
4. Factory Skis and the builder (FactorySkis.md, FactoryBuilder.md)
5. Shop, bindings and product pages (Shop.md, ShopProduct.md)
6. Graphics gallery and graphic detail
7. Journal home, desk and article
8. Skier DNA, ski file and design spec
9. Header and footer

## Done when, for every page

- Every line in the content file appears on the page, in order, word for word (bracket placeholders included).
- No section renders a heading with nothing under it.
- Every repeated item (cards, steps, rows, FAQs, people) comes from blocks or seeded metaobject entries.
- Screenshots at 390 and 1440 pixels sit beside the board for review.

## Content only Brian or Pete Wagner can supply

| Item | Where it appears | Owner | Due |
| --- | --- | --- | --- |
| Time for each of the 7 process steps | Custom Skis, Section 4 | Pete Wagner | December 10, 2026 |
| Lead time in weeks | Custom Skis, Home | Pete Wagner | December 10, 2026 |
| Guarantee terms | Custom Skis | Pete Wagner | December 10, 2026 |
| Deposit amount and terms | Custom Skis | Pete Wagner | December 10, 2026 |
| Change policy and booking policy | Custom Skis | Pete Wagner | December 10, 2026 |
| Shipping times, free-shipping threshold and return policy | Shop, product pages | Pete Wagner | December 10, 2026 |
| Factory Ski ship time and whether binding mounting is included | Factory Skis, builder | Pete Wagner | December 10, 2026 |
| Builder and ski designer names, roles, years and portraits | Custom Skis, Home, The Factory, Ski Designers | Pete Wagner | December 12, 2026 |
| 3 owner stories with names, locations and photos (with permission) | Home | Pete Wagner | December 17, 2026 |
| Photos: boots on the mounting bench, ski designer on a call, macro factory shots, birth photo | Custom Skis, The Factory | Brian | December 17, 2026 |
| Binding release values and brake widths | Product pages (bindings) | Brian with Pete Wagner | December 12, 2026 |
| Apparel size guide and care with the print partner | Product pages (apparel) | Brian | December 12, 2026 |
| Referral terms and prepaid boot shipping label | Ski file | Pete Wagner | December 17, 2026 |
| Custom artwork offer and graphic color adjustments | Skier DNA, graphics pages | Pete Wagner | December 17, 2026 |
| Podcast host and photo credits | Journal | Brian | December 17, 2026 |

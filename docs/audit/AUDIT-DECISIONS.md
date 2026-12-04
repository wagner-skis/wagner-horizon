# Stage 1 review: corrections and decisions (December 3, 2026)

Read this before Stage 2. It answers every open question in docs/audit/SUMMARY.md and SEED-PLAN.md and corrects two audit rows. Where this file and an audit row disagree, this file wins.

## Corrections

1. **The content files were regenerated.** `docs/design-concepts/content/*.md` now marks every `<aside>`, `<nav>`, drawer and sticky panel as its own `### Panel:` block, with its position (for example `position: sticky top 0`). Before, these panels were merged into the section above them. Re-read each page's content file and re-check every Panel against the theme before fixing that page.
2. **Custom Skis hero is a Match.** The board's hero copy is "From your first answer / to your first chair." with "Seven steps, one ski designer…" and "From $2,095. Every step on this page is included." This is not a decision. "Your custom pair starts here" belongs to the sticky bar, below.
3. **Custom Skis sticky bar is Partial, not a URL fix.** The board's bar is `<aside aria-label="Start your custom skis">`, placed directly after the hero, `position: sticky; top: 0; z-index: 20`, background #0b1118, text #eceeea, bottom border 1px #222a33, inner max width 1360px, padding 12px clamp(19px, 3.33vw, 48px). Left: "Your custom pair starts here" (Fragment Mono 12px, 0.2em, uppercase, #9aa3ac), "About six minutes of Skier DNA, then a call with your ski designer." (hidden below 520 pixels, `wa-hide-s`), "From $2,095 · or call (970) 728-0107". Right: Schedule a Call, Get Fitted. The theme's fixed bottom bar that slides in is not the board: rebuild it as the board's top sticky bar.

## Decisions (apply in Stage 2)

| # | Question from the audit | Decision |
| --- | --- | --- |
| 1 | Interactive flows differ in structure (Skier DNA, My Ski File, Design Spec, Graphics gallery, Factory builder) | Build each to its board. Skier DNA: the board's step flow and screens, keeping the existing backend calls and data writes (personalities, designs, customer metafields, Klaviyo) unchanged. My Ski File: the board's views. Design Spec: the board's bands. Graphics gallery: grid with the viewer opening over it. Factory builder: the board's step builder; the cart line items and properties must stay identical to today's configurator |
| 2 | Headings forced to uppercase | Turn it off site-wide. Headings are mixed case, as on the boards |
| 3 | Header and footer are stock Horizon | Rebuild to the SiteNav and SiteFooter boards: logo on the left, desktop menu switches to the phone menu below 1180 pixels, "Talk" hidden below 1360 pixels, footer brand column |
| 4 | Chrome contact defaults | 620 Mountain Village Blvd, Unit 1B, Mountain Village, CO 81435 · (970) 728-0107 · Monday to Friday, 9 AM to 5 PM |
| 5 | `/pages/ski-talk` or `/pages/ski-designers` | `/pages/ski-designers` everywhere "Talk to a Ski Designer", "Schedule a Call" or "Talk" appears. The page is created at launch with template `page.ski-designers` |
| 6 | Sections on the theme that are not on the board (for example extra `custom-faq` bands) | Remove them from the template |
| 7 | `custom-layer-explainer` reads `material` | Change it to `material_library` and map to its existing fields (name, category, sub_category, description, specs, image, factors). Do not seed `material` |
| 8 | Skier DNA units | Follow the board (centimeters and kilograms) unless Brian says otherwise |
| 9 | Home owner stories: carousel or the board's 3-up grid | The board's 3-up grid |

## Seed plan approval

Approved, with these rules:

1. **Update, do not duplicate.** `ski_model` already has 5 entries, `material_library` 23, `testimonials` 2, `journal_desk` 6, `mega_menu_feature` 2. Read them first and update fields; create only entries that do not exist.
2. **Seed only values that appear in the boards or content files.** Where a field needs content Brian or Pete Wagner has not supplied, write the bracket placeholder (for example `[TIME]`), never an invented value.
3. **Graphics:** assign template suffix `graphic` to the 412 products in the `graphics` collection only. The other 60 wait for decision 10.
4. **Journal articles:** set `journal.*` metafields only on articles the boards name (cover story, the six Workshop course parts, the Artist Series rail, podcast episodes). Desks map to the 12 topic tags in BUILD-PLAN.
5. Run one type at a time with `--allow-mutations`, read back each result, and log what was created or changed in `docs/audit/SEED-LOG.md`.
6. Images: write `docs/IMAGE-NEEDS.md` (page, section, alt text, size) for every image slot without a matching file. Do not upload images.

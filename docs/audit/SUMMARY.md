# Stage 1 audit — SUMMARY

Board-to-theme fidelity audit of every page, per `docs/design-concepts/FULL-AUDIT.md`. **Read-only: no theme files or store data were changed.** Each page has its own `<page>.md` with a 12-column, one-row-per-band table quoting board value vs theme value; seed needs are consolidated in `SEED-PLAN.md` (verbatim detail in the `SEED-*.md` fragments).

**Status meaning:** Match = board and theme agree. Partial = section exists but copy/layout/data diverges. Missing = board band/behavior has no built equivalent (or renders empty with no data and no seed path yet).

## Counts per page

| Page | File | Match | Partial | Missing |
| --- | --- | ---: | ---: | ---: |
| Home | home.md | 4 | 9 | 1 |
| Custom Skis | custom-skis.md | 4 | 8 | 0 |
| The Factory | factory.md | 0 | 3 | 9 |
| Ski Designers | ski-designers.md | 0 | 4 | 4 |
| Factory Skis | factory-skis.md | 0 | 7 | 6 |
| Factory Ski builder | factory-ski-builder.md | 2 | 11 | 10 |
| Graphics gallery | graphics-gallery.md | 0 | 6 | 11 |
| Graphic detail | graphic-detail.md | 3 | 8 | 7 |
| Shop | shop.md | 0 | 7 | 7 |
| Bindings | bindings.md | 0 | 7 | 5 |
| Product | product.md | 2 | 11 | 5 |
| Journal home | journal-home.md | 2 | 6 | 0 |
| Journal desk | journal-desk.md | 0 | 6 | 2 |
| Journal article | journal-article.md | 2 | 3 | 3 |
| Skier DNA | skier-dna.md | 7 | 13 | 10 |
| My Ski File | ski-file.md | 1 | 10 | 8 |
| Design Spec | design-spec.md | 3 | 5 | 5 |
| Header | header.md | 3 | 13 | 1 |
| Footer | footer.md | 0 | 7 | 2 |
| **Total** | **19 pages** | **33** | **144** | **96** |

273 board bands/behaviors assessed. Global uppercase-heading issue counted once (under Home).

## Cross-cutting themes

1. **Data not seeded is the dominant cause of "empty."** Every metaobject-driven band (ski_model, material_library, process_step, ski_designer, factory_builder, journal_desk, press_mention, field_log, testimonials, buying_guide, mega_menu_feature) renders nothing today. The Factory, Factory Skis, Ski Designers and Journal desk are effectively blank until seeded. → SEED-PLAN.md.

2. **Two code/data bugs** (SEED-PLAN §5): `custom-layer-explainer` queries `material` instead of `material_library` (custom-skis + factory-skis, empty until fixed); and "Talk to a Ski Designer" / "Schedule a Call" point at `/pages/ski-talk` vs README's `/pages/ski-designers` (custom-skis + header).

3. **Generic Horizon sections stand in for purpose-built ones.** Factory Skis and The Factory wire the stock `hero` (title only) instead of the existing `custom-page-hero`; Graphics gallery, Bindings and Product lean on Horizon grids/recommendations; several templates add a `custom-faq` not on the board. Mostly template-rewire + copy fixes, not new sections.

4. **Interactive flows diverge structurally** (architecture, not copy): Skier DNA (existing 5-act island vs board 8-step cm/kg flow), My Ski File (server-rendered scroll vs 5-view client app), Design Spec (generic spec `<dl>` vs designed big-number bands), Graphics gallery (100vh viewer vs grid+overlay), Factory builder (accordion configurator vs full-screen 7-step stepper). The configurator cart payload must stay byte-identical (BUILD-PLAN Phase 6). These need product decisions before Stage 2.

5. **Global uppercase headings** — theme forces uppercase on serif `<h*>`; board is mixed-case Instrument Serif. One theme-setting decision, site-wide.

6. **Chrome is stock Horizon + Wagner add-ons**, not bespoke `.wn`/`.wf`: desktop/mobile switch at 749px (board 1180px), centered logo (board left), missing footer brand column, wrong address/phone/hours defaults.

7. **Strongest pages:** Home and Custom Skis (built to board fidelity this session — mostly imagery/seed + copy nits remain) and the signed-in access gates on Ski File / Design Spec. **Weakest:** The Factory, Graphics gallery, Journal desk, Shop.

## Status

Stage 1 complete. All 19 page audits + SEED-PLAN.md written; **no theme files or store data changed.** Awaiting Brian's review and SEED-PLAN approval before any Stage 2 (fix) work begins.

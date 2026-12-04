# Seed needs — Graphics gallery & Graphic detail

Store data the two graphics pages need (read-only audit; nothing applied). Grouped by page. Values are quoted verbatim from the board `D` data (parsed from `GraphicsGallery.dc.html` L158) and `docs/design-concepts/BUILD-PLAN.md`. Prices/upcharges are open decisions — keep `[CONFIRM]` until Pete Wagner supplies them. Graphics are **products**; series are **collections**; colorways are **product variants**; artist = `product.vendor`.

---

## Graphics gallery (`collection.graphics.json`)

### Series collections (5) — carry Wagner series metafields
Metafield definitions (namespace `wagner`, owner = Collection), per BUILD-PLAN L136-137, L176 and read by `custom-graphic-details.liquid` L20:
- `wagner.series_blurb` — multi_line_text — series intro shown in the gallery heading band (board `seriesBlurb`, source `D.series[i][2]`)
- `wagner.available_on` — single_line_text — values `custom_and_factory` | `custom_only` (board `D.series[i][1]`; drives the Factory CTA gate)
- `wagner.factory_upcharge` — money/number — Factory upcharge per series (board decision #4, `[CONFIRM]`)

| # (board `s`) | Collection title | Handle | `wagner.available_on` | `wagner.series_blurb` (verbatim, source `GraphicsGallery.md` data block) | `wagner.factory_upcharge` |
|---|---|---|---|---|---|
| 0 | House Graphics | `house-graphics` | `custom_and_factory` | "Drawn in-house by Wagner's own designers, many in several colorways." | `[CONFIRM]` (decision #4) |
| 1 | Artist Series | `artist-series` | `custom_and_factory` | "Topsheets by guest artists: painters, illustrators and photographers who ski." | `[CONFIRM]` |
| 2 | James Niehues Collection | `james-niehues-collection` | `custom_and_factory` | "Trail maps and landscape sketches by the man behind the maps." | `[CONFIRM]` |
| 3 | Wood Veneers | `wood-veneers` | `custom_only` | "Real wood topsheets, some cut from barns and trees with a story." | — (custom only) |
| 4 | Custom Graphics | `custom-inspiration` | `custom_only` | "Graphics made for other skiers. For inspiration: your ski designer can make yours." | — (custom only) |

Notes:
- Board `D.series[i][1]` strings are display labels (`"Custom and Factory Skis"` / `"Custom Skis only"`); the metafield stores the machine value above. The board "All" chip blurb (`seriesBlurb` when `series<0`) is static copy: "House graphics, guest artists, James Niehues trail maps, real wood veneers, and graphics made for other skiers." — set as the `graphics` collection description, not a series metafield.
- Board shows **5 series** and a running total (`{{ total }}` = `collection.products_count`). Board data has 204 topsheets; the live `graphics` collection holds 412 of 472 graphic products (BUILD-PLAN open item #10 — Brian decides which of the 60 belong).

### `graphics` collection
- Handle `graphics`; description = the "All" blurb above (used by the series heading band when no series is selected).
- Each graphic product must be a member of exactly one series collection (so series chips/counts and "More from {series}" resolve).

### Graphic products — template + metafields (applies to every graphic product)
- `templateSuffix = graphic` — bulk-assign to every graphic product via the Admin API (BUILD-PLAN L265, L308).
- `wagner.factory_eligible` — boolean (Product) — per BUILD-PLAN L136; alternatively derive from the series' `available_on`.
- Reused `headless.*` product metafields (artist, graphic name, gallery, total made, coming soon) — BUILD-PLAN L166, L386: only `headless.available_graphics` has a definition today; create definitions for the other `headless` fields the theme reads.
- Colorways = product **variants** (one variant per colorway); artist = `product.vendor`; per-graphic copy = `custom.short_description` or `product.description`.

---

## Graphic detail (`product.graphic.json`)

Uses the same series collections and product metafields above. The board's default-opened example is the **Genus** product (`openHandle:"genus"`, `openVariant:3`).

### Example product: Genus (verbatim from board `D.items[0]`)
- Handle: `genus`
- Title: `Genus`
- Series collection: `house-graphics` (board `s:0`)
- Vendor (artist): `Jack Plantz`
- `templateSuffix`: `graphic`
- Description (verbatim): "Genus brings a wild streak to Wagner's house-graphics collection. Designed in-house by Jack Plantz, the series pairs canine, ursine, feline, and cervine motifs with distinct color palettes, giving each design its own character and energy."
- Colorway variants (order; board default = the 4th, `Ursine`): `Canine`, `Cervine`, `Feline`, `Ursine`
- `wagner.factory_eligible`: true (house-graphics = `custom_and_factory`)

### Detail copy that is static (not store data) — keep verbatim in the section
- Facts rows: `PRICE` → "Included in your build [CONFIRM]"; `CHANGES` → "Colors can be adjusted with your ski designer [CONFIRM]".
- Inspiration branch (series `custom-inspiration` only): note "Made for another skier, shown for inspiration. Your ski designer can make something of your own." + button "Start your own graphic" → `/pages/ski-designers`.
- Footnote: "NOT SOLD SEPARATELY · APPLIED WHEN WE BUILD YOUR SKIS".
- `Not sure? Talk to a Ski Designer` → `/pages/ski-designers`.

### Deep-link destinations (README link translation)
- "Use on my Custom Skis" → Get Fitted `/pages/skierdna?graphic=<handle>&colorway=<variant>`.
- "Use on Wagner Factory Skis" → the Factory builder product (`product.factory-ski`) with `?graphic=<handle>&colorway=<variant>`; shown only when the series `available_on = custom_and_factory`.

### Open decisions that gate seed values (BUILD-PLAN)
- #4 House graphics included or +$100, and per-series Factory upcharge (Pete Wagner) → sets `wagner.factory_upcharge` and the `PRICE` fact.
- #5 One-off custom graphic +$500 (Pete Wagner).
- #16 Artist credit/disclosure wording for Gizem Akdag's series.
- #17 Consent to show customers' one-off custom graphics in the gallery (series `custom-inspiration`).
- #10/#26 Which of the 60 extra graphic products / dealer galleries belong in the new gallery.

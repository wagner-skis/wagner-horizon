# Seed needs — Factory Skis pages (Stage 1)

One file, grouped by page. Each entry lists the metaobject type / metafield / template assignment, a handle, and every field value with its source line. Values are copied verbatim from the boards; nothing invented. `[CONFIRM]` placeholders are kept.

---

## Page: Factory Skis (`collection.factory-skis.json`, board FactorySkis.dc.html)

### Metaobject type `ski_model` — 5 entries (feeds lineup hero, model showcase, terrain map, model compare, and the builder's model data)

Fields the built theme reads (see `sections/custom-lineup-hero.liquid`, `custom-model-showcase.liquid`, `custom-terrain-map.liquid`, `custom-model-compare.liquid`): `name`, `number`, `category`, `tagline`, `story` (richtext), `core`, `structure`, `shape`, `best_for`, `planform` (JSON object with `tip_pos`, `waist_pos`, `tail_pos` and `lengths` = array of `[length_cm, tip_mm, waist_mm, tail_mm, radius_m]`), `terrain_x` (0–1), `terrain_y` (0–1), `product` (product reference). Source: board `const MODELS` (FactorySkis.dc.html L236–245 / FactoryBuilder.dc.html L276–287) and `const STORY` (FactorySkis L277–282).

Note: BUILD-PLAN phase 3 proposed putting tip/waist/tail/radius on **variant metafields** (`specs.*`) per length. The built sections instead read them from `ski_model.planform.lengths`. Seed the planform JSON to match the built theme (and optionally also fill variant `specs.*` if the plan's variant-drawing path is kept). Turn on Online Store access for the type.

| Handle | Field | Value | Source |
| --- | --- | --- | --- |
| `summit-91` | name | Summit 91 | FactorySkis L236 |
| | number | 91 | L236 |
| | category | On-Piste All Terrain | L236 |
| | tagline | Quick, nimble rippers for hard snow. | L236 (`line`) |
| | story | Built for the days the snow is hard and the sky is dry. Early-rise tips start the turn instantly and camber underfoot grips firm snow at speed, with enough width to stay up in the few fresh tracks you find in the trees. | STORY[0] L278 |
| | core | Beech and aspen | L236 |
| | structure | Titanal | L236 |
| | shape | Early-rise tip, camber underfoot | L236 |
| | best_for | Firm groomers, chalky steeps, bumps. An everyday ski for East Coast snow. | L236 (`best`) |
| | planform | tip_pos 0.86, waist_pos 0.53, tail_pos 0.05; lengths [[175,132,91,114,16.9],[182,133,91,115,17.7]] | L236–237 (tipU/waistU/tailU, L) |
| | terrain_x | 0.12 | L236 (tx) |
| | terrain_y | 0.18 | L236 (ty) |
| | product | → Factory Ski product `summit-91-on-piste-all-terrain` | README L26 |
| `summit-97` | name | Summit 97 | L238 |
| | number | 97 | L238 |
| | category | All-Mountain Resort | L238 |
| | tagline | The daily driver for every resort condition. | L238 |
| | story | The 97 mm waist is the all-mountain sweet spot: enough float for boot-top fluff and enough edge for fresh corduroy. Early-rise tip, camber underfoot and the buttery feel that is uniquely Wagner. | STORY[1] L279 |
| | core | Maple and ash | L238 |
| | structure | Titanal | L238 |
| | shape | Early-rise tip, camber underfoot | L238 |
| | best_for | Every resort day: wide enough for boot-top fluff, narrow enough for corduroy. | L238 |
| | planform | tip_pos 0.85, waist_pos 0.53, tail_pos 0.05; lengths [[161,132,97,116,15.5],[168,133,97,117,16.5],[175,134,97,118,17.6],[182,134,97,119,19.0]] | L238–239 |
| | terrain_x | 0.38 | L238 |
| | terrain_y | 0.22 | L238 |
| | product | → `summit-97-...` (confirm handle in store) | README L26 |
| `summit-105` | name | Summit 105 | L240 |
| | number | 105 | L240 |
| | category | Touring | L240 |
| | tagline | Light on the way up, wide for the way down. | L240 |
| | story | A dedicated touring ski. A paulownia core and carbon-fiber torsion box keep it light on the climb, and the 105 mm waist with rockered tip and tail makes the descent worth the effort. | STORY[2] L280 |
| | core | Paulownia | L240 |
| | structure | Carbon-fiber torsion box | L240 |
| | shape | Rockered tip and tail | L240 |
| | best_for | Ski touring and soft-snow days far from the lift. | L240 |
| | planform | tip_pos 0.82, waist_pos 0.52, tail_pos 0.07; lengths [[164,135,105,123,17.5],[171,135,105,123,19.4],[178,135,105,123,21.5],[185,135,105,123,23.8]] | L240–241 |
| | terrain_x | 0.74 | L240 |
| | terrain_y | 0.86 | L240 |
| | product | → `summit-105-...` (confirm handle) | README L26 |
| `summit-106` | name | Summit 106 | L242 |
| | number | 106 | L242 |
| | category | 50/50 | L242 |
| | tagline | One ski for the resort and the skin track. | L242 |
| | story | Light enough to skin to the summit, strong enough to tear up the resort. A forgiving, nimble feel with the torsional strength to hold on hardpack, and low-slung rocker that floats in soft snow. | STORY[3] L281 |
| | core | Aspen | L242 |
| | structure | Carbon-fiber torsion box | L242 |
| | shape | Low-slung rocker, subtle tip taper | L242 |
| | best_for | Half resort, half backcountry, with no compromise on either. | L242 |
| | planform | tip_pos 0.82, waist_pos 0.52, tail_pos 0.06; lengths [[165,138,106,124,16.4],[172,139,106,125,17.4],[179,140,106,126,18.7],[186,141,106,127,19.9]] | L242–243 |
| | terrain_x | 0.66 | L242 |
| | terrain_y | 0.55 | L242 |
| | product | → `summit-106-...` (confirm handle) | README L26 |
| `summit-107` | name | Summit 107 | L244 |
| | number | 107 | L244 |
| | category | Off-Piste Resort | L244 |
| | tagline | Smooth, stable and powerful off the groomer. | L244 |
| | story | The smooth, stable wide-body for everything off the groomer. Titanal gives it the backbone to cut through crud, it floats when the powder comes, and it carves like a ski half as wide. | STORY[4] L282 |
| | core | Aspen | L244 |
| | structure | Titanal | L244 |
| | shape | Early-rise tip, camber underfoot [CONFIRM] | L244 (keep `[CONFIRM]`) |
| | best_for | Crud, chop and powder inside the ropes. Carves like a ski half as wide. | L244 |
| | planform | tip_pos 0.83, waist_pos 0.52, tail_pos 0.06; lengths [[165,140,107,126,16.2],[172,141,107,127,17.3],[179,142,107,128,18.4],[186,143,107,129,19.6]] | L244–245 |
| | terrain_x | 0.84 | L244 |
| | terrain_y | 0.24 | L244 |
| | product | → `summit-107-...` (confirm handle) | README L26 |

### Layer explainer / "In every pair" construction (FactorySkis board section 6, L196–218)
Board section 6 is **fixed copy**, not necessarily metaobject-driven. The 4 standard columns and the two upgrade cards:
- `Bases` — Extra-thick, so they take many more grinds before they are done. (L200)
- `Edges` — Oversized hardened steel that survives rocks and tunes. (L201)
- `Fiberglass` — Layers above and below the core for a damp, even flex. (L202)
- `Sidewalls` — P-tex sidewalls along the full length. (L203)
- FLOW card: eyebrow `Upgrade · +$350`, title `The FLOW Bundle`, body `World Cup Base (P-tex 4000 Electra, high-carbon) for glide in every condition, plus Aramid Impact Resistance in the sidewalls, edges and base. Faster and tougher.` (L207–209)
- Graphic card: eyebrow `Your topsheet · 97 graphics`, title `Choose your graphic`, body `House Graphics +$100. James Niehues Collection and Artist Series +$300. Wood veneers and one-off graphics are for Custom skis.`, link `Browse the graphics` → `/collections/graphics` (L212–215)

The template currently points two `custom-layer-explainer` sections at `material` metaobjects. **Bug:** the section reads `shop.metaobjects.material`, but the store defines `material_library` (per store inventory / plan correction #1). If the layer-explainer path is kept, point it at `material_library` and seed FLOW/standard layer entries there; otherwise build a fixed-copy section for the 4 columns + 2 cards above.

### FAQ (topic `factory`)
The template includes a `custom-faq` section (topic `factory`), but **the FactorySkis board has no FAQ band** — no board copy exists to seed. Do not invent FAQ copy; confirm with Brian whether to keep this section. If kept, Pete Wagner must supply factory FAQ `faq` metaobject entries (question, answer, topics incl. `factory`).

---

## Page: Factory Ski builder (`product.factory-ski.json`, board FactoryBuilder.dc.html)

The builder is product/variant/collection-driven, not metaobject-driven, so the "seed" is store-data confirmation, plus the same `ski_model` entries above (for the model step / drawings). No new metaobjects are required by the builder itself.

### Template assignment
- `product.factory-ski` already assigned to the 5 Factory Ski products (store inventory: "5 with 18 length variants; all use `product.factory-ski`"). No change needed.

### Store-data values the builder relies on (confirm against the live store before Stage 2; board values are concept figures)
- Base price `From $1,550` (board `BASE = 1550`, L324) → the Factory Ski variant prices.
- Graphic series upcharges (board `SERIES` L318): House Graphics `+$100`, James Niehues Collection `+$300`, Artist Series `+$300` → graphic product prices in `house-graphics`, `james-niehues-collection`, `artist-series` collections (BUILD-PLAN decision #4 open).
- FLOW Bundle `+$350` (board `FLOW = 350`, L324) → the flow product variant price (`would-you-like-to-upgrade-your-skis-with-the-flow-bundle`). **BUILD-PLAN decision #3 still lists $300 or $350 — confirm with Pete Wagner.**
- Bindings (board `BIND` L321–323) → `collections['bindings']` products with real prices. Board concept prices: Resort — Marker Squire 10 $240, Marker Squire 11 $240, Salomon Strive 12 $250, Marker Griffon 13 $295, Marker Comp 12 GW $295, Salomon Strive 14 MN $300, Marker Jester $395; Touring and hybrid — Salomon T MTN with brakes $649, Salomon Shift 2 $679.95.
- Flex option strings (board `FLEX` L320): `More forgiving (softer)`, `Standard flex` (middle, default), `More aggressive (stiffer)` → `flex_option_*` block settings currently read `Standard Flex` / `More Forgiving (Softer)` / `More Aggressive (Stiffer)` (casing + order differ; see builder audit).

### New line-item properties to add (keep all existing names — see builder audit cart-contract)
- `Boot sole length` — from the board `bsl` field (board L229). Not sent today.
- `Mounting` — per BUILD-PLAN line-item-properties table (not on the builder board, but planned for bindings).
- Colorway — fold into the existing `Graphic` property as `{graphic}, {colorway}` (board caption/review format); do **not** add a new top-level colorway property if it would break fulfillment's existing `Graphic` field. Confirm with Brian.

### Ski File dependency
Save build (`saved`) and the added→Ski File confirmation depend on the `page.ski-file` template + backend (phase 10). No seed here; note the dependency.

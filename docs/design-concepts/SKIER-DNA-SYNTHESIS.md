# Skier DNA synthesis: the board's experience on the existing engine

**Rule:** the SkierDNA board owns every pixel and every word the customer sees. The existing `assets/skier-dna.js` owns the data: state, persistence, recommendation math, materials, backend calls, Klaviyo, saved designs, resume and booking. Replace how it renders; keep what it computes and sends.

Sources: `docs/design-concepts/boards/SkierDNA.dc.html` (layout, styles, steps, results, script with every state and formula) and `docs/design-concepts/content/SkierDNA.md` (copy, word for word). Recent commits on `wagner-site-build` (dark hero, "first sketch" aside, Anna framing, aside readout) are in the right direction: continue from them, do not restart.

## 1. Keep unchanged (the engine)

| Existing function or contract | Why it stays |
| --- | --- |
| `saveSession`, `loadSession`, `clearSession`, `STORAGE_KEY` (`sd_dna_v1`), 30-day expiry | Resume across visits. Add the new fields below to `PERSIST_KEYS` |
| `computeSpec(state)` | Source of truth for recommended length, waist, sidecut range, tip and tail design, camber, construction and package. Its output is saved with every design |
| `computePersonalities`, `selectMaterialsForPole`, `material_library` data | Material selection per build; feeds the narratives call and the saved design |
| `fetchPersonalityNarratives` → `personalitiesUrl` | Anna's written narrative. Payload shape unchanged; new answers travel inside `personalNotes` (section 3) |
| `handleSave` → `POST {apiBase}/api/designs` with `email`, `klaviyo_opt`, `klaviyo_list_id`, `shopify_customer_id`, `state`, `spec`, `image` | Saved designs, customer metafields, Klaviyo. `image` still comes from the SVG with id `sd-design-svg` |
| `openDesign`, `?sd_design=` resume, design picker for logged-in customers, email prefill | Multi-design and return visits |
| `syncDna` → `/api/dna-sync` | Progressive capture once an email exists |
| `fireAnalytics` events | Keep every existing event; add one per board step (`dna_step`, `{ step, name }`) |
| `snippets/skier-dna-book-dialog.liquid` (Calendly with the design id) | Opens from every "Schedule a Call with Anna" |
| `graphic_category` blocks and `graphics_collection` setting | The graphics library for the results Graphics tab |
| Section settings and `data-*` attributes on `#skier-dna-root` | Staff configuration stays where it is |

## 2. Replace (the presentation)

Replace `renderAct1` to `renderAct5`, `renderSubHeader`, `ACT_LABELS` and the act CSS with the board's arrival screen, 7 question steps and results page, matching the board's markup, inline styles, copy and behavior exactly:

- **Arrival:** dark hero, "Pull up a stool. / Let's design your skis.", first name field, "Let's begin".
- **Route bar** (`nav "Your fitting"`): You, History, Mountain, Turn, Snow, Feel, Season, Your skis. Done steps #0b1118, current #a9481f, upcoming #d5d9db.
- **Each step:** chapter label, Anna's acknowledgement of the last answer, the question, the options, "Why I ask", Back and Next. Copy and option lists come word for word from the board's `CH`, `Q`, `WHY`, `acks`, `AGES`, `JOINTS`, `YEARS`, `TERR`, `TURNS`, `SNOW`, `FEEL`, `GOALS`.
- **Turn step:** the four turn-path drawings, using the board's SVG `path` values exactly.
- **Terrain step:** the four photo cards; unselected cards greyscale at 0.72 opacity, selected card full color with a 2px #1a3a5c border.
- **Aside "Your skis so far"** (sticky on large screens): readout LENGTH, WAIST, RADIUS, TIP, TAIL, STIFFNESS, each revealed at the board's step and shown as "·" at 0.35 opacity before then; top view and profile of the ski so far; "Just changed"; "Anna's notes", newest first.
- **Results:** "Your Skier DNA · First sketch, not your final skis", greeting, intro, the pair drawn to scale, tabs Specs, Materials and Graphics, and the aside "Your questions and next step" (DNA sentence, questions list, "Ask anything else", Anna's closing, Schedule a Call, email Save with the news checkbox, "Change an answer").
- **Specs tab:** LENGTH, WAIST, RADIUS, STIFFNESS with minus, plus and Reset; "Anna's starting point" or "Yours. Anna started at N"; the effect line; "Why Anna started here"; the flag beyond the limit; "Ask Anna about this" adds a question. Limits and steps exactly as the board's `mk()` calls.
- **Materials tab:** package cards, the exploded layer list (CarbonWrap and Super Durable Base light up with the package), the construction copy.
- **Graphics tab:** collection chips and a tile grid. Tapping a tile paints that graphic onto the pair; "Spec render" returns to the default. Live data, not samples (section 5).
- **Phone:** the board at 390 pixels wide: route bar scrolls sideways, aside drops below the step, results tabs full width.

## 3. Answer mapping: board answers into existing state

New fields go into `makeState()` and `PERSIST_KEYS` and are saved inside `state` with every design, so the backend needs no change.

| Board step and answer | Writes to existing field | New field kept as well |
| --- | --- | --- |
| Arrival: first name | `name` | |
| You: height (starts 6 ft 0 in) and weight (starts 180 lb) | `heightVal`, `heightUnit` (`ft` default), `heightIn`, `weightVal`, `weightUnit` (`lb` default) (decision 1) | |
| Mountain: where you ski most | `regions` (same values as today) (decision 2) | |
| You: age range | `age` left blank | `ageRange` (label) |
| History: joints | appended to `personalNotes` as "Look after: knees and hips." | `joints` (array of labels) |
| History: years skiing | `ability`: A few seasons → `Level I`; 5 to 15 years → `Level II`; More than 15 → `Level III`; Since I could walk → `III+` | `years` (label) |
| Mountain: terrain card | `terrain`: Groomers → `groomed`; The whole mountain → `groomed`, `moguls`, `trees`, `bowls`; Bowls and off-piste → `bowls`, `trees`; Backcountry, cat and heli → `backcountry` | `terrainCard` (index) |
| Turn: turn shape | none (used in section 4) | `turnShape` (index) |
| Snow: snow type | `dayTypes`: Hard pack and chalk → `hard_firm`; Whatever falls → `everyday`; Deep storm days → `powder`; Spring corn → `everyday`. Add `touring` when terrain is Backcountry | `snow` (index) |
| Feel: how it feels | `stability`: Locked in at speed → 0.15; Calm and quiet → 0.35; Quick and lively → 0.70; Light and easy → 0.85 | `feel` (index) |
| Season: goal | appended to `personalNotes` as "Goal: …" | `goal` (label) |
| Results: questions for Anna | appended to `personalNotes` on save | `questions` (array) |
| Results: spec changes | `selectedLength`, `selectedWaist` | `selectedRadius`, `selectedStiffness` |
| Results: package | none | `pkgChoice` |
| Results: graphic | none | `graphic` (`{ handle, variantId, title, image }`) |

## 4. Numbers: one spec, two sources

| Readout | Source |
| --- | --- |
| Length | `computeSpec().lengthMid` (existing math) |
| Waist | `computeSpec().waistMid` (existing math) |
| Radius | Board turn values: 15.0, 19.0, 24.5, 20.4 m (the existing spec only gives a range) |
| Tip, Tail | Board formula: waist + 33 mm, waist + 19 mm |
| Stiffness and flex | Board formula from weight, feel and joints (Medium−, Medium, Medium+, Stiff) |
| Profile, camber, construction, package | `computeSpec()` (existing math) |

Put the additions in one function, `refineSpec(state, spec)`, that returns `{ ...spec, radius, tip, tail, stiffness, flex }`. Use it for every readout and pass it as `spec` in `handleSave`, so the saved design holds both. Board copy that names a number (acknowledgements, "Just changed", DNA sentence) reads from `refineSpec`, never its own formula.

## 5. The pair and the graphics

- Draw the pair with the existing `renderSkiSVG` geometry (planform and profile), restyled to the board and drawn to scale: height = 620 × length ÷ 195 pixels. Keep the id `sd-design-svg` on the saved SVG.
- **Graphics on the pair:** the Graphics tab lists the `graphic_category` collections as chips (All first) and their products as tiles, using each product's featured image. Tapping a tile clips that image into the ski outline path (an SVG `<clipPath>` from `skiOutlinePath`), on both skis. "Spec render" removes it. The saved PNG includes the graphic.
- `?graphic=<handle>` (from the graphics pages) preselects that graphic and opens results on the Graphics tab once the steps are done.
- The graphics overlay (`skier-dna-gv-overlay`) is not on the board: remove it from this page.
- Terrain photos: use the Shopify Files images that match the board's alt text; list any missing in `docs/IMAGE-NEEDS.md`.

## 6. Decisions (made by Brian, December 4, 2026)

| # | Decision | Answer |
| --- | --- | --- |
| 1 | Units on the You step | US first. Height defaults to feet and inches, weight to pounds, with a small "ft · cm" toggle in the board's mono style that switches to centimeters and kilograms. Steppers keep the board's look: height steps 1 inch (or 1 cm), weight steps 1 pound (or 1 kg). Starting values: 6 ft 0 in and 180 lb (183 cm and 82 kg in metric). The existing unit logic converts for the math |
| 2 | Regions | Keep them: the backend logic uses them. Ask on the Mountain step, above the terrain cards: "Where do you ski most?" with the existing options (Western NA, Eastern NA, Europe, Asia, South America, Australia / NZ) as multi-select chips in the board's chip style (selected #0b1118 fill, #f3f4f2 text; unselected transparent with #858e96 border). Writes to `regions` exactly as today. Anna's acknowledgement and notes may name the region; the route bar does not change |
| 3 | Questions the board drops: current skis, bindings, boot sole length | Leave them out of the flow. Anna asks on the call; the ski file collects boot sole length |
| 4 | Email placement | Board placement at the end; `syncDna` starts once an email exists; logged-in customers stay prefilled |
| 5 | Personalities | Compute all 3 silently, use the one matching `stability`, show its API narrative as Anna's closing when it returns (board closing text as the fallback), save all 3 with the design |
| 6 | Package names | Essential, Silver and Ultra with the Custom Skis prices; preselect `computeSpec().pkg` |

## 7. Done when

- [ ] Every screen matches the board at 1440 and 390 pixels, word for word.
- [ ] The engine functions in section 1 are unchanged except for the added `PERSIST_KEYS` and the `refineSpec` call.
- [ ] A full run saves a design whose `state` holds every board answer and whose `spec` holds the refined numbers; it appears in the customer's ski file.
- [ ] Narratives, dna-sync, Klaviyo opt-in, resume by `?sd_design=`, the design picker and the Calendly dialog all still work.
- [ ] Picking a graphic paints it on both skis and it shows in the saved image.
- [ ] Reload mid-flow returns to the same step with every answer intact.

# Seed needs — The Factory & Ski Designers

Grouped by page. Values are quoted from the content files; `[BRACKET]` values stay visible until Brian/Pete supply them. Use `material_library` (NOT `material`) per CLAUDE.md and BUILD-PLAN gotcha. Metaobject field names below are the *required* fields; current sections read a different field set (see audit Fix columns) so some fields must be added.

---

## Page: The Factory (`page.factory`, handle `the-factory` — new page)

### Template assignment
- Create page `The Factory`, handle `the-factory`, template `page.factory`. (README board→template map, line 20.)
- Header must render DARK on this page (board Atelier.dc.html line 35, `theme="dark"`).

### `factory_builder` metaobject — the 4 process stages (S4a) and/or team (not shown as a 4-up grid on this board)
The board's S4a is 4 numbered stages; stage I is the ski designer, stages II–IV are builders. Names are `[NAME]` placeholders until Brian supplies them. Suggest entries carry: `name`, `role`, `photo`, `stage_numeral`, `stage_title`, `stage_body`.

| handle | name | stage (numeral · title) | body (verbatim) | image alt | source line |
| --- | --- | --- | --- | --- | --- |
| stage-1-designed | `[NAME]` | `I · Designed` — serif name `Your ski designer` | `[NAME] works from your Skier DNA and your call, then sends your proposal.` | `[SKI DESIGNER PORTRAIT]` (placeholder, keep bracket) | Atelier.md 35–37 |
| stage-2-pressed | `[NAME]` | `II · Laid up and pressed` | `Core, laminates and base, laid up and pressed in the factory. [CONFIRM STAGE]` | `A builder at work in the Wagner factory` | Atelier.md 40–41 |
| stage-3-finished | `[NAME]` | `III · Finished by hand` | `Edges, base and finish, by hand at the bench. [CONFIRM STAGE]` | `Hand-finishing a ski at the bench` | Atelier.md 44–45 |
| stage-4-sent | `[NAME]` | `IV · Photographed and sent` | `Your pair is photographed the day it is finished, then shipped or collected at the factory.` | `A Wagner builder holding a finished pair in the factory` | Atelier.md 47–49 |

### `material_library` metaobject — "What goes inside" (S5), 6 named layers
Reuse the existing `material_library` (BUILD-PLAN line 381: already 23 entries). Map/confirm these 6 by their proposal name; each card shows name + a short role line + a numbered `[MACRO PHOTO]` placeholder. Need fields read by the new section: `name`, `role_short`, `image` (macro photo).

| # | name (verbatim) | role line (verbatim) | source line |
| --- | --- | --- | --- |
| 01 | `Sugar Maple and Aspen` | `The core of every ski` | Atelier.md 61–63 |
| 02 | `Fiberglass` | `Structural layers above and below` | Atelier.md 64–66 |
| 03 | `Carbon Fiber Torsion Box` | `Smooth, stable, light` | Atelier.md 67–69 |
| 04 | `CarbonWrap` | `Power and quick response · Silver` | Atelier.md 70–72 |
| 05 | `Aramid` | `[ROLE: CONFIRM]` (keep bracket) | Atelier.md 73–74 |
| 06 | `Super Durable Base` | `Toughness and glide · Silver` | Atelier.md 76–78 |

### Section-setting / image copy (not metaobjects)
- S1 hero eyebrow `The Factory · At the base of the lifts, Telluride Ski Resort`; H1 `Made where` / `it snows.` (line 2 italic); intro `Pete Wagner started building skis in a converted gas station in 2006, bringing what he had learned designing custom golf clubs. Every pair is now built in our own factory at the base of the lifts at Telluride Ski Resort.` (Atelier.md 8–10; no hero button).
- S2 images: `Hand-finishing a ski at the bench`, `A builder at work in the Wagner factory` (Atelier.md 15–16).
- S3 provenance: eyebrow `Provenance`; H2 `Every pair carries a name, a number and` / `a file we keep.`; columns `Your ski designer` + body, `The number` + body, `The file` + body (Atelier.md 19–27).
- S4b team strip caption: `The team` / `A handful of skiers and snowboarders,` / `building skis.`; image alt `The Wagner team outside a cabin in the snow with their skis and boards` (Atelier.md 50–53).
- S6 San Juans: eyebrow `Tested out the door`; H2 `The San Juans` / `are the lab.`; body `Our factory sits at the base of the lifts at Telluride Ski Resort. The people who build your skis ski this mountain.`; link `Talk to a Ski Designer`→`/pages/ski-designers`; address `620 Mountain Village Blvd, Unit 1B, Mountain Village, CO 81435 · Monday to Friday, 9 AM to 5 PM`; image alt `A skier in deep powder in the San Juan Mountains` (Atelier.md 81–87).

---

## Page: Ski Designers (`page.ski-designers`, handle `ski-designers` — new page)

### Template assignment
- Create page `Ski Designers`, handle `ski-designers`, template `page.ski-designers`. (README line 21.) Header LIGHT, active `designers` (board line 34).

### `ski_designer` metaobject — 3 designer cards (S2)
Board shows 1 real (`Anna`) + 2 placeholders. Fields required by the board card (differ from current section): `name`, `years_at_wagner`, `how_they_ski`, `loves_designing`, own ski `length`/`waist`/`radius` (cm/mm/m), `portrait`, `booking_url` (for `Schedule a Call`). BUILD-PLAN item 4: one Calendly link per designer; item 13 owner Pete Wagner, due 2026-12-12.

| handle | name | role line | HOW THEY SKI | LOVES DESIGNING | OWN SKIS | button label | source line |
| --- | --- | --- | --- | --- | --- | --- | --- |
| anna | `Anna` | `Ski designer · [YEARS] years at Wagner` | `[In her words.]` | `[The skier or ski she most likes to design.]` | `[LENGTH] cm · [WAIST] mm · [RADIUS] m` | `Schedule a Call with Anna` | SkiDesigners.md 17–24 |
| designer-2 | `[Ski designer 2]` | `Ski designer · [YEARS] years at Wagner` | `[In their words.]` | `[The skier or ski they most like to design.]` | `[LENGTH] cm · [WAIST] mm · [RADIUS] m` | `Schedule a Call` | SkiDesigners.md 26–33 |
| designer-3 | `[Ski designer 3]` | `Ski designer · [YEARS] years at Wagner` | `[In their words.]` | `[The skier or ski they most like to design.]` | `[LENGTH] cm · [WAIST] mm · [RADIUS] m` | `Schedule a Call` | SkiDesigners.md 34–43 |

Portrait for all three: `[PORTRAIT IN THE FACTORY]` placeholder on `#c9d6df` until photos supplied.

### Section-setting copy (not metaobjects)
- S1 hero eyebrow `Ski Designers · The Factory, Telluride`; H1 `The people who` / `design your skis.`; intro `Every pair of Wagner Custom Skis is designed by one person. They read your Skier DNA, call you, and sign your proposal. You talk to them, not a queue.` (SkiDesigners.md 7–11; no hero button).
- S3 "Your call" (dark): eyebrow `Your call`; H2 `A conversation,` / `not a sales call.`; steps `I Before` / `Your Skier DNA, your first sketch and your questions are open on your ski designer's screen.`; `II During` / `About [LENGTH] minutes on how you ski, what you want to change and your questions. No obligation.`; `III After` / `Your proposal arrives by text and email: dimensions, profile, build, how they will ride and the price.`; buttons `Get Fitted first`→`/pages/skierdna`, `Schedule a Call`→`/pages/ski-designers`; note `Getting fitted first gives your ski designer a first sketch to start from, so the call goes further.` (SkiDesigners.md 47–61).
- S4 team strip: image alt `The Wagner team outside a cabin in the snow with their skis and boards`; caption `The Wagner team · Telluride` (SkiDesigners.md 62–63).

---

## Image needs (both pages) — list in docs/IMAGE-NEEDS.md when fixing
| Page | Section | Alt text | Size / ratio |
| --- | --- | --- | --- |
| Factory | S2, S4a | `Hand-finishing a ski at the bench` | 4/3 and 4/5, `.bw` |
| Factory | S2, S4a | `A builder at work in the Wagner factory` | 4/3 and 4/5, `.bw` |
| Factory | S4a | `A Wagner builder holding a finished pair in the factory` | 4/5 |
| Factory | S5 | 6× `[MACRO PHOTO]` material macros | 3/4 |
| Factory | S6 | `A skier in deep powder in the San Juan Mountains` | 4/5, `.bw` |
| Factory + Ski Designers | S4b / S4 | `The Wagner team outside a cabin in the snow with their skis and boards` | 2400×1058, `.bw` |
| Factory S4a / Ski Designers S2 | portrait | `[SKI DESIGNER PORTRAIT]` / `[PORTRAIT IN THE FACTORY]` | 4/5 |

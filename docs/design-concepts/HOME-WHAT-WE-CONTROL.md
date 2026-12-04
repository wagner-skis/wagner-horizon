# Home page feature spec: "What we control" (the five things we tune)

Board: `boards/Main.dc.html`, section 4 (between the Pete Wagner quote and "Built in Telluride"). Section file: `sections/custom-what-we-control.liquid`.

## Verdict on the current build

The section exists and the condition chips work. It does not meet this spec yet:

| # | Gap | Fix |
| --- | --- | --- |
| 1 | All copy and lever data is hardcoded in Liquid and JSON, so staff cannot edit it | Move it into section settings and blocks (Data model, below) |
| 2 | The spec preview (length, waist, radius, terrain and feel chips) shows on the page. On the board it is built but hidden | Keep it, behind a setting "Show spec preview", off by default |
| 3 | Lever markers jump instead of sliding | Add the 650 ms marker transition (Motion, below) |
| 4 | "Softer tip solid middle" is missing its comma | Use the board text: "Softer tip, solid middle" |
| 5 | The script is an inline module | Move it to `assets/wagner-levers.js`, register it in `snippets/scripts.liquid`, extend `Component` like other theme scripts |
| 6 | No analytics event | Publish the event below on every chip press |
| 7 | Legends, the guidance line and the trade-off label are hardcoded | Make them section settings |

## What it does

A visitor picks the snow they ski. The panel shows how Wagner sets each of the five things it tunes for that snow, where each one sits between its two extremes, why, and what that choice costs. It teaches that a ski is a set of choices and sends the visitor to Get Fitted.

## Layout

**Large screens (1200 pixels and wider)**

- Two columns in a row, max width 1360 pixels, side padding clamp(19px, 3.33vw, 48px), bottom padding clamp(64px, 11.11vw, 160px), gap clamp(26px, 4.44vw, 64px), vertically centered.
- Left column (flex 1 1 420px) is the intro. It sticks at 48 pixels from the top while the panel scrolls (`position: sticky; top: 48px; align-self: flex-start`).
- Right column (flex 1 1 560px) is the panel: background #fafaf8, 1 pixel border #d5d9db, padding clamp(16px, 2.78vw, 40px).

**Tablets and phones (under 1200 pixels)**

- The intro is not sticky. Columns wrap: intro on top, panel below, both full width.
- Chips wrap onto as many lines as needed, 8 pixel gap, every chip at least 44 pixels tall.
- Each lever row wraps: the name, setting and marker block (190 pixels basis) sits above the "why" text when the row is narrower than about 440 pixels.

## Content and styles

| Element | Text | Style |
| --- | --- | --- |
| Eyebrow | What we control | Fragment Mono 12px, letter spacing 0.2em, uppercase, #59616a |
| Heading | Every ski is a set of choices. *We make them for your snow.* (second sentence italic) | Instrument Serif 400, clamp(28px, 4.47vw, 56px), line height 1.0 |
| Body | Width, profile, turn radius, flex and length each change how a ski behaves. Pick the snow you ski and see what each one does for you, and what it costs. Your Skier DNA tells your ski designer which ones matter most for you. | 17px / 28px, weight 300, max width 520px, margin top 24px |
| Button | Get Fitted, links to Get Fitted | Min height 56px, padding 0 clamp(16px, 2.78vw, 40px), #0b1118 background, #f3f4f2 text, 13px weight 500, letter spacing 0.14em, uppercase |
| Panel kicker | The five things we tune · and why | Fragment Mono 12px, 0.2em, uppercase, #a9481f |
| Chip legend | The snow you ski | Fragment Mono 12px, 0.2em, uppercase, #59616a |
| Chips | Deep powder, Hard groomers, Chop and crud, Trees and bumps, Backcountry | 14px, min height 44px, padding 0 14px. Selected: #0b1118 background, #f3f4f2 text, #0b1118 border. Not selected: transparent background, #0b1118 text, #858e96 border |
| Goal line | Per condition (below) | Instrument Serif clamp(20px, 2.08vw, 26px) / 1.2, #1a3a5c, margin top 28px |
| Lever list | 5 rows | Top border 1px #0b1118; each row padding 18px 0, bottom border 1px #d5d9db, gap 10px 32px |
| Lever name | Waist width, Profile, Turn radius, Flex, Length | Fragment Mono 12px, 0.2em, uppercase, #59616a |
| Lever setting | Per condition | 20px / 26px, weight 300 |
| Marker track | Hidden from screen readers | 16px tall; rail 1px #d5d9db at 8px; marker 2px wide, 13px tall, #0b1118, at 2px from top, positioned by `left: N%` with margin-left -1px |
| Track ends | Narrow / Wide, Camber / Rocker, Short / Long, Soft / Stiff, Shorter / Longer | Fragment Mono 10px, 0.16em, uppercase, #59616a, spaced to both ends |
| Why | Per condition | 15px / 24px |
| Trade-off | **The trade-off:** + per-condition text | 15px / 24px, label weight 500, margin top 20px |
| Guidance line | General guidance · Your ski designer balances all five for the snow you ski most | Fragment Mono 12px, #59616a, below the panel content |

## Lever data (word for word)

**Deep powder**

- Goal: In deep snow, the goal is float: staying on top with less effort.
- Trade-off: wide, rockered skis are slower edge to edge and hold less on ice.

| Lever | Marker position (0 to 100) | Setting | Why |
| --- | --- | --- | --- |
| Waist width | 85 | Wide | More surface under your foot lifts you up, so you ski on the snow instead of through it. |
| Profile | 80 | Rocker tip and tail | The tip rises over deep snow and the ski pivots easily, so turns take less work. |
| Turn radius | 70 | Longer | Long, open turns that stay calm and quiet at speed in soft snow. |
| Flex | 40 | Softer tip, solid middle | A softer tip bends up and planes; a supportive middle keeps you stable. |

**Hard groomers**

- Goal: On firm snow, the goal is grip: an edge that holds from tip to tail.
- Trade-off: a narrow, cambered ski sinks in soft snow and feels demanding in bumps.

| Lever | Marker position (0 to 100) | Setting | Why |
| --- | --- | --- | --- |
| Waist width | 15 | Narrow | A narrow waist rolls onto its edge quickly, from one turn into the next. |
| Profile | 15 | Mostly camber | Camber presses the full length of the edge into the snow for grip on ice. |
| Turn radius | 30 | Shorter | A tighter sidecut pulls the ski into a clean, carved arc. |
| Flex | 75 | Stiffer | Stiffness and torsional strength keep the edge biting at speed and on ice. |

**Chop and crud**

- Goal: In cut-up snow, the goal is calm: a ski that stays on line.
- Trade-off: more weight and more effort in tight terrain.

| Lever | Marker position (0 to 100) | Setting | Why |
| --- | --- | --- | --- |
| Waist width | 60 | Medium-wide | Enough float for soft piles without feeling slow on the firm patches between. |
| Profile | 50 | Tip rocker, camber underfoot | The rockered tip deflects less in chop; camber underfoot keeps your grip. |
| Turn radius | 60 | Medium-long | Steady through uneven snow, without wanting to hook into a turn. |
| Flex | 75 | Stiffer, damp | A stiff, damp build stops the ski getting knocked around by the snow. |

**Trees and bumps**

- Goal: In tight terrain, the goal is quickness: a ski that turns the moment you ask.
- Trade-off: less stability at high speed in open terrain.

| Lever | Marker position (0 to 100) | Setting | Why |
| --- | --- | --- | --- |
| Waist width | 45 | Medium | Narrow enough to turn quickly, wide enough for the soft snow between the trees. |
| Profile | 65 | Rocker tip and tail | Easy to pivot and release, so the ski goes where you look. |
| Turn radius | 25 | Shorter | Quick, short turns where there is no room for long ones. |
| Flex | 35 | Softer | A softer flex absorbs bumps and forgives a late turn. |

**Backcountry**

- Goal: Out of bounds, the goal is range: light on the climb, trusted on the way down.
- Trade-off: a lighter ski is less damp in crud and at speed.

| Lever | Marker position (0 to 100) | Setting | Why |
| --- | --- | --- | --- |
| Waist width | 55 | Medium-wide | Wide enough for untracked snow, narrow enough to carry up the climb. |
| Profile | 50 | Tip rocker, camber underfoot | Float on the way down, grip on icy traverses and skin tracks. |
| Turn radius | 50 | Medium | Versatile for whatever snow the day brings. |
| Flex | 50 | Medium, light build | Light to carry, supportive enough to trust on the descent. |

## How it works

1. **On load:** the server renders "Deep powder" selected, with its goal, five settings, five marker positions, five "why" lines and trade-off. The page reads correctly with JavaScript off.
2. **Pressing a chip:** that chip becomes selected (`aria-pressed="true"`), every other chip becomes `aria-pressed="false"`. Then, in the same frame:
   - The goal line swaps text.
   - Each of the five rows swaps its setting and "why" text.
   - Each marker slides from its old position to the new one.
   - The trade-off text swaps.
3. **Pressing the selected chip again:** nothing changes.
4. **One condition is always selected.** No "none" state.
5. **The panel never changes height by more than one line between conditions.** Set a minimum height on the goal line equal to two lines, so the rows below do not jump.

## Motion

- Marker: `transition: left 650ms cubic-bezier(0.2, 0.7, 0.2, 1)`.
- Text swaps are instant (no fade), so screen reader announcements stay in step.
- The section rises into view with the theme's scroll-in animation where supported (`.rise`).
- With `prefers-reduced-motion: reduce`: no marker transition and no rise.

## Accessibility

- Chips are native `<button type="button">` elements inside a `<fieldset>` with the legend "The snow you ski". Tab reaches each chip; Enter and Space press it.
- The goal line has `aria-live="polite"`, so a screen reader announces the new goal after each press. Only the goal line is live, so one press makes one announcement.
- Lever rows are a `<dl>`: name and setting in `<dt>`, "why" in `<dd>`. The marker track and end labels are `aria-hidden="true"`: the setting text carries the meaning.
- Focus style: 2px #1a3a5c outline, 2px offset, on every chip and the button.
- Check every text color against its background for at least 4.5 to 1 contrast.

## Data model (so staff can edit it)

**Section settings:** eyebrow, heading (allows italic), body, button label, button link, panel kicker, chip legend, trade-off label, guidance line, five lever names, five low-end labels, five high-end labels, "Show spec preview" (checkbox, off), color scheme, top and bottom padding.

**Block `_custom-condition` (up to 6 per section; preset holds the 5 above, in order):** label, goal, trade-off, and for each of the 5 levers: marker position (range 0 to 100, step 5), setting (text), why (text area). The first block is the condition selected on load.

**Spec preview blocks (used only when "Show spec preview" is on):** `_custom-terrain` (label, waist in millimeters, radius in meters, line) and `_custom-feel` (label, length change in centimeters, radius change in meters, line); base length setting 185 centimeters. Readout: length = base + feel change; waist = terrain waist; radius = terrain radius + feel radius change, one decimal. Preset values are in the board's `data()` block.

## Script

- `assets/wagner-levers.js`, custom element `<wagner-levers>`, registered in `snippets/scripts.liquid`, extends the theme's `Component`.
- Reads condition data from a `<script type="application/json">` that the section writes from its blocks. No copy lives in the script.
- One click listener on the element (event delegation). No dependencies.

## Analytics

On every chip press, publish a custom event for the store's pixels:
`Shopify.analytics.publish('wagner_levers_select', { condition: '<chip label>', position: <1 to 5> })`.
Clicking Get Fitted from this section adds `?from=levers` to the link, so Skier DNA starts can be traced to this section.

## Done when

- [ ] Every string in "Content and styles" and "Lever data" appears word for word.
- [ ] All copy and all 25 lever settings are editable in the theme editor; none are hardcoded.
- [ ] Pressing each of the 5 chips shows that condition's 5 settings, 5 marker positions, 5 "why" lines, goal and trade-off.
- [ ] Markers slide in 650 ms; with reduced motion they move with no animation.
- [ ] Keyboard only: every chip reachable and pressable; a screen reader announces the goal once per press.
- [ ] The spec preview is hidden by default.
- [ ] At 390 pixels: chips wrap, every chip at least 44 pixels tall, nothing scrolls sideways.
- [ ] At 1440 pixels: the intro sticks while the panel scrolls.
- [ ] One `wagner_levers_select` event fires per chip press.

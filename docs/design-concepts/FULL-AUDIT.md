# Full fidelity audit and fix: every page against its concept board

You are matching the wagner-horizon theme to the concept boards, page by page, detail by detail. The structure is built; the remaining work is making each page match its board exactly in copy, order, layout, type, color, spacing, images, links, states and interactions, on desktop (1440 pixels wide) and phone (390 pixels wide).

## Sources of truth, in this order

1. `docs/design-concepts/content/<Board>.md`: the copy, word for word, section by section. Wins on any wording question.
2. `docs/design-concepts/boards/<Board>.dc.html`: the layout and behavior. Wins on any visual or interaction question.
3. `docs/design-concepts/wagner-site.css`: the shared responsive classes the boards use (nav, footer, grids, phone and tablet rules).
4. `docs/design-concepts/HOME-WHAT-WE-CONTROL.md`: the full spec for the home page interactive panel.
5. `docs/design-concepts/BUILD-PLAN.md`: data model, metafields, metaobjects, rules.
6. `docs/design-concepts/content/README.md`: board to template map and link translation.
7. Screenshots Brian pastes in chat beat everything above when they conflict; say so in the report.

## How to read a board file

- The page markup sits between `<x-dc>` and `</x-dc>`. Each `<section>` is one band of the page, in order. Ignore `support.js` and the `<helmet>` font links; the theme already loads the fonts.
- **Inline `style` attributes are the spec.** Copy font family, size, weight, line height, letter spacing, text transform, color, background, border, padding, margin, gap, max width, aspect ratio and flex basis exactly. `clamp()` values are the responsive rule: keep them as written.
- Class names such as `wa-g2`, `wa-g3`, `wa-g4`, `wa-k2`, `wa-hide-m`, `wa-hide-s`, `wa-table`, `wa-scrollx`, `wa-static` come from `wagner-site.css`. Read that file for what each does below 1180, 990, 750 and 520 pixels.
- `.rise` (scroll-in), `.grind`, `.grind--night`, `.grind-line` and `.grind-glint` are brand textures and motion defined in each board's `<style>` block. Reproduce them in `wagner-brand.css`, with the reduced-motion rule.
- `{{ name }}` is a value computed in the board's script; `<sc-for list="{{ x }}">` repeats its contents once per item; `sc-if` shows content conditionally.
- The script at the bottom (`class Component extends DCLogic`) holds the page's data (`const MODELS`, `const S`, `const J`, `const D`, `data()`, `edu()`), its starting state (`this.state = {...}`), and every interaction (methods called from `onClick`). Every state field is a behavior to build: name it in your audit.
- `<dc-import name="SiteNav" active="custom" theme="light">` places the shared header with that menu item active and that color theme. `SiteFooter` is the shared footer.
- `Phone*.dc.html` files are the same boards shown at 390 pixels wide. There is no separate phone design: the phone layout comes from the `clamp()` values, flex wrapping and the `wagner-site.css` classes.
- `<img src="/_blob/...">` images are not available to you. Use the `alt` text to find the matching photo in Shopify Files or on the live site. If none matches, leave the image setting empty and add a row to `docs/IMAGE-NEEDS.md` (page, section, alt text, size).

## Pages, boards and what each must do

| Page | Board and content file | Template | Behaviors to verify |
| --- | --- | --- | --- |
| Home | Main | index.json | 11 sections in order. "What we control" panel per HOME-WHAT-WE-CONTROL.md (5 snow chips, 5 levers, sliding markers, goal, trade-off); its spec preview stays hidden. Owner stories, field log, press strip, closing call to action |
| Custom Skis | Commission | page.custom-skis.json | 11 sections. Sticky Get Fitted and Schedule a Call bar appears after the hero leaves the screen. Audience (4 cards). Comparison table (7 rows, 2 columns) turns into stacked cards on phones. Walkthrough (7 steps, each with Who, You get, How long, image or placeholder, link). Layer explainer. Packages (Essential, Silver, Ultra with prices). Promise. Topsheet tiers. FAQ accordion. Contact cards |
| The Factory | Atelier | page.factory.json | Header in dark theme. Hero, provenance, chapters, the people (names and roles in brackets until supplied), statement photo |
| Ski Designers | SkiDesigners | page.ski-designers.json | Designer profiles with portraits, book-a-call links, "Your call" section |
| Factory Skis | FactorySkis | collection.factory-skis.json | 7 sections. Model tabs (state `m`, starts on the second model). Lineup drawn to scale from model specs. Terrain map: clicking a model selects it. Side-by-side compare (anchor `#compare`) scrolls in its own box on phones. Data from `const MODELS` |
| Factory Ski builder | FactoryBuilder | product.factory-ski.json | Steps (`step`), top or side view toggle (`view`), model (`m`, from the product), length (`li`, starts at the middle length), graphic series (`ser`), graphic (`g`, preselected from `?graphic=`), colorway (`cw`), flex (`flex`, 3 options, starts at the middle), FLOW upgrade (`flow`), bindings (`bind`), boot sole length (`bsl`), trip date (`trip`), added to cart (`added`), saved (`saved`). Running price, sticky price bar on phones, cart line properties identical to the current configurator |
| Graphics gallery | GraphicsGallery | collection.graphics.json | Series filter (all or one of 5), search, 24 per page with load more, viewer opens over the grid with colorway switching, deep link by graphic handle and colorway |
| Graphic detail | GraphicDetail | product.graphic.json | The gallery's viewer as its own page, colorway 4 selected by default, no buy button, "Use on my Custom Skis" and "Use on Factory Skis" links with `?graphic=`, more from this series |
| Shop | Shop | collection.shop.json | Category tiles and sticky chips (all, bindings, apparel, hats, après, travel, tune) with counts, sub-filters, sort, grouped grids with story cards, cart drawer, "Notify me" for sold-out items, binding guide, Spa Tune section, "Also in the shop" |
| Bindings and other categories | ShopBindings (Shop board with `category=bindings`) | collection.json | Same as Shop, opened on one category |
| Product | ShopProduct (also Beanie and Tee boards) | product.json | Gallery with image switching, variant picker, add button names what is missing ("Choose a size"), quantity, mounting choice for bindings (3 options with prices), boot sole length field, accordions (specifications, fit and care, shipping and returns), stock line, cart drawer, notify me, related products |
| Journal home | JournalHome | blog.json | Masthead with season line, cover story, Workshop course (6 parts with minutes), Artist Series rail, podcast player (episode list, play and pause, progress), "Out there", archive with desk filter, length filter, search, 12 per page with load more, The Dispatch sign-up with a subscribed state |
| Journal desk | JournalDesk | blog.json tag views | Desk switcher (6 desks), desk header with count, topic chips, latest story, series rail, every story grid with load more (9), bridge call to action, The Dispatch |
| Journal article | JournalArticle | article.json | Dark hero masthead, reading bar (desk, title, read time, progress, save, share), table of contents, related products rail, next in desk plus 3 related, The Dispatch |
| Get Fitted (Skier DNA) | SkierDNA | page.skier-dna.json | Multi-step flow: name, height (starts 183 cm), weight (starts 82 kg), age range, joints (multi-select), years skiing, terrain, turn shape, snow, feel, goal. Result with tabs, adjustments (length, waist, radius, stiffness), package choice, topsheet and color, questions for the ski designer. Keep the existing Skier DNA backend contract |
| My ski file | SkiFileBuild | page.ski-file.json | Views (pair and others), stage tracker, pay state, Skier DNA versions, message filter and composer, saved state, profile fields. Logged-out view shows sign in and Get Fitted |
| Design spec | SkiFile | page.design-spec.json | Proposal header, top-view render, how they'll ride, build and pricing, approve and pay |
| Header | SiteNav, NavDropdown, PhoneNavMenu | header group | Items in order, active item per page, light, dark and overlay themes, dropdown panels with the feature card ("Bindings mounted free" on Shop), phone menu sheet with accordions, phone number and address, desktop layout switches to the phone menu below 1180 pixels, "Talk" link hidden below 1360 pixels |
| Footer | SiteFooter | footer group | Columns, links and visit block exactly as on the board |

## Procedure

**Stage 1: audit every page (no theme or store changes)**

For each page in the table, in order:

1. Read the content file, then the board file top to bottom, including its script.
2. Read the template JSON and every section, block and snippet it uses.
3. Write `docs/audit/<page>.md` with one row per board section and one row per behavior:

   | Board section or behavior | Theme section or block | Copy match | Layout and spacing | Type and color | Phone (390) | Images | Links | Interaction and states | Data source | Status | Fix |

   Status is Match, Partial or Missing. Quote the board's exact value beside the theme's value for every mismatch (for example: board `font-size: clamp(28px, 4.47vw, 56px)`, theme `48px`).
4. List every metaobject entry, metafield value or product template assignment the page needs in `docs/audit/SEED-PLAN.md` (type, handle, every field value, source line in the content file).

After all pages: write `docs/audit/SUMMARY.md` with a count of Match, Partial and Missing per page, then stop and report the counts to Brian. Wait for his go-ahead and his approval of SEED-PLAN.md.

**Stage 2: fix (after Brian approves)**

1. Fix pages in the audit order. Commit once per page with the message `Fidelity: <page>`.
2. Run the approved SEED-PLAN.md with `shopify store execute --allow-mutations`, one type at a time, reading back each result.
3. After each page, update its audit file so every row reads Match, or Partial with the reason (missing Brian content, missing photo).
4. Run Theme Check after each page; zero errors.
5. When all pages are done, stop and report: pages fixed, rows still Partial and why, and the open items Brian or Pete Wagner must supply.

## Rules

- Never invent or reword copy. Never change a price. Keep `[BRACKET]` placeholders visible until Brian supplies the value.
- Never replace a purpose-built section with a generic one. If the board has a band, the theme has a section that renders all of it.
- No section may render a heading with nothing under it.
- Every repeated item (cards, steps, rows, FAQs, people, models, products) comes from blocks or metaobject entries that staff can edit.
- Use `material_library`, not `material`.
- Follow the theme conventions in CLAUDE.md: `custom-` sections, `_custom-` private blocks, "Wagner" preset category, styles in `{% stylesheet %}` or `wagner-brand.css`, scripts as `Component` web components registered in `snippets/scripts.liquid`.
- Honor `prefers-reduced-motion` everywhere the board does.
- No store data changes without `--allow-mutations`, and never without Brian's approval of the seed plan.
- If a board detail cannot be read from the files, stop and ask Brian for a screenshot of that board section instead of guessing.

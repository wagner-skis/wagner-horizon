# Wagner Horizon — launch readiness

What is built in the theme, and what still has to happen in Shopify admin, in the
backend, or with Brian/Pete before `wagner-horizon` can replace the live 2022
theme. Companion to `docs/design-concepts/BUILD-PLAN.md` (phases and decisions).

Branch: `wagner-site-build`. No CI/CD — all deploys are manual (`npm run
push:unpublished`, then activate in admin). Theme Check: **0 errors** (warnings
only; `docs/` and `workers/` are ignored via `.theme-check.yml` and excluded from
push via `.shopifyignore`).

Last updated: December 3, 2026.

---

## 1. What is built (phases 1–11)

| Phase | Area | State |
| --- | --- | --- |
| 1 | Foundations: tokens, `wagner-brand.css`, color schemes | Built |
| 2 | Header, footer, cart, mega menu | Built |
| 3 | Data model: metaobject + metafield definitions | Built; most entries unseeded (see §4) |
| 4 | Shop: `collection.shop`, product, buy area, blocks | Built |
| 5 | Graphics: `product.graphic`, deep links, series metafields | Built |
| 6 | Factory Skis: lineup, showcase, terrain map, compare | Built; configurator UI rebuild deferred (see §5) |
| 7 | Custom pages: custom-skis, factory, ski-designers + shared sections | Built |
| 8 | Journal: blog + article, desks, series, podcast, archive | Built; editorial unseeded |
| 9 | Home: `index.json` | Built; imagery + field-log/press/testimonial entries unseeded |
| 10 | Ski file + design spec pages | Built (theme-side); Skier DNA island + commission backend out of scope (see §5) |
| 11 | Quality: Theme Check 0 errors, `.shopifyignore`, this doc | Built; redirects/analytics/walkthrough pending (see §3, §6) |

All custom sections ship with a preset in the **Wagner** category.

---

## 2. Admin assignments (global fields — do at launch, not before)

These are store-wide fields shared with the live 2022 theme; flipping them now
breaks the live site. Verify each in `wagner-horizon` with `?view=<suffix>`
first, then assign at launch.

- [ ] **Graphics products → template `graphic`.** ~472 graphic products need
  `templateSuffix = graphic` so they use `product.graphic` (no buy button).
  Bulk-set in admin or via Admin API at launch.
- [ ] **Factory skis collection → template `factory-skis`** (`collection.factory-skis`).
- [ ] **Shop collection → template `shop`** (`collection.shop`).
- [ ] **Page template assignments:**
  - Custom Skis page → `page.custom-skis`
  - Factory page → `page.factory`
  - Ski Designers page → `page.ski-designers`
  - Ski file page → `page.ski-file` (create page, handle `ski-file`)
  - Design spec page → `page.design-spec` (create page, handle `design-spec`)
  - Contact page → `page.contact`
- [ ] **Menu handle `2026-menu-left`** must exist as a navigation menu (header
  group references it).
- [ ] **Home**: `index.json` is the home template; confirm it is the active one.

> The home, ski-file and design-spec pages link to `/pages/skierdna`,
> `/pages/wagner-custom-skis`, `/collections/factory-skis`,
> `/pages/ski-designers`, `/pages/design-spec`, `/pages/ski-file`,
> `/blogs/journal`. Confirm each handle resolves (or update the section settings).

---

## 3. Redirects (Phase 11 — before publish)

- [ ] Export the live site's URL map and create URL redirects for every changed
  path so there are no 404s (BUILD-PLAN decision #27 covers duplicate Skier DNA
  and Employment pages; #28 covers the 5 campaign pages).
- [ ] Confirm old graphic/product/collection URLs still resolve or redirect.

---

## 4. Editorial & data seeding (Brian / Pete — content, not code)

Every section below is built and **empty-safe**: it renders a placeholder or
hides until its data exists. Seed through admin or the Admin API.

| Data | Used by | Owner |
| --- | --- | --- |
| `ski_designer` entries (bios, portraits, Calendly) | ski-designers, field logs | Pete (decision #13) |
| `factory_builder` entries | team grid | Pete |
| `process_step` entries | process walkthrough | Brian |
| `press_mention` entries | home press strip, promise-proof | Brian (decisions #18, #19) |
| `field_log` entries (video, poster, designer) | home field logs | Brian |
| `material` entries | layer explainer | Pete (decision #15) |
| `testimonials` entries | owner stories carousel | Pete (decision #20) |
| Article `journal.*` metafields (dek, series, series_part, podcast_episode, audio_url) | journal series/podcast/dek | Brian (decisions #14, #21) |
| Series collection `series_blurb` | graphic series | Brian |
| Hero/section imagery (home hero, chapters, made-for-one, day-type/terrain cards) | home, custom pages | Brian |
| "Built in Telluride" factory banner photo + builder name / ski no. for its subline | home `custom-feature-banner` | Brian |
| "Without the wait" factory-skis photo + factory-ski price ([YOUR PRICE]) | home `custom-media-text` | Brian / Pete |
| "Your topsheet, your story" wide topsheet-fence banner image | home `custom-topsheet-list` | Brian |
| "Made for one skier" full-bleed powder photo | home `custom-feature-banner` (spread) | Brian |
| Package tier contents/prices, guarantee terms, deposit terms, lead times, binding specs, mounting rules | custom pages, shop | Pete (decisions #3–#12) |
| Custom-skis **Pete Wagner quote** team photo (dark full-bleed, aspect ~2400×1058) | custom-skis `custom-feature-banner` (quote) | Brian |
| Custom-skis **topsheet chooser** 4 portrait photos (House graphics, Artist Series, James Niehues, Wagner Woodies — 3:4) | custom-skis `custom-topsheet-chooser` | Brian |
| Custom-skis **promise proof**: `[3 OWNER QUOTES FROM MEDIA AND TESTIMONIALS]` + Forbes / Blister article URLs (now `#`) | custom-skis `custom-promise-band` | Brian |
| Custom-skis **copy placeholders** surfaced in FAQ / promise / deposit card: `[GUARANTEE TERMS]`, `[DEPOSIT AMOUNT AND TERMS]`, `[LEAD TIME IN WEEKS]`, `[CHANGE POLICY]`, `[BOOKING POLICY]` | custom-skis bands | Pete |
| Custom-skis **go-deeper / FAQ link handles** to confirm or supply: `/blogs/journal` (Ski Buyer's Guide), `/pages/factory-tour`, "How custom graphics work", deposit & gift links (now `#`) | custom-skis `custom-contact-cards`, `custom-faq-band`, `custom-topsheet-chooser` | Brian |

> **Custom-skis page status (2026-12-03):** every board band (Commission.dc.html)
> is built and wired on `page.custom-skis.json`, verified via `?view=custom-skis`.
> The **process walkthrough** (`process_step`) and **layer explainer** (`material`)
> are metaobject-driven and render empty until those entries are seeded (rows above).

---

## 5. Backend & integrations (separate builds — blockers for Phase 10 DoD)

These are **not theme code** and are not built here.

- [ ] **Skier DNA 5-act experience.** The theme has only the scaffold stub
  (`docs/design_handoff_skier_dna`). The real island needs a client app + a
  Cloudflare Worker proxy to the Anthropic API (narrative generation), and
  persistence/Klaviyo/Calendly live in a **separate Shopify app**. This is its
  own project; see `docs/design_handoff_skier_dna/INSTALL.md` and the
  `skier-dna` skill. Decision #27: which Skier DNA page stays live.
- [ ] **Commission backend.** A proposal becomes a `commission` with price
  lines + a draft order; the customer pays from the ski file; an `orders/paid`
  webhook moves the stage. The `custom-ski-file` and `custom-design-spec`
  sections already display whatever the backend writes (spec, price_lines,
  invoice_url, stage, images, tracking). Decisions #22 (payment method), #23
  (messaging tool), #24 (design-app hand-off).
- [ ] **Klaviyo** (newsletter "The Dispatch", Skier DNA email capture): set
  `klaviyo_list_id` + `klaviyo_company_id` on `custom-newsletter`; until then it
  posts to the native form. Connector was not authorized this session.
- [ ] **Factory configurator rebuild** (Phase 6): the cart payload in
  `assets/ski-configurator.js` (`#buildPayload`) must stay byte-identical so
  fulfillment does not change. Any UI rebuild requires a hand-checked
  20-build price parity sheet + fulfillment sign-off (BUILD-PLAN Phase 6 DoD),
  which is not available autonomously. Not changed here.
- [ ] Confirm JSON shapes the backend writes for `commission.spec`,
  `commission.price_lines`, `commission.planform` match what the design-spec /
  ski-file sections read (`spec` as key/value pairs; `price_lines` as a list of
  `{label, amount}`), then seed one test commission to exercise the signed-in
  views.

---

## 6. Pre-publish checklist (Phase 11 DoD)

- [x] Theme Check: 0 errors.
- [ ] Accessibility pass: keyboard nav, focus states, alt text, color contrast on
  real content.
- [ ] Mobile pass at 390px on every template with real content.
- [ ] Analytics events wired (add-to-cart, Get Fitted start/complete, commission
  stages) — spec needed.
- [ ] Lighthouse mobile performance ≥ 85 on the home with real imagery.
- [ ] `npm run push:unpublished`, preview, Pete Wagner walkthrough + sign-off.
- [ ] Redirects in place (§3). Publish.

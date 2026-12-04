# Stage 2 — Final fidelity report

**Date:** 2026-12-03 · **Branch:** `wagner-site-build` · **Theme Check:** 69 warnings / 0 errors (baseline held on every commit)

Stage 2 ran every page in the audit order under the rules in `AUDIT-DECISIONS.md`. Every Match row was left untouched. One commit per page (`Fidelity: <page>`). Each page's audit file carries a `## Stage 2 result` with the detail; this is the consolidated view of **what is still Partial and why**.

## Pages completed (19)

Home · Custom Skis · Factory Skis · Factory Ski Builder · Graphics Gallery · Graphic Detail · Shop · Bindings (category view) · Product (shop PDP) · The Factory · Ski Designers · Journal (home) · Journal (desk) · Journal (article) · Skier DNA · My Ski File · Design Spec · Header · Footer.

All page-level copy, type, token, link-default and structure fixes that are **doable and verifiable in the repo** are shipped. What remains Partial falls into six buckets below — almost none of it is a build gap; it is content, store configuration, images, or deliberately-deferred rebuilds.

---

## A. Store data / metafield seeding (biggest bucket)

Markup is board-correct and empty-safe; these render once the data is seeded. Seed plan is on `SEED-PLAN.md`, **held for launch** pending Brian's approval and `--allow-mutations`.

- **Shop / Bindings / Product cards** — `wagner.shop_group`, `wagner.sort_order`, `wagner.tagline`, `wagner.story`, `wagner.subtitle`, `wagner.max_release`, `wagner.badges`, `wagner.pitch`. Shop body (tiles/chips/grids) and category chip bars render empty until populated.
- **Home** — `testimonials` (owner stories), `field_log` metaobjects, `press_mention`.
- **Custom Skis** — `process_step`, `material_library` (layer explainer; ~23 entries may already exist — confirm), promise proof URLs/quotes, FAQ policy copy (`[DEPOSIT]`/`[LEAD TIME]`/`[GUARANTEE]`/`[CHANGE POLICY]`/`[BOOKING POLICY]`), contact link handles.
- **Graphics** — Wood Veneers + Custom Graphics collections unset; artist metafield (`product.vendor` stand-in); `wagner.available_on`.
- **Journal** — `journal_desk` metaobject (unregistered) backs desk nav, counts, intros, tags, bridge CTAs; `journal.read_min` / episode source for read-times and episode counts; `journal.audio_url` (unregistered) for the podcast player.
- **Bindings** — `buying_guide` (`binding-guide`) metaobject for §5; Spa Tune "what's included".
- **My Ski File** — `commission.stage` values must match the 7 tracker labels to highlight; extra `skier_dna.designs` fields for the DNA detail.
- **Design Spec** — `commission.spec` keys + render images (see bucket E).

## B. Images (production task — see `docs/IMAGE-NEEDS.md`)

Labelled slots and `.wagner-bw` treatments are in place; they show placeholders until photos land.

- Home hero frame(s), Telluride/factory photos, topsheet-fence banner, powder photo.
- Custom Skis hero, Pete/team photo, 4 topsheet portraits.
- Factory story pairs, stage figures, team strip, material macro photos.
- Ski Designers portraits + team strip.
- Graphics/graphic-detail: true graphic-on-ski renders (currently product/variant images).
- Design Spec: planform / profile / exploded-layup / factory-birth photos.

## C. Shopify admin menus (not in the repo — cannot verify or seed from here)

- **Header nav** `2026-menu-left` — 7 top-level items in order with README URLs + nested submenu columns. "Ski Designers" is phone-only on the board (not expressible in one Shopify menu).
- **Mega feature cards** — `mega_menu_feature` metaobject entries (SEED-chrome.md).
- **Footer menus** — `footer-skis`, `footer-learn`, `footer-service` link lists; a `footer-legal` menu for the bottom legal/social row.
- **Copyright** — verify `shop.name` prints "Wagner Custom Skis".

## D. Deliberate simplifications — decisions for Brian

These work today via a simpler theme-native pattern; the board's richer behavior is a build-or-not call.

- **Shop/Bindings inline buy** — cards route to the PDP instead of board's inline Add-to-cart / Choose-options / Notify-me (Klaviyo) and SPA category tab-filter (chips are anchor-nav with scroll-spy).
- **Base product card** — category grids keep the Horizon `_product-card`; the board's eyebrow / colors / max-release / badges / hover-alt / Notify-me would mean editing the base snippet site-wide.
- **Product template** — `product.json` is shared by all shop goods, so category-specific sections (apparel fit line + Fit-and-care, binding Specifications, tune What's-included) can't branch in one JSON; needs per-type template suffixes or category-aware blocks.
- **Header account icon** — board → My Ski File page; theme → `routes.account_url`. Auth-adjacent + slug ambiguity (`/pages/my-ski-file` board vs `/pages/ski-file` live).
- **Newsletter "The Dispatch" footer column** — theme-only, not on the board; kept pending Brian's call.
- **Custom Skis hero copy** — the one place theme copy diverges from the board by choice ("first answer → first chair" vs board's "Your custom pair starts here" + right-rail price/phone).

## E. Structural / data-model rebuilds (deferred by design)

- **Factory Ski Builder** — model step = links to each product's builder (board switches in place); length↔variant-index assumption; graphics show product images not on-ski renders; bindings are one flat group (board splits Resort/Touring); Save-build + Ski-File link stubbed; fixed-canvas → sticky scrolling adaptation. **Highest-risk page — needs live QA before activation.**
- **Design Spec** — Dimensions hero / Profile / Your-build / "How they'll ride" / top status line need agreed `commission.spec` JSON keys + render images. The generic `spec` `<dl>` already renders whatever pairs the backend populates, so no data is lost — only the bespoke layouts are deferred until the key names are agreed.
- **Journal** — desk latest-story lead, series rail (unwired on purpose), every-story image grid + load-more + counts; article reading bar, table of contents, "Her topsheets" related rail, drop-cap/pull-quote body treatment, dark Next-story card — each needs a web component and/or an unregistered metafield.
- **Header/Footer re-architecture** — board 88px bar / logo-left / centered nav / 1440 max-width, 1180 desktop→drawer breakpoint (theme 750), full-screen dark phone sheet with serif rows; footer grind strip + 5-col grid + brand/tagline column + bottom legal-links row. Logo light/white variants needed. Deferred as a design-build (changing the Horizon breakpoint risks the 3-col grid and editor behavior).

## F. Held contract-heavy rebuilds (need a focused, testable effort)

Deliberately **not** rewritten blind this pass — they cannot be verified in this environment (no `push:unpublished` preview, no live API round-trip, no Klaviyo), and an unverified rewrite would risk the very backend contract the decisions say to preserve.

- **Skier DNA** (AUDIT-DECISIONS 1 + 8: build to the board in cm/kg, keep backend unchanged) — the live readout, Anna chapters/acks, 7 verbatim questions + "Why I ask", and the ski-math feeding the saved `spec` payload are all still the existing `<skier-dna-island>`. The board algorithm differs from the island's `computeSpec`; because `spec` is part of the POST `/api/designs` body, the math must be reconciled with the stored payload shape before shipping. Only the safe settings-level copy fix shipped.
- **My Ski File** — the board's 5-view client app (pair / past / dna / messages / profile) with left-nav switching, message composer (decision 23, messaging source not built) and profile editor (customer-metafield write path not built) remain deferred. The theme stays a single server-rendered scroll; spec/price detail is intentionally split to `custom-design-spec`.

---

## Open items after Stage 2

1. **Seed plan** (`SEED-PLAN.md`) — run with `--allow-mutations` one type at a time, logging to `docs/audit/SEED-LOG.md`, **only after Brian approves**. **HOLD** the 412-product `templateSuffix` assignments + collection template assignments for launch unless Brian overrides.
2. **Images** — `docs/IMAGE-NEEDS.md` is the shot list.
3. **Decisions for Brian** — bucket D above, plus the `[CONFIRM]`/`[BRACKET]` placeholders still visible across pages (lead time, pricing, deposit/guarantee/return/booking policy, FLOW +$350).
4. **Focused efforts** — Skier DNA rebuild and the Factory Ski Builder live-QA are the two highest-value, highest-risk follow-ups; each wants its own testable pass with a preview environment.

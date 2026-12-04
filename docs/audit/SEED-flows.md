# SEED — Skier DNA flow, ski file, design spec

Seed needs (metaobjects, metafields, page-template assignments) and backend-contract notes for the three flow pages. Grouped by page. No store writes here — this is the plan for Stage 2. Use `material_library` (NOT `material`). Brackets `[…]` are Brian/Pete-supplied values or customer/commission data; keep them visible.

---

## Get Fitted (Skier DNA) — `page.skier-dna.json` → section `skier-dna` + `assets/skier-dna.js`

### Page / template assignment
- Page handle `skierdna` (store URL `/pages/skierdna`), template suffix `skier-dna` (`page.skier-dna.json`). Existing; keep.
- Section `skier-dna` is already placed with 4 `graphic_category` blocks. Board reveal expects 5 collection chips incl. an "All" chip (UI, not a block).

### Backend contract — DO NOT CHANGE (source: `assets/skier-dna.js`, `sections/skier-dna.liquid`)
- **POST `{api_base_url}/api/designs`** body `{ email, klaviyo_opt, klaviyo_list_id, shopify_customer_id, state, spec, image }` (js L1547–1558); response `{ design_id }` → `state.designId`.
- **GET `{api_base_url}/api/designs/{designId}`** resume (js L464, L1738); `?design=<id>` URL param resumes to Act 5.
- **POST `{api_base_url}/api/dna-sync`** body `{ email, shopify_customer_id, state }` on act transitions (js L1620).
- **POST `{personalities_api_url}`** with `worker_token` header/body for AI personality names (js L1679).
- **localStorage** key `sd_dna_v1`, 30-day expiry; `PERSIST_KEYS` = act, name, email, klaviyoOptIn, regions, dayTypes, terrain, stability, currentSki, currentSkiLikes, currentSkiImprovements, bindings, heightVal, heightUnit, heightIn, weightVal, weightUnit, age, bsl, ability, personalNotes, personality, selectedLength, selectedWaist, selectedCamber, designId, _specInited, personalityNarratives, _recLength, _recWaist, _recCamber (js L24–33). **Any new state key must be added here or it won't persist/sync.**
- Section config JSON (`sections/skier-dna.liquid` L41–154): copy{heading, subhead, namePrompt, emailSaveCopy, microCtaLabel, gateCopy, pageIntro}, regions[], dayTypes[], terrain[], packageTiers[], graphicCategories[], featuredGraphics[] (first 5 products w/ featured_image from the category collections, else `graphics_collection`), savedDesigns[], materials[].
- Section data attrs (contract to backend): `data-shopify-customer-id`, `-email`, `-calendly-url`, `-klaviyo-list`, `-personalities-url`, `-worker-token`, `-api-base`, `-show-packages`, `-true-scale`, `-btn-continue/-back/-cta`, `-graphics-collection`.

### Metaobjects read
- **`material_library`** (existing, 23 entries per BUILD-PLAN) — fields read by island (`sections/skier-dna.liquid` L129–153): `name`, `category`, `sub_category`, `description`, `specs`, `image`, `personality_tags`, `damp_factor`, `flex_factor`, `speed_factor`, `weight_factor`, `active`. No new seed required; keep storefront access on.
- **`skier_dna_design`** (existing, owned by backend) — customer metafield `skier_dna.designs` (list.metaobject_reference). Fields read: `.handle`, `.label`, `.personality_name`, `.created_at`, `.image` (section L116–127; also read by ski-file page).

### Collections (graphic categories) the reveal "Graphics" tab needs (confirm handles exist)
- `house-graphics`, `artist-series`, `james-niehues-collection`, `wood-veneers` (from `page.skier-dna.json` blocks). Board chip labels: All / House graphics / Artist Series / James Niehues Collection / **Wagner Woodies** (board `COLS`, content L269) — label mismatch "Wagner Woodies" vs theme "Wood Veneers".
- `graphics_collection` = `graphics` (fallback featured source).

### Open product decisions (block Stage 2, not seed)
- **Ski math**: board's first-sketch algorithm (len/waist/radius/tip/tail/stiffness from height/terrain/snow/turn/feel/weight/joints, js L399–406) vs theme `computeSpec` (dayTypes/stability/height/weight/ability ranges, js L317). Brian must pick the governing model.
- **Units**: board uses cm/kg steppers (height starts 183, weight 82); island defaults ft/in + lb. Decide default units (keep `heightUnit`/`weightUnit` keys either way).
- Brackets to keep visible: `[CONFIRM OPTIONS WITH WAGNER]`, `[CONFIRM CUSTOM ARTWORK OFFER]`, Silver package `[PRICE]` (content L98, L110, L281).

### Images needed (board blobs unavailable) → add to `docs/IMAGE-NEEDS.md`
- Anna portrait (`[PHOTO]`, board L64) — ski designer avatar.
- Arrive hero bg (board L59, alt "").
- 4 terrain cards (board `TERR`: Groomers / The whole mountain / Bowls and off-piste / Backcountry, cat and heli).
- Spec render top-view + profile (board `/_blob/5994ac…`, `/_blob/4d6fe7…`).
- 8 topsheet texture samples (`.ts-0…7`) + spec render texture (`.ts-spec`).
- Exploded layers image (board L282).

---

## My ski file — `page.ski-file.json` → section `custom-ski-file`

### Page / template assignment
- New page, handle `my-ski-file` (store URL `/pages/my-ski-file`), template suffix `ski-file`. Section settings already set: `spec_url` `/pages/design-spec`, `start_url` `/pages/skierdna`.
- Create the page in admin with handle `my-ski-file` and assign the `ski-file` template.

### Metaobjects read (source: `sections/custom-ski-file.liquid`)
- **`commission`** — fields read: `customer` (ref, filtered to `customer.id`), `number`, `stage`, `images` (list, up to 3), `ski_designer`→`.name`, `build_date`, `ship_date`, `boots_received` (bool), `invoice_url`, `tracking_url`, `system.handle` (section L39–108). Spec/price not read here (that's design-spec).
- **`skier_dna_design`** via customer `skier_dna.designs` — `.image`, `.personality_name`, `.label` (section L118–127).

### Stage order setting (align to board)
- `stages` setting default (theme): `Fitted,Design spec,Proposal,Deposit,In the press,Born,Shipped,Delivered`.
- Board stage tracker (7): `Design ready, Paid, Boots received, In the press, Birth photo, Shipped, First week` (board `TRACK`, content L136). Reconcile the `stages` value or map commission stage values to these labels.

### Data the board reads (NOT copy) — commission/customer
- `No. 0417`, `185/112/20.4 · Wiebe · Silver`, price lines `[PRICE]`/`[TOTAL]`, `[DATE]` (build slot), `[BUILDER NAME]`, `[REFERRAL TERMS]` — all commission data/brackets.
- Profile fields (board Profile view) map to **customer metafields** (BUILD-PLAN): name/email/phone/address (customer object), height/weight/age/home mountain (`skier_dna.*`), boot/bsl/binding preference/notes (`wagner.*` or `skier_dna.*`), contact prefs text/email/news. Values `[EMAIL]/[PHONE]/[SHIPPING ADDRESS]/[AGE RANGE]/[HOME MOUNTAIN]/[BOOT BRAND AND MODEL]/[BOOT SOLE LENGTH]/[BINDING PREFERENCE]/[NOTES FOR YOUR SKI DESIGNER]` are data.

### Not-built integrations (block the Messages + post-payment views)
- Messaging thread source (BUILD-PLAN #6, decision 23: Gorgias / Shopify Inbox / email) — board Messages view ("Live, it combines Klaviyo texts and emails, call notes and ski file updates") cannot be built without it.
- Payment / stage automation (BUILD-PLAN #3): `invoice_url` from a draft order, `orders/paid` webhook moves stage to "In the press". Board before/after-payment states depend on this.
- `skier_dna_design` metaobject currently exposes label/personality_name/created_at/image only; the board's DNA detail view also wants sentence, 4-value readout and saved questions — new fields if that view is built.

---

## Design spec — `page.design-spec.json` → section `custom-design-spec`

### Page / template assignment
- New page, handle `design-spec` (store URL `/pages/design-spec`), template suffix `design-spec`. Section settings set: `file_url` `/pages/ski-file`, `start_url` `/pages/skierdna`.
- Create the page in admin with handle `design-spec` and assign the `design-spec` template. Accessed as `/pages/design-spec?c=<commission-handle>`.

### Metaobjects read (source: `sections/custom-design-spec.liquid`)
- **`commission`** — fields read: `customer` (ref, access check), `number`, `stage`, `skier_dna_design`→`.personality_name`,`.label`, `images` (list, up to 4), `spec` (JSON key/value → generic `<dl>`), `price_lines` (list; each `.label`/`.description`/`.name` + `.amount`/`.price`/`.value`), `invoice_url`, `proposal_pdf`→`.url`, `build_date`, `ski_designer`→`.name`, `system.handle` (section L62–130).
- Panel selection by `?c=<handle>` (web component `custom-design-spec`, section L137–167). **Match** to BUILD-PLAN access rule.

### Data the board reads (NOT copy)
- `Proposal P01 · 0417 · 185/112/20.4`, dimensions 185/145/112/131/20.4, profile TIP/TAIL/CAMBER sentences, build (construction/flex/stiffness/Silver package/topsheet "Wiebe"), ride narrative, `[ITEMIZED TOTAL]` — all commission data.

### Gap: `commission.spec` keys / new fields for the board's labelled bands
The theme flattens `spec` into a generic `<dl>`. To rebuild the board's designed bands, agree a `spec` JSON shape (or add fields):
- Dimensions: `length_cm`, `tip_mm`, `waist_mm`, `tail_mm`, `radius_m`.
- Profile: `tip_profile`, `tail_profile`, `camber` (definition sentences).
- Build: `construction`, `flex_pattern`, `stiffness`, `package`, `topsheet`.
- Ride narrative: a free-text field (not in current model) — new `commission` field if the "How they'll ride" band is built.
- Images: `planform`, `profile`, `layup`, `birth_photo` (BUILD-PLAN commission model has planform/profile/layup images + birth_photo).

### Static bands to add (copy is fixed, from board)
- Progress rail (Skier DNA · Call · Proposal · Build · Delivered).
- "The day they are born" closing band (factory builder photo + fixed copy, board L120–129).

### Images needed → `docs/IMAGE-NEEDS.md`
- Top-view render, planform, profile, exploded layup (board `/_blob/7c303c…`, `5994ac…`, `4d6fe7…`, `d25f00…`) — ideally from `commission.images`.
- Factory builder photo for the closing band (board `/_blob/f4d9fe…`, alt "A Wagner builder finishing a ski in the factory").

---

## Link translations applied across the three pages (per README L39)
- `SkierDNA.dc.html` → `/pages/skierdna` (Get Fitted).
- `SkiFileBuild.dc.html` → `/pages/ski-file` (My Ski File).
- `SkiFile.dc.html` → `/pages/design-spec` (Design spec).
- "Schedule a Call" / "Talk to a Ski Designer" → `/pages/ski-designers`.
- `Main.dc.html` → `/`.
- `tel:+19707280107` → kept verbatim.
- `#` targets (Save and finish later, Approve and pay, Get my shipping label, Share my card, Start my next pair, Book a tune, Download proposal PDF, Review pricing and order, Ask for a change) → remain `#` / wire to the real target (invoice_url, proposal_pdf, logout, etc.) where one exists; flag the rest to Brian.
</content>

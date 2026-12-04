# SEED plan — Journal pages (home, desk, article)

Store data these three pages depend on, grouped by page. None of it is yet registered in `.shopify/metafields.json` (confirmed: no `journal_desk`, no `journal` namespace, no `buying_guide`). All copy is quoted from the board data blocks (never invented); `[CONFIRM]`/`[BRACKET]` tokens stay as written. Namespaces per BUILD-PLAN: articles use `journal`, desks use the `journal_desk` metaobject. **Nothing below is written to the store in Stage 1** — this is the plan for Brian to approve.

---

## Definitions to create first (metafield + metaobject definitions)

### Metaobject: `journal_desk` (BUILD-PLAN L119) — Online Store access ON
Fields: `name` (single_line_text), `intro` (multi_line_text), `tags` (list.single_line_text), `bridge_eyebrow` (single_line_text), `bridge_text` (multi_line_text), `bridge_label` (single_line_text), `bridge_url` (url or single_line_text), `sort` (number_integer).
Read by: `custom-journal-masthead`, `custom-journal-desk-header`, `custom-journal-archive`.

### Metaobject: `buying_guide` (optional, BUILD-PLAN L221) — Online Store access ON
Fields: `title`, `intro`, `items` (list of metaobject/article references), `cta_label`, `cta_url`. If omitted, `custom-journal-guide` falls back to the `ski-buyers-guide-part*` articles (acceptable).

### Article metafield definitions (namespace `journal`, BUILD-PLAN L157–163)
| Key | Type | Used by |
| --- | --- | --- |
| `journal.dek` | multi_line_text | cover dek, article-header dek, series dek |
| `journal.series` | single_line_text | course rail, article-header eyebrow |
| `journal.series_part` | number_integer | series rail order |
| `journal.podcast_episode` | single_line_text | podcast list mark ("S8 · E9") |
| `journal.audio_url` | url | podcast player (open decision 21) |
| `journal.related_products` | list.product_reference | "Her topsheets" rail |
| `journal.photo_credit` | single_line_text | byline credit |

---

## Page 1 — Journal home

### `journal_desk` entries — 6, in sort order (names + intros verbatim, board L156 `desks` array)
| sort | name | intro | tags (topic tags — see note) |
| --- | --- | --- | --- |
| 1 | `Workshop` | `How skis are designed, chosen, tuned and cared for.` | buyers-guide, hard-goods, factory-tour |
| 2 | `Topsheets` | `The Artist Series, house graphics and the people who draw them.` | graphics-inspiration, how-to-custom-graphics |
| 3 | `People` | `Guides, athletes and the characters who make mountain towns.` | athletes-creators |
| 4 | `Mountains` | `Trips, towns, guides and coming home safe.` | adventure-travel, snow-safety |
| 5 | `Training` | `Strength, mobility and getting your body ready for winter.` | fitness-nutrition |
| 6 | `Next Level Skiing` | `The podcast. Coaches, guides and pros on skiing better.` | skiing-pod |

> Tag mapping is **[CONFIRM — open decision 14, Brian, due Dec 12]**. Board shows display sub-labels (Buyer's Guide, Hard Goods, Factory Tour, Topsheet Graphics, Athletes and Creators, Adventure Travel, Snow Safety, Fitness and Nutrition, Skiing Podcast); the store's real topic tags are the 12 listed in BUILD-PLAN L392 (graphics-inspiration, skiing-pod, hard-goods, athletes-creators, fitness-nutrition, adventure-travel, snow-safety, media-and-testimonials, factory-tour, buyers-guide, how-to-custom-graphics, wagner-family-and-employees). A story's desk = first matching desk in sort order (BUILD-PLAN L294). Confirm exact tag→desk assignment before seeding.

### Template setting (not store data, but required for fidelity)
- `blog.json` → `cover` section `cover_article` = the **Danielle Adams** article (`artist-series-2026-danielle-adams`), board L245. Currently unset → defaults to latest.

### Article metafields to populate for the home cover
- Danielle Adams article: `journal.dek` = `Meet Danielle Adams, the Squamish, B.C., painter behind Wagner Custom's newest Artist Series topsheets, who sees beauty everywhere.` (board L156 `x`), `journal.series` = `Artist Series 2026`.

### Podcast episodes (home + podcast desk)
- Tag "Next Level Skiing" episodes with `journal.podcast_episode` labels verbatim from board data (L156/L220), e.g. `S8 · E9` (advice-for-every-skier), `S8 · E8` (ingrid-backstrom), `S8 · E7` (marcus-goguen), `S8 · E6`, `S8 · E5`, `S8 · E4`, `S8 · E3`, `S8 · E2`, `S8 · E1`, `S7 · E8`…`S7 · E4` per their handles.
- `journal.audio_url` per episode — **[CONFIRM — open decision 21: podcast audio host + player embed, Brian, due Dec 17]**. Board shows time `54:10 [CONFIRM]` → `18:42 / 54:10` as placeholders.

### Course (home guide band)
- 6 `ski-buyers-guide-part-1…6` articles already exist as handles (board L247). No seed needed unless Brian wants a curated `buying_guide` metaobject. `courseMin` is the sum of their read times.

### Artist Series grid (home)
- 8 `artist-series*` articles with portraits already exist (board L248). Ensure each has a featured image.

---

## Page 2 — Journal desk (tag views)

### `journal_desk` bridge fields — verbatim from board `BRIDGE` array (board L157–163), one row per desk
| desk (sort) | bridge_eyebrow | bridge_text | bridge_label | bridge_url (translated) |
| --- | --- | --- | --- | --- |
| 1 Workshop | `From the Workshop to your skis` | `Every guide here is what a ski designer works through with you. Start with your Skier DNA.` | `Start your Skier DNA` | /pages/skierdna |
| 2 Topsheets | `See them on a ski` | `Every artist in this desk has topsheets you can put on Custom or Factory skis.` | `Browse the graphics` | /collections/graphics |
| 3 People | `Ski like the people in these stories` | `Talk to a ski designer about what they ride, and what you should.` | `Talk to a Ski Designer` | /pages/ski-designers |
| 4 Mountains | `Planning a trip?` | `Factory skis ship in days [CONFIRM]. Tell us your trip date when you build.` | `Build Factory skis` | /products/summit-91-on-piste-all-terrain (FactoryBuilder) |
| 5 Training | `Strong legs, right skis` | `A flex built for how you ski saves your knees as much as any program.` | `Start your Skier DNA` | /pages/skierdna |
| 6 Next Level Skiing | `Never miss an episode` | `New episodes most Mondays in season. Listen wherever you get podcasts [CONFIRM].` | `Follow the podcast` | `#` (keep — not decided) |

### Series rails (desk sections 3)
- Workshop rail = `ski-buyers-guide-part-1…6` (board series dk0). To drive `custom-journal-series`, set `journal.series` = `Ski Buyer's Guide` and `journal.series_part` = 1…6 on those articles.
- Topsheets rail = first 6 `artist-series*` (board series dk1) — driven by desk, not a series metafield; see audit.
- Podcast rail = first 6 `S8` episodes (board series dk5).

---

## Page 3 — Journal article (Danielle Adams)

### Article metafields on `artist-series-2026-danielle-adams`
| Metafield | Value (verbatim, board) |
| --- | --- |
| `journal.dek` | `A Squamish painter who finds color and pattern in everything, from glaciers to the grocery store parking lot, is our newest topsheet artist.` (content L15 / board L62) |
| `journal.series` | `Artist Series 2026` (board eyebrow L60) |
| `journal.photo_credit` | `Photos courtesy of Danielle Adams [CONFIRM credit]` (content L18 / board L70) |
| author (`article.author`) | `Kimberly Beekman` (board L68) |
| `journal.related_products` | the 4 Danielle Adams graphic products — handles `mid-coast-tangle`, `land-full-of-sky`, `coast-mountain-moonrise`, `canyon-sunset` (board `DA.items`, L221) |

### Next / related (article section 1)
- Next in Topsheets = `artist-series-2026-lexi-dowdall` (board L227).
- Related 3 = `artist-series-2025-peggy-flavin`, `the-art-of-creating-custom-graphics`, `2026-fan-favorite-graphics` (board L228). These are curated; theme currently computes by first tag — either accept computed or add a `journal.related_stories`-style curation (not in current schema).

### Article body copy
- The board body is paraphrased ("Concept note", board L166); the live article renders its published `article.content`. Do not seed body copy from the board. Ensure body H2s carry ids/anchors for the TOC (`#s1…#s5`).

---

## Images needed (all board `/_blob/*` — source from Shopify Files or the live site; list in docs/IMAGE-NEEDS.md if absent)
- Home: cover (Danielle Adams), TOC thumbs, 6 guide parts (grayscale), 8 artist portraits, podcast featured, 3 "Out there" leads.
- Desk: latest-story lead, series-rail tiles, every-story grid thumbs.
- Article: hero `Danielle Adams in her studio with her paintings`; body figures — `Danielle Adams in an orange beanie, painting blue peaks under a swirling pink sky`; `Danielle Adams in a maroon jacket carving a turn down a sunny slope`; `Danielle Adams outdoors holding a swirling blue and white painting`; `Danielle Adams in a red bandana beside a campfire with a river behind her`; 4 graphic-tile images for the related rail; next + 3 related thumbs.

## Open items (Brian / Pete Wagner)
- Decision 14 — desk names + exact tag→desk mapping (due Dec 12).
- Decision 21 — podcast audio host + player embed, for `journal.audio_url` (due Dec 17).
- Danielle Adams photo credit wording (`[CONFIRM credit]`).
- Factory ship-time + podcast cadence/host (`[CONFIRM]` in bridge rows for Mountains and Next Level Skiing).

# Brand texture: the grind band and glint

The grind is the brand texture on the concept boards: a 32 pixel band of fine chevron marks (like a stone-ground ski base) that wipes in from left to right as it scrolls into view, with a single orange chevron (the glint) set into it. It appears 30 times across 14 boards. The theme today uses a placeholder diagonal hatch (`.wagner-grind` in `assets/wagner-brand.css`) and is missing the real artwork, the wipe-in motion, the glint mark and most placements.

## Artwork (already in `assets/`)

| File | Board class | What it is | Size |
| --- | --- | --- | --- |
| `wagner-grind.svg` | `.grind` | Chevron grind, dark marks (#0b1118, opacity 0.2 to 0.45, 0.6px strokes) for light backgrounds | 1200 × 32, tiles horizontally |
| `wagner-grind-night.svg` | `.grind--night` | Same chevrons, light marks (#eceeea) for dark backgrounds and photos | 1200 × 32 |
| `wagner-grind-line.svg` | `.grind-line` | Fine horizontal grind lines, dark | 1200 × 14 |
| `wagner-grind-line-night.svg` | `.grind-line--night` | Same lines, light | 1200 × 14 |
| `wagner-grind-glint.svg` | `.grind-glint` | One orange chevron (#e58a5e, 1.2px stroke) | 12 × 32 |

Do not redraw, recolor or replace these with CSS gradients.

## CSS (replace the placeholder `.wagner-grind` block in `assets/wagner-brand.css`)

```css
.wagner-grind{background-repeat:repeat-x;background-size:auto 100%;background-image:url('{{ "wagner-grind.svg" | asset_url }}')}
.wagner-grind--night{background-image:url('{{ "wagner-grind-night.svg" | asset_url }}')}
.wagner-grind-line{background-repeat:repeat-x;background-size:auto 100%;background-image:url('{{ "wagner-grind-line.svg" | asset_url }}')}
.wagner-grind-line--night{background-image:url('{{ "wagner-grind-line-night.svg" | asset_url }}')}
.wagner-grind-glint{background:url('{{ "wagner-grind-glint.svg" | asset_url }}') center / 100% 100% no-repeat}
@supports (animation-timeline: view()){
  .wagner-grind,.wagner-grind-line{animation:wagner-grind-in linear both;animation-timeline:view();animation-range:entry 0% cover 30%}
}
@keyframes wagner-grind-in{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
@media (prefers-reduced-motion: reduce){.wagner-grind,.wagner-grind-line{animation:none}}
```

`wagner-brand.css` is a static asset, so `asset_url` does not run inside it. Either move these rules into a `{% style %}` block in `snippets/wagner-brand-head.liquid` (or the snippet that loads the brand layer), or use relative URLs (`url('wagner-grind.svg')`), which resolve to the same assets folder. Remove the old hatch gradient and the old `.wagner-grind-glint::after` sweep: the glint is a static orange chevron, not a moving highlight.

## Markup pattern

A band is an empty `aria-hidden` div. The glint, when used, is a sibling positioned over the band:

```html
<div aria-hidden="true" class="wagner-grind wagner-grind--night" style="position:absolute;left:0;right:0;bottom:0;height:32px;z-index:1"></div>
<div aria-hidden="true" class="wagner-grind-glint" style="position:absolute;left:62%;bottom:0;width:12px;height:32px;z-index:2"></div>
```

The parent must be `position: relative`. Light or night follows the background: night on dark backgrounds and photos, plain on paper.

Add a checkbox "Show grind band" (default on where the board has one) and a range "Glint position" (0 to 100 percent) to every section that carries a band, so staff can turn it off or move the glint.

## Every placement on the boards (30)

Match each one: same band, same position, same height, same opacity, same margin, same glint position.

**Atelier.dc.html**

| # | Where | Classes | Inline style |
| --- | --- | --- | --- |
| 1 | Section 1, after "…ctory at the base of the lifts at Telluride Ski Resort." | `grind grind--night` | `height: 32px; margin-top: clamp(38px, 6.67vw, 96px); opacity: 0.8` |
| 2 | Section 4, after "… is finished, then shipped or collected at the factory." | `grind grind--night` | `position: absolute; left: 0; right: 0; top: 0; height: 32px; z-index: 1` |
| 3 | Section 4, after "… is finished, then shipped or collected at the factory." | `grind-glint` | `position: absolute; left: 70%; top: 0; width: 12px; height: 32px; z-index: 2` |

**Commission.dc.html**

| # | Where | Classes | Inline style |
| --- | --- | --- | --- |
| 1 | Section 1, after "…" | `grind grind--night` | `position: absolute; left: 0; right: 0; bottom: 0; height: 32px; z-index: 1` |
| 2 | Section 1, after "…" | `grind-glint` | `position: absolute; left: 62%; bottom: 0; width: 12px; height: 32px; z-index: 2` |

**FactorySkis.dc.html**

| # | Where | Classes | Inline style |
| --- | --- | --- | --- |
| 1 | Section 1, after "… each model, top view to scale · orange marks the waist" | `grind grind--night` | `height: 32px` |
| 2 | Section 1, after "… each model, top view to scale · orange marks the waist" | `grind-glint` | `position: absolute; left: 38%; bottom: 0; width: 12px; height: 32px` |
| 3 | Section 7, after "…e-off graphics are for Custom skis. Browse the graphics" | `grind grind--night` | `height: 32px` |

**GraphicDetail.dc.html**

| # | Where | Classes | Inline style |
| --- | --- | --- | --- |
| 1 | Section 1, after "…. NOT SOLD SEPARATELY · APPLIED WHEN WE BUILD YOUR SKIS" | `grind grind--night` | `height: 32px` |
| 2 | Section 1, after "…. NOT SOLD SEPARATELY · APPLIED WHEN WE BUILD YOUR SKIS" | `grind-glint` | `position: absolute; left: 62%; bottom: 0; width: 12px; height: 32px` |

**GraphicsGallery.dc.html**

| # | Where | Classes | Inline style |
| --- | --- | --- | --- |
| 1 | Section 1, after "…. NOT SOLD SEPARATELY · APPLIED WHEN WE BUILD YOUR SKIS" | `grind grind--night` | `height: 32px` |
| 2 | Section 1, after "…. NOT SOLD SEPARATELY · APPLIED WHEN WE BUILD YOUR SKIS" | `grind-glint` | `position: absolute; left: 62%; bottom: 0; width: 12px; height: 32px` |

**JournalArticle.dc.html**

| # | Where | Classes | Inline style |
| --- | --- | --- | --- |
| 1 | Section 2, after "…as published. Next in Topsheets min read · Keep reading" | `grind grind--night` | `height: 32px` |

**JournalDesk.dc.html**

| # | Where | Classes | Inline style |
| --- | --- | --- | --- |
| 1 | Section 3, after "…="mono" style="font-size: 10px; opacity: 0.7"> Latest ·" | `grind grind--night` | `height: 32px` |
| 2 | Section 6, after "…ding-bottom: 12px"> Every story in Showing of More from" | `grind grind--night` | `height: 32px` |

**JournalHome.dc.html**

| # | Where | Classes | Inline style |
| --- | --- | --- | --- |
| 1 | Section 3, after "…gner takes it from there. Start your Skier DNA min read" | `grind grind--night` | `height: 32px` |
| 2 | Section 3, after "…gner takes it from there. Start your Skier DNA min read" | `grind-glint` | `position: absolute; left: 71%; bottom: 0; width: 12px; height: 32px` |
| 3 | Section 8, after "…gner: they have read all of it. Showing of More stories" | `grind grind--night` | `height: 32px` |

**Main.dc.html**

| # | Where | Classes | Inline style |
| --- | --- | --- | --- |
| 1 | Section 1, after "…" | `grind grind--night` | `position: absolute; left: 0; right: 0; bottom: 0; height: 32px; z-index: 1` |
| 2 | Section 1, after "…" | `grind-glint` | `position: absolute; left: 62%; bottom: 0; width: 12px; height: 32px; z-index: 2` |
| 3 | Section 2, after "…t for them. " Pete Wagner · Founder, Wagner Custom Skis" | `grind` | `height: 32px; margin-top: clamp(22px, 3.89vw, 56px); opacity: 0.75` |
| 4 | Section 9, after "…w.]" THEIR SKIS · [LENGTH] CM · [WAIST] MM · [RADIUS] M" | `grind grind--night` | `height: 24px; opacity: 0.7` |

**SiteFooter.dc.html**

| # | Where | Classes | Inline style |
| --- | --- | --- | --- |
| 1 | Section 0, after "…" | `grind grind--night` | `height: 24px` |

**SkiDesigners.dc.html**

| # | Where | Classes | Inline style |
| --- | --- | --- | --- |
| 1 | Section 3, after "…a first sketch to start from, so the call goes further." | `grind grind--night` | `position: absolute; left: 0; right: 0; top: 0; height: 32px; z-index: 1` |
| 2 | Section 3, after "…a first sketch to start from, so the call goes further." | `grind-glint` | `position: absolute; left: 66%; top: 0; width: 12px; height: 32px; z-index: 2` |

**SkiFile.dc.html**

| # | Where | Classes | Inline style |
| --- | --- | --- | --- |
| 1 | Section 2, after "…r Brian Lorence Skier DNA Call Proposal Build Delivered" | `grind` | `height: 24px; margin-bottom: 8px; opacity: 0.6` |

**SkiFileBuild.dc.html**

| # | Where | Classes | Inline style |
| --- | --- | --- | --- |
| 1 | Section 0, after "…Your ski file Brian Lorence Sign out" | `grind grind--night` | `height: 16px; background-color: #0b1118` |

**SkierDNA.dc.html**

| # | Where | Classes | Inline style |
| --- | --- | --- | --- |
| 1 | Section 1, after "…skis Save and finish later Rather talk? Schedule a Call" | `grind grind--night` | `position: absolute; left: 0; right: 0; bottom: 0; height: 32px; z-index: 1` |
| 2 | Section 1, after "…skis Save and finish later Rather talk? Schedule a Call" | `grind-glint` | `position: absolute; left: 58%; bottom: 0; width: 12px; height: 32px; z-index: 2` |
| 3 | Section 1, after "…r: pointer; font-family: inherit; color: #0b1118"> Back" | `grind grind--night` | `height: 24px; margin: 0 -44px 32px; opacity: 0.75` |


## Done when

- [ ] The 5 SVG files load from `assets/` and the placeholder hatch is gone.
- [ ] All 30 placements above exist on the matching theme sections, with the listed position, height, opacity, margin and glint position.
- [ ] Each band wipes in from left to right as it scrolls into view in browsers that support scroll-driven animation, and appears fully drawn everywhere else.
- [ ] With reduced motion on, every band appears fully drawn with no wipe.
- [ ] Night bands sit on dark backgrounds and photos; plain bands sit on paper.
- [ ] Every band is `aria-hidden="true"` and never covers text or buttons.

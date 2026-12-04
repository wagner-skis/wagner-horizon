# Page content, extracted word for word from the concept boards

Every file here is the exact copy, headings, buttons, table cells, image descriptions and data from one concept board, in page order. Each "## Section N" is one band on the page. The theme must match this copy word for word. Do not write new copy, do not shorten it, and do not change prices.

## Rules

1. Copy every line into the section settings, section blocks or metaobject entries that render it. A section with no blocks that renders only a heading is a failure.
2. If a section in the plan is missing for a band, build it. Do not substitute a generic section (for example `custom-feature-grid` with no blocks) for a purpose-built one.
3. Text in square brackets, such as `[TIME]` or `[GUARANTEE TERMS FROM WAGNER]`, is content Brian or Pete Wagner supplies. Keep the bracket text visible in the setting until it is supplied; never invent a value. Brackets inside the ski file and design spec boards (`[LENGTH]`, `[EMAIL]`, `[DATE]`) are customer or commission data the section reads, not copy.
4. "Image:" lines give the photo's alt text. Use the matching photo from Shopify Files or the live site; if none exists, leave the image setting empty and list it in docs/IMAGE-NEEDS.md.
5. "Repeats over" and the "Data used by this board" block show repeated content (lists, cards, models, products). Seed that content as metaobject entries or blocks.
6. Board links point at board files. Translate them with the table below.

## Board to template map

| Board file | Content file | Theme template | Store URL |
| --- | --- | --- | --- |
| Main.dc.html | Main.md | index.json | / |
| Commission.dc.html | Commission.md | page.custom-skis.json | /pages/wagner-custom-skis |
| Atelier.dc.html | Atelier.md | page.factory.json | /pages/the-factory (new page: create it with this handle) |
| SkiDesigners.dc.html | SkiDesigners.md | page.ski-designers.json | /pages/ski-designers (new page: create it with this handle) |
| SkierDNA.dc.html | SkierDNA.md | page.skier-dna.json | /pages/skierdna |
| SkiFileBuild.dc.html | SkiFileBuild.md | page.ski-file.json | /pages/my-ski-file (new page: create it with this handle) |
| SkiFile.dc.html | SkiFile.md | page.design-spec.json | /pages/design-spec (new page: create it with this handle) |
| FactorySkis.dc.html | FactorySkis.md | collection.factory-skis.json | /collections/factory-skis |
| FactoryBuilder.dc.html | FactoryBuilder.md | product.factory-ski.json | /products/summit-91-on-piste-all-terrain (and the other 4 models) |
| GraphicsGallery.dc.html | GraphicsGallery.md | collection.graphics.json | /collections/graphics |
| GraphicDetail.dc.html | GraphicDetail.md | product.graphic.json | /products/(graphic handle) |
| JournalHome.dc.html | JournalHome.md | blog.json | /blogs/journal |
| JournalDesk.dc.html | JournalDesk.md | blog.json (tag view) | /blogs/journal/tagged/(desk tag) |
| JournalArticle.dc.html | JournalArticle.md | article.json | /blogs/journal/(article handle) |
| Shop.dc.html | Shop.md | collection.shop.json | /collections/shop (decision 25 still open) |
| ShopBindings.dc.html | ShopBindings.md (Shop board with category=bindings) | collection.json | /collections/bindings |
| ShopProduct.dc.html | ShopProduct.md | product.json | /products/(handle) |
| ShopProductBeanie.dc.html, ShopProductTee.dc.html | (ShopProduct board with a product handle) | product.json | /products/(handle) |
| SiteNav.dc.html, NavDropdown.dc.html | SiteNav.md | sections/header-group.json | every page |
| SiteFooter.dc.html | SiteFooter.md | sections/footer-group.json | every page |

Link translation: `SkierDNA.dc.html` is Get Fitted (/pages/skierdna); `SkiDesigners.dc.html` is "Talk to a Ski Designer" and "Schedule a Call" (/pages/ski-designers); `Atelier.dc.html` is The Factory; `tel:+19707280107` stays as written; `#` means the link target is not decided yet and stays `#`.

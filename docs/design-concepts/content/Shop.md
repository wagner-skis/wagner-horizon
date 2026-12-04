# Shop  (board: Shop.dc.html)

- Component: SiteNav active=shop theme=light cart-count={{ cartCount }}

## Section 1


### Panel: nav "Breadcrumb" class=mono

- Button: Shop
- Text: / {{ cat.t }}
- H1: {{ h1 }}
- Text: {{ intro }}
- Item: Bindings
- Item: Mounted free on Wagner skis, by hand in Telluride.
- Item: Shipping
- Item: Ships from Telluride [CONFIRM timing and free-shipping threshold].
- Item: Questions
- Link: (970) 728-0107 -> tel:+19707280107
- Item: , a real person at the factory.

## Section 2 (Shop by category)

- Button: {{ c.t }}
- Button: {{ c.n }} · {{ c.g }}
- Button: {{ c.t }}
- Button: {{ c.n }}
- Text: Sort
- Button: {{ o.t }}

## Section 3

- Text: {{ g.g }} · {{ g.n }}
- H2: {{ g.t }}
- Text: {{ g.line }}
- Button: Shop {{ g.t }}
- Link: {{ x.badge }} -> {{ x.href }}
- Link: {{ x.sub }} -> {{ x.href }}
- Link: {{ x.t }} -> {{ x.href }}
- Text: {{ x.price }}
- Text: {{ x.colors }}{{ x.din }}
- Button: Add to cart
- Link: Choose options -> {{ x.href }}
- Button: Notify me when it’s back
- Text: We’ll email you when it’s back. [Email capture CONFIRM]
- Text: {{ g.story.k }}
- Text: {{ g.story.t }}
- Text: {{ g.story.d }}

## Section 4

- Button: {{ o.t }}
- Button: {{ o.n }}
- Link: {{ x.badge }} -> {{ x.href }}
- Link: {{ x.sub }} -> {{ x.href }}
- Link: {{ x.t }} -> {{ x.href }}
- Text: {{ x.price }}
- Text: {{ x.colors }}{{ x.din }}
- Button: Add to cart
- Link: Choose options -> {{ x.href }}
- Button: Notify me when it’s back
- Text: We’ll email you when it’s back. [Email capture CONFIRM]
- Text: {{ countLine }}

## Section 5

- Text: Choosing a binding
- H2: Three questions.
- H2: Or one phone call.
- Text: Your ski designer sets the release value from your height, weight and ability, and mounts your bindings to your boots in Telluride.
- Link: Talk to a Ski Designer -> SkiDesigners.dc.html
- Text: Only lifts?
- Text: A resort binding. Squire 10 or 11 and Strive 12 for most skiers; Griffon 13, Comp 12, Strive 14 and Jester as you get heavier, faster or more aggressive.
- Text: Lifts and skins?
- Text: The Salomon Shift 2: a full alpine binding that also walks uphill.
- Text: Mostly earning turns?
- Text: The Salomon T MTN: under 400 grams with brakes, built for the skin track.

## Section 6

- H2: What a Spa Tune includes
- Item: {{ t.n }}
- Item: {{ t.t }}

## Section 7

- Text: Also in the shop
- Button: {{ c.t }}
- Button: {{ c.n }}

## Section 8

- Text: The best thing we sell is not on this page
- Text: Skis designed for you.
- Text: Bindings mounted free.
- Link: Get Fitted -> SkierDNA.dc.html
- Link: Factory Skis -> FactorySkis.dc.html
- Component: SiteFooter 
- Button: Cart · {{ cartCount }} · {{ cartSub }}

### Panel: aside "Your cart" class=sh-drawer

- Text: Your cart
- Text: Nothing here yet.
- Text: {{ l.t }}
- Text: {{ l.v }}
- Button: −
- Text: {{ l.q }}
- Button: +
- Text: {{ l.p }}
- Text: Your bindings are mounted free on Wagner skis. We’ll ask for your boot sole length at checkout if we don’t have it.
- Text: Subtotal
- Text: {{ cartSub }}
- Text: Shipping and tax at checkout. Ships from Telluride [CONFIRM timing].
- Link: Checkout -> #
- Button: Keep shopping

## Data used by this board (verbatim)

```js
constructor(p) { super(p); const c = (p && p.category) || 'all'; this.state = { cat: c, sub: null, sort: 0, cart: [], cartOpen: false, notify: {} }; }
  card(x) {
    const co = colorOpt(x), nv = x.v.length, single = nv === 1 && !x.opts.length;
    const alt = x.img[1];
    return { t: nameOf(x), sub: x.sub, price: priceOf(x), href: 'ShopProduct.dc.html', bs: ATS(), bp: atl(x.img[0]), hasAlt: !!alt, mainCls: alt ? 'sh-img sh-main has-alt' : 'sh-img sh-main', bp2: alt ? atl(alt) : atl(x.img[0]),
      badge: x.avail ? (x.b[0] || '') : 'Sold out', hasBadge: !x.avail || x.b.length > 0, badgeBg: x.avail ? '#fafaf8' : '#0b1118', badgeFg: x.avail ? '#0b1118' : '#f3f4f2',
      colors: co && co[1].length > 1 ? `${co[1].length} ${co[0] === 'Material' ? 'options' : 'colors'}` : '', din: x.din ? 'Max release ' + x.din : '',
      canAdd: x.avail && single, choose: x.avail && !single, sold: !x.avail, notified: !!this.state.notify[x.h],
      add: () => addToCart(this, x, x.v[0][0], x.v[0][1], x.img[0]), notifyMe: () => this.setState({ notify: { ...this.state.notify, [x.h]: true } }) };
  }
  renderVals() {
    const s = this.state, I = S.items, set = (o) => () => this.setState(o);
    const cat = CATS.find((c) => c.k === s.cat), isAll = !cat;
    const inCat = (k) => I.filter((x) => x.c === k);
    let list = cat ? inCat(cat.k) : [];
    if (cat && cat.subs && s.sub) list = list.filter((x) => cat.k === 'bindings' ? x.tags.includes(s.sub) : x.sub === s.sub);
    if (SORTS[s.sort][1]) list = list.slice().sort((a, b) => (a.p[0] - b.p[0]) * SORTS[s.sort][1]);
    const tile = (c) => { const f = inCat(c.k)[0]; return { t: c.t, g: c.g, n: inCat(c.k).length + (inCat(c.k).length === 1 ? ' item' : ' items'), bs: ATS(), bp: atl(f.img[0]), pick: set({ cat: c.k, sub: null, sort: 0 }) }; };
    const tuneP = I.find((x) => x.c === 'tune');
    const tuneSteps = tuneP ? (tuneP.d.join(' ').split('•').slice(1).map((t) => t.trim()).filter((t) => t && !/^Please/.test(t)).map((t, i) => ({ n: String(i + 1).padStart(2, '0'), t: t.replace(/\s*Please.*$/, '') }))) : [];
    return Object.assign({
      isAll, isCat: !isAll, cat: cat || { t: '' }, isBind: s.cat === 'bindings', isTune: s.cat === 'tune',
      h1: cat ? cat.t : 'The Shop', intro: cat ? cat.line : 'Gear we ski on and things we make, from the factory in Telluride.',
      goAll: set({ cat: 'all', sub: null }),
      tiles: CATS.map(tile),
      chips: [{ t: 'All', k: 'all', n: I.length }].concat(CATS.map((c) => ({ t: c.t, k: c.k, n: inCat(c.k).length }))).map((c) => ({ t: c.t, n: c.n, sel: s.cat === c.k ? 'true' : 'false', bg: s.cat === c.k ? '#0b1118' : 'transparent', fg: s.cat === c.k ? '#f3f4f2' : '#0b1118', pick: set({ cat: c.k, sub: null, sort: 0 }) })),
      sorts: SORTS.map((o, i) => ({ t: o[0], sel: s.sort === i ? 'true' : 'false', line: s.sort === i ? '#0b1118' : 'transparent', pick: set({ sort: i }) })),
      groups: CATS.map((c) => ({ t: c.t, g: c.g, line: c.line, n: inCat(c.k).length + ' items', pick: set({ cat: c.k, sub: null, sort: 0 }), items: inCat(c.k).map((x) => this.card(x)), hasStory: !!STORY[c.k], story: STORY[c.k] || { k: '', t: '', d: '' } })),
      hasSubs: !!(cat && cat.subs), subs: cat && cat.subs ? cat.subs.map((o) => ({ t: o[0], n: o[1] ? inCat(cat.k).filter((x) => cat.k === 'bindings' ? x.tags.includes(o[1]) : x.sub === o[1]).length : inCat(cat.k).length, sel: s.sub === o[1] ? 'true' : 'false', bg: s.sub === o[1] ? '#0b1118' : 'transparent', fg: s.sub === o[1] ? '#f3f4f2' : '#0b1118', pick: set({ sub: o[1] }) })) : [],
      list: list.map((x) => this.card(x)), countLine: `${list.length} of ${cat ? inCat(cat.k).length : I.length} ${cat ? cat.t.toLowerCase() : 'items'}`,
      others: CATS.filter((c) => c.k !== s.cat).map(tile), tuneSteps
    }, cartVals(this));
  }
```

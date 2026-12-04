# Product  (board: ShopProduct.dc.html)

- Component: SiteNav active=shop theme=light cart-count={{ cartCount }}

### Panel: nav "Breadcrumb" class=mono

- Link: Shop -> Shop.dc.html
- Text: /
- Link: {{ catName }} -> {{ catHref }}
- Text: /
- Text: {{ name }}

## Section 1

- Button: ‹
- Button: ›
- Text: {{ imgCount }}
- Text: {{ eyebrow }}
- H1: {{ name }}
- Text: {{ price }}
- Text: {{ b.t }}
- Text: {{ pitch }}
- Text: {{ o.n }}
- Text: {{ o.chosen }}
- Text: {{ o.hint }}
- Button: {{ v.t }}
- Text: Unisex fit, true to size.
- Link: Size guide [CONFIRM measurements] -> #
- Text: Mounting
- Text: free on Wagner skis
- Button: {{ m.t }}
- Button: {{ m.d }}
- Button: {{ m.p }}
- Label: Boot sole length (mm)
- Label: optional
- Form field: value={{ bsl }} placeholder=Printed on your boot heel, e.g. 305
- Button: −
- Text: {{ qty }}
- Button: +
- Button: {{ addLabel }}
- Text: {{ need }}
- Item: {{ stockK }}
- Item: {{ stockV }}
- Item: Returns
- Item: [RETURN POLICY FROM WAGNER]
- Item: Questions
- Item: Call the factory,
- Link: (970) 728-0107 -> tel:+19707280107
- Item: , or
- Link: talk to a ski designer -> SkiDesigners.dc.html
- Button: {{ a.t }}
- Button: {{ a.sign }}
- Text: {{ p.t }}
- Text: {{ r.k }}
- Text: {{ r.v }}

## Section 2

- Image: {{ story.alt }}
- Text: {{ story.k }}
- H2: {{ story.t }}
- Text: {{ story.d }}
- Link: {{ story.cta }} -> {{ story.href }}

## Section 3

- H2: {{ pairTitle }}
- Link: The whole shop -> Shop.dc.html
- Link: {{ x.badge }} -> {{ x.href }}
- Link: {{ x.sub }} -> {{ x.href }}
- Link: {{ x.t }} -> {{ x.href }}
- Text: {{ x.price }}
- Text: {{ x.colors }}{{ x.din }}
- Button: Add to cart
- Link: Choose options -> {{ x.href }}
- Button: Notify me when it’s back
- Text: We’ll email you when it’s back. [Email capture CONFIRM]
- Component: SiteFooter 
- Text: {{ name }}
- Text: {{ price }}
- Button: {{ addShort }}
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
constructor(p) {
    super(p);
    const x = S.items.find((i) => i.h === ((p && p.handle) || 'salomon-shift-bindings')) || S.items[0];
    const sel = {}; x.opts.forEach((o) => { if (o[1].length === 1) sel[o[0]] = o[1][0]; else if (o[0] !== 'Size') { const ok = o[1].find((val) => x.v.some((v) => v[2] && v[0].split(' / ').includes(val))); sel[o[0]] = ok || o[1][0]; } });
    this.state = { sel, img: 0, qty: 1, mount: 0, bsl: '', acc: 0, tried: false, cart: [], cartOpen: false, notify: {} };
    this.x = x;
  }
  card(x) {
    const nv = x.v.length, single = nv === 1 && !x.opts.length, co = colorOpt(x), alt = x.img[1];
    return { t: nameOf(x), sub: x.sub, price: priceOf(x), href: 'ShopProduct.dc.html', bs: ATS(), bp: atl(x.img[0]), hasAlt: !!alt, mainCls: alt ? 'sh-img sh-main has-alt' : 'sh-img sh-main', bp2: alt ? atl(alt) : atl(x.img[0]),
      badge: x.avail ? (x.b[0] || '') : 'Sold out', hasBadge: !x.avail || x.b.length > 0, badgeBg: x.avail ? '#fafaf8' : '#0b1118', badgeFg: x.avail ? '#0b1118' : '#f3f4f2',
      colors: co && co[1].length > 1 ? `${co[1].length} colors` : '', din: '', canAdd: x.avail && single, choose: x.avail && !single, sold: !x.avail, notified: false,
      add: () => addToCart(this, x, x.v[0][0], x.v[0][1], x.img[0]), notifyMe: () => {} };
  }
  renderVals() {
    const s = this.state, x = this.x, set = (o) => () => this.setState(o);
    const cat = CATS.find((c) => c.k === x.c);
    const optN = (n) => (OPTNAME[x.h] || {})[n] || n;
    const multiOpts = x.opts.filter((o) => o[1].length > 1);
    const vTitle = x.opts.length ? x.opts.map((o) => s.sel[o[0]] || '').join(' / ') : 'Default Title';
    const variant = x.v.find((v) => v[0] === vTitle);
    const missing = multiOpts.filter((o) => !s.sel[o[0]]).map((o) => optN(o[0]).toLowerCase());
    const vImg = variant && variant[3];
    const imgs = x.img;
    const cur = s.img === -1 && vImg ? vImg : imgs[Math.max(0, s.img) % imgs.length];
    const price = variant ? variant[1] : x.p[0];
    const soldOut = variant ? !variant[2] : !x.avail;
    const lab = cat.k === 'bindings' ? 'Mounting' : 'Details';
    const accs = [{ t: 'Details', paras: x.d.filter((p) => !/^A Spa Tune|^Please/.test(p)).map((t) => ({ t })), rows: [] }];
    if (x.c === 'bindings') accs.push({ t: 'Specifications', paras: [], rows: [['Brand', x.brand], ['Type', x.sub.replace(' binding', '')], ['Maximum release value', x.din || '[CONFIRM]'], ['Brake width', '[CONFIRM by ski width]'], ['Mounting', 'Free on Wagner skis']] });
    if (x.c === 'tune') accs.push({ t: 'What’s included', paras: [], rows: x.d.join(' ').split('•').slice(1).map((t) => t.trim().replace(/\s*Please.*$/, '')).filter(Boolean).map((t, i) => [String(i + 1).padStart(2, '0'), t]) });
    if (x.c === 'apparel') accs.push({ t: 'Fit and care', paras: [{ t: 'Unisex fit. Machine wash cold, inside out; tumble dry low. [CONFIRM care with the print partner]' }], rows: [] });
    accs.push({ t: 'Shipping and returns', paras: [{ t: 'Ships from Telluride, Colorado. [SHIPPING TIMES AND RETURN POLICY FROM WAGNER]' }], rows: [] });
    const MOUNTS = [['On new Wagner skis I’m ordering', 'We mount them before your skis ship. Add your skis to the same cart, or tell your ski designer.', 'Free'], ['On Wagner skis I already own', 'Send us your skis and boots, or drop them at the factory.', 'Free'], ['Ship unmounted', 'For a shop near you to mount. [CONFIRM option]', '']];
    let addLabel = soldOut ? 'Notify me when it’s back' : missing.length ? 'Choose a ' + missing[0] : 'Add to cart · ' + money(price * s.qty);
    const add = () => {
      if (soldOut) { this.setState({ notify: { [x.h]: true } }); return; }
      if (missing.length) { this.setState({ tried: true }); return; }
      addToCart(this, x, vTitle + (x.c === 'bindings' ? ' · ' + ['Mount on new skis', 'Mount on my skis', 'Unmounted'][s.mount] : ''), price, vImg || imgs[0], s.qty);
    };
    const pairs = (PAIRS[x.c] || []).map((h) => S.items.find((i) => i.h === h)).filter((i) => i && i.h !== x.h).slice(0, 4);
    return Object.assign({
      name: nameOf(x), catName: cat.t, catHref: x.c === 'bindings' ? 'ShopBindings.dc.html' : 'Shop.dc.html', eyebrow: (x.c === 'bindings' ? x.brand + ' · ' : 'Wagner · ') + x.sub, price: x.p[0] === x.p[1] ? money(x.p[0]) : (variant ? money(price) : priceOf(x)),
      hasBadges: x.b.length > 0, badges: x.b.map((t) => ({ t })), pitch: PITCH[x.c] || x.d[0] || '',
      bs: ATS(), mainBp: atl(cur), imgAlt: nameOf(x) + (s.sel.Color ? ', ' + s.sel.Color : ''),
      multi: imgs.length > 1, imgCount: `${(Math.max(0, s.img) % imgs.length) + 1} / ${imgs.length}`,
      prevImg: () => this.setState({ img: (Math.max(0, this.state.img) - 1 + imgs.length) % imgs.length }), nextImg: () => this.setState({ img: (Math.max(0, this.state.img) + 1) % imgs.length }),
      thumbs: imgs.map((p, i) => ({ bp: atl(p), label: 'Photo ' + (i + 1), cur: i === s.img ? 'true' : 'false', bd: i === s.img ? '2px solid #0b1118' : '1px solid #d5d9db', pick: set({ img: i }) })),
      optRows: multiOpts.map((o) => {
        const isColor = o[0] === 'Color';
        return { n: optN(o[0]), chosen: s.sel[o[0]] || '', hint: isColor ? o[1].length + ' options' : (o[0] === 'Size' && x.c === 'apparel' ? 'Unisex sizes' : ''),
          vals: o[1].map((val) => {
            const vv = x.v.find((v) => v[0].split(' / ').includes(val) && v[3]);
            const avail = x.v.some((v) => v[0].split(' / ').includes(val) && v[2]);
            const on = s.sel[o[0]] === val, img = isColor && vv && vv[3];
            return { t: val, label: optN(o[0]) + ' ' + val + (avail ? '' : ', sold out'), isImg: !!img, isText: !img, bp: img ? atl(vv[3]) : '', sel: on ? 'true' : 'false',
              bd: on ? '2px solid #0b1118' : '1px solid #d5d9db', bg: on ? '#0b1118' : '#ffffff', fg: on ? '#f3f4f2' : '#0b1118', op: avail ? '1' : '0.45', strike: avail ? 'none' : 'line-through',
              pick: () => this.setState({ sel: { ...this.state.sel, [o[0]]: val }, img: img ? -1 : this.state.img }) };
          }) };
      }),
      isApparel: x.c === 'apparel', isBinding: x.c === 'bindings',
      mounts: MOUNTS.map((m, i) => ({ t: m[0], d: m[1], p: m[2], sel: s.mount === i ? 'true' : 'false', bd: s.mount === i ? '2px solid #0b1118' : '1px solid #d5d9db', dot: s.mount === i ? '5px' : '0', pick: set({ mount: i }) })),
      bsl: s.bsl, setBsl: (e) => this.setState({ bsl: e && e.target ? e.target.value : '' }),
      qty: s.qty, qUp: set({ qty: s.qty + 1 }), qDown: set({ qty: Math.max(1, s.qty - 1) }),
      add, addLabel, addShort: soldOut ? 'Notify me' : missing.length ? 'Choose ' + missing[0] : 'Add · ' + money(price * s.qty), addBg: soldOut ? '#59616a' : '#0b1118', addDisabled: missing.length ? 'true' : 'false',
      showNeed: (s.tried && missing.length > 0) || !!s.notify[x.h], need: s.notify[x.h] ? 'We’ll email you when it’s back. [Email capture CONFIRM]' : 'Choose a ' + missing.join(' and ') + ' first.',
      stockK: soldOut ? 'Sold out' : 'In stock', stockV: soldOut ? 'Back in stock [CONFIRM]. Leave your email and we’ll tell you first.' : (x.c === 'bindings' ? 'Mounted and shipped with your skis, or ships in [CONFIRM] days.' : 'Ships from Telluride in [CONFIRM] days.'),
      acc: accs.map((a, i) => ({ t: a.t, paras: a.paras, rows: a.rows.map((r) => ({ k: r[0], v: r[1] })), hasRows: a.rows.length > 0, open: s.acc === i, exp: s.acc === i ? 'true' : 'false', sign: s.acc === i ? '−' : '+', tog: set({ acc: s.acc === i ? -1 : i }) })),
      story: STORIES[x.c], pairTitle: x.c === 'bindings' ? 'Complete the setup' : 'Goes well with', pairs: pairs.map((p) => this.card(p))
    }, cartVals(this));
  }
```

# Site navigation  (board: SiteNav.dc.html)

- Image: Wagner Custom, home

### Panel: nav "Main" class=wn-main

- Link: {{ it.t }} -> {{ it.href }}
- H3: {{ c.h }}
- Link: {{ l.t }} -> {{ l.href }}
- Image: (no alt)
- Link: {{ it.f.k }} -> {{ it.f.href }}
- Link: {{ it.f.t }} -> {{ it.f.href }}
- Link: {{ it.f.cta }} -> {{ it.f.href }}
- Link: {{ cartCount }} -> Shop.dc.html
- Link: Talk to a Ski Designer -> SkiDesigners.dc.html
- Link: Get Fitted -> SkierDNA.dc.html

### Panel: div "Menu" class=wn-sheet

- Image: Wagner Custom, home
- Link: {{ it.t }} -> {{ it.href }}
- Link: {{ l.t }} -> {{ l.href }}
- Link: Get Fitted -> SkierDNA.dc.html
- Link: Talk to a Ski Designer -> SkiDesigners.dc.html
- Link: My Ski File -> SkiFileBuild.dc.html
- Link: (970) 728-0107 -> tel:+19707280107
- Text: 620 Mountain Village Blvd, Unit 1B
- Text: Mountain Village, Colorado · Mon to Fri, 9 to 5

## Data used by this board (verbatim)

```js
constructor(p) { super(p); this.state = { open: !!(p && p.menuOpen), exp: '' }; }
  renderVals() {
    const p = this.props || {}, s = this.state, active = p.active || 'home', theme = p.theme || 'light';
    const items = NAV.map((n) => {
      const menu = !!n.cols, exp = s.exp === n.k;
      return {
        t: n.t, href: n.href, cur: active === n.k ? 'page' : 'false', menu, exp, expStr: exp ? 'true' : 'false',
        cls: 'wn-item' + (p.showPanel === n.k ? ' wn-item--open' : '') + (n.mobileOnly ? ' wn-only-m' : ''),
        cols: menu ? n.cols.map((c) => ({ h: c.h, links: c.links.map((l) => ({ t: l[0], href: l[1] })) })) : [],
        flat: menu ? [].concat(...n.cols.map((c) => c.links.map((l) => ({ t: l[0], href: l[1] })))) : [],
        f: n.f || { k: '', t: '', cta: '', href: '#', img: '' },
        tog: () => this.setState({ exp: exp ? '' : n.k }), togLabel: (exp ? 'Hide ' : 'Show ') + n.t + ' links', togPath: exp ? 'M2 7h10' : 'M2 7h10M7 2v10'
      };
    });
    return {
      theme, items, logo: theme === 'light' ? '/_blob/0bb48dfa00216687a44f31a179280205' : '/_blob/8cb7d7912a8b86f7a31e90eeded190df',
      acctCur: active === 'account' ? 'page' : 'false', talkCur: active === 'designers' ? 'page' : 'false',
      cartCount: Number(p.cartCount) || 0, hasCart: Number(p.cartCount) > 0, cartLabel: 'Cart' + (Number(p.cartCount) > 0 ? ', ' + p.cartCount + ' items' : ''),
      open: s.open, openStr: s.open ? 'true' : 'false', toggle: () => this.setState({ open: !this.state.open, exp: '' })
    };
  }
```

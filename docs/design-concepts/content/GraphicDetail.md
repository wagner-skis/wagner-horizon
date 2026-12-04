# Graphic: Genus  (board: GraphicDetail.dc.html)

- Component: SiteNav active=graphics theme=light

## Section 1

- Text: GRAPHICS · {{ total }} TOPSHEETS · 5 SERIES
- H1: Your topsheet,
- H1: your story.
- Text: Browse by series and open any graphic to see every colorway. You choose yours when we build your skis, Custom or Factory.
- Text: NOT SOLD SEPARATELY · APPLIED WHEN WE BUILD YOUR SKIS
- Button: {{ c.label }}
- Button: {{ c.count }}
- Form field: type=search value={{ q }} placeholder=Name or artist
- Label: SEARCH

## Section 2

- H2: {{ seriesName }}
- Text: {{ seriesBlurb }}
- Text: {{ appliesLine }}

## Section 3

- Button: {{ g.t }}
- Button: {{ g.meta }}
- Text: No graphics match. Your ski designer can make one for you:
- Link: Talk to a Ski Designer -> SkiDesigners.dc.html
- Text: SHOWING {{ shownCount }} OF {{ matchCount }}
- Button: Show more graphics

## Section 4


### Panel: nav "Breadcrumb"

- Button: GRAPHICS
- Text: /
- Button: {{ dSeriesUpper }}
- Text: /
- Text: {{ dTitleUpper }}
- Button: < {{ prevName }}
- Text: {{ dCounter }}
- Button: {{ nextName }} >

## Section 5

- Text: {{ variantCount }}
- Button: {{ v.name }}
- Text: {{ dSeriesUpper }}{{ dByLine }}
- H1: {{ d.t }}
- Text: {{ vName }}
- Text: {{ d.d }}
- Text: AVAILABLE ON
- Text: {{ dApplies }}
- Text: PRICE
- Text: Included in your build [CONFIRM]
- Text: CHANGES
- Text: Colors can be adjusted with your ski designer [CONFIRM]
- Text: Made for another skier, shown for inspiration. Your ski designer can make something of your own.
- Link: Start your own graphic -> SkiDesigners.dc.html
- Link: Use on my Custom Skis -> SkierDNA.dc.html
- Link: Use on Wagner Factory Skis -> FactoryBuilder.dc.html
- Text: Not sure?
- Link: Talk to a Ski Designer -> SkiDesigners.dc.html
- Text: NOT SOLD SEPARATELY · APPLIED WHEN WE BUILD YOUR SKIS

## Section 6

- H2: More from
- H2: {{ d.seriesName }}
- Button: {{ g.t }}
- Button: {{ g.meta }}
- Component: SiteFooter 

## Data used by this board (verbatim)

```js
constructor(p) {
    super(p);
    const h = (p && p.openHandle) || 'genus';
    const idx = h ? D.items.findIndex((x) => x.h === h) : -1;
    this.state = { series: -1, q: '', limit: 24, open: idx, variant: (p && p.openVariant != null) ? Number(p.openVariant) : 3 };
  }
  renderVals() {
    const s = this.state, N = D.items.length;
    const pos = (si, p) => { const a = D.atlas[si]; return `${a[0] > 1 ? (p[0] / (a[0] - 1)) * 100 : 0}% ${a[1] > 1 ? (p[1] / (a[1] - 1)) * 100 : 0}%`; };
    const size = (si) => `${D.atlas[si][0] * 100}% ${D.atlas[si][1] * 100}%`;
    const q = (s.q || '').trim().toLowerCase();
    const matches = D.items.map((x, i) => i).filter((i) => { const x = D.items[i]; return (s.series < 0 || x.s === s.series) && (!q || x.t.toLowerCase().includes(q) || (x.a || '').toLowerCase().includes(q) || x.v.some((v) => v[0].toLowerCase().includes(q))); });
    const open = (i) => () => this.setState({ open: i, variant: 0 });
    const card = (i) => { const x = D.items[i], nv = x.v.length;
      const by = x.a ? ` · ${x.a.toUpperCase()}` : '';
      return { t: x.t, cls: 'atl' + x.s, bs: size(x.s), bp: pos(x.s, x.p), meta: D.series[x.s][0].toUpperCase() + (nv ? ` · ${nv} COLORWAYS` : by), sw: x.v.slice(0, 6).map((v) => ({ bp: pos(x.s, v[1]) })), open: open(i) }; };
    const chips = [{ label: 'All', count: N, i: -1 }].concat(D.series.map((r, i) => ({ label: r[0], count: D.items.filter((x) => x.s === i).length, i })))
      .map((c) => ({ label: c.label, count: c.count, sel: s.series === c.i ? 'true' : 'false', bg: s.series === c.i ? '#0b1118' : 'transparent', fg: s.series === c.i ? '#f3f4f2' : '#0b1118', pick: () => this.setState({ series: c.i, limit: 24 }) }));
    const shownIdx = matches.slice(0, s.limit);
    const vals = { total: N, chips, q: s.q, setQ: (e) => this.setState({ q: e && e.target ? e.target.value : '', limit: 24 }),
      seriesName: s.series < 0 ? 'Every graphic' : D.series[s.series][0],
      seriesBlurb: s.series < 0 ? 'House graphics, guest artists, James Niehues trail maps, real wood veneers, and graphics made for other skiers.' : D.series[s.series][2],
      appliesLine: s.series < 0 ? 'AVAILABLE ON CUSTOM AND FACTORY SKIS, EXCEPT WHERE MARKED' : ('AVAILABLE ON ' + D.series[s.series][1].toUpperCase()),
      shown: shownIdx.map(card), empty: matches.length === 0, shownCount: shownIdx.length, matchCount: matches.length, hasMore: matches.length > s.limit,
      more: () => this.setState({ limit: this.state.limit + 24 }), isGrid: s.open < 0, isDetail: s.open >= 0 };
    if (s.open >= 0) {
      const x = D.items[s.open], ser = D.series[x.s];
      const list = D.items.map((y, i) => i).filter((i) => D.items[i].s === x.s);
      const k = list.indexOf(s.open), pi = list[(k - 1 + list.length) % list.length], ni = list[(k + 1) % list.length];
      const v = x.v.length ? x.v[Math.min(s.variant, x.v.length - 1)] : null;
      Object.assign(vals, {
        d: { t: x.t, d: x.d, cls: 'atl' + x.s, bs: size(x.s), seriesName: ser[0] },
        dBp: pos(x.s, v ? v[1] : x.p), dAlt: `${x.t}${v ? ', ' + v[0] : ''} topsheet on a pair of Wagner skis`,
        dSeriesUpper: ser[0].toUpperCase(), dTitleUpper: x.t.toUpperCase(), dByLine: x.a ? ` · ${x.s === 0 ? 'DESIGNED BY' : 'BY'} ${x.a.toUpperCase()}` : '',
        dCounter: `${String(k + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`,
        prevName: D.items[pi].t, nextName: D.items[ni].t, prev: open(pi), next: open(ni),
        hasVariants: x.v.length > 0, variantCount: `${x.v.length} COLORWAYS`, vName: v ? v[0] : '',
        vars: x.v.map((w, j) => ({ name: w[0], bp: pos(x.s, w[1]), pressed: j === s.variant ? 'true' : 'false', border: j === s.variant ? '2px solid #1a3a5c' : '1px solid #d5d9db', pick: () => this.setState({ variant: j }) })),
        dApplies: ser[1], factoryOk: ser[1].indexOf('Factory') >= 0, isInspo: x.s === 4, notInspo: x.s !== 4,
        related: list.filter((i) => i !== s.open).slice(Math.max(0, k - 1), Math.max(0, k - 1) + 4).map(card),
        backAll: () => this.setState({ open: -1, series: -1 }), backSeries: () => this.setState({ open: -1, series: x.s })
      });
    } else {
      Object.assign(vals, { d: { t: '', d: '', cls: '', bs: '', seriesName: '' }, dBp: '', vars: [], related: [], hasVariants: false, isInspo: false, notInspo: true, factoryOk: true });
    }
    return vals;
  }
```

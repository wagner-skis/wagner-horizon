# Factory ski builder  (board: FactoryBuilder.dc.html)

- Image: Wagner Custom, home
- Link: Factory Skis -> FactorySkis.dc.html
- Text: /
- Text: Build your {{ m.name }}

### Panel: nav "Build steps" class=fb-steps

- Button: {{ st.num }} {{ st.t }}
- Button: {{ saveLabel }}
- Link: Talk to a Ski Designer -> SkiDesigners.dc.html

## Section 1 (Your skis)

- Text: Wagner Factory · {{ m.cat }}
- H1: {{ m.name }}
- Text: {{ m.line }}
- Button: {{ v.t }}
- Text: {{ g.caption }}
- Text: Top view to scale · widths drawn 2.2× · dashed outlines show the other lengths
- Text: {{ m.shape }}
- Text: Side view · heights drawn 8× · shape is illustrative until Wagner supplies rocker data [CONFIRM]
- Text: {{ ly.t }}
- Text: {{ ly.tag }}
- Text: Layer stack, tip to base · gold marks what your choices change
- Text: {{ r.k }}
- Text: {{ r.v }}
- Text: {{ r.u }}

### Panel: aside "Build steps" class=fb-panel

- Button: {{ rw.num }}
- Button: {{ rw.t }}
- Button: {{ rw.sum }}
- Button: {{ o.name }}
- Button: {{ o.cat }}
- Button: {{ o.line }}
- Button: {{ o.waist }}
- Text: Not sure which?
- Link: Compare the five models -> FactorySkis.dc.html
- Button: {{ o.len }}
- Button: cm
- Button: {{ o.dims }} · R {{ o.rad }} m
- Text: Shorter turns quicker. Longer gives more stability at speed and more float. A ski designer checks every Factory order before we press [CONFIRM].
- Button: {{ o.t }}
- Button: {{ o.price }}
- Button: {{ o.t }}
- Text: {{ g.t }} colorways
- Button: {{ o.t }}
- Text: {{ gCount }} ·
- Link: Open the full gallery -> GraphicsGallery.dc.html
- Button: {{ o.t }}
- Button: Included
- Button: {{ o.d }}
- Text: Faster and tougher. Two upgrades we fit in the factory, sold together.
- Item: World Cup Base.
- Item: P-tex 4000 Electra, a high-carbon base that glides better in every condition.
- Item: Aramid Impact Resistance.
- Item: Aramid reinforcement in the sidewalls, edges and base.
- Button: {{ o.t }}
- Button: {{ o.p }}
- Text: Optional. Add bindings and we mount them in Telluride, so your skis arrive ready to ski [CONFIRM mounting is included].
- Text: {{ bg.t }}
- Button: {{ o.t }}
- Button: {{ o.p }}
- Form field: value={{ bsl }} placeholder=Printed on your boot heel, e.g. 305
- Label: Boot sole length (mm)
- Text: Not sure? Leave it blank and your ski designer will ask before mounting.
- Text: {{ ln.k }}
- Text: {{ ln.v }}
- Text: {{ ln.p }}
- Form field: type=date value={{ trip }}
- Label: Skiing soon? Your trip date (optional)
- Text: We plan the press schedule around trip dates where we can [CONFIRM].
- Text: Want it built around you instead?
- Text: Custom skis are designed from your Skier DNA by a ski designer, with your own shape, flex and layup.
- Link: Start your Skier DNA -> SkierDNA.dc.html
- Text: Added to your cart. Your build is saved to your
- Link: Ski File -> SkiFileBuild.dc.html
- Text: , and your ski designer will confirm the details by email.
- Text: Your build
- Text: {{ total }}
- Text: Handbuilt in Telluride
- Text: Ships in [CONFIRM] business days
- Button: {{ primaryLabel }}

## Data used by this board (verbatim)

```js
constructor(p) {
    super(p);
    const m = Math.max(0, Math.min(4, Number(p && p.startModel) || 1));
    const gi = G.items.findIndex((x) => x.h === 'genus');
    this.state = { step: 0, view: 'top', m, li: Math.floor(MODELS[m].L.length / 2), ser: 0, g: gi < 0 ? 0 : gi, cw: 0, flex: 1, flow: false, bind: null, bsl: '', trip: '', added: false, saved: false };
  }
  renderVals() {
    const s = this.state, m = MODELS[s.m], sp = m.L[Math.min(s.li, m.L.length - 1)];
    const set = (o) => () => this.setState(o);
    const pos = (ai, p) => { const a = G.atlas[ai]; return `${a[0] > 1 ? (p[0] / (a[0] - 1)) * 100 : 0}% ${a[1] > 1 ? (p[1] / (a[1] - 1)) * 100 : 0}%`; };
    const size = (ai) => `${G.atlas[ai][0] * 100}% ${G.atlas[ai][1] * 100}%`;
    const gi = G.items[s.g], gSer = SERIES_ATLAS.indexOf(gi.s), cw = gi.v.length ? gi.v[Math.min(s.cw, gi.v.length - 1)] : null;
    const gPrice = SERIES[gSer][1];
    let bindName = null, bindPrice = 0;
    if (s.bind) { const b = BIND[s.bind[0]][1][s.bind[1]]; bindName = b[0]; bindPrice = b[1]; }
    const total = BASE + gPrice + (s.flow ? FLOW : 0) + bindPrice;
    const dark = s.view !== 'top';
    const sel = (on) => (on ? '2px solid #0b1118' : '1px solid #d5d9db');
    const flexName = FLEX[s.flex][0].replace(/ \(.*\)/, '');
    const sums = [m.name, sp[0] + ' cm', (cw ? `${gi.t}, ${cw[0]}` : gi.t) + ' · +' + money(gPrice), flexName, s.flow ? 'Added · +' + money(FLOW) : 'Not added', bindName ? `${bindName} · +${money(bindPrice)}` : 'None', money(total)];
    const autoView = (step) => (step === 0 || step === 1 ? 'plan' : step === 3 ? 'profile' : step === 4 ? 'build' : 'top');
    const goStep = (i) => () => this.setState({ step: i, view: autoView(i) });

    // planform
    const W = 1000, H = 340, sx = 4.6, k = 1.0;
    const P = planPath(m, sp, W, 300, sx, k);
    const ghost = m.L.filter((x) => x[0] !== sp[0]).map((x) => planPath(m, x, W, 300, sx, k).d).join(' ');
    const pl = { d: P.d, ghost, x0: r1(P.x0), x1: r1(P.x0 + P.Lp), tipX: P.tipX, waistX: P.waistX, tailX: P.tailX,
      tipY1: r1(150 - P.tipH - 18), tipY2: r1(150 + P.tipH + 18), waistY1: r1(150 - P.waistH - 46), waistY2: r1(150 + P.waistH + 46), tailY1: r1(150 - P.tailH - 18), tailY2: r1(150 + P.tailH + 18), labY: r1(150 - 92) };
    const PR = profilePath(m, sp, 1000, 150, 4.6);
    const pr = { d: PR.d, tipC: PR.tipC, tailC: PR.tailC, mid: m.rk[2] >= 5 ? 'CAMBER UNDERFOOT' : 'CAMBER UNDERFOOT, ROCKER AT BOTH ENDS' };

    // layers
    const gold = '#c9a227';
    const L = [
      ['Topsheet: ' + gi.t, 'GRAPHIC', '14px', '#2a3138', gold],
      ['Fiberglass', 'STANDARD', '8px', '#3b434b', 'rgba(236,238,234,0.58)'],
      [m.struct, 'BY MODEL', '10px', m.struct === 'Titanal' ? '#9aa3aa' : '#1c1f22', 'rgba(236,238,234,0.58)'],
      [m.core + ' wood core, ' + flexName.toLowerCase(), 'FLEX', '30px', '#8a6a44', gold],
      ['Fiberglass', 'STANDARD', '8px', '#3b434b', 'rgba(236,238,234,0.58)'],
      [s.flow ? 'Aramid impact layer' : 'Aramid impact layer (with FLOW)', s.flow ? 'FLOW' : 'OFF', '6px', s.flow ? '#d8b84a' : 'transparent', s.flow ? gold : 'rgba(236,238,234,0.38)'],
      ['Oversized hardened-steel edges, P-tex sidewalls', 'STANDARD', '6px', '#b8bfc4', 'rgba(236,238,234,0.58)'],
      [s.flow ? 'World Cup base: P-tex 4000 Electra' : 'Extra-thick base', s.flow ? 'FLOW' : 'STANDARD', '10px', s.flow ? '#14171a' : '#30363b', s.flow ? gold : 'rgba(236,238,234,0.58)']
    ].map((x) => ({ t: x[0], tag: x[1], h: x[2], bg: x[3], bd: x[3] === 'transparent' ? 'rgba(236,238,234,0.38)' : 'rgba(236,238,234,0.12)', tagc: x[4] }));

    const serItems = G.items.map((x, i) => i).filter((i) => G.items[i].s === SERIES_ATLAS[s.ser]);
    const rows = STEPS.map((t, i) => ({ num: String(i + 1).padStart(2, '0'), t, sum: s.step === i ? '' : sums[i], open: s.step === i ? 'true' : 'false', go: goStep(i),
      fs: s.step === i ? '30px' : '17px', ff: s.step === i ? "'Instrument Serif', Georgia, serif" : 'inherit',
      isModel: s.step === i && i === 0, isLength: s.step === i && i === 1, isGraphic: s.step === i && i === 2, isFlex: s.step === i && i === 3, isFlow: s.step === i && i === 4, isBind: s.step === i && i === 5, isReview: s.step === i && i === 6 }));

    return {
      m, sp: { tip: sp[1], waist: sp[2], tail: sp[3], len: sp[0], rad: sp[4].toFixed(1) }, pl, pr, layers: L,
      steps: STEPS.map((t, i) => ({ t, num: String(i + 1).padStart(2, '0'), go: goStep(i), cur: s.step === i ? 'step' : 'false', col: s.step === i ? '#0b1118' : i < s.step ? '#0b1118' : '#858e96', line: s.step === i ? '#0b1118' : 'transparent' })),
      views: [['top', 'Topsheet'], ['plan', 'Planform'], ['profile', 'Profile'], ['build', 'Construction']].map((v) => ({ t: v[1], sel: s.view === v[0] ? 'true' : 'false', go: set({ view: v[0] }), bg: s.view === v[0] ? (dark ? '#eceeea' : '#0b1118') : 'transparent', fg: s.view === v[0] ? (dark ? '#0b1118' : '#f3f4f2') : (dark ? '#eceeea' : '#0b1118') })),
      vTop: s.view === 'top', vPlan: s.view === 'plan', vProfile: s.view === 'profile', vBuild: s.view === 'build',
      stageBg: dark ? '#0b1118' : '#f3f4f2', stageFg: dark ? '#eceeea' : '#0b1118', tabBorder: dark ? 'rgba(236,238,234,0.3)' : '#0b1118',
      g: { t: gi.t, cls: 'atl' + gi.s, bs: size(gi.s), bp: pos(gi.s, cw ? cw[1] : gi.p), caption: `${SERIES[gSer][0]} · ${gi.t}${cw ? ' · ' + cw[0] : ''}${gi.a ? ' · ' + gi.a : ''}` },
      topAlt: `${m.name} in the ${gi.t}${cw ? ' ' + cw[0] : ''} graphic`, planAlt: `Top view of the ${m.name} at ${sp[0]} cm: tip ${sp[1]}, waist ${sp[2]}, tail ${sp[3]} millimeters`, profAlt: `Side profile of the ${m.name}: ${m.shape}`,
      readouts: [['Length', sp[0], 'cm'], ['Tip · Waist · Tail', `${sp[1]}·${sp[2]}·${sp[3]}`, 'mm'], ['Radius', sp[4].toFixed(1), 'm'], ['Core', m.core.split(' ')[0], ''], ['Structure', m.struct === 'Titanal' ? 'Titanal' : 'Carbon', ''], ['Flex', flexName.replace(' flex', ''), '']]
        .map((r, i) => ({ k: r[0], v: r[1], u: r[2], bd: i < 5 ? (dark ? 'rgba(236,238,234,0.18)' : '#d5d9db') : 'transparent' })),
      rows,
      modelOpts: MODELS.map((x, i) => ({ name: x.name, cat: x.cat, line: x.line, waist: x.L[0][2] + ' MM WAIST', sel: i === s.m ? 'true' : 'false', bd: sel(i === s.m), fill: i === s.m ? '#0b1118' : '#ffffff',
        d: planPath(x, x.L[x.L.length - 1], 380, 44, 2.0, 0.28).d, pick: set({ m: i, li: Math.floor(x.L.length / 2), view: 'plan' }) })),
      lenOpts: m.L.map((x, i) => ({ len: x[0], dims: `${x[1]}·${x[2]}·${x[3]}`, rad: x[4].toFixed(1), sel: i === s.li ? 'true' : 'false', bd: sel(i === s.li), pick: set({ li: i, view: 'plan' }) })),
      serOpts: SERIES.map((x, i) => ({ t: x[0], price: '+' + money(x[1]), sel: i === s.ser ? 'true' : 'false', bg: i === s.ser ? '#0b1118' : 'transparent', fg: i === s.ser ? '#f3f4f2' : '#0b1118', pick: set({ ser: i }) })),
      gOpts: serItems.map((i) => { const x = G.items[i]; return { t: x.t, cls: 'atl' + x.s, bs: size(x.s), bp: pos(x.s, x.p), sel: i === s.g ? 'true' : 'false', bd: sel(i === s.g), pick: set({ g: i, cw: 0, view: 'top' }) }; }),
      gCount: `${serItems.length} graphics in ${SERIES[s.ser][0]}`,
      hasCw: gi.v.length > 0, cwOpts: gi.v.map((v, j) => ({ t: v[0], sel: j === s.cw ? 'true' : 'false', bd: sel(j === s.cw), pick: set({ cw: j, view: 'top' }) })),
      flexOpts: FLEX.map((f, i) => ({ t: f[0], d: f[1], sel: i === s.flex ? 'true' : 'false', bd: sel(i === s.flex), pick: set({ flex: i }), bars: Array.from({ length: 10 }, (_, j) => ({ c: j < f[2] ? '#0b1118' : '#d5d9db' })) })),
      flowOpts: [['No, thank you', false, 'Included'], ['Yes, add the FLOW Bundle', true, '+' + money(FLOW)]].map((o) => ({ t: o[0], p: o[2], sel: s.flow === o[1] ? 'true' : 'false', bd: sel(s.flow === o[1]), pick: set({ flow: o[1], view: 'build' }) })),
      bindGroups: [{ t: 'No bindings', opts: [{ t: 'Skis only, flat', p: 'Included', sel: !s.bind ? 'true' : 'false', bd: sel(!s.bind), pick: set({ bind: null }) }] }].concat(BIND.map((g, gI) => ({ t: g[0], opts: g[1].map((b, bI) => { const on = !!s.bind && s.bind[0] === gI && s.bind[1] === bI; return { t: b[0], p: money(b[1]), sel: on ? 'true' : 'false', bd: sel(on), pick: set({ bind: [gI, bI] }) }; }) }))),
      hasBind: !!s.bind, bsl: s.bsl, setBsl: (e) => this.setState({ bsl: e && e.target ? e.target.value : '' }),
      trip: s.trip, setTrip: (e) => this.setState({ trip: e && e.target ? e.target.value : '' }),
      lines: [[m.name + ' · ' + m.cat, sp[0] + ' cm', money(BASE)], ['Graphic', cw ? `${gi.t}, ${cw[0]}` : gi.t, '+' + money(gPrice)], ['Flex', flexName, 'Included'], ['FLOW Bundle', s.flow ? 'Added' : 'Not added', s.flow ? '+' + money(FLOW) : ''], ['Bindings', bindName ? bindName + (s.bsl ? ` · BSL ${s.bsl} mm` : '') : 'None', bindName ? '+' + money(bindPrice) : '']].map((x) => ({ k: x[0], v: x[1], p: x[2] })),
      total: money(total), added: s.added,
      primaryLabel: s.step < 6 ? `Continue to ${STEPS[s.step + 1]}` : s.added ? 'Go to checkout' : `Add to cart · ${money(total)}`,
      primary: () => { if (this.state.step < 6) { const n = this.state.step + 1; this.setState({ step: n, view: autoView(n) }); } else this.setState({ added: true }); },
      save: set({ saved: true }), saveLabel: s.saved ? 'Saved to your Ski File' : 'Save build'
    };
  }
```

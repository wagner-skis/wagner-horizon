# Factory Skis  (board: FactorySkis.dc.html)

- Component: SiteNav active=factory theme=dark

## Section 1

- Text: Factory Skis · 5 models · Handbuilt in Telluride
- H1: Wagner,
- H1: without the wait.
- Text: Five proven Summit shapes, pressed by the same hands and from the same materials as our custom skis. Choose the model, length, flex and graphic. We build them and ship in days, not weeks [CONFIRM].
- Link: Build your Factory skis -> FactoryBuilder.dc.html
- Link: Compare the five -> #compare
- Text: From $1,550 · Graphic from +$100 · Bindings optional
- Text: Longest length of each model, top view to scale · orange marks the waist

## Section 2

- Text: 01 · The lineup
- H2: Pick your shape.
- Button: {{ t.n }}
- Button: {{ t.cat }}
- Text: {{ sel.cat }}
- H3: {{ sel.name }}
- Text: {{ sel.line }}
- Text: {{ sel.story }}
- Link: Build the {{ sel.name }} -> FactoryBuilder.dc.html
- Link: Ask a ski designer -> SkiDesigners.dc.html
- Text: {{ r.k }}
- Text: {{ r.v }}

## Section 3

- Text: 02 · Where each one lives
- H2: Start with where you ski.
- Text: Firm or soft. Lift or skin track. Tap a model to see its shape above. If you sit between two, a ski designer can tell you which in five minutes.
- Link: Book a 15-minute call -> SkiDesigners.dc.html
- Text: Firm snow
- Text: Soft snow
- Text: Touring
- Text: Lift-served
- Button: {{ d.n }}
- Button: {{ d.cat }}

## Section 4 (compare)

- Text: 03 · Side by side
- H2: Compare the five.
- Text: {{ c.n }}
- Text: {{ c.cat }}
- Text: {{ r.k }}
- Text: {{ c.t }}
- Link: Build {{ c.n }} -> FactoryBuilder.dc.html

## Section 5

- Image: A Wagner builder holding a finished pair in the Telluride factory
- Text: 04 · Factory or Custom
- H2: Same hands. Same materials.
- H2: Different starting point.
- Text: What other brands call custom, we call Factory. Every Factory ski is pressed in the same Telluride shop, from the same cores, Titanal and carbon as our custom skis.
- Text: Factory
- Item: One of five proven shapes
- Item: You choose length, flex, graphic
- Item: Ships in days [CONFIRM]
- Item: From $1,550
- Link: Build Factory skis -> FactoryBuilder.dc.html
- Text: Custom
- Item: Shape designed for you from your Skier DNA
- Item: A ski designer works with you start to finish
- Item: Your own graphic or wood veneer
- Item: Lead time and price [CONFIRM]
- Link: Start your Skier DNA -> SkierDNA.dc.html

## Section 6

- Text: 05 · In every pair
- H2: Built the custom way, as standard.
- Text: Bases
- Text: Extra-thick, so they take many more grinds before they are done.
- Text: Edges
- Text: Oversized hardened steel that survives rocks and tunes.
- Text: Fiberglass
- Text: Layers above and below the core for a damp, even flex.
- Text: Sidewalls
- Text: P-tex sidewalls along the full length.
- Text: Upgrade · +$350
- H3: The FLOW Bundle
- Text: World Cup Base (P-tex 4000 Electra, high-carbon) for glide in every condition, plus Aramid Impact Resistance in the sidewalls, edges and base. Faster and tougher.
- Text: Your topsheet · 97 graphics
- H3: Choose your graphic
- Text: House Graphics +$100. James Niehues Collection and Artist Series +$300. Wood veneers and one-off graphics are for Custom skis.
- Link: Browse the graphics -> GraphicsGallery.dc.html

## Section 7

- H2: Five shapes. One factory.
- H2: Your graphic.
- Link: Build the Summit {{ c.n }} -> FactoryBuilder.dc.html
- Text: Giving skis? Factory skis make a gift they will ski for years ·
- Link: Gift Factory skis -> #
- Component: SiteFooter 

## Data used by this board (verbatim)

```js
constructor(p) { super(p); this.state = { m: 1 }; }
  renderVals() {
    const s = this.state, m = MODELS[s.m], mid = m.L[Math.floor(m.L.length / 2)];
    const pick = (i) => () => this.setState({ m: i });
    const hero = MODELS.map((x, i) => {
      const sp = x.L[x.L.length - 1], cx = 92 + i * 144, cy = 440, P = planPath(x, sp, 0, 0, 4.4, 0.85);
      const wy = r1(cy - (x.waistU - 0.5) * P.Lp);
      return { tf: `translate(${cx} ${cy}) rotate(-90)`, d: P.d, fill: i === s.m ? 'rgba(236,238,234,0.16)' : 'rgba(236,238,234,0.04)', cx, label: `${x.n} · ${sp[0]}`,
        tickX: r1(cx - P.waistH - 10), tickY: wy, tickW: r1(P.waistH * 2 + 20) };
    });
    const show = planPath(m, mid, 1200, 220, 5.4, 0.9);
    const ghost = m.L.filter((x) => x !== mid).map((x) => planPath(m, x, 1200, 220, 5.4, 0.9).d).join(' ');
    const rad = m.L.map((x) => x[4]);
    return {
      h0: hero[0], h1: hero[1], h2: hero[2], h3: hero[3], h4: hero[4],
      tabs: MODELS.map((x, i) => ({ n: x.n, cat: x.cat, sel: i === s.m ? 'true' : 'false', bg: i === s.m ? '#0b1118' : 'transparent', fg: i === s.m ? '#eceeea' : '#0b1118', pick: pick(i) })),
      show: { d: show.d, ghost, waistX: show.waistX, tipX: show.tipX, tailX: show.tailX },
      sel: { name: m.name, cat: m.cat, line: m.line, story: STORY[s.m], tip: mid[1], waist: mid[2], tail: mid[3],
        alt: `Top view of the ${m.name} at ${mid[0]} cm, with its other lengths outlined`,
        specs: [['Lengths', m.L.map((x) => x[0]).join(' · ') + ' cm'], ['Tip · Waist · Tail', `${mid[1]} · ${mid[2]} · ${mid[3]} mm at ${mid[0]} cm`], ['Turn radius', `${Math.min(...rad).toFixed(1)} to ${Math.max(...rad).toFixed(1)} m`], ['Core', m.core], ['Structure', m.struct], ['Shape', m.shape], ['Price', 'From $1,550']].map((r) => ({ k: r[0], v: r[1] })) },
      dots: MODELS.map((x, i) => ({ n: x.n, cat: x.cat, label: `${x.name}, ${x.cat}`, x: (8 + x.tx * 84) + '%', y: (92 - x.ty * 84) + '%', sel: i === s.m ? 'true' : 'false', bg: i === s.m ? '#0b1118' : '#ffffff', fg: i === s.m ? '#eceeea' : '#0b1118', pick: pick(i) })),
      cols: MODELS.map((x) => ({ n: x.n, cat: x.cat })),
      cmpRows: [
        ['Best for', (x) => x.best], ['Waist', (x) => x.L[0][2] + ' mm'], ['Lengths', (x) => x.L.map((y) => y[0]).join(', ') + ' cm'],
        ['Turn radius', (x) => `${x.L[0][4].toFixed(1)} to ${x.L[x.L.length - 1][4].toFixed(1)} m`], ['Core', (x) => x.core], ['Structure', (x) => x.struct], ['Shape', (x) => x.shape], ['Price', () => 'From $1,550']
      ].map((r) => ({ k: r[0], v: MODELS.map((x) => ({ t: r[1](x) })) }))
    };
  }
```

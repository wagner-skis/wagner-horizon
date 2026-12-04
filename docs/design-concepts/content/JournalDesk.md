# Journal desk  (board: JournalDesk.dc.html)

- Component: SiteNav active=journal theme=light

### Panel: nav "Journal desks" class=wa-wrap

- Link: Journal -> JournalHome.dc.html
- Button: {{ t.n }}

## Section 1

- Text: Desk {{ dk.num }} of 6 · {{ dk.count }} stories
- H1: {{ dk.n }}
- Text: {{ dk.intro }}
- Button: {{ f.t }}
- Button: {{ f.c }}

## Section 2

- Image: (no alt)
- Text: Latest · {{ lead.meta }}
- H2: {{ lead.t }}
- Text: {{ lead.x }}
- Link: {{ lead.cta }} -> JournalArticle.dc.html

## Section 3

- Text: {{ series.kicker }}
- H2: {{ series.t }}
- Link: {{ series.cta }} -> {{ series.href }}
- Image: (no alt)
- Text: {{ c.k }}
- Text: {{ c.t }}

## Section 4

- H2: Every story
- Text: {{ matched }} in {{ dk.n }}{{ subLabel }}
- Image: (no alt)
- Text: {{ a.meta }}
- Text: {{ a.t }}
- Text: {{ a.x }}
- Text: Showing {{ shown }} of {{ matched }}
- Button: More from {{ dk.n }}

## Section 5

- Text: {{ bridge.k }}
- Text: {{ bridge.t }}
- Link: {{ bridge.cta }} -> {{ bridge.href }}

## Section 6

- Text: The Dispatch · Once a month from Telluride
- H2: The best of the Journal,
- H2: in your inbox.
- Text: New stories, new episodes, new topsheets, and what came off the press this month. No sales blasts.
- Form field: type=email placeholder=you@example.com
- Label: Email address
- Button: Get the Dispatch
- Text: You’re on the list. The next Dispatch leaves Telluride on the first of the month.
- Component: SiteFooter 

## Data used by this board (verbatim)

```js
constructor(p) { super(p); this.state = { dk: Math.max(0, Math.min(5, Number(p && p.desk) || 0)), sub: -1, limit: 9 }; }
  renderVals() {
    const s = this.state, A = J.arts, D = J.desks, d = D[s.dk], set = (o) => () => this.setState(o);
    const inDesk = A.filter((a) => a.dk === s.dk);
    const subs = d[2];
    const L = inDesk.filter((a) => s.sub < 0 || a.sub.includes(subs[s.sub]));
    const lead = L[0] || inDesk[0];
    const meta = (a) => (a.pod ? a.pod + ' · Listen' : a.m + ' min read') + (a.d ? ' · ' + a.d : '');
    let series = null;
    if (s.dk === 0) series = { kicker: 'A course in six parts', t: 'The Ski Buyer’s Guide', href: 'SkierDNA.dc.html', cta: 'Or start your Skier DNA', items: A.filter((a) => a.h.startsWith('ski-buyers-guide-part')).map((a) => { const m = a.t.match(/Part (\d+):\s*(.*)/i); return { k: 'Part ' + m[1] + ' · ' + a.m + ' min', t: m[2].replace(/^Ski /, ''), img: a.img }; }) };
    if (s.dk === 1) series = { kicker: 'The Artist Series', t: 'Meet the artists', href: 'GraphicsGallery.dc.html', cta: 'See their topsheets', items: A.filter((a) => a.h.startsWith('artist-series')).slice(0, 6).map((a) => { const m = a.t.match(/Artist Series (\d{4}):\s*(.*)/); return { k: m[1], t: m[2], img: a.img }; }) };
    if (s.dk === 5) series = { kicker: 'Season 8', t: 'Start anywhere', href: '#', cta: 'Follow the podcast', items: A.filter((a) => a.pod.startsWith('S8')).slice(0, 6).map((a) => ({ k: a.pod, t: a.t, img: a.img })) };
    const rest = L.filter((a) => a !== lead);
    const b = BRIDGE[s.dk];
    return {
      tabs: D.map((x, i) => ({ n: x[0], cur: i === s.dk ? 'page' : 'false', bd: i === s.dk ? '#0b1118' : '#d5d9db', bg: i === s.dk ? '#0b1118' : 'transparent', fg: i === s.dk ? '#f3f4f2' : '#0b1118', pick: set({ dk: i, sub: -1, limit: 9 }) })),
      dk: { n: d[0], intro: d[1], num: s.dk + 1, count: inDesk.length },
      subs: subs.length > 1 ? [{ t: 'All', c: inDesk.length, i: -1 }].concat(subs.map((t, i) => ({ t, c: inDesk.filter((a) => a.sub.includes(t)).length, i }))).map((f) => ({ t: f.t, c: f.c, sel: s.sub === f.i ? 'true' : 'false', bg: s.sub === f.i ? '#0b1118' : 'transparent', fg: s.sub === f.i ? '#f3f4f2' : '#0b1118', pick: set({ sub: f.i, limit: 9 }) })) : [],
      lead: { t: lead.t, x: lead.x, img: lead.img, meta: meta(lead), cta: lead.pod ? 'Listen to the episode' : 'Read the story' },
      hasSeries: !!series, series: series || { kicker: '', t: '', href: '#', cta: '', items: [] },
      grid: rest.slice(0, s.limit).map((a) => ({ t: a.t, x: a.x, img: a.img, meta: meta(a) })),
      matched: L.length, shown: Math.min(L.length, s.limit + 1), more: rest.length > s.limit, loadMore: set({ limit: s.limit + 9 }),
      subLabel: s.sub >= 0 ? ' · ' + subs[s.sub] : '',
      bridge: { k: b[0], t: b[1], href: b[2], cta: b[3] },
      subscribe: set({ subbed: true }), subbed: !!s.subbed, notSubbed: !s.subbed
    };
  }
```

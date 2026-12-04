# Journal  (board: JournalHome.dc.html)

- Component: SiteNav active=journal theme=light

## Section 1

- Text: Winter 2026/27 · Telluride, Colorado
- Text: {{ total }} stories · {{ epCount }} episodes
- H1: Journal
- Text: Notes from the bench, the skin track and the chairlift.

### Panel: nav "Journal desks" class=wa-scrollx

- Link: {{ d.n }} -> JournalDesk.dc.html
- Link: {{ d.c }} -> JournalDesk.dc.html

## Section 2

- Image: {{ cover.alt }}
- Text: Cover story · {{ cover.desk }} · {{ cover.m }} min read
- H2: {{ cover.t }}
- Text: {{ cover.x }}
- Text: In this issue
- Link: {{ a.n }} -> JournalArticle.dc.html
- Link: {{ a.desk }} · {{ a.m }} min -> JournalArticle.dc.html
- Link: {{ a.t }} -> JournalArticle.dc.html
- Image: (no alt)
- Link: The full archive -> #archive

## Section 3

- Text: From the Workshop · A course in six parts · {{ courseMin }} min
- H2: The Ski Buyer’s Guide.
- H2: Everything a ski designer knows, in six reads.
- Text: Or skip to the answer.
- Text: Skier DNA turns how you ski into a starting spec in about four minutes. A ski designer takes it from there.
- Link: Start your Skier DNA -> SkierDNA.dc.html
- Image: (no alt)
- Text: {{ c.n }}
- Text: {{ c.t }}
- Text: {{ c.m }} min read

## Section 4

- Text: From Topsheets · The Artist Series
- H2: The people behind the topsheets.
- Link: See every Artist Series graphic -> GraphicsGallery.dc.html
- Image: {{ a.alt }}
- Text: Artist Series {{ a.year }} · {{ a.m }} min
- Text: {{ a.name }}

## Section 5

- Image: {{ ep.alt }}
- Text: Now playing · {{ ep.pod }}
- Text: {{ ep.t }}
- Button: {{ playIcon }}
- Text: {{ ep.time }}
- Text: The podcast · Season 8
- H2: Next Level Skiing
- Text: Coaches, guides and pros on how to ski better, train smarter and keep loving it. Audio plays from the podcast host [CONFIRM].
- Button: {{ e.pod }}
- Button: {{ e.t }}
- Button: {{ e.mark }}
- Link: All episodes -> JournalDesk.dc.html

## Section 6

- H2: Out there.
- Text: {{ c.n }}
- Link: All {{ c.c }} -> JournalDesk.dc.html
- Image: (no alt)
- Text: {{ c.lead.t }}
- Text: {{ c.lead.x }}
- Link: {{ a.t }} -> JournalArticle.dc.html
- Link: {{ a.m }} min -> JournalArticle.dc.html

## Section 7 (archive)

- H2: The archive.
- Form field: type=search value={{ q }} placeholder=Title or topic
- Label: Search
- Button: {{ f.t }}
- Link: {{ a.d }} -> JournalArticle.dc.html
- Link: {{ a.desk }} -> JournalArticle.dc.html
- Link: {{ a.t }} -> JournalArticle.dc.html
- Link: {{ a.len }} -> JournalArticle.dc.html
- Text: Nothing matches. Try another desk, or ask a ski designer: they have read all of it.
- Text: Showing {{ shown }} of {{ matched }}
- Button: More stories

## Section 8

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
constructor(p) { super(p); this.state = { ep: 0, playing: false, desk: -1, len: 0, q: '', limit: 12, subbed: false }; }
  renderVals() {
    const s = this.state, A = J.arts, D = J.desks, set = (o) => () => this.setState(o);
    const desk = (a) => D[a.dk][0];
    const ci = A.findIndex((a) => a.h === 'artist-series-2026-danielle-adams'), cover = A[ci];
    const toc = A.filter((a, i) => i !== ci).slice(0, 6).map((a, i) => ({ n: String(i + 2).padStart(2, '0'), t: a.t, desk: desk(a), m: a.m, img: a.img }));
    const course = A.filter((a) => a.h.startsWith('ski-buyers-guide-part')).map((a) => { const m = a.t.match(/Part (\d+):\s*(.*)/i); return { n: '0' + m[1], t: m[2].replace(/^Ski /, ''), m: a.m, img: a.img }; });
    const artists = A.filter((a) => a.h.startsWith('artist-series')).slice(0, 8).map((a) => { const m = a.t.match(/Artist Series (\d{4}):\s*(.*)/); return { year: m[1], name: m[2], m: a.m, img: a.img, alt: 'Portrait of ' + m[2] }; });
    const pods = A.filter((a) => a.pod);
    const e = pods[s.ep];
    const cols = [3, 2, 4].map((k) => { const L = A.filter((a) => a.dk === k); return { n: D[k][0], c: L.length, lead: L[0], more: L.slice(1, 3).map((a) => ({ t: a.t, m: a.m })) }; });
    const q = s.q.trim().toLowerCase();
    const match = A.filter((a) => (s.desk < 0 || a.dk === s.desk) && LENS[s.len][1](a) && (!q || (a.t + ' ' + a.x + ' ' + a.sub.join(' ')).toLowerCase().includes(q)));
    return {
      total: A.length, epCount: pods.length, deskNav: D.map((d, i) => ({ n: d[0], c: A.filter((a) => a.dk === i).length })),
      cover: { t: cover.t, x: cover.x, m: cover.m, desk: desk(cover), img: cover.img, alt: 'Danielle Adams with one of her paintings' },
      toc, course, courseMin: course.reduce((n, c) => n + c.m, 0), artists,
      ep: { t: e.t, pod: e.pod, img: e.img, alt: e.t, prog: s.playing ? '34%' : '0%', time: s.playing ? '18:42 / 54:10' : '54:10 [CONFIRM]' },
      togglePlay: set({ playing: !s.playing }), playIcon: s.playing ? 'II' : '▶', playLabel: s.playing ? 'Pause episode' : 'Play episode',
      eps: pods.slice(0, 7).map((p, i) => ({ t: p.t, pod: p.pod, sel: i === s.ep ? 'true' : 'false', op: i === s.ep ? '1' : '0.72', mark: i === s.ep ? (s.playing ? 'Playing' : 'Ready') : 'Play', pick: set({ ep: i, playing: true }) })),
      cols,
      q: s.q, setQ: (ev) => this.setState({ q: ev && ev.target ? ev.target.value : '', limit: 12 }),
      fDesk: [{ t: 'Every desk', i: -1 }].concat(D.map((d, i) => ({ t: d[0], i }))).map((f) => ({ t: f.t, sel: s.desk === f.i ? 'true' : 'false', bg: s.desk === f.i ? '#0b1118' : 'transparent', fg: s.desk === f.i ? '#f3f4f2' : '#0b1118', pick: set({ desk: f.i, limit: 12 }) })),
      fLen: LENS.map((l, i) => ({ t: l[0], sel: s.len === i ? 'true' : 'false', bg: s.len === i ? '#0b1118' : 'transparent', fg: s.len === i ? '#f3f4f2' : '#0b1118', pick: set({ len: i, limit: 12 }) })),
      rows: match.slice(0, s.limit).map((a) => ({ t: (a.pod ? a.pod + ': ' : '') + a.t, d: a.d || 'From the archive', desk: desk(a), len: a.pod ? 'Listen' : a.m + ' min' })),
      shown: Math.min(s.limit, match.length), matched: match.length, more: match.length > s.limit, none: match.length === 0, loadMore: set({ limit: s.limit + 12 }),
      subscribe: set({ subbed: true }), subbed: s.subbed, notSubbed: !s.subbed
    };
  }
```

# Artist Series 2026: Danielle Adams  (board: JournalArticle.dc.html)

- Component: SiteNav active=journal theme=light
- Link: Journal -> JournalHome.dc.html
- Text: ·
- Link: Topsheets -> JournalDesk.dc.html
- Text: ·
- Text: Artist Series 2026: Danielle Adams
- Text: {{ mins }} min read
- Button: {{ saveLabel }}
- Button: {{ shareLabel }}
- Image: Danielle Adams in her studio with her paintings
- Text: Topsheets · Artist Series 2026
- H1: Danielle Adams
- Text: A Squamish painter who finds color and pattern in everything, from glaciers to the grocery store parking lot, is our newest topsheet artist.
- Text: By Kimberly Beekman
- Text: November 5, 2026
- Text: Photos courtesy of Danielle Adams [CONFIRM credit]

### Panel: aside "In this story" class=wa-hide-m

- Text: In this story
- Link: Starting out -> #s1
- Link: Seeing in patterns -> #s2
- Link: Skiing like a kid -> #s3
- Link: The process -> #s4
- Link: Her topsheets -> #s5
- Text: Danielle Adams grew up in North Vancouver, B.C., camping, hiking, skiing and making art, with parents who encouraged all of it and never once pushed her toward a “real job.” Today art is the job. She paints, illustrates and designs full-time from Squamish, and the mountains she hikes, bikes, backpacks and skis turn up in nearly everything she makes.
- Text: What makes her work different is how much she notices. Patterns, color, movement: she finds them on a glacier and in a parking lot, and her paintings carry that feeling of awe straight to whoever is looking. This winter, they are on skis.
- Image: Danielle Adams in an orange beanie, painting blue peaks under a swirling pink sky
- Text: Mountains first, then color. Adams at work.
- H2: Starting out
- Text: She has painted for as long as she can remember. She studied illustration and design and spent her university summers tree planting, earning enough to ski and paint. She graduated straight into the pandemic with no job offers, so she painted more, started selling, and found she could not give up working for herself.
- H2: Seeing in patterns
- Text: Where most people see a tree, she sees the shapes and colors that make it up, and she leans into the small absurdities of nature. People tell her the paintings look like the world seen through a very different lens. She is not sure whether she is revealing how the world is or how she sees it. Either way, the noticing is what keeps her happy.

### Panel: aside "Her topsheets"

- Text: Her topsheets · Artist Series
- Link: {{ g.t }} -> GraphicDetail.dc.html
- Text: Put her work on your skis. Available on Custom and Factory builds, +$300 on Factory.
- Link: Build with her graphic -> FactoryBuilder.dc.html
- Link: See all four in the gallery -> GraphicsGallery.dc.html
- Image: Danielle Adams in a maroon jacket carving a turn down a sunny slope
- Text: Back on snow, years after quitting at 13.
- H2: Skiing like a kid
- Text: She learned on Grouse Mountain, on Vancouver’s North Shore, then quit at 13 after a run of thin winters and outgrown gear she would have had to buy herself. She came back years later through a job at a gear shop and a lot of ski touring. Her friends still tease her about how she skis. She doesn’t mind at all.
- Text: “Beauty is everywhere.”
- Quote: Danielle Adams
- H2: The process
- Text: Nearly all of her work starts with being there. She shoots her own reference photos, which makes a commission a fine excuse for a ski trip. Last winter she toured to a glacier in a provincial park she first visited with her dad two decades earlier. The deep blue sky against all that white sent her home to paint three canvases back to back.
- Image: Danielle Adams outdoors holding a swirling blue and white painting
- Text: Glacier minimalism.
- Image: Danielle Adams in a red bandana beside a campfire with a river behind her
- Text: Reference photos come from trips like this one.
- H2: Her topsheets
- Text: Her favorite has a moon at the tip and tail with a sunset between, drawn from a glacier camp on Mount Garibaldi with the friend who taught her most of what she knows about the mountains. The desert scene makes her laugh, because a desert on a ski is a little ridiculous. What she is looking forward to most is spotting her art out in the wild, on someone’s feet.
- Text: You can find more of her work on her website and on Instagram at @danyeti.art.
- Text: KB
- Text: Kimberly Beekman
- Text: is a former editor-in-chief of Skiing Magazine and a longtime editor at SKI. She lives in Steamboat, Colorado, and writes about skiing from wherever the snow is.
- Link: Topsheets -> JournalDesk.dc.html
- Link: Artist Series -> JournalDesk.dc.html
- Link: Athletes and Creators -> JournalDesk.dc.html
- Text: Concept note: body copy is paraphrased to show the layout. The live template renders the article exactly as published.

## Section 1

- Text: Next in Topsheets
- Text: {{ next.t }}
- Text: {{ next.m }} min read · Keep reading
- Image: (no alt)
- Image: (no alt)
- Text: {{ a.meta }}
- Text: {{ a.t }}

## Section 2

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
constructor(p) { super(p); this.state = { saved: false, shared: false, subbed: false }; }
  renderVals() {
    const s = this.state, A = J.arts, D = J.desks, set = (o) => () => this.setState(o);
    const me = A.find((a) => a.h === 'artist-series-2026-danielle-adams');
    const nx = A.find((a) => a.h === 'artist-series-2026-lexi-dowdall');
    const rel = ['artist-series-2025-peggy-flavin', 'the-art-of-creating-custom-graphics', '2026-fan-favorite-graphics'].map((h) => A.find((a) => a.h === h));
    const [c, r] = DA.atlas, pos = (p) => `${(p[0] / (c - 1)) * 100}% ${(p[1] / (r - 1)) * 100}%`;
    return {
      mins: me.m, save: set({ saved: !s.saved }), saveLabel: s.saved ? 'Saved' : 'Save', share: set({ shared: true }), shareLabel: s.shared ? 'Link copied' : 'Share',
      tiles: DA.items.map((g) => ({ t: g.t, bs: `${c * 100}% ${r * 100}%`, bp: pos(g.p) })),
      next: { t: nx.t.replace('Artist Series 2026: ', ''), m: nx.m, img: nx.img },
      related: rel.map((a) => ({ t: a.t, img: a.img, meta: D[a.dk][0] + ' · ' + a.m + ' min' })),
      subscribe: set({ subbed: true }), subbed: s.subbed, notSubbed: !s.subbed
    };
  }
```

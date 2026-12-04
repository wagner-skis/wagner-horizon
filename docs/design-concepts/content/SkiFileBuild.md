# Ski file app  (board: SkiFileBuild.dc.html)

- Component: SiteNav active=account theme=light
- Text: Your ski file
- Text: Brian Lorence
- Link: Sign out -> #

### Panel: nav "Your ski file"

- Text: Your skis
- Button: {{ p.label }}
- Button: {{ p.note }}
- Button: {{ p.status }}
- Text: Skier DNA results
- Button: {{ d.label }}
- Button: {{ d.note }}
- Link: + Get Fitted again -> SkierDNA.dc.html
- Button: {{ l.label }}
- Button: {{ l.badge }}
- Text: Commission No. 0417 · {{ stageWord }}
- H1: {{ headA }}
- H1: {{ headB }}
- Text: CONCEPT VIEW
- Button: Before payment
- Button: After payment
- Item: {{ t.label }}
- Text: LENGTH
- Text: 185
- Text: CM
- Text: TIP
- Text: 145
- Text: MM
- Text: WAIST
- Text: 112
- Text: MM
- Text: TAIL
- Text: 131
- Text: MM
- Text: RADIUS
- Text: 20.4
- Text: M
- Image: Your design: top view with dimensions
- Image: Your design: rocker and camber profile
- Text: Tapered Off-Piste tip with 15-10 rocker, All-Mountain Tour tail, low camber. Sugar Maple and Aspen core, Carbon Fiber Torsion Box, Silver package. Topsheet: Wiebe.
- Link: Open the full design spec -> SkiFile.dc.html
- Text: Your price
- Text: Custom build
- Text: [PRICE]
- Text: Silver package
- Text: [PRICE]
- Text: Bindings and mounting
- Text: [PRICE]
- Text: Total
- Text: [TOTAL]
- Link: Approve and pay -> #
- Button: Ask Anna for a change
- Text: Nothing goes into the press until you pay. Your build slot is held until [DATE]. Checkout is Shopify's secure checkout.
- Text: What happens next
- Item: {{ s.when }}
- Item: {{ s.title }}
- Item: {{ s.body }}
- Text: Needed from you
- H2: Send us your boots
- Text: We mount your bindings to your own boots, so they fit perfectly the first day. Your boots come back with your skis.
- Item: Print your shipping label [CONFIRM: PREPAID?]
- Item: Ship by [DATE] so your skis stay on schedule
- Item: We email you when your boots arrive at the factory
- Link: Get my shipping label -> #
- Text: Bringing your own mounted bindings, or skipping bindings?
- Button: Tell Anna
- Text: Share your Skier DNA
- Text: Made for one skier.
- Text: Get fitted like I did.
- Link: Share my card -> #
- Text: Friends who order from your link: [REFERRAL TERMS]
- Text: [PAST COMMISSION] · Delivered [DATE]
- H1: Your
- H1: [previous pair]
- Text: [BIRTH PHOTO OF THIS PAIR]
- Text: [LENGTH] cm · [WAIST] mm · [RADIUS] m · [TOPSHEET]
- Text: Proposal, spec render, receipt and tune history stay here.
- Link: Start my next pair from this one -> #
- Link: Book a tune -> #
- Text: {{ dnaWhen }} · First sketch, not a final design
- H1: {{ dnaTitle }}
- Text: {{ dnaSentence }}
- Text: {{ r.label }}
- Text: {{ r.value }}
- Text: Your questions
- Item: {{ q.text }}
- Link: Talk to a Ski Designer about this sketch -> #
- Link: Open and explore -> SkierDNA.dc.html
- H1: You and
- H1: Wagner
- Text: Every text, email, call and update, in one place. Replies go to Anna.
- Button: {{ f.label }}
- Label: Message Anna
- Form field: value={{ draft }} placeholder=Ask a question or request a change
- Button: Send
- Item: {{ m.when }}
- Item: {{ m.channel }}
- Item: {{ m.who }}
- Item: {{ m.text }}
- Text: Sample history. Live, it combines Klaviyo texts and emails, call notes and ski file updates.
- H1: Your
- H1: profile
- Text: Your ski designer uses this for every pair. Change anything, any time.
- Text: {{ g.title }}
- Form field: type=text value={{ f.value }}
- Label: {{ f.label }}
- Text: How we reach you
- Form field: type=checkbox
- Label: {{ p.label }}
- Button: {{ saveLabel }}
- Component: SiteFooter 

## Data used by this board (verbatim)

```js
constructor(p) {
    super(p);
    this.state = { view: 'pair', paid: false, dna: 0, filter: 0, draft: '', sent: [], saved: false,
      profile: { name: 'Brian Lorence', email: '[EMAIL]', phone: '[PHONE]', address: '[SHIPPING ADDRESS]', height: '183 cm', weight: '82 kg', age: '[AGE RANGE]', mountain: '[HOME MOUNTAIN]', boot: '[BOOT BRAND AND MODEL]', bsl: '[BOOT SOLE LENGTH] mm', bindings: '[BINDING PREFERENCE]', stance: '[NOTES FOR YOUR SKI DESIGNER]' },
      prefs: { text: true, email: true, news: false } };
  }
  renderVals() {
    const s = this.state, go = (v, extra) => () => this.setState(Object.assign({ view: v, saved: false }, extra || {}));
    const sel = (on) => ({ bg: on ? '#e9ecee' : 'transparent', rule: on ? '#0b1118' : 'transparent', current: on ? 'page' : 'false' });
    const pairs = [
      Object.assign({ label: 'No. 0417', note: '185/112/20.4 · Wiebe · Silver', status: s.paid ? 'Paid · Boots needed' : 'Design ready · Awaiting payment', statusColor: '#a9481f', pick: go('pair') }, sel(s.view === 'pair')),
      Object.assign({ label: '[Past commission]', note: '[LENGTH] cm · [TOPSHEET]', status: 'Delivered [YEAR]', statusColor: '#59616a', pick: go('past') }, sel(s.view === 'past'))];
    const DNA = [
      { label: 'First sketch · Dec 2, 2026', note: '185 cm · 112 mm · 20.4 m', when: 'Skier DNA · December 2, 2026', title: 'The everyday western ski', sentence: 'You live on the whole mountain, turn round and medium, chase whatever falls, and want a ski that feels calm and quiet.', ro: ['185', '112', '20.4', 'Medium+'], qs: ['What would 186 cm do instead of 185?', 'Can I bring my own artwork for the topsheet?'] },
      { label: '[Earlier sketch] · [DATE]', note: '[A second Skier DNA result]', when: 'Skier DNA · [DATE]', title: '[A second ski, for example a powder pair]', sentence: '[The Skier DNA summary for this result.]', ro: ['[L]', '[W]', '[R]', '[S]'], qs: ['[Questions saved with this sketch]'] }];
    const dnas = DNA.map((d, i) => Object.assign({ label: d.label, note: d.note, pick: go('dna', { dna: i }) }, sel(s.view === 'dna' && s.dna === i)));
    const unread = s.view === 'messages' ? '' : '2 new';
    const links = [Object.assign({ label: 'Messages', badge: unread, pick: go('messages') }, sel(s.view === 'messages')), Object.assign({ label: 'Profile', badge: '', pick: go('profile') }, sel(s.view === 'profile'))];

    const TRACK = ['Design ready', 'Paid', 'Boots received', 'In the press', 'Birth photo', 'Shipped', 'First week'];
    const at = s.paid ? 1 : 0;
    const track = TRACK.map((label, i) => ({ label, color: i < at ? '#0b1118' : i === at ? '#a9481f' : '#d5d9db', text: i <= at ? '#0b1118' : '#59616a' }));
    const STEPS = [
      ['done', '[DATE]', 'Paid', 'Commission No. 0417 confirmed. Build slot [DATE] with Anna.'],
      ['now', 'Needed now', 'Send us your boots', 'We mount your bindings to your boots. They come back with your skis.'],
      ['next', 'After boots', 'Boots received', 'We email you when they arrive at the factory.'],
      ['next', '[DATE]', 'In the press', 'Built by [BUILDER NAME] in the factory at the base of the lifts.'],
      ['next', '[DATE]', 'Birth photo', 'Your finished pair, photographed in the factory, saved here.'],
      ['next', '[DATE]', 'Shipped with your boots', 'Tracking link and a note from Anna. Or collect at the factory.'],
      ['next', 'First week', 'First days on them', 'Anna checks in. Anything to adjust, tell her in Messages.']];
    const steps = STEPS.map((x) => ({ when: x[1], title: x[2], body: x[3], dot: x[0] === 'done' ? '#0b1118' : x[0] === 'now' ? '#a9481f' : 'transparent', ring: x[0] === 'done' ? '#0b1118' : x[0] === 'now' ? '#a9481f' : '#858e96', whenColor: x[0] === 'now' ? '#a9481f' : '#59616a' }));

    const LOG = [
      { when: 'Dec 2', channel: 'Text', who: 'Wagner Custom Skis', text: 'Brian, your custom ski design is ready: wagnerskis.com/f/0417', c: 1 },
      { when: 'Dec 2', channel: 'Email', who: 'Anna, ski designer', text: 'Your custom ski design, proposal P01, with the spec render and pricing.', c: 2 },
      { when: 'Nov 30', channel: 'Call', who: 'Anna, ski designer · [MINUTES] min', text: 'Talked through trees and chop. Kept low camber, added a little length. [SAMPLE NOTE]', c: 3 },
      { when: 'Nov 28', channel: 'Email', who: 'Wagner Custom Skis', text: 'Your Skier DNA first sketch and your two questions for Anna.', c: 2 },
      { when: 'Nov 28', channel: 'Update', who: 'Skier DNA', text: 'Fitting completed. Call booked with Anna for Nov 30.', c: 4 }];
    const FILTERS = ['All', 'Texts', 'Emails', 'Calls', 'Updates'];
    const filters = FILTERS.map((label, i) => ({ label, pressed: s.filter === i ? 'true' : 'false', bg: s.filter === i ? '#0b1118' : 'transparent', fg: s.filter === i ? '#f3f4f2' : '#0b1118', pick: () => this.setState({ filter: i }) }));
    const mine = s.sent.map((text) => ({ when: 'Now', channel: 'Message', who: 'You, to Anna', text, c: 0 }));
    const COL = ['#1a3a5c', '#a9481f', '#1a3a5c', '#0b1118', '#59616a'];
    const log = mine.concat(LOG).filter((m) => s.filter === 0 || m.c === s.filter || (m.c === 0 && s.filter === 0)).map((m) => Object.assign({}, m, { color: COL[m.c] }));

    const P = s.profile, setP = (k) => (e) => { const np = Object.assign({}, this.state.profile); np[k] = e && e.target ? e.target.value : ''; this.setState({ profile: np, saved: false }); };
    const G = [['Contact', [['Name', 'name'], ['Email', 'email'], ['Mobile, for texts', 'phone'], ['Shipping address', 'address']]],
      ['Your Skier DNA basics', [['Height', 'height'], ['Weight', 'weight'], ['Age range', 'age'], ['Home mountain', 'mountain']]],
      ['Boots and bindings', [['Boot brand and model', 'boot'], ['Boot sole length', 'bsl'], ['Binding preference', 'bindings']]],
      ['For your ski designer', [['Anything else we should know', 'stance']]]];
    const groups = G.map((g) => ({ title: g[0], fields: g[1].map((f) => ({ label: f[0], value: P[f[1]], set: setP(f[1]) })) }));
    const PR = [['Text me about my skis', 'text'], ['Email me about my skis', 'email'], ['Send me Wagner news (optional)', 'news']];
    const prefs = PR.map((p) => ({ label: p[0], on: !!s.prefs[p[1]], toggle: () => { const np = Object.assign({}, this.state.prefs); np[p[1]] = !np[p[1]]; this.setState({ prefs: np }); } }));

    const d = DNA[s.dna];
    return {
      pairs, dnas, links, vPair: s.view === 'pair', vPast: s.view === 'past', vDna: s.view === 'dna', vMessages: s.view === 'messages', vProfile: s.view === 'profile',
      unpaid: !s.paid, paid: s.paid, track, steps,
      stageWord: s.paid ? 'Paid · Boots needed' : 'Design ready',
      headA: s.paid ? 'Next, we need' : 'Your design is', headB: s.paid ? 'your boots.' : 'ready.',
      showUnpaid: () => this.setState({ paid: false }), showPaid: () => this.setState({ paid: true }),
      unpaidPressed: s.paid ? 'false' : 'true', paidPressed: s.paid ? 'true' : 'false',
      unpaidBg: s.paid ? 'transparent' : '#0b1118', unpaidFg: s.paid ? '#0b1118' : '#f3f4f2', paidBg: s.paid ? '#0b1118' : 'transparent', paidFg: s.paid ? '#f3f4f2' : '#0b1118',
      goMessages: go('messages'),
      dnaWhen: d.when, dnaTitle: d.title, dnaSentence: d.sentence, dnaReadout: ['LENGTH', 'WAIST', 'RADIUS', 'STIFFNESS'].map((label, i) => ({ label, value: d.ro[i] })), dnaQs: d.qs.map((text) => ({ text })),
      filters, log, draft: s.draft,
      setDraft: (e) => this.setState({ draft: e && e.target ? e.target.value : '' }),
      send: () => { const t = (this.state.draft || '').trim(); if (t) this.setState({ sent: [t].concat(this.state.sent), draft: '' }); },
      groups, prefs, saveProfile: () => this.setState({ saved: true }), saveLabel: s.saved ? 'Saved' : 'Save changes'
    };
  }
```

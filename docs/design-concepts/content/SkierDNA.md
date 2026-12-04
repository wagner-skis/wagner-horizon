# Skier DNA fitting  (board: SkierDNA.dc.html)

- Image: Wagner Custom, back to home
- Text: Skier DNA · Get fitted for your custom skis
- Link: Save and finish later -> #
- Link: Rather talk? Schedule a Call -> #

## Section 1

- Image: (no alt)
- Text: [PHOTO]
- Text: Anna
- Text: Ski designer, Wagner Custom Skis · Telluride
- H1: Pull up a stool.
- H1: Let's design your skis.
- Text: I'll ask what I would ask if you were standing at my bench in the factory: about you, your mountain and the way you turn. As you answer, a first sketch of your skis takes shape beside us. It is a starting point, not the final design: you can change it, and we finish it together on a call. About six minutes.
- Label: First, what should I call you?
- Form field: type=text value={{ name }} placeholder=Your first name
- Button: Let's begin
- Text: Questions written by our ski designers. Your answers go to Anna, who calls you before anything is built.

### Panel: nav "Your fitting"

- Item: {{ stop.label }}
- Text: A
- Text: {{ chapter }}
- Text: {{ ack }}
- H1: {{ question }}
- Text: Why I ask:
- Text: {{ why }}
- Text: HEIGHT
- Button: −
- Text: {{ height }}
- Text: CM
- Button: +
- Text: WEIGHT
- Button: −
- Text: {{ weight }}
- Text: KG
- Button: +
- Text: Your age
- Button: {{ o.label }}
- Text: Anything to look after? Choose any
- Button: {{ o.label }}
- Text: How long have you been skiing?
- Button: {{ o.label }}
- Image: (no alt)
- Button: {{ o.note }}
- Button: {{ o.label }}
- Button: {{ o.note }}
- Button: {{ o.label }}
- Button: {{ o.note }}
- Button: Back
- Button: {{ nextLabel }}

### Panel: aside "Your skis so far"

- Text: First sketch · for {{ displayName }}
- Text: {{ r.label }}
- Text: {{ r.value }}
- Text: {{ r.unit }}
- Image: Top view of your ski so far
- Image: Profile of your ski so far
- Text: Just changed
- Text: {{ changed }}
- Text: Anna's notes
- Item: {{ n.text }}

## Section 2

- Text: Your Skier DNA · First sketch, not your final skis
- H1: {{ greet }}
- H1: your starting point.
- Text: I sketched this from your answers. Push on it: change the numbers, try the build options, put a topsheet on it, and note anything you want to ask. Then we design the final pair together on a call. Nothing is built until you approve it.
- Link: Schedule a Call with Anna -> #
- Text: Your pair · {{ tsName }}
- Text: Drawn to scale at {{ len }} cm, as the Wagner design app renders it. Pick a graphic to preview it on your pair.
- Button: {{ t.label }}
- Image: Spec render: top view with tip, waist and tail widths, radius and length
- Image: Spec render: rocker and camber profile
- Text: Your spec render · from the Wagner design app
- Text: Try a different number and see what it does. Anna's starting point stays marked; anything you change goes to her as a question, not an order.
- Text: {{ r.label }}
- Text: {{ r.value }}
- Text: {{ r.unit }}
- Text: {{ r.mark }}
- Button: −
- Button: +
- Button: Reset
- Text: {{ r.effect }}
- Text: Why Anna started here:
- Text: {{ r.why }}
- Text: {{ r.flag }}
- Button: Ask Anna about this
- Text: Every Wagner starts with the same construction. Packages change what goes around the core.
- Button: {{ p.label }}
- Button: {{ p.note }}
- Button: {{ p.price }}
- Item: {{ l.label }}
- Image: Exploded layers of a Wagner ski
- Text: CORE AND CONSTRUCTION
- Text: Sugar Maple and Aspen core, fiberglass structural layers and a Carbon Fiber Torsion Box, for a smooth, stable ride and a light feel.
- Text: OTHER CORES AND LAMINATES
- Text: Your ski designer can suggest others for how you ski. [CONFIRM OPTIONS WITH WAGNER]
- Button: Ask Anna
- Text: Your pair starts as the spec render from the Wagner design app. Browse every collection and tap a graphic to put it on your pair; tap the spec render to go back.
- Button: {{ c.label }}
- Button: Spec render
- Button: Default · Wagner design app
- Button: {{ g.ph }}
- Button: {{ g.label }}
- Button: {{ g.note }}
- Text: {{ libNote }}
- Text: Have your own artwork or an idea?
- Button: Add it to your questions
- Text: [CONFIRM CUSTOM ARTWORK OFFER]

### Panel: aside "Your questions and next step"

- Text: Your Skier DNA
- Text: {{ dnaSentence }}
- Text: Questions for your call · {{ qCount }}
- Item: {{ q.text }}
- Label: Ask anything else
- Form field: type=text value={{ draftQ }} placeholder=Your question
- Button: Add
- Text: A
- Text: {{ closing }}
- Text: Anna · Ski designer
- Link: Schedule a Call with Anna -> #
- Label: Or keep this sketch and your questions
- Form field: type=email placeholder=you@example.com
- Button: Save
- Form field: type=checkbox
- Label: Also send me Wagner news. Optional.
- Button: Change an answer

## Data used by this board (verbatim)

```js
constructor(p) {
    super(p);
    this.state = { step: 0, name: '', height: 183, weight: 82, age: 1, joints: [], years: 2, terrain: 1, turn: 1, snow: 1, feel: 1, goal: 0, tab: 0, adj: { len: 0, waist: 0, radius: 0, stiff: 0 }, pkg: 1, ts: -1, col: 0, qs: [], draftQ: '' };
  }
  renderVals() {
    const s = this.state, st = s.step;
    const set = (k, v) => () => this.setState({ [k]: v });
    const nm = (s.name || '').trim(), displayName = nm || 'you';
    const Name = nm || 'You';
    const chip = (arr, key) => arr.map((label, i) => {
      const on = s[key] === i;
      return { label, pressed: on ? 'true' : 'false', bg: on ? '#0b1118' : 'transparent', fg: on ? '#f3f4f2' : '#0b1118', pick: set(key, i) };
    });
    const card = (arr, key) => arr.map((o, i) => {
      const on = s[key] === i;
      return Object.assign({}, o, { pressed: on ? 'true' : 'false', bg: on ? '#fafaf8' : 'transparent', border: on ? '2px solid #1a3a5c' : '1px solid #858e96', op: on ? 1 : 0.72, filt: on ? 'none' : 'grayscale(1) contrast(1.08) brightness(0.92)', pick: set(key, i) });
    });

    const AGES = ['Under 30', '30 to 49', '50 to 64', '65 and up'];
    const JOINTS = ['Knees', 'Hips', 'Lower back', 'Ankles', 'Nothing to report'];
    const YEARS = ['A few seasons', '5 to 15 years', 'More than 15', 'Since I could walk'];
    const TERR = [
      { label: 'Groomers', note: 'First chair, fresh corduroy, carving at speed', img: '/_blob/81f9adb49be672aa2be144c04bbb6583' },
      { label: 'The whole mountain', note: 'Bumps, trees, whatever is good that day', img: '/_blob/accf8f382e13ccf17aa822b35fb324dc' },
      { label: 'Bowls and off-piste', note: 'Open faces, storm days, the long hike', img: '/_blob/3f46c6c5088c8e6d016a14c740b09fb5' },
      { label: 'Backcountry, cat and heli', note: 'Earning or flying to the way down', img: '/_blob/ab8e2de56351f6584e6583a5b2487834' }];
    const TURNS = [
      { label: 'Short and quick', note: 'Tight turns down the fall line', path: 'M60 8 C96 22 96 34 60 48 C24 62 24 74 60 88 C96 102 96 114 60 128 C24 142 24 154 60 168 C96 182 96 194 60 212' },
      { label: 'Round and medium', note: 'Even, rhythmic arcs', path: 'M60 8 C112 30 112 62 60 84 C8 106 8 138 60 160 C112 182 112 200 70 212' },
      { label: 'Long and fast', note: 'Big arcs, room to run', path: 'M40 8 C118 40 118 110 60 130 C6 150 4 196 30 212' },
      { label: 'All of the above', note: 'Depends on the day and the snow', path: 'M60 8 C92 20 92 32 60 44 C28 56 28 68 60 80 C116 104 116 150 60 172 C20 188 26 204 50 212' }];
    const SNOW = [
      { label: 'Hard pack and chalk', note: 'Firm mornings, wind-buffed faces' },
      { label: 'Whatever falls', note: 'You ski what the day gives you' },
      { label: 'Deep storm days', note: 'You set an alarm for the snow report' },
      { label: 'Spring corn', note: 'Late starts, long sunny laps' }];
    const FEEL = [
      { label: 'Quick and lively', note: 'Snappy edge to edge, eager to turn' },
      { label: 'Calm and quiet', note: 'Smooth through chop and crud' },
      { label: 'Locked in at speed', note: 'Stable, no flutter, holds the line' },
      { label: 'Light and easy', note: 'Less effort, longer days' }];
    const GOALS = [
      { label: 'Longer days, less fatigue', note: 'Easier on the body, more runs' },
      { label: 'Confidence in steeps and trees', note: 'Tighter terrain without the worry' },
      { label: 'One ski for everything', note: 'Every day, every condition' },
      { label: 'A dream trip', note: 'Heli, cat or a big-mountain week' }];

    // the ski, from the answers
    const len = Math.max(150, Math.min(195, Math.round(s.height + 2 + [-4, 0, 3, -3][s.terrain] + [0, 0, 3, -3][s.feel])));
    const waist = [86, 104, 112, 108][s.terrain] + [-6, 0, 8, -2][s.snow];
    const radius = [15.0, 19.0, 24.5, 20.4][s.turn];
    const tip = waist + 33, tail = waist + 19;
    const lvl = (s.weight < 65 ? 0 : s.weight < 85 ? 1 : s.weight < 100 ? 2 : 3) + (s.feel === 2 ? 1 : s.feel === 3 ? -1 : 0) + (s.joints.length && s.joints.indexOf(4) < 0 ? -1 : 0);
    const stiffness = ['Medium-', 'Medium', 'Medium+', 'Stiff'][Math.max(0, Math.min(3, lvl))];
    const flex = ['Even tip to tail', 'Balanced, tail slightly stiffer than tip', 'Stiffer through the tail', 'Soft and even'][s.feel];
    const profile = ['Carving tip, 10-10 rocker, full camber', 'Tapered Off-Piste tip, 15-10 rocker, low camber', 'Off-Piste tip, 20-10 rocker, low camber', 'Tour tip, 15-10 rocker, low camber'][s.terrain];

    const known = (from) => st > from;
    const readout = [
      { label: 'LENGTH', value: known(1) ? len : '·', unit: 'CM' },
      { label: 'WAIST', value: known(3) ? waist : '·', unit: 'MM' },
      { label: 'RADIUS', value: known(4) ? radius.toFixed(1) : '·', unit: 'M' },
      { label: 'TIP', value: known(5) ? tip : '·', unit: 'MM' },
      { label: 'TAIL', value: known(5) ? tail : '·', unit: 'MM' },
      { label: 'STIFFNESS', value: known(6) ? stiffness : '·', unit: '' }
    ].map((r) => Object.assign(r, { op: r.value === '·' ? 0.35 : 1 }));

    const jointNames = s.joints.filter((j) => j !== 4).map((j) => JOINTS[j].toLowerCase());
    const jointText = jointNames.length ? jointNames.join(' and ') : '';
    const notesAll = [
      { at: 1, text: nm ? `${nm}. ${s.height} cm, ${s.weight} kg, ${AGES[s.age].toLowerCase()}.` : `${s.height} cm, ${s.weight} kg, ${AGES[s.age].toLowerCase()}.` },
      { at: 2, text: (jointText ? `Look after the ${jointText}. ` : 'Nothing to design around. ') + `Skiing ${YEARS[s.years].toLowerCase()}.` },
      { at: 3, text: `Lives on ${TERR[s.terrain].label.toLowerCase()}.` },
      { at: 4, text: `Turns ${TURNS[s.turn].label.toLowerCase()}.` },
      { at: 5, text: `Chases ${SNOW[s.snow].label.toLowerCase()}.` },
      { at: 6, text: `Wants it ${FEEL[s.feel].label.toLowerCase()}.` },
      { at: 7, text: `Goal: ${GOALS[s.goal].label.toLowerCase()}.` }];
    const notes = notesAll.filter((n) => st > n.at).reverse();

    const changedBy = ['', `Starting length ${len} cm, set from your height.`,
      jointText ? `Softer tip and easier release, to go easy on your ${jointText}.` : 'Full stiffness range open. Nothing to design around.',
      `Waist ${waist} mm and a ${profile.toLowerCase()} for ${TERR[s.terrain].label.toLowerCase()}.`,
      `Sidecut radius ${radius.toFixed(1)} m for ${TURNS[s.turn].label.toLowerCase()} turns.`,
      `Tip ${tip} mm and tail ${tail} mm, tuned for ${SNOW[s.snow].label.toLowerCase()}.`,
      `Flex ${flex.toLowerCase()}, stiffness ${stiffness}.`,
      'Your goal goes on the call sheet for our conversation.'];

    const acks = ['',
      nm ? `Good to meet you, ${nm}. Let's start with you.` : "Good to meet you. Let's start with you.",
      `Thanks. At ${s.height} cm I'd start you around ${len} cm.`,
      jointText ? `Noted. I'll keep things easy on your ${jointText}.` : 'Good, nothing to work around. That gives me room.',
      ["Groomers. You'll want edge grip you can trust at speed.", "The whole mountain. That's most of our skiers here in Telluride.", "Bowls and off-piste. Float matters, so does a calm ski in chop.", "Backcountry. I'll keep weight in mind on the way up."][s.terrain],
      [`Short, quick turns. I'll tighten the sidecut.`, `Round, even turns. I'll put you near ${radius.toFixed(0)} metres.`, 'Long, fast arcs. You want room to run.', 'A bit of everything. I will keep the sidecut versatile.'][s.turn],
      ['Hard snow. Edge grip comes first.', 'Whatever falls. A ski for the day you get.', 'Storm days. More float up front.', 'Spring corn. Smooth and easy.'][s.snow],
      ['Lively. I will keep it snappy.', 'Calm and quiet. I like that one.', 'Locked in. I will stiffen the tail a touch.', 'Light and easy. Less work, longer days.'][s.feel]];

    const CH = ['', 'Chapter 1 · You', 'Chapter 2 · Your history', 'Chapter 3 · Your mountain', 'Chapter 4 · Your turn', 'Chapter 5 · Your snow', 'Chapter 6 · How it should feel', 'Chapter 7 · Your season'];
    const Q = ['', 'How tall are you, and what do you weigh?', 'Anything your skis should look after?', 'Picture a perfect day. Where are you?', 'Now your favorite run. What do your turns look like?', 'What snow gets you out of bed early?', 'When it is going well, how does the ski feel under you?', 'What would make this your best season?'];
    const WHY = ['', 'Length starts with height and stiffness starts with weight. Only your ski designer sees these numbers.',
      'A softer tip and an easier release take strain off knees, hips and ankles. It is one of the reasons people come to us.',
      'Terrain sets the waist width and the profile more than any other answer.',
      'This is your sidecut radius. Short turns want a tighter arc; long ones want room.',
      'Float and edge grip trade against each other. Your snow tells me where to set the balance.',
      'This sets the flex pattern and how the tail finishes a turn.',
      'This is what we will talk about first on our call.'];

    const ROUTE = ['You', 'History', 'Mountain', 'Turn', 'Snow', 'Feel', 'Season', 'Your skis'];
    const route = ROUTE.map((label, i) => ({ label, color: i + 1 < st ? '#0b1118' : i + 1 === st ? '#a9481f' : '#d5d9db', text: i + 1 <= st ? '#0b1118' : '#59616a' }));

    const progress = Math.max(0, Math.min(1, (st - 1) / 7));
    const listOpts = st === 5 ? card(SNOW, 'snow') : st === 6 ? card(FEEL, 'feel') : card(GOALS, 'goal');

    const dnaSentence = `${Name === 'You' ? 'You are' : Name + ', you are'} ${s.height} cm and ${s.weight} kg, skiing ${YEARS[s.years].toLowerCase()}${jointText ? `, and you want your ${jointText} looked after` : ''}. You live on ${TERR[s.terrain].label.toLowerCase()}, turn ${TURNS[s.turn].label.toLowerCase()}, chase ${SNOW[s.snow].label.toLowerCase()}, and want a ski that feels ${FEEL[s.feel].label.toLowerCase()}.`;
    const closing = `This sketch is where I would start, not where we finish. On our call we go through your questions and your goal, ${GOALS[s.goal].label.toLowerCase()}, and I design the final pair from there.`;
    // the studio: the skier's own changes to the sketch
    const A = s.adj, STIFF = ['Medium-', 'Medium', 'Medium+', 'Stiff'];
    const baseLvl = Math.max(0, Math.min(3, lvl));
    const fLen = len + A.len, fWaist = waist + A.waist, fRad = Math.round((radius + A.radius) * 10) / 10, fLvl = Math.max(0, Math.min(3, baseLvl + A.stiff));
    const bump = (k, d, lo, hi) => () => { const a = Object.assign({}, this.state.adj); a[k] = Math.max(lo, Math.min(hi, Math.round((a[k] + d) * 10) / 10)); this.setState({ adj: a }); };
    const zero = (k) => () => { const a = Object.assign({}, this.state.adj); a[k] = 0; this.setState({ adj: a }); };
    const askQ = (raw) => () => { const t = raw.replace(/\s+/g, ' ').replace(' ?', '?'); if (this.state.qs.indexOf(t) < 0) this.setState({ qs: this.state.qs.concat([t]) }); };
    const mk = (label, unit, k, val, start, d, lim, more, less, why, fmt) => {
      const off = A[k], f = fmt || ((x) => x);
      return { label, unit, value: f(val), mark: off === 0 ? `Anna's starting point` : `Yours. Anna started at ${f(start)}`, markColor: off === 0 ? '#59616a' : '#a9481f',
        effect: off > 0 ? more : off < 0 ? less : 'This is where Anna would start for you.', why,
        flag: Math.abs(off) >= lim ? 'Beyond what Anna would usually suggest for you. Worth talking through.' : '',
        up: bump(k, d, -lim * 2, lim * 2), down: bump(k, -d, -lim * 2, lim * 2), reset: zero(k),
        upLabel: `More ${label.toLowerCase()}`, downLabel: `Less ${label.toLowerCase()}`,
        ask: askQ(off === 0 ? `Why ${f(start)} ${unit.toLowerCase()} for my ${label.toLowerCase()}?` : `What would ${f(val)} ${unit.toLowerCase()} ${label.toLowerCase()} do instead of ${f(start)}?`) };
    };
    const specs = [
      mk('LENGTH', 'CM', 'len', fLen, len, 1, 6, 'Longer: more stability at speed and more float; a little less quick in tight trees.', 'Shorter: quicker and easier to turn; less stable at speed.', `your height (${s.height} cm), your terrain and how you want it to feel.`),
      mk('WAIST', 'MM', 'waist', fWaist, waist, 2, 10, 'Wider: more float in soft snow; slower edge to edge on hard snow.', 'Narrower: quicker edge to edge and more grip on firm snow; less float.', `${TERR[s.terrain].label.toLowerCase()} and ${SNOW[s.snow].label.toLowerCase()}.`),
      mk('RADIUS', 'M', 'radius', fRad, radius, 0.5, 3, 'Longer radius: bigger, faster arcs; more effort for short turns.', 'Shorter radius: tighter, quicker turns; can feel busy at speed.', `your ${TURNS[s.turn].label.toLowerCase()} turns.`, (x) => Number(x).toFixed(1)),
      Object.assign(mk('STIFFNESS', '', 'stiff', fLvl, baseLvl, 1, 2, 'Stiffer: more hold and stability; more effort and less forgiving.', 'Softer: more forgiving and easier on joints; less hold at speed.', `your weight (${s.weight} kg)${jointText ? ' and your ' + jointText : ''}.`, (x) => STIFF[Math.max(0, Math.min(3, x))]), {})
    ];
    const TSN = [['House graphic 1', 'Tropical'], ['House graphic 2', 'Slate'], ['House graphic 3', 'Ember'], ['House graphic 4', 'Sunset'], ['House graphic 5', 'Halftone'], ['House graphic 6', 'Violet'], ['House graphic 7', 'Plumage'], ['Wagner Woodies', 'Wood veneer']];
    const COLS = ['All', 'House graphics', 'Artist Series', 'James Niehues Collection', 'Wagner Woodies'];
    const LIB = TSN.map((n, i) => ({ c: i === 7 ? 4 : 1, label: n[0], note: n[1] + ' · sample', ts: i }))
      .concat([1, 2, 3].map((k) => ({ c: 2, label: `[Artist Series ${k}]`, note: '[ARTIST NAME]', ts: null })))
      .concat([1, 2, 3].map((k) => ({ c: 3, label: `[Niehues map ${k}]`, note: '[RESORT]', ts: null })));
    const cols = COLS.map((label, i) => ({ label, pressed: s.col === i ? 'true' : 'false', bg: s.col === i ? '#0b1118' : 'transparent', fg: s.col === i ? '#f3f4f2' : '#0b1118', pick: () => this.setState({ col: i }) }));
    const graphics = LIB.filter((g) => s.col === 0 || g.c === s.col).map((g) => {
      const real = g.ts !== null, on = real && s.ts === g.ts;
      return { label: g.label, note: g.note, cls: real ? 'ts-' + g.ts : 'ph', ph: real ? '' : '[ARTWORK FROM WAGNER LIBRARY]', disabled: !real, cursor: real ? 'pointer' : 'default',
        pressed: on ? 'true' : 'false', border: on ? '2px solid #1a3a5c' : '1px solid #d5d9db', pick: () => { if (real) this.setState({ ts: g.ts }); } };
    });
    const libNote = 'Concept: 8 sample graphics shown; striped tiles stand in for artwork. Live, every graphic loads from Wagner\u2019s graphics library, with names and collections.';
    const PK = [{ label: 'Standard build', note: 'Sugar Maple and Aspen core, fiberglass, Carbon Fiber Torsion Box.', price: 'Included' },
      { label: 'Silver package', note: 'Adds CarbonWrap for lightweight power and quick response, a Super Durable Base for toughness and glide, and impact resistance.', price: '[PRICE]' }];
    const packages = PK.map((p, i) => Object.assign({}, p, { pressed: s.pkg === i ? 'true' : 'false', bg: s.pkg === i ? '#fafaf8' : 'transparent', border: s.pkg === i ? '2px solid #1a3a5c' : '1px solid #858e96', pick: () => this.setState({ pkg: i }) }));
    const layers = [['Topsheet', 1], ['Fiberglass', 1], ['CarbonWrap', s.pkg], ['Wood core', 1], ['Fiberglass', 1], ['Aramid', 1], [s.pkg ? 'Super Durable Base' : 'Base', 1]].map((l) => ({ label: l[0], color: l[1] ? '#0b1118' : '#c9cfd3' }));
    const TABS = ['Specs', 'Materials', 'Graphics'];
    const tabs = TABS.map((label, i) => ({ label, sel: s.tab === i ? 'true' : 'false', bg: s.tab === i ? '#0b1118' : 'transparent', fg: s.tab === i ? '#f3f4f2' : '#0b1118', pick: () => this.setState({ tab: i }) }));
    const questions = s.qs.length ? s.qs.map((text) => ({ text })) : [{ text: 'Nothing yet. Tap \u201cAsk Anna about this\u201d on anything you want to talk through.' }];
    const skiH = Math.round(620 * fLen / 195), skiW = Math.round(skiH / 12.79);

    return {
      isArrive: st === 0, isFitting: st >= 1 && st <= 7, isReveal: st === 8,
      isYou: st === 1, isHistory: st === 2, isMountain: st === 3, isTurn: st === 4, isList: st >= 5 && st <= 7,
      name: s.name, displayName: nm || 'you',
      setName: (e) => this.setState({ name: e && e.target ? e.target.value : '' }),
      chapter: CH[st] || '', question: Q[st] || '', why: WHY[st] || '', ack: acks[st] || '',
      height: s.height, weight: s.weight,
      hUp: () => this.setState({ height: Math.min(210, this.state.height + 1) }), hDown: () => this.setState({ height: Math.max(140, this.state.height - 1) }),
      wUp: () => this.setState({ weight: Math.min(140, this.state.weight + 1) }), wDown: () => this.setState({ weight: Math.max(40, this.state.weight - 1) }),
      ages: chip(AGES, 'age'), years: chip(YEARS, 'years'),
      joints: JOINTS.map((label, i) => {
        const on = s.joints.indexOf(i) >= 0;
        return { label, pressed: on ? 'true' : 'false', bg: on ? '#0b1118' : 'transparent', fg: on ? '#f3f4f2' : '#0b1118',
          pick: () => { let j = this.state.joints.slice(); if (i === 4) j = on ? [] : [4]; else { j = j.filter((x) => x !== 4); j = on ? j.filter((x) => x !== i) : j.concat([i]); } this.setState({ joints: j }); } };
      }),
      terrains: card(TERR, 'terrain'), turns: card(TURNS, 'turn'), listOpts,
      route, readout, notes, changed: changedBy[st - 1] || 'Your answers will start shaping the ski here.',
      blur: ((1 - progress) * 9).toFixed(1), planOp: (0.25 + 0.75 * progress).toFixed(2), profOp: st > 3 ? 1 : 0.15,
      profile, flex, stiffness, dnaSentence, closing,
      greet: nm ? `${nm}, here is` : 'Here is', len: fLen, specs, tabs, tabSpecs: s.tab === 0, tabMaterials: s.tab === 1, tabTopsheet: s.tab === 2,
      packages, layers, cols, graphics, libNote, tsClass: s.ts < 0 ? 'ts-spec' : 'ts-' + s.ts, tsName: s.ts < 0 ? 'Spec render' : TSN[s.ts][0], skiH, skiW,
      pickSpec: () => this.setState({ ts: -1 }), specPressed: s.ts < 0 ? 'true' : 'false', specBorder: s.ts < 0 ? '2px solid #1a3a5c' : '1px solid #d5d9db',
      questions, qCount: s.qs.length, draftQ: s.draftQ,
      setDraftQ: (e) => this.setState({ draftQ: e && e.target ? e.target.value : '' }),
      addQ: () => { const t = (this.state.draftQ || '').trim(); if (t) this.setState({ qs: this.state.qs.concat([t]), draftQ: '' }); },
      askCore: askQ('Which core and laminates would you suggest for how I ski?'),
      askArt: askQ('Can I bring my own artwork or idea for the topsheet?'),
      nextLabel: st === 7 ? 'See my first sketch' : 'Continue',
      next: () => this.setState({ step: Math.min(this.state.step + 1, 8) }),
      back: () => this.setState({ step: Math.max(this.state.step - 1, 0) }),
      restart: () => this.setState({ step: 1 })
    };
  }
```

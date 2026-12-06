// @ts-nocheck
/* =============================================================================
 * Skier DNA — client island (ESM module)
 * Reads ALL config from the Liquid section (data-* attrs + JSON script tag).
 * Five-act state machine + layered SVG ski. No framework, no build step.
 * Style only with var(--sd-*) custom properties — never hardcoded values.
 * ============================================================================= */

// ── helpers ────────────────────────────────────────────────────────────────────
function esc(v) {
  if (v == null) return '';
  return String(v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function btnCls(style) {
  if (style === 'theme_secondary') return 'sd-btn--ghost';
  if (style === 'text')            return 'sd-btn--link';
  return 'sd-btn--primary';
}

// ── session persistence ────────────────────────────────────────────────────────
const STORAGE_KEY = 'sd_dna_v1';
const PERSIST_KEYS = [
  'act', 'step', 'name', 'email', 'klaviyoOptIn', 'regions', 'dayTypes', 'terrain', 'stability',
  'currentSki', 'currentSkiLikes', 'currentSkiImprovements',
  'bindings', 'heightVal', 'heightUnit', 'heightIn', 'weightVal', 'weightUnit',
  'age', 'bsl', 'ability', 'personalNotes',
  'personality', 'selectedLength', 'selectedWaist', 'selectedCamber',
  'designId', '_specInited', 'personalityNarratives',
  '_recLength', '_recWaist', '_recCamber',
  // Board (SkierDNA.dc.html) answers mapped into state (section 3 of the synthesis).
  'ageRange', 'joints', 'years', 'terrainCard', 'turnShape', 'snow', 'feel', 'goal',
  'questions', 'draftQ', 'selectedRadius', 'selectedStiffness', 'pkgChoice', 'graphic', 'tab',
  '_recRadius', '_recStiffness',
];

function saveSession(state) {
  try {
    const data = { ts: Date.now() };
    PERSIST_KEYS.forEach(k => { data[k] = state[k]; });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {}
}

function loadSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;
    if (!data.ts || Date.now() - data.ts > THIRTY_DAYS) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return data;
  } catch (e) { return null; }
}

function clearSession() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
}

// ── initial state ──────────────────────────────────────────────────────────────
function makeState() {
  // Board (SkierDNA.dc.html) answer defaults, mapped into the existing engine
  // fields (section 3). Every board step pre-selects a default, so the sketch is
  // coherent from step 1. US units first (decision 1): 6 ft 0 in / 180 lb.
  return {
    act: 1,
    step: 0,                       // board driver: 0 arrival · 1–7 fitting · 8 reveal
    name: '',
    regions: [],                   // Mountain step, multi-select chips (decision 2)
    // Board defaults: terrain 1 "The whole mountain", snow 1 "Whatever falls",
    // feel 1 "Calm and quiet", years 2 "More than 15".
    dayTypes: ['everyday'],
    terrain: ['groomed', 'moguls', 'trees', 'bowls'],
    stability: 0.35,
    currentSki: { brand: '', model: '', year: '', length: '' },
    currentSkiLikes: '',
    currentSkiImprovements: '',
    bindings: '',
    heightVal: '6', heightUnit: 'ft', heightIn: '0',
    weightVal: '180', weightUnit: 'lb',
    age: '', bsl: '', ability: 'Level III', personalNotes: '',
    // Board answers kept verbatim alongside the mapped fields:
    ageRange: '30 to 49',
    joints: [],                    // array of labels
    years: 'More than 15',
    terrainCard: 1,                // board TERR index
    turnShape: 1,                  // board TURNS index → radius
    snow: 1,                       // board SNOW index
    feel: 1,                       // board FEEL index → stability
    goal: 'Longer days, less fatigue',
    questions: [],
    draftQ: '',
    loading: false,
    loadingExtended: false,
    personalityNarratives: null,
    personalityNarrativesLoading: false,
    personality: 0,
    tab: 0,                        // results tab: 0 Specs · 1 Materials · 2 Graphics
    selectedLength: 179, selectedWaist: 101, selectedCamber: 'medium',
    selectedRadius: 19.0, selectedStiffness: 1,
    pkgChoice: '',                 // results package name (decision 6)
    graphic: null,                 // { handle, variantId, title, image }
    email: '', klaviyoOptIn: false,
    emailSuggestion: null,
    saveState: 'idle',
    saveModalOpen: false,
    saveIsNew: false,
    resumeBanner: false,
    resumeSource: '',
    errors: {},
    _specInited: false,
    designId: null,
    savedDesigns: [],
    showDesignPicker: false,
  };
}

// ── ski SVG ────────────────────────────────────────────────────────────────────
// Realistic Wagner ski planform (nose up): a rounded, upturned shovel, a smooth
// parabolic sidecut through the waist, and a flat/rounded tail — not the pointed
// tip/tail of the old schematic. Keeps the sh/wa/ta inputs so the ski still
// morphs live with the skier's answers.
//   sh = shovel (tip) half-width · wa = waist half-width · ta = tail half-width
function skiOutlinePath(sh, wa, ta, cx) {
  const r = w => +(cx + w).toFixed(1);
  const l = w => +(cx - w).toFixed(1);
  const noseW = 6;                        // rounded nose half-width
  const tailW = Math.max(12, Math.round(ta * 0.74)); // flat tail half-width
  return [
    `M ${r(noseW)} 24`,
    `C ${r(sh * 0.72)} 26 ${r(sh)} 46 ${r(sh)} 78`,   // shovel widens out
    `C ${r(sh)} 150 ${r(wa)} 226 ${r(wa)} 300`,        // sidecut in to waist
    `C ${r(wa)} 382 ${r(ta)} 452 ${r(ta)} 500`,        // widens out to tail
    `C ${r(ta)} 520 ${r(tailW)} 528 ${r(tailW)} 538`,  // ease toward tail end
    `Q ${r(tailW)} 547 ${r(tailW - 4)} 548`,           // round bottom-right corner
    `L ${l(tailW - 4)} 548`,                           // flat tail edge
    `Q ${l(tailW)} 547 ${l(tailW)} 538`,               // round bottom-left corner
    `C ${l(tailW)} 528 ${l(ta)} 520 ${l(ta)} 500`,
    `C ${l(ta)} 452 ${l(wa)} 382 ${l(wa)} 300`,
    `C ${l(wa)} 226 ${l(sh)} 150 ${l(sh)} 78`,
    `C ${l(sh)} 46 ${l(sh * 0.72)} 26 ${l(noseW)} 24`,
    `Q ${cx} 15 ${r(noseW)} 24`,                       // rounded nose cap
    `Z`,
  ].join(' ');
}

function skiProfilePath(rTip, rTail, camber, flex) {
  const base = 60;
  const midY = base - camber + flex;
  return [
    `M 18 ${base - rTip}`,
    `Q 70 ${base - rTip} 110 ${base - 2}`,
    `Q 200 ${base - 2} 290 ${midY}`,
    `Q 380 ${base - 2} 470 ${base - 2}`,
    `Q 530 ${base - 2} 562 ${base - rTail}`,
  ].join(' ');
}

function renderSkiSVG(opts) {
  const sh      = opts.sh      !== undefined ? opts.sh      : 30;
  const wa      = opts.waist   !== undefined ? opts.waist   : 24;
  const ta      = opts.ta      !== undefined ? opts.ta      : 27;
  const cx      = opts.cx      !== undefined ? opts.cx      : 65;
  const base    = opts.base    || 'wood';
  const graphic = !!opts.graphic;
  const layers  = opts.layers  || null;
  const binding = !!opts.binding;
  const ghost   = !!opts.ghost;
  const body    = !!opts.body;
  const rockerTip  = opts.rockerTip  || 0;
  const rockerTail = opts.rockerTail || 0;
  const camber  = opts.camber  !== undefined ? opts.camber  : 9;
  const flex    = opts.flex    || 0;
  const profile = opts.profile !== false;
  const uid     = opts.uid     || 'ski';
  const svgId   = opts.svgId   || 'sd-design-svg';
  const topW    = 130;
  const viewW   = body ? 230 : topW;
  const bx      = body ? 70 : 0;

  const outline   = skiOutlinePath(sh, wa, ta, cx);
  const ghostPath = skiOutlinePath(28, 26, 25, cx);

  let woodLines = '';
  if (base === 'wood') {
    for (let i = 0; i < 7; i++) {
      woodLines += `<path d="M ${30 + i * 9} 30 q 6 270 0 510" stroke="#bdbdbd" stroke-width="0.8" fill="none" opacity="0.7"/>`;
    }
  }
  let snowDots = '';
  if (base === 'snow') {
    for (let i = 0; i < 46; i++) {
      snowDots += `<circle cx="${32 + (i * 37) % 66}" cy="${40 + (i * 53) % 500}" r="1.5" fill="var(--sd-accent,#3270a8)" opacity="0.22"/>`;
    }
  }
  let graphicFill = '';
  if (graphic) {
    graphicFill = `<rect x="0" y="0" width="${topW}" height="560" fill="rgba(50,112,168,0.07)"/>`;
    for (let i = 0; i < 28; i++) {
      graphicFill += `<line x1="${-20 + i * 12}" y1="0" x2="${-120 + i * 12}" y2="560" stroke="rgba(50,112,168,0.1)" stroke-width="6"/>`;
    }
  }
  let metalLines = '';
  if (layers === 'metal' || layers === 'both') {
    for (let i = 0; i < 3; i++) {
      metalLines += `<line x1="36" y1="${250 + i * 12}" x2="94" y2="${250 + i * 12}" stroke="#8c8c8c" stroke-width="2" stroke-dasharray="1 3" opacity="0.9"/>`;
    }
  }
  let carbonLines = '';
  if (layers === 'carbon' || layers === 'both') {
    for (let i = 0; i < 8; i++) {
      carbonLines += `<line x1="34" y1="${300 + i * 7}" x2="96" y2="${300 + i * 7 - 14}" stroke="var(--sd-accent,#3270a8)" stroke-width="1" opacity="0.8"/>`;
    }
  }

  const bindingSvg = binding ? `
    <g fill="#fff" stroke="var(--sd-ink,#1a1a1a)" stroke-width="1.4">
      <path d="M ${cx-13} 250 L ${cx+13} 250 L ${cx+10} 272 L ${cx-10} 272 Z"/>
      <path d="M ${cx-12} 318 L ${cx+12} 318 L ${cx+14} 344 L ${cx-14} 344 Z"/>
      <line x1="${cx}" y1="272" x2="${cx}" y2="318" stroke-width="1.2"/>
    </g>` : '';

  const ghostSvg = ghost ? `
    <g transform="translate(-14,14) scale(0.94)" transform-origin="${cx} 280">
      <path d="${ghostPath}" fill="none" stroke="#8c8c8c" stroke-width="1.4" stroke-dasharray="5 4" opacity="0.8"/>
      <text x="${cx-36}" y="556" font-family="monospace" font-size="9" fill="#8c8c8c">current ski</text>
    </g>` : '';

  const bodyFig = body ? `
    <g stroke="var(--sd-ink,#1a1a1a)" stroke-width="1.6" fill="none" stroke-linecap="round">
      <line x1="30" y1="40" x2="30" y2="540" stroke="#bdbdbd" stroke-dasharray="3 4"/>
      <circle cx="30" cy="120" r="13"/>
      <line x1="30" y1="133" x2="30" y2="250"/>
      <line x1="30" y1="160" x2="12" y2="215"/>
      <line x1="30" y1="160" x2="48" y2="215"/>
      <line x1="30" y1="250" x2="16" y2="350"/>
      <line x1="30" y1="250" x2="44" y2="350"/>
      <text x="6" y="34" font-family="monospace" font-size="8.5" fill="#8c8c8c">head</text>
    </g>` : '';

  const rockerLabels =
    (rockerTip  > 0 ? `<text x="${cx+34}" y="84"  font-family="monospace" font-size="8" fill="var(--sd-accent,#3270a8)">tip rocker</text>`  : '') +
    (rockerTail > 0 ? `<text x="${cx+30}" y="502" font-family="monospace" font-size="8" fill="var(--sd-accent,#3270a8)">tail rocker</text>` : '');

  const graphicLabel = graphic
    ? `<text x="${cx}" y="300" text-anchor="middle" font-family="monospace" font-size="8.5" fill="var(--sd-accent,#3270a8)" transform="rotate(90 ${cx} 300)">[ TOPSHEET GRAPHIC ]</text>` : '';

  const topSvg = `
    <svg id="${svgId}" viewBox="0 0 ${viewW} 560" class="sd-ski-topview" aria-hidden="true">
      <defs><clipPath id="sk-${uid}"><path d="${outline}" transform="translate(${bx},0)"/></clipPath></defs>
      ${bodyFig}
      <g transform="translate(${bx},0)">
        ${ghostSvg}
        <g clip-path="url(#sk-${uid})">
          <rect x="0" y="0" width="${topW}" height="560" fill="#fafafa"/>
          ${woodLines}${snowDots}${graphicFill}${metalLines}${carbonLines}
        </g>
        <path d="${outline}" fill="none" stroke="var(--sd-ink,#1a1a1a)" stroke-width="1.8"/>
        ${bindingSvg}${rockerLabels}${graphicLabel}
      </g>
    </svg>`;

  let profileSvg = '';
  if (profile) {
    const pPath  = skiProfilePath(rockerTip, rockerTail, camber, flex);
    const pColor = (rockerTip || rockerTail || flex) ? 'var(--sd-accent,#3270a8)' : 'var(--sd-ink,#1a1a1a)';
    profileSvg = `
      <div class="sd-ski-profile">
        <svg viewBox="0 0 580 86" style="width:100%;display:block">
          <line x1="8" y1="60" x2="572" y2="60" stroke="#bdbdbd" stroke-width="1" stroke-dasharray="4 4"/>
          <text x="8" y="78" font-family="monospace" font-size="9" fill="#8c8c8c">snow</text>
          <path d="${pPath}" fill="none" stroke="${pColor}" stroke-width="2" stroke-linecap="round"/>
          <text x="500" y="20" font-family="monospace" font-size="9" fill="#8c8c8c" text-anchor="end">side profile</text>
        </svg>
      </div>`;
  }

  return `<div class="sd-ski-panel-inner">${topSvg}${profileSvg}</div>`;
}

// ── board view-model ─────────────────────────────────────────────────────────────
// Ports the board's renderVals() derived values, reading from the existing state
// fields + the board answer fields, and taking every number from refineSpec()
// (section 4). Drives the route bar, the fitting aside and the results copy so the
// presentation matches SkierDNA.dc.html word for word.
function computeBoard(state) {
  const st   = state.step;
  const spec = computeSpec(state);
  const r    = refineSpec(state, spec);
  const nm   = (state.name || '').trim();
  const displayName = nm || 'you';
  const Name = nm || 'You';
  const H = heightLabel(state), W = weightLabel(state);
  const len = spec.lengthMid, waist = spec.waistMid;
  const radius = r.radius, tip = r.tip, tail = r.tail, stiffness = r.stiffness, flex = r.flex;
  const profile = `${spec.tipDesign.toLowerCase()}, ${spec.camber.toLowerCase()} camber`;

  const jointNames = (state.joints || []).filter(j => j !== 'Nothing to report').map(j => j.toLowerCase());
  const jointText  = jointNames.length ? jointNames.join(' and ') : '';
  const age   = (state.ageRange || '').toLowerCase();
  const years = (state.years || '').toLowerCase();
  const terrLabel = BOARD_TERR[state.terrainCard].label.toLowerCase();
  const turnLabel = BOARD_TURNS[state.turnShape].label.toLowerCase();
  const snowLabel = BOARD_SNOW[state.snow].label.toLowerCase();
  const feelLabel = BOARD_FEEL[state.feel].label.toLowerCase();
  const goalLabel = (state.goal || '').toLowerCase();

  const known = from => st > from;
  const readout = [
    { label: 'LENGTH',    value: known(1) ? len : '·',            unit: 'CM' },
    { label: 'WAIST',     value: known(3) ? waist : '·',          unit: 'MM' },
    { label: 'RADIUS',    value: known(4) ? radius.toFixed(1) : '·', unit: 'M' },
    { label: 'TIP',       value: known(5) ? tip : '·',            unit: 'MM' },
    { label: 'TAIL',      value: known(5) ? tail : '·',           unit: 'MM' },
    { label: 'STIFFNESS', value: known(6) ? stiffness : '·',      unit: '' },
  ].map(x => Object.assign(x, { op: x.value === '·' ? '0.35' : '1' }));

  const notesAll = [
    { at: 1, text: nm ? `${nm}. ${H}, ${W}, ${age}.` : `${H}, ${W}, ${age}.` },
    { at: 2, text: (jointText ? `Look after the ${jointText}. ` : 'Nothing to design around. ') + `Skiing ${years}.` },
    { at: 3, text: `Lives on ${terrLabel}.` },
    { at: 4, text: `Turns ${turnLabel}.` },
    { at: 5, text: `Chases ${snowLabel}.` },
    { at: 6, text: `Wants it ${feelLabel}.` },
    { at: 7, text: `Goal: ${goalLabel}.` },
  ];
  const notes = notesAll.filter(n => st > n.at).reverse();

  const changedBy = ['',
    `Starting length ${len} cm, set from your height.`,
    jointText ? `Softer tip and easier release, to go easy on your ${jointText}.` : 'Full stiffness range open. Nothing to design around.',
    `Waist ${waist} mm and a ${profile} for ${terrLabel}.`,
    `Sidecut radius ${radius.toFixed(1)} m for ${turnLabel} turns.`,
    `Tip ${tip} mm and tail ${tail} mm, tuned for ${snowLabel}.`,
    `Flex ${flex.toLowerCase()}, stiffness ${stiffness}.`,
    'Your goal goes on the call sheet for our conversation.'];
  const changed = changedBy[st - 1] || 'Your answers will start shaping the ski here.';

  const acks = ['',
    nm ? `Good to meet you, ${nm}. Let's start with you.` : "Good to meet you. Let's start with you.",
    `Thanks. At ${H} I'd start you around ${len} cm.`,
    jointText ? `Noted. I'll keep things easy on your ${jointText}.` : 'Good, nothing to work around. That gives me room.',
    ["Groomers. You'll want edge grip you can trust at speed.", "The whole mountain. That's most of our skiers here in Telluride.", "Bowls and off-piste. Float matters, so does a calm ski in chop.", "Backcountry. I'll keep weight in mind on the way up."][state.terrainCard],
    [`Short, quick turns. I'll tighten the sidecut.`, `Round, even turns. I'll put you near ${radius.toFixed(0)} metres.`, 'Long, fast arcs. You want room to run.', 'A bit of everything. I will keep the sidecut versatile.'][state.turnShape],
    ['Hard snow. Edge grip comes first.', 'Whatever falls. A ski for the day you get.', 'Storm days. More float up front.', 'Spring corn. Smooth and easy.'][state.snow],
    ['Lively. I will keep it snappy.', 'Calm and quiet. I like that one.', 'Locked in. I will stiffen the tail a touch.', 'Light and easy. Less work, longer days.'][state.feel]];
  const ack = acks[st] || '';

  const progress = Math.max(0, Math.min(1, (st - 1) / 7));
  const dnaSentence = `${Name === 'You' ? 'You are' : Name + ', you are'} ${H} and ${W}, skiing ${years}${jointText ? `, and you want your ${jointText} looked after` : ''}. You live on ${terrLabel}, turn ${turnLabel}, chase ${snowLabel}, and want a ski that feels ${feelLabel}.`;
  const closing = `This sketch is where I would start, not where we finish. On our call we go through your questions and your goal, ${goalLabel}, and I design the final pair from there.`;

  const route = BOARD_ROUTE.map((label, i) => ({
    label,
    color: i + 1 < st ? '#0b1118' : i + 1 === st ? '#a9481f' : '#d5d9db',
    text:  i + 1 <= st ? '#0b1118' : '#59616a',
  }));

  return {
    st, spec, r, nm, displayName, Name, H, W, len, waist, radius, tip, tail, stiffness, flex, profile,
    jointText, readout, notes, changed, ack, route, progress, dnaSentence, closing,
    chapter: BOARD_CH[st] || '', question: BOARD_Q[st] || '', why: BOARD_WHY[st] || '',
  };
}

// ── ski geometry from spec (aside + pair) ───────────────────────────────────────
// Reuse the existing renderSkiSVG planform/profile geometry (section 5), with the
// waist half-width derived from the recommended / chosen waist and rocker from the
// terrain card.
function waistHalfWidth(waistMm) {
  const wa = Math.round(18 + (waistMm - 84) * (36 - 18) / (112 - 84));
  return Math.max(16, Math.min(38, wa));
}
function skiGeom(state, spec, opts) {
  const o    = opts || {};
  const deep = state.terrainCard >= 2; // bowls/off-piste or backcountry
  return {
    sh: 30, waist: waistHalfWidth(o.waist || spec.waistMid), ta: 27, cx: 65,
    base: 'wood',
    rockerTip:  deep ? 16 : 8,
    rockerTail: deep ? 11 : 5,
    camber: deep ? 6 : 9,
    flex: 0, profile: true, binding: false, graphic: false,
    uid: o.uid || 'aside', svgId: o.svgId || 'sd-aside-svg',
  };
}

// ── route bar (board nav "Your fitting") ────────────────────────────────────────
function renderRouteBar(v) {
  const stops = v.route.map(s =>
    `<li class="sd-route__stop" style="border-top-color:${s.color};color:${s.text}">${esc(s.label)}</li>`).join('');
  return `<nav class="sd-route" aria-label="Your fitting"><ol class="sd-route__list">${stops}</ol></nav>`;
}

// ── fitting aside "Your skis so far" (board) ────────────────────────────────────
// On desktop the aside is sticky and already on screen when the fitting opens,
// so its grind band plays a one-time timed wipe instead of a scroll-driven one.
// The aside is rebuilt on every render; passing the time since it first appeared
// as a negative delay lets the wipe continue (or stay finished) across rebuilds.
let asideGrindShownAt = 0;
function renderAsideSketch(state, v) {
  if (!asideGrindShownAt) asideGrindShownAt = performance.now();
  const grindElapsed = Math.round(performance.now() - asideGrindShownAt);
  const readoutHtml = v.readout.map(rr => `
    <div class="sd-read__item">
      <div class="sd-read__label">${esc(rr.label)}</div>
      <div class="sd-read__val" style="opacity:${rr.op}"><span class="sd-read__num">${esc(rr.value)}</span>${rr.unit ? ` <span class="sd-read__unit">${esc(rr.unit)}</span>` : ''}</div>
    </div>`).join('');
  const blur = ((1 - v.progress) * 6).toFixed(1);
  const op   = (0.4 + 0.6 * v.progress).toFixed(2);
  const notesHtml = v.notes.map(n => `<li class="sd-note">${esc(n.text)}</li>`).join('');
  return `
    <aside class="sd-aside sd-aside--sketch" aria-label="Your skis so far">
      <div class="wagner-grind wagner-grind--night sd-aside__grind" style="--sd-grind-elapsed:-${grindElapsed}ms" aria-hidden="true"></div>
      <p class="sd-aside__eyebrow">First sketch${v.nm ? ' · for ' + esc(v.nm) : ''}</p>
      <div class="sd-read">${readoutHtml}</div>
      <div class="sd-sketch-card" style="filter:blur(${blur}px);opacity:${op}">${renderSpecDiagram(state, v.spec, v.r)}</div>
      ${v.changed ? `<p class="sd-aside__label sd-aside__label--changed">Just changed</p><p class="sd-aside__changed">${esc(v.changed)}</p>` : ''}
      ${v.notes.length ? `<p class="sd-aside__label">Anna's notes</p><ol class="sd-notes">${notesHtml}</ol>` : ''}
    </aside>`;
}

// ── the pair, drawn to scale, with the graphic clipped onto both skis (section 5) ─
function oneSkiGroup(uid, cx, state, spec) {
  const wa      = waistHalfWidth(state.selectedWaist || spec.waistMid);
  const outline = skiOutlinePath(30, wa, 27, cx);
  const g       = state.graphic;
  let fill;
  if (g && g.image) {
    fill = `
      <clipPath id="sd-clip-${uid}"><path d="${outline}"/></clipPath>
      <image href="${esc(g.image)}" x="${cx - 65}" y="0" width="130" height="560" preserveAspectRatio="xMidYMid slice" clip-path="url(#sd-clip-${uid})"/>`;
  } else {
    fill = `
      <clipPath id="sd-clip-${uid}"><path d="${outline}"/></clipPath>
      <g clip-path="url(#sd-clip-${uid})">
        <rect x="${cx - 65}" y="0" width="130" height="560" fill="#fafaf8"/>
        <line x1="${cx}" y1="24" x2="${cx}" y2="548" stroke="#d5d9db" stroke-width="0.8" stroke-dasharray="4 5"/>
      </g>`;
  }
  return `<g>${fill}<path d="${outline}" fill="none" stroke="#0b1118" stroke-width="1.6"/></g>`;
}
function renderPair(state, spec) {
  return `<svg id="sd-design-svg" viewBox="0 0 300 560" class="sd-pair-svg" role="img" aria-label="Your pair, drawn to scale">
      ${oneSkiGroup('l', 95, state, spec)}
      ${oneSkiGroup('r', 205, state, spec)}
    </svg>`;
}

// ── recommendation logic ───────────────────────────────────────────────────────
function computeSpec(state) {
  const hasPowder = state.dayTypes.indexOf('powder') >= 0 || state.dayTypes.indexOf('touring') >= 0;
  const hasHard   = state.dayTypes.indexOf('hard_firm') >= 0;
  let wMin = 98, wMax = 104;
  if      (hasPowder && !hasHard) { wMin = 104; wMax = 112; }
  else if (hasHard && !hasPowder) { wMin = 84;  wMax = 92;  }
  else if (hasPowder && hasHard)  { wMin = 96;  wMax = 104; }

  let hCm = 175;
  if (state.heightUnit === 'ft') {
    const hFt = parseFloat(state.heightVal) || 0;
    const hIn = parseFloat(state.heightIn)  || 0;
    if (hFt > 0 || hIn > 0) hCm = Math.round(hFt * 30.48 + hIn * 2.54);
  } else if (state.heightVal) {
    const hN = parseFloat(state.heightVal);
    if (hN > 0) hCm = hN;
  }
  let weightLb = 0;
  if (state.weightVal) {
    const wn = parseFloat(state.weightVal);
    if (wn > 0) weightLb = state.weightUnit === 'kg' ? Math.round(wn * 2.20462) : wn;
  }
  let weightMult = 0;
  if (weightLb > 0) {
    if      (weightLb < 100) weightMult =  Math.round((100 - weightLb) / 15);
    else if (weightLb > 120) weightMult = -Math.round((weightLb - 120) / 15);
  }
  const skillsOffset = (state.ability === 'Level III' || state.ability === 'III+') ? 0
    : state.ability === 'Level II' ? -5 : -10;
  const midLen = Math.round(hCm + weightMult + skillsOffset);
  const lMin   = Math.round((midLen - 5) / 5) * 5;
  const lMax   = Math.round((midLen + 5) / 5) * 5;

  const stab = state.stability;
  let construction, tipDesign, tailDesign, sidecut, camberLabel;
  if (stab < 0.33) {
    construction = 'Aspen core · 2× Titanal'; tipDesign = 'Early-rise rocker'; tailDesign = 'Flat';           sidecut = '16 – 18 m'; camberLabel = 'Medium';
  } else if (stab > 0.66) {
    construction = 'Paulownia core · Carbon stringers'; tipDesign = 'Progressive rocker'; tailDesign = 'Early-rise rocker'; sidecut = '14 – 16 m'; camberLabel = 'Low / early-rise';
  } else {
    construction = 'Aspen core · 1× Titanal'; tipDesign = 'Early-rise rocker'; tailDesign = 'Low rocker'; sidecut = '17 – 19 m'; camberLabel = 'Medium';
  }
  const pkg = stab < 0.33 ? 'Ultra' : stab > 0.66 ? 'Essential' : 'Silver';

  return {
    lengthRange: [lMin, lMax], lengthMid: midLen,
    waistRange:  [wMin, wMax], waistMid:  Math.round((wMin + wMax) / 2),
    sidecut, tipDesign, tailDesign, construction, camber: camberLabel, pkg,
  };
}

// ── board data (SkierDNA.dc.html, verbatim) ──────────────────────────────────────
// The board owns every word and option list. These are copied exactly from the
// board script so the presentation matches it 1:1.
const BOARD_AGES  = ['Under 30', '30 to 49', '50 to 64', '65 and up'];
const BOARD_JOINTS = ['Knees', 'Hips', 'Lower back', 'Ankles', 'Nothing to report'];
const BOARD_YEARS = ['A few seasons', '5 to 15 years', 'More than 15', 'Since I could walk'];
const BOARD_TERR = [
  { label: 'Groomers', note: 'First chair, fresh corduroy, carving at speed', value: 'groomers' },
  { label: 'The whole mountain', note: 'Bumps, trees, whatever is good that day', value: 'whole_mountain' },
  { label: 'Bowls and off-piste', note: 'Open faces, storm days, the long hike', value: 'bowls_offpiste' },
  { label: 'Backcountry, cat and heli', note: 'Earning or flying to the way down', value: 'backcountry' }];
const BOARD_TURNS = [
  { label: 'Short and quick', note: 'Tight turns down the fall line', path: 'M60 8 C96 22 96 34 60 48 C24 62 24 74 60 88 C96 102 96 114 60 128 C24 142 24 154 60 168 C96 182 96 194 60 212' },
  { label: 'Round and medium', note: 'Even, rhythmic arcs', path: 'M60 8 C112 30 112 62 60 84 C8 106 8 138 60 160 C112 182 112 200 70 212' },
  { label: 'Long and fast', note: 'Big arcs, room to run', path: 'M40 8 C118 40 118 110 60 130 C6 150 4 196 30 212' },
  { label: 'All of the above', note: 'Depends on the day and the snow', path: 'M60 8 C92 20 92 32 60 44 C28 56 28 68 60 80 C116 104 116 150 60 172 C20 188 26 204 50 212' }];
const BOARD_SNOW = [
  { label: 'Hard pack and chalk', note: 'Firm mornings, wind-buffed faces' },
  { label: 'Whatever falls', note: 'You ski what the day gives you' },
  { label: 'Deep storm days', note: 'You set an alarm for the snow report' },
  { label: 'Spring corn', note: 'Late starts, long sunny laps' }];
const BOARD_FEEL = [
  { label: 'Quick and lively', note: 'Snappy edge to edge, eager to turn' },
  { label: 'Calm and quiet', note: 'Smooth through chop and crud' },
  { label: 'Locked in at speed', note: 'Stable, no flutter, holds the line' },
  { label: 'Light and easy', note: 'Less effort, longer days' }];
const BOARD_GOALS = [
  { label: 'Longer days, less fatigue', note: 'Easier on the body, more runs' },
  { label: 'Confidence in steeps and trees', note: 'Tighter terrain without the worry' },
  { label: 'One ski for everything', note: 'Every day, every condition' },
  { label: 'A dream trip', note: 'Heli, cat or a big-mountain week' }];
const BOARD_CH = ['', 'Chapter 1 · You', 'Chapter 2 · Your history', 'Chapter 3 · Your mountain', 'Chapter 4 · Your turn', 'Chapter 5 · Your snow', 'Chapter 6 · How it should feel', 'Chapter 7 · Your season'];
const BOARD_Q = ['', 'How tall are you, and what do you weigh?', 'Anything your skis should look after?', 'Picture a perfect day. Where are you?', 'Now your favorite run. What do your turns look like?', 'What snow gets you out of bed early?', 'When it is going well, how does the ski feel under you?', 'What would make this your best season?'];
const BOARD_WHY = ['', 'Length starts with height and stiffness starts with weight. Only your ski designer sees these numbers.',
  'A softer tip and an easier release take strain off knees, hips and ankles. It is one of the reasons people come to us.',
  'Terrain sets the waist width and the profile more than any other answer.',
  'This is your sidecut radius. Short turns want a tighter arc; long ones want room.',
  'Float and edge grip trade against each other. Your snow tells me where to set the balance.',
  'This sets the flex pattern and how the tail finishes a turn.',
  'This is what we will talk about first on our call.'];
const BOARD_ROUTE = ['You', 'History', 'Mountain', 'Turn', 'Snow', 'Feel', 'Season', 'Your skis'];
const BOARD_RADII = [15.0, 19.0, 24.5, 20.4];

// Answer mapping (section 3): board index/label → existing engine fields.
const YEARS_TO_ABILITY = { 'A few seasons': 'Level I', '5 to 15 years': 'Level II', 'More than 15': 'Level III', 'Since I could walk': 'III+' };
const TERRAINCARD_TO_TERRAIN = [['groomed'], ['groomed', 'moguls', 'trees', 'bowls'], ['bowls', 'trees'], ['backcountry']];
const SNOW_TO_DAYTYPES = ['hard_firm', 'everyday', 'powder', 'everyday'];
const FEEL_TO_STABILITY = [0.70, 0.35, 0.15, 0.85];

// Rewrite the derived engine fields from the current board answers. Called after
// any board answer changes and before computeSpec is read, so the engine math and
// the saved `state` stay consistent with the board selections.
function mapBoardToEngine(state) {
  state.ability = YEARS_TO_ABILITY[state.years] || 'Level II';
  state.terrain = (TERRAINCARD_TO_TERRAIN[state.terrainCard] || ['groomed']).slice();
  const day = [SNOW_TO_DAYTYPES[state.snow] || 'everyday'];
  if (state.terrainCard === 3 && day.indexOf('touring') < 0) day.push('touring');
  state.dayTypes = day;
  state.stability = FEEL_TO_STABILITY[state.feel] != null ? FEEL_TO_STABILITY[state.feel] : 0.35;
  state.personalNotes = composePersonalNotes(state);
  return state;
}

function composePersonalNotes(state) {
  const parts = [];
  const jn = (state.joints || []).filter(j => j !== 'Nothing to report').map(j => j.toLowerCase());
  if (jn.length) parts.push(`Look after: ${jn.join(' and ')}.`);
  if (state.goal) parts.push(`Goal: ${state.goal}.`);
  if (state.questions && state.questions.length) parts.push(`Questions for the call: ${state.questions.join(' | ')}`);
  return parts.join(' ');
}

// ── unit helpers ─────────────────────────────────────────────────────────────────
function heightCm(state) {
  if (state.heightUnit === 'ft') {
    const ft = parseFloat(state.heightVal) || 0, inc = parseFloat(state.heightIn) || 0;
    return (ft > 0 || inc > 0) ? Math.round(ft * 30.48 + inc * 2.54) : 183;
  }
  const n = parseFloat(state.heightVal) || 0;
  return n > 0 ? Math.round(n) : 183;
}
function weightKg(state) {
  const n = parseFloat(state.weightVal) || 0;
  if (n <= 0) return 82;
  return state.weightUnit === 'kg' ? Math.round(n) : Math.round(n / 2.20462);
}
function heightLabel(state) {
  if (state.heightUnit === 'ft') {
    const ft = parseInt(state.heightVal, 10) || 0, inc = parseInt(state.heightIn, 10) || 0;
    return `${ft} ft ${inc} in`;
  }
  return `${parseInt(state.heightVal, 10) || 0} cm`;
}
function weightLabel(state) {
  return `${parseInt(state.weightVal, 10) || 0} ${state.weightUnit}`;
}

// ── refineSpec (section 4): one spec, two sources ────────────────────────────────
// Length and waist come from computeSpec() (existing math). Radius, tip, tail and
// stiffness/flex come from the board's own formulas. Every readout and the saved
// design read from this, so board copy that names a number never re-derives it.
function refineSpec(state, spec) {
  const waist  = spec.waistMid;
  const radius = BOARD_RADII[state.turnShape] != null ? BOARD_RADII[state.turnShape] : 19.0;
  const wKg    = weightKg(state);
  const base   = wKg < 65 ? 0 : wKg < 85 ? 1 : wKg < 100 ? 2 : 3;
  const feelAdj = state.feel === 2 ? 1 : state.feel === 3 ? -1 : 0;
  const nothing = (state.joints || []).indexOf('Nothing to report') >= 0;
  const jointAdj = ((state.joints || []).length && !nothing) ? -1 : 0;
  const lvl    = Math.max(0, Math.min(3, base + feelAdj + jointAdj));
  const STIFF  = ['Medium-', 'Medium', 'Medium+', 'Stiff'];
  const FLEX   = ['Even tip to tail', 'Balanced, tail slightly stiffer than tip', 'Stiffer through the tail', 'Soft and even'];
  return Object.assign({}, spec, {
    radius: Math.round(radius * 10) / 10,
    tip: waist + 33,
    tail: waist + 19,
    stiffLvl: lvl,
    stiffness: STIFF[lvl],
    flex: FLEX[Math.max(0, Math.min(3, state.feel))],
  });
}

function selectMaterialsForPole(materials, target) {
  const cats   = ['core', 'topsheet', 'base', 'sidewall', 'edge', 'laminate'];
  const result = {};
  cats.forEach(cat => {
    let pool = (materials || []).filter(m => m.category === cat);
    if (!pool.length) return;
    const sqDist = m => {
      const dd = (m.damp_factor   - target.damp)   * target.wd;
      const df = (m.flex_factor   - target.flex)   * target.wf;
      const ds = (m.speed_factor  - target.speed)  * target.ws;
      const dw = (m.weight_factor - target.weight) * target.ww;
      return dd*dd + df*df + ds*ds + dw*dw;
    };
    result[cat] = pool.slice().sort((a, b) => sqDist(a) - sqDist(b))[0];
  });
  return result;
}

function computePersonalities(state, spec, materials) {
  const hasPowder = state.dayTypes.indexOf('powder') >= 0 || state.dayTypes.indexOf('touring') >= 0;
  const hasHard   = state.dayTypes.indexOf('hard_firm') >= 0;
  const stab      = state.stability;
  const isStable  = stab < 0.4, isLight = stab > 0.6;

  const poleTargets = [
    { damp: stab*10, flex: stab*10, speed: hasPowder?4:hasHard?7:5, weight: hasPowder?3:hasHard?6:5, wd:2, wf:2, ws:1, ww:1 },
    { damp: hasPowder?3:hasHard?6:5, flex: hasPowder?3:hasHard?8:5, speed: hasPowder?5:hasHard?9:7, weight: hasPowder?2:hasHard?5:4, wd:1, wf:2, ws:2, ww:2 },
    { damp: 3, flex: 5, speed: 9, weight: 3, wd:1, wf:1, ws:3, ww:2 },
  ];
  const poleMats = poleTargets.map(t => selectMaterialsForPole(materials, t));

  const matDiffs = mats => {
    const out = [];
    ['core', 'laminate', 'sidewall', 'base'].forEach(k => {
      const m = mats[k];
      if (m) out.push(m.name + (m.sub_category ? ' · ' + m.sub_category : ''));
    });
    return out.length ? out : null;
  };

  return [
    {
      id: 0,
      tagline: isStable ? 'Planted and powerful.' : isLight ? 'Quick and playful.' : 'Balanced and versatile.',
      desc: isStable
        ? "Built for maximum edge hold and power transfer on firm snow. You'll feel planted at speed, with energy that pushes back when you load the edge."
        : isLight
        ? "Light swing weight, quick initiation, and a lively feel that makes every turn a conversation with the snow."
        : "A midpoint that keeps options open — enough damp for fast groomer runs, light enough to stay playful in softer conditions.",
      diffs: matDiffs(poleMats[0]) || (isStable
        ? ['2× Titanal laminate', `Medium camber · ${spec.sidecut}`, 'Aspen core']
        : isLight
        ? ['Carbon stringers, no metal', 'Early-rise tip/tail', 'Paulownia core']
        : ['1× Titanal + damping layer', `Medium camber · ${spec.sidecut}`, 'Aspen / ash core']),
      selectedMaterials: poleMats[0],
    },
    {
      id: 1,
      tagline: hasPowder ? 'Float and forgiveness.' : hasHard ? 'Precision carver.' : 'All-mountain performance.',
      desc: hasPowder
        ? "Optimized for soft conditions — materials chosen for float, a light swing weight, and control when you punch through into crud."
        : hasHard
        ? "Narrow waist and full-camber design with materials that maximize edge hold. Turn initiation is deliberate and precise — exactly what you want when edges matter."
        : "A terrain-matched build tuned for mixed conditions, optimized for where you actually ski most.",
      diffs: matDiffs(poleMats[1]) || (hasPowder
        ? ['Full rocker tip/tail', `${spec.waistRange[0]+4}–${spec.waistRange[1]+4} mm waist`, 'Paulownia core, light swing weight']
        : ['Full camber platform',  `${spec.waistRange[0]-4}–${spec.waistRange[1]-4} mm waist`, '2× Titanal, edge hold priority']),
      selectedMaterials: poleMats[1],
    },
    {
      id: 2,
      tagline: 'Active and responsive.',
      desc: 'A tighter-radius, more responsive build that executes every turn decision immediately. For skiers who stay active and never let the mountain do the driving.',
      diffs: matDiffs(poleMats[2]) || ['Shorter sidecut radius', 'Livelier flex pattern', 'Carbon / glass hybrid layup'],
      selectedMaterials: poleMats[2],
    },
  ];
}

// ── multi-design helpers ────────────────────────────────────────────────────────
function startNewDesign(state) {
  const keep = {
    email:         state.email,
    klaviyoOptIn:  state.klaviyoOptIn,
    savedDesigns:  state.savedDesigns,
  };
  Object.assign(state, makeState(), keep);
  state.designId        = null;
  state.showDesignPicker = false;
  state.act             = 1;
}

function openDesign(state, config, designId, scheduleRender) {
  const apiBase = config.settings?.apiBase || '';
  if (!apiBase) return;
  const savedDesigns = state.savedDesigns;
  fetch(`${apiBase}/api/designs/${encodeURIComponent(designId)}`)
    .then(r => r.ok ? r.json() : null)
    .then(data => {
      if (!data || !data.state) return;
      Object.assign(state, data.state);
      state.savedDesigns    = savedDesigns;
      state.designId        = designId;
      state.showDesignPicker = false;
      state.act             = 5;
      scheduleRender();
    })
    .catch(() => {});
}

function renderDesignPicker(state, config) {
  const designs = state.savedDesigns || [];
  const rows = designs.map(d => {
    let dateStr = '';
    if (d.createdAt) {
      try { dateStr = new Date(d.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }); }
      catch (e) { dateStr = d.createdAt; }
    }
    return `
      <div class="sd-design-row">
        <div class="sd-design-row-info">
          <div class="sd-design-row-label">${esc(d.label || 'Custom design')}</div>
          ${d.personality ? `<div class="sd-body">${esc(d.personality)}</div>` : ''}
          ${dateStr ? `<div class="sd-hint">${esc(dateStr)}</div>` : ''}
        </div>
        <button class="sd-btn sd-btn--ghost sd-btn--sm" data-sd-action="open-design" data-value="${esc(d.id)}">
          Edit →
        </button>
      </div>`;
  }).join('');

  return `
    <div class="sd-act sd-act--picker">
      <div class="sd-picker-col">
        <div class="sd-eyebrow">Welcome back</div>
        <h1 class="sd-h1">Your saved designs</h1>
        <p class="sd-body">Pick up where you left off, or start something new.</p>
        <div class="sd-design-list">${rows}</div>
        <hr class="sd-divider"/>
        <button class="sd-btn ${btnCls(config.settings.buttonContinue)}" data-sd-action="new-design">
          + Start a new design
        </button>
      </div>
    </div>`;
}

// ── arrival (board step 0) ──────────────────────────────────────────────────────
// Dark full-bleed hero: Anna byline, "Pull up a stool. Let's design your skis.",
// the intro paragraph, first-name field and "Let's begin". Board owns the copy;
// the hero photo, avatar, name and role are merchant content (section settings).
function renderArrival(state, config) {
  const hero = config.hero || {};
  const designerName = hero.designerName || 'Anna';
  const designerRole = hero.designerRole || 'Ski designer, Wagner Custom Skis · Telluride';
  const avatarHtml = hero.designerAvatar
    ? `<img src="${esc(hero.designerAvatar)}" alt="" loading="lazy"/>` : '[PHOTO]';
  const heroImgHtml = hero.image
    ? `<img class="sd-hero__img bw" src="${esc(hero.image)}" alt="" aria-hidden="true"/>` : '';

  return `
    <div class="sd-act sd-act--arrive">
      <section class="sd-hero">
        ${heroImgHtml}
        <div class="sd-hero__scrim" aria-hidden="true"></div>
        <div class="wagner-grind wagner-grind--night wagner-grind--above-fold sd-hero__grind" aria-hidden="true"></div>
        <div class="wagner-grind-glint sd-hero__glint" aria-hidden="true"></div>
        <div class="sd-hero__inner">
          <div class="sd-hero__byline">
            <div class="sd-hero__avatar">${avatarHtml}</div>
            <div class="sd-hero__who">
              <div class="sd-hero__name">${esc(designerName)}</div>
              <div class="sd-hero__role">${esc(designerRole)}</div>
            </div>
          </div>
          <h1 class="sd-hero__title">Pull up a stool. <em>Let's design your skis.</em></h1>
          <p class="sd-hero__sub">I'll ask what I would ask if you were standing at my bench in the factory: about you, your mountain and the way you turn. As you answer, a first sketch of your skis takes shape beside us. It is a starting point, not the final design: you can change it, and we finish it together on a call. About six minutes.</p>
          <label class="sd-hero__label" for="sd-name">First, what should I call you?</label>
          <div class="sd-hero__field">
            <input id="sd-name" class="sd-input sd-input--invert" type="text" autocomplete="given-name"
              placeholder="Your first name" value="${esc(state.name)}" data-sd-action="name"/>
            <button class="sd-btn sd-btn--begin" data-sd-action="begin">Let's begin</button>
          </div>
          <p class="sd-hero__foot">Questions written by our ski designers. Your answers go to Anna, who calls you before anything is built.</p>
        </div>
      </section>
    </div>`;
}

// ── Anna framing (fitting steps) ────────────────────────────────────────────────
// Board: Anna's "A" monogram, the chapter label, her italic acknowledgement of the
// previous answer, the question and "Why I ask".
function renderAnnaHead(v) {
  return `
    <div class="sd-anna">
      <div class="sd-anna__avatar" aria-hidden="true">A</div>
      <div class="sd-anna__body">
        <p class="sd-anna__chapter">${esc(v.chapter)}</p>
        ${v.ack ? `<p class="sd-anna__ack">${esc(v.ack)}</p>` : ''}
      </div>
    </div>
    <h1 class="sd-step__q">${esc(v.question)}</h1>
    <p class="sd-step__why"><strong>Why I ask:</strong> ${esc(v.why)}</p>`;
}

// ── fitting steps 1–7 (board) ────────────────────────────────────────────────────
function sdChip(label, on, action, idx, cls) {
  return `<button class="sd-chip${cls ? ' ' + cls : ''}${on ? ' is-on' : ''}" data-sd-action="${action}" data-index="${idx}" aria-pressed="${on}">${esc(label)}</button>`;
}

// Step 1 · You — height + weight steppers (US units default, decision 1) + age chips
function stepYou(state) {
  const unit = state.heightUnit; // 'ft' | 'cm'; weight unit mirrors (ft→lb, cm→kg)
  const heightBig = unit === 'ft'
    ? `<span class="sd-stepper__num">${parseInt(state.heightVal, 10) || 0}</span><span class="sd-stepper__u">ft</span> <span class="sd-stepper__num">${parseInt(state.heightIn, 10) || 0}</span><span class="sd-stepper__u">in</span>`
    : `<span class="sd-stepper__num">${parseInt(state.heightVal, 10) || 0}</span><span class="sd-stepper__u">cm</span>`;
  const weightBig = `<span class="sd-stepper__num">${parseInt(state.weightVal, 10) || 0}</span><span class="sd-stepper__u">${esc(state.weightUnit)}</span>`;
  const ageChips  = BOARD_AGES.map((l, i) => sdChip(l, state.ageRange === l, 'age-pick', i)).join('');
  return `
    <div class="sd-you-units" role="group" aria-label="Units">
      <button class="sd-unit-toggle${unit === 'ft' ? ' is-on' : ''}" data-sd-action="units-toggle" data-value="ft" aria-pressed="${unit === 'ft'}">ft · lb</button>
      <button class="sd-unit-toggle${unit === 'cm' ? ' is-on' : ''}" data-sd-action="units-toggle" data-value="cm" aria-pressed="${unit === 'cm'}">cm · kg</button>
    </div>
    <div class="sd-you-grid">
      <div class="sd-stepper">
        <div class="sd-stepper__label">HEIGHT</div>
        <div class="sd-stepper__row">
          <button class="sd-stepper__btn" data-sd-action="height-step" data-dir="down" aria-label="Less height">−</button>
          <span class="sd-stepper__val">${heightBig}</span>
          <button class="sd-stepper__btn" data-sd-action="height-step" data-dir="up" aria-label="More height">+</button>
        </div>
      </div>
      <div class="sd-stepper">
        <div class="sd-stepper__label">WEIGHT</div>
        <div class="sd-stepper__row">
          <button class="sd-stepper__btn" data-sd-action="weight-step" data-dir="down" aria-label="Less weight">−</button>
          <span class="sd-stepper__val">${weightBig}</span>
          <button class="sd-stepper__btn" data-sd-action="weight-step" data-dir="up" aria-label="More weight">+</button>
        </div>
      </div>
    </div>
    <p class="sd-step__sub">Your age</p>
    <div class="sd-chips">${ageChips}</div>`;
}

// Step 2 · History — joints (multi, "Nothing to report" exclusive) + years skiing
function stepHistory(state) {
  const joints = BOARD_JOINTS.map((l, i) => sdChip(l, state.joints.indexOf(l) >= 0, 'joint-toggle', i)).join('');
  const years  = BOARD_YEARS.map((l, i) => sdChip(l, state.years === l, 'years-pick', i)).join('');
  return `
    <p class="sd-step__sub">Anything to look after? Choose any</p>
    <div class="sd-chips">${joints}</div>
    <p class="sd-step__sub">How long have you been skiing?</p>
    <div class="sd-chips">${years}</div>`;
}

// Step 3 · Mountain — regions (decision 2, above) + terrain cards (greyscale unselected)
function stepMountain(state, config) {
  // Board's canonical six (decision 2). A merchant list overrides only when it
  // supplies the full set; a partial legacy list falls back to the board's six.
  const regionDefs = (config.regions && config.regions.length >= 4) ? config.regions : [
    { label: 'Western NA', value: 'western_na' }, { label: 'Eastern NA', value: 'eastern_na' },
    { label: 'Europe', value: 'europe' }, { label: 'Asia', value: 'asia' },
    { label: 'South America', value: 'sa' }, { label: 'Australia / NZ', value: 'anz' }];
  const rCount = state.regions.length;
  const regions = regionDefs.map(rg => {
    const on = state.regions.indexOf(rg.value) >= 0;
    const disabled = !on && rCount >= 3;
    return `<button class="sd-chip sd-chip--region${on ? ' is-on' : ''}${disabled ? ' is-disabled' : ''}" data-sd-action="toggle-region" data-value="${esc(rg.value)}" aria-pressed="${on}"${disabled ? ' disabled' : ''}>${esc(rg.label)}</button>`;
  }).join('');
  const cards = BOARD_TERR.map((t, i) => {
    const on  = state.terrainCard === i;
    const img = (config.terrain && config.terrain[i] && config.terrain[i].image) ? config.terrain[i].image : '';
    const imgHtml = img ? `<img src="${esc(img)}" alt="" loading="lazy"/>` : '<span class="sd-tcard__ph" aria-hidden="true"></span>';
    return `<button class="sd-tcard${on ? ' is-on' : ''}" data-sd-action="terrain-pick" data-index="${i}" aria-pressed="${on}">
        <span class="sd-tcard__img">${imgHtml}</span>
        <span class="sd-tcard__cap"><strong>${esc(t.label)}</strong><span>${esc(t.note)}</span></span>
      </button>`;
  }).join('');
  return `
    <p class="sd-step__sub">Where do you ski most?</p>
    <div class="sd-chips">${regions}</div>
    <div class="sd-tcards">${cards}</div>`;
}

// Step 4 · Turn — four turn-path drawings (board SVG paths verbatim)
function stepTurn(state) {
  const cards = BOARD_TURNS.map((t, i) => {
    const on = state.turnShape === i;
    return `<button class="sd-turn${on ? ' is-on' : ''}" data-sd-action="turn-pick" data-index="${i}" aria-pressed="${on}">
        <svg viewBox="0 0 120 220" class="sd-turn__svg" aria-hidden="true"><rect x="0" y="0" width="120" height="220" fill="#eef1f2"></rect><path d="${t.path}" fill="none" stroke="#1a3a5c" stroke-width="2.5" stroke-linecap="round"></path></svg>
        <strong class="sd-turn__label">${esc(t.label)}</strong>
        <span class="sd-turn__note">${esc(t.note)}</span>
      </button>`;
  }).join('');
  return `<div class="sd-turns">${cards}</div>`;
}

// Steps 5–7 · Snow / Feel / Season — two-column option cards
function stepList(state, st) {
  const arr    = st === 5 ? BOARD_SNOW : st === 6 ? BOARD_FEEL : BOARD_GOALS;
  const action = st === 5 ? 'snow-pick' : st === 6 ? 'feel-pick' : 'goal-pick';
  const sel    = st === 5 ? state.snow : st === 6 ? state.feel : BOARD_GOALS.findIndex(g => g.label === state.goal);
  const cards  = arr.map((o, i) => {
    const on = sel === i;
    return `<button class="sd-lcard${on ? ' is-on' : ''}" data-sd-action="${action}" data-index="${i}" aria-pressed="${on}">
        <strong>${esc(o.label)}</strong><span>${esc(o.note)}</span>
      </button>`;
  }).join('');
  return `<div class="sd-lcards">${cards}</div>`;
}

function renderFitting(state, config) {
  const v  = computeBoard(state);
  const st = v.st;
  let body = '';
  if (st === 1)      body = stepYou(state);
  else if (st === 2) body = stepHistory(state);
  else if (st === 3) body = stepMountain(state, config);
  else if (st === 4) body = stepTurn(state);
  else               body = stepList(state, st);
  const nextLabel = st === 7 ? 'See my first sketch' : 'Continue';
  return `
    <div class="sd-act sd-act--fitting">
      <div class="sd-fitting">
        <main class="sd-step">
          ${renderAnnaHead(v)}
          ${body}
          <div class="sd-step__nav">
            <button class="sd-step__back" data-sd-action="prev-step">Back</button>
            <button class="sd-step__next" data-sd-action="next-step">${nextLabel}</button>
          </div>
        </main>
        ${renderAsideSketch(state, v)}
      </div>
    </div>`;
}

// ── Loading ────────────────────────────────────────────────────────────────────
function renderLoading(extended) {
  const hint = extended
    ? '<p class="sd-hint sd-loading-hint">Crafting your builds<span class="sd-loading-dots"><span>.</span><span>.</span><span>.</span></span></p>'
    : '<p class="sd-hint sd-loading-hint">Shaping your ski…</p>';
  return `
    <div class="sd-act sd-act--loading">
      <div class="sd-split">
        <div class="sd-loading-ski">
          <div class="sd-skel sd-skel--ski"></div>
          ${hint}
        </div>
        <div class="sd-loading-content">
          <div class="sd-skel sd-skel--title"></div>
          <div class="sd-skel-cards">
            <div class="sd-skel sd-skel--card"></div>
            <div class="sd-skel sd-skel--card"></div>
            <div class="sd-skel sd-skel--card"></div>
          </div>
          <div class="sd-skel sd-skel--block"></div>
          <div class="sd-skel-row">
            <div class="sd-skel sd-skel--half"></div>
            <div class="sd-skel sd-skel--half"></div>
          </div>
        </div>
      </div>
    </div>`;
}

// ── spec render diagram (board / Wagner proposal style) ──────────────────────────
// Horizontal top view with tip/waist/tail/radius/length callouts + a camber-rocker
// profile. Landscape viewBox so width:100% gives a sane height (the old vertical
// renderSkiSVG stretched to ~2000px tall in the Specs figure).
function renderSpecDiagram(state, spec, r) {
  const len   = Math.round(state.selectedLength != null ? state.selectedLength : spec.lengthMid);
  const waist = Math.round(state.selectedWaist  != null ? state.selectedWaist  : spec.waistMid);
  const rad   = (state.selectedRadius != null ? state.selectedRadius : r.radius);
  const tipMm = waist + 33, tailMm = waist + 19;

  const CY = 140, tipX = 70, tailX = 690, waistX = 380, k = 0.16;
  const th = tipMm * k, wh = waist * k, lh = tailMm * k;
  const INK = '#0b1118', NAVY = '#1a3a5c', DIM = '#59616a';

  const outline = [
    `M ${tipX} ${CY}`,
    `C ${tipX+8} ${CY-th} ${tipX+26} ${CY-th} ${tipX+50} ${CY-th}`,
    `C ${tipX+180} ${CY-th} ${waistX-150} ${CY-wh} ${waistX} ${CY-wh}`,
    `C ${waistX+150} ${CY-wh} ${tailX-180} ${CY-lh} ${tailX-50} ${CY-lh}`,
    `C ${tailX-26} ${CY-lh} ${tailX-8} ${CY-lh} ${tailX} ${CY}`,
    `C ${tailX-8} ${CY+lh} ${tailX-26} ${CY+lh} ${tailX-50} ${CY+lh}`,
    `C ${tailX-180} ${CY+lh} ${waistX+150} ${CY+wh} ${waistX} ${CY+wh}`,
    `C ${waistX-150} ${CY+wh} ${tipX+180} ${CY+th} ${tipX+50} ${CY+th}`,
    `C ${tipX+26} ${CY+th} ${tipX+8} ${CY+th} ${tipX} ${CY}`, 'Z',
  ].join(' ');

  // vertical I-beam measure across the ski thickness at x, label above
  const vmeas = (x, half, label) => `
    <line x1="${x}" y1="${CY-half}" x2="${x}" y2="${CY+half}" stroke="${DIM}" stroke-width="1"/>
    <line x1="${x-4}" y1="${CY-half}" x2="${x+4}" y2="${CY-half}" stroke="${DIM}" stroke-width="1"/>
    <line x1="${x-4}" y1="${CY+half}" x2="${x+4}" y2="${CY+half}" stroke="${DIM}" stroke-width="1"/>
    <text x="${x}" y="${CY-half-8}" text-anchor="middle" fill="${INK}" class="sd-sd-val">${label}</text>`;

  // length measure below the ski
  const LY = CY + lh + 40;
  const lengthMeas = `
    <line x1="${tipX}" y1="${LY}" x2="${tailX}" y2="${LY}" stroke="${DIM}" stroke-width="1"/>
    <line x1="${tipX}" y1="${LY-5}" x2="${tipX}" y2="${LY+5}" stroke="${DIM}" stroke-width="1"/>
    <line x1="${tailX}" y1="${LY-5}" x2="${tailX}" y2="${LY+5}" stroke="${DIM}" stroke-width="1"/>
    <rect x="${waistX-70}" y="${LY-10}" width="140" height="20" fill="#ffffff"/>
    <text x="${waistX}" y="${LY+4}" text-anchor="middle" fill="${INK}" class="sd-sd-cap">LENGTH: ${len} cm</text>`;

  // camber + rocker profile
  const PY = 300;
  const profile = `
    <line x1="${tipX}" y1="${PY}" x2="${tailX}" y2="${PY}" stroke="#c9cfd3" stroke-width="1" stroke-dasharray="4 4"/>
    <path d="M ${tipX} ${PY-11}
             C ${tipX+48} ${PY-2} ${tipX+78} ${PY} ${tipX+112} ${PY}
             C ${waistX-60} ${PY-6} ${waistX+60} ${PY-6} ${tailX-112} ${PY}
             C ${tailX-78} ${PY} ${tailX-48} ${PY-2} ${tailX} ${PY-11}"
          fill="none" stroke="${NAVY}" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="${tipX+112}" y1="${PY-6}" x2="${tipX+112}" y2="${PY+8}" stroke="#c9cfd3" stroke-width="1"/>
    <line x1="${tailX-112}" y1="${PY-6}" x2="${tailX-112}" y2="${PY+8}" stroke="#c9cfd3" stroke-width="1"/>
    <text x="${(tipX+tipX+112)/2}" y="${PY+24}" text-anchor="middle" fill="${DIM}" class="sd-sd-lbl">ROCKER</text>
    <text x="${waistX}" y="${PY+24}" text-anchor="middle" fill="${DIM}" class="sd-sd-lbl">CAMBER</text>
    <text x="${(tailX+tailX-112)/2}" y="${PY+24}" text-anchor="middle" fill="${DIM}" class="sd-sd-lbl">ROCKER</text>`;

  return `
    <svg class="sd-specdiagram" viewBox="0 0 760 350" role="img" aria-label="Spec render: top view with tip ${tipMm} mm, waist ${waist} mm, tail ${tailMm} mm, radius ${Number(rad).toFixed(1)} m, length ${len} cm, and camber-rocker profile">
      <path d="${outline}" fill="${NAVY}" stroke="${INK}" stroke-width="1.6"/>
      ${vmeas(tipX+50, th, tipMm + ' mm')}
      ${vmeas(waistX, wh, waist + ' mm')}
      ${vmeas(tailX-50, lh, tailMm + ' mm')}
      <text x="${waistX}" y="${CY-th-26}" text-anchor="middle" fill="${INK}" class="sd-sd-cap">RADIUS: ${Number(rad).toFixed(1)} m</text>
      ${lengthMeas}
      ${profile}
    </svg>`;
}

// ── results (board step 8) ──────────────────────────────────────────────────────
function resultsSpecs(state, spec, r) {
  const STIFF    = ['Medium-', 'Medium', 'Medium+', 'Stiff'];
  const recLen   = spec.lengthMid, recWaist = spec.waistMid, recRad = r.radius, recStiff = r.stiffLvl;
  const selLen   = state.selectedLength != null ? state.selectedLength : recLen;
  const selWaist = state.selectedWaist  != null ? state.selectedWaist  : recWaist;
  const selRad   = state.selectedRadius != null ? state.selectedRadius : recRad;
  const selStiff = state.selectedStiffness != null ? state.selectedStiffness : recStiff;
  const H = heightLabel(state), W = weightLabel(state);
  const jt = (state.joints || []).filter(j => j !== 'Nothing to report').map(j => j.toLowerCase());
  const jointText = jt.length ? jt.join(' and ') : '';
  const terr = BOARD_TERR[state.terrainCard].label.toLowerCase();
  const snow = BOARD_SNOW[state.snow].label.toLowerCase();
  const turn = BOARD_TURNS[state.turnShape].label.toLowerCase();

  const row = (label, unit, field, val, start, lim, more, less, why, fmt) => {
    const f = fmt || (x => x);
    const off = field === 'radius' ? Math.round((val - start) * 10) / 10 : (val - start);
    const changed = off !== 0;
    const mark   = !changed ? `Anna's starting point` : `Yours. Anna started at ${f(start)}`;
    const effect = off > 0 ? more : off < 0 ? less : 'This is where Anna would start for you.';
    const flag   = Math.abs(off) >= lim ? 'Beyond what Anna would usually suggest for you. Worth talking through.' : '';
    return `
      <div class="sd-specrow">
        <div class="sd-specrow__num">
          <div class="sd-specrow__label">${esc(label)}</div>
          <div class="sd-specrow__val"><span class="sd-specrow__big">${esc(f(val))}</span>${unit ? ` <span class="sd-specrow__u">${esc(unit)}</span>` : ''}</div>
          <div class="sd-specrow__mark" style="color:${changed ? '#a9481f' : '#59616a'}">${esc(mark)}</div>
        </div>
        <div class="sd-specrow__ctrl">
          <button data-sd-action="spec-down" data-field="${field}" aria-label="Less ${esc(label.toLowerCase())}">−</button>
          <button data-sd-action="spec-up" data-field="${field}" aria-label="More ${esc(label.toLowerCase())}">+</button>
          <button class="sd-specrow__reset" data-sd-action="spec-reset" data-field="${field}">Reset</button>
        </div>
        <div class="sd-specrow__copy">
          <div>${esc(effect)}</div>
          <div class="sd-specrow__why"><strong>Why Anna started here:</strong> ${esc(why)}</div>
          ${flag ? `<div class="sd-specrow__flag">${esc(flag)}</div>` : ''}
          <button class="sd-specrow__ask" data-sd-action="spec-ask" data-field="${field}">Ask Anna about this</button>
        </div>
      </div>`;
  };

  const rows = [
    row('LENGTH', 'CM', 'len', selLen, recLen, 6, 'Longer: more stability at speed and more float; a little less quick in tight trees.', 'Shorter: quicker and easier to turn; less stable at speed.', `your height (${H}), your terrain and how you want it to feel.`),
    row('WAIST', 'MM', 'waist', selWaist, recWaist, 10, 'Wider: more float in soft snow; slower edge to edge on hard snow.', 'Narrower: quicker edge to edge and more grip on firm snow; less float.', `${terr} and ${snow}.`),
    row('RADIUS', 'M', 'radius', selRad, recRad, 3, 'Longer radius: bigger, faster arcs; more effort for short turns.', 'Shorter radius: tighter, quicker turns; can feel busy at speed.', `your ${turn} turns.`, x => Number(x).toFixed(1)),
    row('STIFFNESS', '', 'stiff', selStiff, recStiff, 2, 'Stiffer: more hold and stability; more effort and less forgiving.', 'Softer: more forgiving and easier on joints; less hold at speed.', `your weight (${W})${jointText ? ' and your ' + jointText : ''}.`, x => STIFF[Math.max(0, Math.min(3, x))]),
  ].join('');

  const fig = `<figure class="sd-specfig">${renderSpecDiagram(state, spec, r)}<figcaption>Your spec render · from the Wagner design app</figcaption></figure>`;
  return `${fig}<p class="sd-specintro">Try a different number and see what it does. Anna's starting point stays marked; anything you change goes to her as a question, not an order.</p>${rows}`;
}

function resultsMaterials(state, config) {
  const PKG    = ['Essential', 'Silver', 'Ultra'];
  const choice = state.pkgChoice || PKG[0];
  const cards  = PKG.map(nm => {
    const blk   = (config.packageTiers || []).find(p => p.name === nm);
    const blurb = blk && blk.blurb ? blk.blurb : '';
    const on    = choice === nm;
    return `<button class="sd-pkg${on ? ' is-on' : ''}" data-sd-action="pkg-pick" data-value="${esc(nm)}" aria-pressed="${on}">
        <strong>${esc(nm)}</strong>${blurb ? `<span>${esc(blurb)}</span>` : ''}<span class="sd-pkg__price">[PRICE]</span>
      </button>`;
  }).join('');
  const pkgOn  = choice !== 'Essential';
  const LAYERS = [['Topsheet', true], ['Fiberglass', true], ['CarbonWrap', pkgOn], ['Wood core', true], ['Fiberglass', true], ['Aramid', true], [pkgOn ? 'Super Durable Base' : 'Base', true]];
  const layers = LAYERS.map(l => `<li style="color:${l[1] ? '#0b1118' : '#c9cfd3'}">${esc(l[0])}</li>`).join('');
  return `
    <p class="sd-matintro">Every Wagner starts with the same construction. Packages change what goes around the core.</p>
    <div class="sd-pkgs">${cards}</div>
    <div class="sd-layers"><ol class="sd-layers__list">${layers}</ol></div>
    <dl class="sd-matdl">
      <dt>CORE AND CONSTRUCTION</dt>
      <dd>Sugar Maple and Aspen core, fiberglass structural layers and a Carbon Fiber Torsion Box, for a smooth, stable ride and a light feel.</dd>
      <dt>OTHER CORES AND LAMINATES</dt>
      <dd>Your ski designer can suggest others for how you ski. [CONFIRM OPTIONS WITH WAGNER] <button class="sd-inline-ask" data-sd-action="ask-core">Ask Anna</button></dd>
    </dl>`;
}

function resultsGraphics(state, config) {
  const lib    = config.graphicsLibrary || [];
  const cats   = ['All'].concat(lib.map(c => c.name));
  const colIdx = state._graphicCol || 0;
  const chips  = cats.map((label, i) => `<button class="sd-gchip${colIdx === i ? ' is-on' : ''}" data-sd-action="graphic-col" data-index="${i}" aria-pressed="${colIdx === i}">${esc(label)}</button>`).join('');
  let products = [];
  if (colIdx === 0) lib.forEach(c => (c.products || []).forEach(p => products.push(p)));
  else if (lib[colIdx - 1]) products = lib[colIdx - 1].products || [];

  const specOn   = !state.graphic;
  const specTile = `<button class="sd-gtile${specOn ? ' is-on' : ''}" data-sd-action="pick-spec-render" aria-pressed="${specOn}">
      <span class="sd-gtile__img sd-gtile__img--spec" aria-hidden="true"></span>
      <span class="sd-gtile__name">Spec render</span><span class="sd-gtile__note">Default · Wagner design app</span>
    </button>`;
  const tiles = products.map(p => {
    const on  = !!(state.graphic && state.graphic.handle === p.handle);
    const img = p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy"/>` : '';
    return `<button class="sd-gtile${on ? ' is-on' : ''}" data-sd-action="pick-graphic" data-handle="${esc(p.handle)}" aria-pressed="${on}">
        <span class="sd-gtile__img">${img}</span>
        <span class="sd-gtile__name">${esc(p.title)}</span>
      </button>`;
  }).join('');
  const total = lib.reduce((n, c) => n + (c.products ? c.products.length : 0), 0);
  const note  = total ? `${total} graphics from Wagner's library.` : 'Graphics load from Wagner’s library once collections are connected.';
  return `
    <p class="sd-gintro">Your pair starts as the spec render from the Wagner design app. Browse every collection and tap a graphic to put it on your pair; tap the spec render to go back.</p>
    <div class="sd-gchips">${chips}</div>
    <div class="sd-gtiles">${specTile}${tiles}</div>
    <p class="sd-gnote">${esc(note)}</p>
    <p class="sd-gcustom">Have your own artwork or an idea? <button class="sd-inline-ask" data-sd-action="ask-art">Add it to your questions</button> <span class="sd-bracket">[CONFIRM CUSTOM ARTWORK OFFER]</span></p>`;
}

function resultsSaveBlock(state) {
  if (state.saveState === 'saving')  return `<p class="sd-save-status" aria-live="polite">Saving your design…</p>`;
  if (state.saveState === 'saved')   return `<p class="sd-save-status" aria-live="polite">Saved — we emailed it to ${esc(state.email)}.</p>`;
  if (state.saveState === 'pending') return `<p class="sd-save-status" aria-live="polite">Got it — we'll be in touch at ${esc(state.email)}.</p>`;
  const err = state.errors.email ? `<p class="sd-save-err" role="alert">${esc(state.errors.email)}</p>` : '';
  return `
    <label class="sd-qaside__ql" for="sd-email">Or keep this sketch and your questions</label>
    <div class="sd-qaside__qrow">
      <input id="sd-email" type="email" autocomplete="email" placeholder="you@example.com" value="${esc(state.email)}" data-sd-action="email"/>
      <button data-sd-action="save-submit">Save</button>
    </div>
    ${err}
    <label class="sd-qaside__news"><input type="checkbox" data-sd-action="klaviyo-opt"${state.klaviyoOptIn ? ' checked' : ''}/> Also send me Wagner news. Optional.</label>`;
}

function renderResults(state, config, spec) {
  const v     = computeBoard(state);
  const r     = v.r;
  const name  = v.nm;
  const greet = name ? `${name}, here is` : 'Here is';
  const len   = state.selectedLength || spec.lengthMid;
  const tsName = (state.graphic && state.graphic.title) ? state.graphic.title : 'Spec render';
  const skiH  = Math.round(620 * len / 195);

  // Decision 5: show the stability-matched personality narrative as Anna's closing
  // when it returns; board closing text is the fallback.
  computePersonalities(state, spec, config.materials || []); // computed silently; saved with the design
  const narr    = state.personalityNarratives;
  const closing = (narr && narr[0] && narr[0].desc) ? narr[0].desc : v.closing;

  const TABS = ['Specs', 'Materials', 'Graphics'];
  const tabsHtml = TABS.map((label, i) =>
    `<button role="tab" class="sd-rtab${state.tab === i ? ' is-on' : ''}" aria-selected="${state.tab === i}" data-sd-action="result-tab" data-index="${i}">${esc(label)}</button>`).join('');
  let tabBody = '';
  if (state.tab === 0)      tabBody = resultsSpecs(state, spec, r);
  else if (state.tab === 1) tabBody = resultsMaterials(state, config);
  else                      tabBody = resultsGraphics(state, config);

  const qs = state.questions || [];
  const questionsHtml = qs.length
    ? qs.map(q => `<li>${esc(q)}</li>`).join('')
    : '<li class="sd-q-empty">Nothing yet. Tap “Ask Anna about this” on anything you want to talk through.</li>';

  return `
    <div class="sd-act sd-act--results">
      <section class="sd-reveal__head">
        <div class="sd-reveal__headmain">
          <p class="sd-reveal__eyebrow">Your Skier DNA · First sketch, not your final skis</p>
          <h1 class="sd-reveal__title">${esc(greet)} <em>your starting point.</em></h1>
          <p class="sd-reveal__intro">I sketched this from your answers. Push on it: change the numbers, try the build options, put a topsheet on it, and note anything you want to ask. Then we design the final pair together on a call. Nothing is built until you approve it.</p>
        </div>
        <button class="sd-btn sd-btn--dark sd-reveal__cta" data-sd-action="open-book">Schedule a Call with Anna</button>
      </section>
      <div class="sd-reveal__body">
        <div class="sd-pair-col">
          <p class="sd-pair-col__eyebrow">Your pair · ${esc(tsName)}</p>
          <div class="sd-pair-stage" style="--sd-ski-h:${skiH}px">${renderPair(state, spec)}</div>
          <p class="sd-pair-col__cap">Drawn to scale at ${len} cm, as the Wagner design app renders it. Pick a graphic to preview it on your pair.</p>
        </div>
        <main class="sd-reveal__main">
          <div class="sd-rtabs" role="tablist" aria-label="Explore your skis">${tabsHtml}</div>
          <div class="sd-rtab-body">${tabBody}</div>
        </main>
        <aside class="sd-qaside" aria-label="Your questions and next step">
          <p class="sd-qaside__eyebrow">Your Skier DNA</p>
          <p class="sd-qaside__dna">${esc(v.dnaSentence)}</p>
          <p class="sd-qaside__eyebrow">Questions for your call · ${qs.length}</p>
          <ol class="sd-qaside__list">${questionsHtml}</ol>
          <label class="sd-qaside__ql" for="sd-draftq">Ask anything else</label>
          <div class="sd-qaside__qrow">
            <input id="sd-draftq" type="text" placeholder="Your question" value="${esc(state.draftQ)}" data-sd-action="draftq"/>
            <button data-sd-action="add-question">Add</button>
          </div>
          <div class="sd-qaside__anna">
            <div class="sd-qaside__avatar" aria-hidden="true">A</div>
            <p>${esc(closing)} <span class="sd-qaside__sig">Anna · Ski designer</span></p>
          </div>
          <button class="sd-btn sd-btn--dark sd-qaside__call" data-sd-action="open-book">Schedule a Call with Anna</button>
          ${resultsSaveBlock(state)}
          <button class="sd-qaside__restart" data-sd-action="restart">Change an answer</button>
        </aside>
      </div>
    </div>`;
}

// ── Save modal ─────────────────────────────────────────────────────────────────
function renderSaveModal(state, config) {
  const copy = config.copy || {};
  let body;
  if (state.saveState === 'saved') {
    const savedHeading = state.saveIsNew ? 'Your new design is saved.' : 'Your design has been updated.';
    body = `
      <div class="sd-modal-confirm">
        <div class="sd-confirm-icon" aria-hidden="true">✓</div>
        <h3 class="sd-h3">${esc(savedHeading)}</h3>
        <p class="sd-body">We've emailed your design to ${esc(state.email)}.</p>
        <button class="sd-btn ${btnCls(config.settings.buttonBack)}" data-sd-action="close-save">Done</button>
      </div>`;
  } else if (state.saveState === 'pending') {
    body = `
      <div class="sd-modal-confirm">
        <div class="sd-confirm-icon" aria-hidden="true">✓</div>
        <h3 class="sd-h3">Got it — we'll be in touch.</h3>
        <p class="sd-body">We've noted your email at ${esc(state.email)}. A Wagner team member will follow up with your design.</p>
        <button class="sd-btn ${btnCls(config.settings.buttonBack)}" data-sd-action="close-save">Done</button>
      </div>`;
  } else if (state.saveState === 'error') {
    body = `
      <div class="sd-modal-confirm">
        <div class="sd-alert" role="alert">Something went wrong — please try again.</div>
        <button class="sd-btn ${btnCls(config.settings.buttonContinue)} sd-btn--block" data-sd-action="save-submit">Try again</button>
        <div style="text-align:center">
          <button class="sd-btn sd-btn--link" data-sd-action="close-save">Maybe later</button>
        </div>
      </div>`;
  } else if (state.saveState === 'saving') {
    body = `
      <div class="sd-modal-confirm">
        <p class="sd-body sd-loading-hint" style="text-align:center">Saving your design<span class="sd-loading-dots"><span>.</span><span>.</span><span>.</span></span></p>
      </div>`;
  } else {
    const errHtml = state.errors.email
      ? `<div class="sd-alert" role="alert">${esc(state.errors.email)}</div>` : '';
    const suggHtml = (!state.errors.email && state.emailSuggestion)
      ? `<div class="sd-email-suggest">Did you mean <strong>${esc(state.emailSuggestion)}</strong>? <button type="button" class="sd-btn sd-btn--link" data-sd-action="accept-suggestion">Use this</button></div>` : '';
    body = `
      <div class="sd-field">
        <label class="sd-label" for="sd-email">Email address</label>
        <input id="sd-email" class="sd-input${state.errors.email?' is-error':''}"
          type="email" required inputmode="email" autocomplete="email" placeholder="you@email.com"
          value="${esc(state.email)}" data-sd-action="email"/>
        ${errHtml}${suggHtml}
      </div>
      <label class="sd-check-row">
        <input type="checkbox" class="sd-checkbox" data-sd-action="klaviyo-opt"${state.klaviyoOptIn?' checked':''}/>
        <span class="sd-body">Send me occasional ski news and offers.</span>
      </label>
      <button class="sd-btn ${btnCls(config.settings.buttonContinue)} sd-btn--block" data-sd-action="save-submit">
        Save and email me
      </button>
      <div style="text-align:center">
        <button class="sd-btn sd-btn--link" data-sd-action="close-save">Maybe later</button>
      </div>`;
  }
  const subCopy = copy.emailSaveCopy
    ? `<p class="sd-modal-sub">${esc(copy.emailSaveCopy)}</p>` : '';
  return `
    <div class="sd-modal-backdrop" data-sd-action="close-save">
      <div class="sd-modal" role="dialog" aria-modal="true" aria-label="Email me this design" data-sd-modal>
        <div class="sd-modal-header">
          <div><h3 class="sd-h3">Email me this design</h3>${subCopy}</div>
          <button class="sd-modal-close" data-sd-action="close-save" aria-label="Close">×</button>
        </div>
        <div class="sd-modal-body">${body}</div>
      </div>
    </div>`;
}

// ── render ─────────────────────────────────────────────────────────────────────
function render(root, state, config) {
  let spec = null;
  if (state.step === 8) {
    spec = computeSpec(state);
    const r = refineSpec(state, spec);
    if (!state._specInited) {
      state.selectedLength    = spec.lengthMid;
      state.selectedWaist     = spec.waistMid;
      state.selectedRadius    = r.radius;
      state.selectedStiffness = r.stiffLvl;
      state._recLength        = spec.lengthMid;
      state._recWaist         = spec.waistMid;
      state._recRadius        = r.radius;
      state._recStiffness     = r.stiffLvl;
      state._recCamber        = 'medium';
      state._specInited       = true;
      if (!state.pkgChoice) state.pkgChoice = spec.pkg;  // decision 6: preselect computeSpec().pkg
    }
  }

  let actHtml = '';
  if (state.showDesignPicker) {
    actHtml = renderDesignPicker(state, config);
  } else if (state.loading) {
    actHtml = renderLoading(state.loadingExtended);
  } else if (state.step === 0) {
    actHtml = renderArrival(state, config);
  } else if (state.step >= 1 && state.step <= 7) {
    actHtml = renderFitting(state, config);
  } else {
    actHtml = renderResults(state, config, spec);
  }

  const showRoute = !state.showDesignPicker && !state.loading && state.step >= 1 && state.step <= 7;
  const routeHtml = showRoute ? renderRouteBar(computeBoard(state)) : '';

  const resumeCopy = state.resumeSource === 'url'
    ? "We've reopened your saved design — pick up right where you left off."
    : 'We saved your progress. Continue where you left off.';
  const resumeHtml = state.resumeBanner ? `
    <div class="sd-resume-banner">
      <span class="sd-resume-icon" aria-hidden="true">↩</span>
      <span class="sd-body"><strong>Welcome back${state.name ? ', ' + esc(state.name) : ''}.</strong> ${resumeCopy}</span>
      <button class="sd-resume-close" data-sd-action="close-resume" aria-label="Dismiss">×</button>
    </div>` : '';

  const modalsHtml = state.saveModalOpen ? renderSaveModal(state, config) : '';

  const activeId  = document.activeElement && root.contains(document.activeElement) ? document.activeElement.id : null;
  const selStart  = activeId && document.activeElement.tagName === 'INPUT' ? document.activeElement.selectionStart : null;
  const selEnd    = activeId && document.activeElement.tagName === 'INPUT' ? document.activeElement.selectionEnd   : null;
  const scrollTop = root.scrollTop;
  const preserveSel = root.querySelector('.sd-reveal__main');
  const mainScrollTop = preserveSel ? preserveSel.scrollTop : 0;

  root.innerHTML =
    resumeHtml +
    routeHtml +
    `<div class="sd-acts-wrap">${actHtml}</div>` +
    modalsHtml;

  root.scrollTop = scrollTop;
  if (mainScrollTop) {
    const m = root.querySelector('.sd-reveal__main');
    if (m) m.scrollTop = mainScrollTop;
  }
  if (activeId) {
    const el = root.querySelector('#' + activeId);
    if (el) {
      el.focus();
      if (selStart !== null) { try { el.setSelectionRange(selStart, selEnd); } catch (e) {} }
    }
  }
}

// ── event handling ─────────────────────────────────────────────────────────────
// ── results spec steppers ────────────────────────────────────────────────────────
function specBounds(state) {
  const spec = computeSpec(state), r = refineSpec(state, spec);
  return {
    len:    { rec: spec.lengthMid, step: 1,   min: spec.lengthMid - 12, max: spec.lengthMid + 12 },
    waist:  { rec: spec.waistMid,  step: 2,   min: spec.waistMid - 20,  max: spec.waistMid + 20 },
    radius: { rec: r.radius,       step: 0.5, min: Math.round((r.radius - 6) * 10) / 10, max: Math.round((r.radius + 6) * 10) / 10 },
    stiff:  { rec: r.stiffLvl,     step: 1,   min: 0, max: 3 },
  };
}
function specBump(state, field, dir) {
  const b = specBounds(state)[field]; if (!b) return;
  if (field === 'len')         { const v = (state.selectedLength    != null ? state.selectedLength    : b.rec) + dir * b.step; state.selectedLength    = Math.max(b.min, Math.min(b.max, v)); }
  else if (field === 'waist')  { const v = (state.selectedWaist     != null ? state.selectedWaist     : b.rec) + dir * b.step; state.selectedWaist     = Math.max(b.min, Math.min(b.max, v)); }
  else if (field === 'radius') { let v = (state.selectedRadius      != null ? state.selectedRadius     : b.rec) + dir * b.step; v = Math.round(v * 10) / 10; state.selectedRadius = Math.max(b.min, Math.min(b.max, v)); }
  else if (field === 'stiff')  { const v = (state.selectedStiffness != null ? state.selectedStiffness : b.rec) + dir * b.step; state.selectedStiffness = Math.max(0, Math.min(3, v)); }
}
function specReset(state, field) {
  const bs = specBounds(state);
  if (field === 'len')         state.selectedLength    = bs.len.rec;
  else if (field === 'waist')  state.selectedWaist     = bs.waist.rec;
  else if (field === 'radius') state.selectedRadius    = bs.radius.rec;
  else if (field === 'stiff')  state.selectedStiffness = bs.stiff.rec;
}
function specAskText(state, field) {
  const bs = specBounds(state), STIFF = ['Medium-', 'Medium', 'Medium+', 'Stiff'];
  const map = {
    len:    { label: 'length',    unit: 'cm', start: bs.len.rec,    val: state.selectedLength,    f: x => x },
    waist:  { label: 'waist',     unit: 'mm', start: bs.waist.rec,  val: state.selectedWaist,     f: x => x },
    radius: { label: 'radius',    unit: 'm',  start: bs.radius.rec, val: state.selectedRadius,    f: x => Number(x).toFixed(1) },
    stiff:  { label: 'stiffness', unit: '',   start: bs.stiff.rec,  val: state.selectedStiffness, f: x => STIFF[Math.max(0, Math.min(3, x))] },
  }[field];
  if (!map) return '';
  const changed = map.val != null && map.val !== map.start;
  const raw = !changed
    ? `Why ${map.f(map.start)} ${map.unit} for my ${map.label}?`
    : `What would ${map.f(map.val)} ${map.unit} ${map.label} do instead of ${map.f(map.start)}?`;
  return raw.replace(/\s+/g, ' ').replace(' ?', '?').trim();
}
function addQuestion(state, text) {
  const t = (text || '').replace(/\s+/g, ' ').replace(' ?', '?').trim();
  if (t && (state.questions || []).indexOf(t) < 0) {
    state.questions = (state.questions || []).concat([t]);
    state.personalNotes = composePersonalNotes(state);
  }
}
function findGraphic(config, handle) {
  const lib = config.graphicsLibrary || [];
  for (let i = 0; i < lib.length; i++) {
    const p = (lib[i].products || []).find(x => x.handle === handle);
    if (p) return p;
  }
  return null;
}
function openBookDialog(state) {
  const bookDlg = document.getElementById('sd-book-dialog');
  if (!bookDlg) return;
  const spec = computeSpec(state), r = refineSpec(state, spec);
  const len   = state.selectedLength || spec.lengthMid;
  const waist = state.selectedWaist  || spec.waistMid;
  const rad   = (state.selectedRadius != null ? state.selectedRadius : r.radius);
  const summary = `${state.pkgChoice || spec.pkg} package · ${len} cm · ${waist} mm waist · radius ${Number(rad).toFixed(1)} m`;
  const summaryEl = bookDlg.querySelector('.sd-book-dialog__summary');
  if (summaryEl) summaryEl.textContent = summary;
  const iframeEl = document.getElementById('sd-book-iframe');
  if (iframeEl) { const baseUrl = iframeEl.src.split('?')[0]; iframeEl.src = `${baseUrl}?sd_design=${encodeURIComponent(summary)}`; }
  bookDlg.showDialog();
}

// ── event handling (board step model) ────────────────────────────────────────────
function dispatch(e, root, state, config, scheduleRender) {
  const target = e.target.closest('[data-sd-action]');
  if (!target) return;
  const action = target.dataset.sdAction;
  const value  = target.dataset.value;
  const index  = target.dataset.index !== undefined ? parseInt(target.dataset.index, 10) : null;

  const advance = (n) => {
    state.step = n; state.errors = {}; root.scrollTo(0, 0);
    state.personalNotes = composePersonalNotes(state);
    fireAnalytics('dna_step', { step: n, name: BOARD_ROUTE[n - 1] || '' });
    syncDna(state, config);
  };

  switch (action) {
    // arrival
    case 'name':  state.name = target.value; return;
    case 'begin': advance(1); break;

    // step navigation
    case 'prev-step':
      if (state.step === 8) { state.personalityNarratives = null; state.personalityNarrativesLoading = false; state._specInited = false; }
      if (state.step > 0) { state.step--; state.errors = {}; root.scrollTo(0, 0); }
      break;
    case 'next-step':
      if (state.step < 7) { advance(state.step + 1); break; }
      // step 7 → results: loading gate + personality narratives (preserved engine path)
      state.loading = true; state.loadingExtended = false; state.errors = {};
      state.personalityNarratives = null; state.personalityNarrativesLoading = false;
      state.personalNotes = composePersonalNotes(state);
      scheduleRender(); root.scrollTo(0, 0);
      {
        const gate = { timer: false, fetch: false };
        const tryT = () => {
          if (!gate.timer || !gate.fetch) return;
          state.loading = false; state.loadingExtended = false; state.step = 8; state._specInited = false;
          scheduleRender(); fireAnalytics('dna_step', { step: 8, name: 'Your skis' }); syncDna(state, config);
        };
        setTimeout(() => { gate.timer = true; if (!gate.fetch) { state.loadingExtended = true; scheduleRender(); } tryT(); }, 2200);
        fetchPersonalityNarratives(state, config, () => { gate.fetch = true; tryT(); });
      }
      return;

    // step 1 · You
    case 'units-toggle': {
      if (value === state.heightUnit) return;
      if (value === 'cm') {
        state.heightVal = String(heightCm(state)); state.heightIn = ''; state.heightUnit = 'cm';
        state.weightVal = String(weightKg(state)); state.weightUnit = 'kg';
      } else {
        const totIn = Math.round(heightCm(state) / 2.54);
        state.heightVal = String(Math.floor(totIn / 12)); state.heightIn = String(totIn % 12); state.heightUnit = 'ft';
        state.weightVal = String(Math.round(weightKg(state) * 2.20462)); state.weightUnit = 'lb';
      }
      break;
    }
    case 'height-step': {
      const dir = target.dataset.dir === 'up' ? 1 : -1;
      if (state.heightUnit === 'ft') {
        let totIn = (parseInt(state.heightVal, 10) || 0) * 12 + (parseInt(state.heightIn, 10) || 0) + dir;
        totIn = Math.max(48, Math.min(84, totIn));
        state.heightVal = String(Math.floor(totIn / 12)); state.heightIn = String(totIn % 12);
      } else {
        let cm = (parseInt(state.heightVal, 10) || 0) + dir; cm = Math.max(140, Math.min(215, cm)); state.heightVal = String(cm);
      }
      break;
    }
    case 'weight-step': {
      const dir = target.dataset.dir === 'up' ? 1 : -1;
      let n = (parseInt(state.weightVal, 10) || 0) + dir;
      n = state.weightUnit === 'lb' ? Math.max(80, Math.min(330, n)) : Math.max(36, Math.min(150, n));
      state.weightVal = String(n);
      break;
    }
    case 'age-pick': state.ageRange = BOARD_AGES[index]; break;

    // step 2 · History
    case 'joint-toggle': {
      const label = BOARD_JOINTS[index];
      let j = state.joints.slice();
      if (label === 'Nothing to report') j = (j.indexOf(label) >= 0) ? [] : ['Nothing to report'];
      else { j = j.filter(x => x !== 'Nothing to report'); j = (j.indexOf(label) >= 0) ? j.filter(x => x !== label) : j.concat([label]); }
      state.joints = j; mapBoardToEngine(state); break;
    }
    case 'years-pick': state.years = BOARD_YEARS[index]; mapBoardToEngine(state); break;

    // step 3 · Mountain
    case 'toggle-region': {
      const i = state.regions.indexOf(value);
      if (i >= 0) state.regions.splice(i, 1); else if (state.regions.length < 3) state.regions.push(value);
      state.personalNotes = composePersonalNotes(state); break;
    }
    case 'terrain-pick': state.terrainCard = index; mapBoardToEngine(state); break;

    // step 4 · Turn
    case 'turn-pick': state.turnShape = index; state.selectedRadius = BOARD_RADII[index]; break;

    // steps 5–7
    case 'snow-pick': state.snow = index; mapBoardToEngine(state); break;
    case 'feel-pick': state.feel = index; mapBoardToEngine(state); break;
    case 'goal-pick': state.goal = BOARD_GOALS[index].label; state.personalNotes = composePersonalNotes(state); break;

    // results · tabs
    case 'result-tab': state.tab = index; return scheduleRender();

    // results · specs
    case 'spec-up':    specBump(state, target.dataset.field, 1);  break;
    case 'spec-down':  specBump(state, target.dataset.field, -1); break;
    case 'spec-reset': specReset(state, target.dataset.field);    break;
    case 'spec-ask':   addQuestion(state, specAskText(state, target.dataset.field)); break;

    // results · materials
    case 'pkg-pick': state.pkgChoice = value; break;
    case 'ask-core': addQuestion(state, 'Which core and laminates would you suggest for how I ski?'); break;

    // results · graphics
    case 'graphic-col':       state._graphicCol = index; break;
    case 'pick-spec-render':  state.graphic = null; break;
    case 'pick-graphic': {
      const prod = findGraphic(config, target.dataset.handle);
      if (prod) state.graphic = { handle: prod.handle, variantId: prod.variantId || '', title: prod.title, image: prod.image };
      break;
    }
    case 'ask-art': addQuestion(state, 'Can I bring my own artwork or idea for the topsheet?'); break;

    // results · questions
    case 'draftq': state.draftQ = target.value; return;
    case 'add-question': {
      const t = (state.draftQ || '').trim();
      if (t) { addQuestion(state, t); state.draftQ = ''; }
      break;
    }

    // results · email save
    case 'email':       state.email = target.value; state.emailSuggestion = null; return;
    case 'klaviyo-opt': state.klaviyoOptIn = target.checked; return;
    case 'save-submit': state.personalNotes = composePersonalNotes(state); handleSave(state, config, scheduleRender); return;

    case 'restart': state.step = 1; state.errors = {}; root.scrollTo(0, 0); break;

    // booking
    case 'open-book':  openBookDialog(state); return;
    case 'close-book': { const d = document.getElementById('sd-book-dialog'); if (d) d.closeDialog(); return; }

    // picker / resume
    case 'new-design':  startNewDesign(state); state.step = 0; break;
    case 'open-design': openDesign(state, config, value, scheduleRender); return;
    case 'close-resume': state.resumeBanner = false; break;
    case 'accept-suggestion': if (state.emailSuggestion) { state.email = state.emailSuggestion; state.emailSuggestion = null; } break;

    default: return;
  }

  scheduleRender();
}

const EMAIL_ERR = {
  invalid_syntax: 'Please enter a valid email address.',
  disposable:     'Please use a permanent email address.',
  undeliverable:  "We couldn't reach that email domain — please check it.",
};

async function inlineSvgImages(svgEl) {
  const clone = svgEl.cloneNode(true);
  const XLINK = 'http://www.w3.org/1999/xlink';
  await Promise.all([...clone.querySelectorAll('image')].map(async (node) => {
    const href = node.getAttribute('href') || node.getAttributeNS(XLINK, 'href');
    if (!href || href.startsWith('data:')) return;
    try {
      const blob = await (await fetch(href, { mode: 'cors' })).blob();
      const dataUri = await new Promise((res) => {
        const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(blob);
      });
      node.setAttribute('href', dataUri);
      node.removeAttributeNS(XLINK, 'href');
    } catch (_) { /* leave as-is — canvas taint catch will handle it */ }
  }));
  return clone;
}

async function svgToPngDataUrl(svgEl, scale = 2) {
  const clone = await inlineSvgImages(svgEl);   // avoids canvas tainting
  const xml  = new XMLSerializer().serializeToString(clone);
  const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
  const url  = URL.createObjectURL(blob);
  try {
    const img = new Image();
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
    const w = svgEl.viewBox?.baseVal?.width  || img.width  || 1200;
    const h = svgEl.viewBox?.baseVal?.height || img.height || 600;
    const canvas = document.createElement('canvas');
    canvas.width = w * scale; canvas.height = h * scale;
    const ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);
    ctx.drawImage(img, 0, 0, w, h);
    return canvas.toDataURL('image/png');
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function handleSave(state, config, scheduleRender) {
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRe.test(state.email)) {
    state.errors = { email: 'Enter a valid email address.' };
    scheduleRender();
    return;
  }
  state.saveIsNew = !state.designId;
  state.errors = {}; state.saveState = 'saving';
  scheduleRender();
  fireAnalytics('save_design', { klaviyo_opt: state.klaviyoOptIn });

  let image = null;
  try { image = await svgToPngDataUrl(document.querySelector('#sd-design-svg')); } catch (_) {}

  const apiBase = config.settings?.apiBase || '';
  if (apiBase) {
    fetch(`${apiBase}/api/designs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email:               state.email,
        klaviyo_opt:         state.klaviyoOptIn,
        klaviyo_list_id:     config.settings?.klaviyoListId || '',
        shopify_customer_id: config.settings?.shopifyCustomerId || '',
        state:               state,
        spec:                refineSpec(state, computeSpec(state)),
        image,
      }),
    })
      .then(async r => {
        if (r.status === 422) {
          const { reason } = await r.json().catch(() => ({}));
          state.errors.email = EMAIL_ERR[reason] || 'Please check your email address.';
          state.saveState = 'idle';
          scheduleRender();
          return;
        }
        if (!r.ok) throw new Error(r.status);
        const data = await r.json();
        state.designId  = data.design_id;
        state.saveState = 'saved';
        saveSession(state);
        scheduleRender();
      })
      .catch(() => { state.saveState = 'error'; scheduleRender(); });
  } else {
    // Backend not yet configured — capture email client-side only; do not clear session
    state.saveState = 'pending';
    scheduleRender();
  }
}

const SD_EMAIL_DOMAINS = ['gmail.com','yahoo.com','hotmail.com','outlook.com','icloud.com',
                          'aol.com','me.com','live.com','msn.com','comcast.net'];
const SD_EMAIL_TLDS = ['com','net','org','edu','co','io','us','ca'];

function suggestEmail(email) {
  const [local, domain] = (email || '').toLowerCase().split('@');
  if (!domain) return null;
  const near = (val, list) => list.find(c => {
    if (c === val) return false;
    let i = 0, j = 0, edits = 0;
    while (i < val.length && j < c.length) {
      if (val[i] === c[j]) { i++; j++; }
      else {
        edits++;
        if (edits > 1) return false;
        if (val.length > c.length) i++;
        else if (c.length > val.length) j++;
        else { i++; j++; }
      }
    }
    return edits + (val.length - i) + (c.length - j) <= 1;
  });
  const parts = domain.split('.');
  const tld = parts.pop(), base = parts.join('.');
  const fixedDomain = near(domain, SD_EMAIL_DOMAINS);
  if (fixedDomain) return `${local}@${fixedDomain}`;
  const fixedTld = near(tld, SD_EMAIL_TLDS);
  if (fixedTld) return `${local}@${base}.${fixedTld}`;
  return null;
}

function syncDna(state, config) {
  const apiBase = config.settings?.apiBase || '';
  if (!apiBase) return;
  const email = state.email || '';
  const cust  = config.settings?.shopifyCustomerId || '';
  if (!email && !cust) return;
  fetch(`${apiBase}/api/dna-sync`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, shopify_customer_id: cust, state }),
    keepalive: true,
  }).catch(() => {});
}

function fireAnalytics(event, data) {
  if (typeof window.gtag === 'function') window.gtag('event', `skier_dna_${event}`, Object.assign({ event_category: 'skier_dna' }, data || {}));
  if (window.dataLayer) window.dataLayer.push(Object.assign({ event: `skier_dna_${event}` }, data || {}));
}

// ── AI personality narratives ──────────────────────────────────────────────────
function fetchPersonalityNarratives(state, config, onSettled) {
  const url = config.settings?.personalitiesUrl;
  if (!url) { if (onSettled) onSettled(); return; }
  state.personalityNarrativesLoading = true;

  const spec          = computeSpec(state);
  const personalities = computePersonalities(state, spec, config.materials || []);

  const builds = personalities.map(p => {
    const materials = [];
    Object.entries(p.selectedMaterials || {}).forEach(([cat, m]) => {
      if (m) materials.push({ category: cat, name: m.name, tags: m.personality_tags || [] });
    });
    return { id: p.id, materials };
  });

  const payload = {
    skier: {
      name:       state.name,
      regions:    state.regions,
      dayTypes:   state.dayTypes,
      terrain:    state.terrain,
      stability:  state.stability,
      ability:    state.ability,
      height: state.heightUnit === 'ft'
        ? (state.heightVal ? `${state.heightVal}ft${state.heightIn ? ' ' + state.heightIn + 'in' : ''}` : '')
        : (state.heightVal ? `${state.heightVal}cm` : ''),
      weight: state.weightVal ? `${state.weightVal}${state.weightUnit}` : '',
      currentSki: [
        state.currentSki?.brand,
        state.currentSki?.model,
        state.currentSki?.year,
        state.currentSki?.length ? state.currentSki.length + 'mm' : '',
      ].filter(Boolean).join(' ') || '',
      currentSkiLikes:        state.currentSkiLikes        || '',
      currentSkiImprovements: state.currentSkiImprovements || '',
      personalNotes:          state.personalNotes          || '',
    },
    builds,
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  // New backend CORS allows only the Content-Type request header — never send
  // X-Worker-Token (it fails preflight). Access control is server-side rate-limiting.
  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: controller.signal,
  })
    .then(res => res.json())
    .then(data => {
      clearTimeout(timer);
      state.personalityNarrativesLoading = false;
      if (data?.personalities?.length === 3) state.personalityNarratives = data.personalities;
      if (onSettled) onSettled();
    })
    .catch(err => {
      clearTimeout(timer);
      state.personalityNarrativesLoading = false;
      console.warn('[SkierDNA] personality narratives unavailable', err);
      if (onSettled) onSettled();
    });
}

// ── mount ──────────────────────────────────────────────────────────────────────
function boot(root) {
  if (!root || root.dataset.sdBooted) return;
  root.dataset.sdBooted = '1';

  const cfgEl  = root.querySelector('script[data-skier-dna-config]');
  let config   = {};
  try { config = JSON.parse(cfgEl ? cfgEl.textContent : '{}'); }
  catch (e) { console.error('[SkierDNA] bad config JSON', e); }

  const settings = {
    calendlyUrl:        root.dataset.calendlyUrl        || '',
    klaviyoListId:      root.dataset.klaviyoList         || '',
    showPackages:       root.dataset.showPackages       !== 'false',
    trueScaleAnchor:    root.dataset.trueScale          !== 'false',
    graphicsCollection: root.dataset.graphicsCollection || null,
    personalitiesUrl:   root.dataset.personalitiesUrl   || '',
    workerToken:        root.dataset.workerToken        || '',
    apiBase:            root.dataset.apiBase            || '',
    shopifyCustomerId:    root.dataset.shopifyCustomerId    || '',
    shopifyCustomerEmail: root.dataset.shopifyCustomerEmail || '',
    buttonContinue:     root.dataset.btnContinue        || 'theme_primary',
    buttonBack:         root.dataset.btnBack            || 'theme_secondary',
    buttonCta:          root.dataset.btnCta             || 'theme_secondary',
  };
  config.settings    = settings;
  config.showPackages = settings.showPackages;

  const state = makeState();

  // Resume from saved-design email link (?sd_design=)
  const urlParams = new URLSearchParams(window.location.search);
  const sdDesign = urlParams.get('sd_design');
  state.savedDesigns = config.savedDesigns || [];
  if (sdDesign) {
    state.resumeBanner = true; state.resumeSource = 'url'; state.step = 8;
    const apiBase = config.settings?.apiBase || '';
    if (apiBase) {
      fetch(`${apiBase}/api/designs/${encodeURIComponent(sdDesign)}`)
        .then(r => r.ok ? r.json() : null)
        .then(data => {
          if (!data || !data.state) return;
          const savedDesigns = state.savedDesigns;
          Object.assign(state, data.state);
          state.savedDesigns = savedDesigns;
          state.step = 8;
          saveSession(state);
          scheduleRender();
        })
        .catch(() => {});
    }
  } else {
    const saved = loadSession();
    if (saved) {
      PERSIST_KEYS.forEach(k => { if (saved[k] !== undefined) state[k] = saved[k]; });
      // Migrate pre-step sessions (act-based) to the step model
      if (saved.step === undefined && saved.act) state.step = saved.act >= 5 ? 8 : 1;
      if (state.step > 0) { state.resumeBanner = true; state.resumeSource = 'local'; }
    } else if (state.savedDesigns.length > 0) {
      // Logged-in customer with prior designs, no active local session — show picker
      state.showDesignPicker = true;
    }
  }

  // Pre-fill email for logged-in Shopify customers
  if (config.settings.shopifyCustomerEmail && !state.email) {
    state.email = config.settings.shopifyCustomerEmail;
  }

  // ?graphic=<handle> (from the graphics pages) preselects that graphic and the Graphics tab
  const gParam = urlParams.get('graphic');
  if (gParam) {
    const prod = findGraphic(config, gParam);
    if (prod) state.graphic = { handle: prod.handle, variantId: prod.variantId || '', title: prod.title, image: prod.image };
    state.tab = 2;
  }

  // rAF-throttled render — saves session after every paint
  let pending = false;
  const scheduleRender = () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; render(root, state, config); saveSession(state); });
  };

  render(root, state, config);

  const signal = root._sdAbort?.signal;

  // Event delegation — clicks
  root.addEventListener('click', e => {
    const actionTarget = e.target.closest('[data-sd-action]');
    if (actionTarget && actionTarget.tagName !== 'A') e.preventDefault();
    dispatch(e, root, state, config, scheduleRender);
  });

  // input — text fields (name, draftq, email). No re-render: these update state only.
  root.addEventListener('input', e => {
    const t = e.target;
    if (!t.dataset.sdAction) return;
    dispatch({ target: t, type: 'input' }, root, state, config, scheduleRender);
  });

  root.addEventListener('change', e => {
    const t = e.target;
    if (!t.dataset.sdAction) return;
    dispatch({ target: t, type: 'change' }, root, state, config, scheduleRender);
  });

  // Email typo suggestion on blur
  root.addEventListener('focusout', e => {
    const t = e.target;
    if (t.dataset.sdAction !== 'email') return;
    const suggestion = suggestEmail(state.email);
    if (suggestion !== state.emailSuggestion) {
      state.emailSuggestion = suggestion;
      scheduleRender();
    }
  });

  // Close info tooltips when tapping/clicking outside, or when mouse leaves the row
  document.addEventListener('pointerdown', e => {
    if (!e.target.closest('.sd-label-row')) {
      root.querySelectorAll('.sd-label-row.is-open').forEach(r => r.classList.remove('is-open'));
    }
  }, { signal });
  root.addEventListener('mouseleave', e => {
    if (e.target.classList?.contains('sd-label-row')) e.target.classList.remove('is-open');
  }, { capture: true, signal });
}

// ── custom element ─────────────────────────────────────────────────────────────
class SkierDNAIsland extends HTMLElement {
  connectedCallback() {
    this._sdAbort = new AbortController();
    boot(this);
  }
  disconnectedCallback() {
    this._sdAbort?.abort();
    this.dataset.sdBooted = '';
  }
}
customElements.define('skier-dna-island', SkierDNAIsland);

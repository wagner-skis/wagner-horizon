// Wagner Factory Skis — interactive lineup (board FactorySkis.dc.html).
// One web component owns the selected-model state (m, default index 1 = Summit
// 97) and renders four bands that share it: the hero drawing (five models to
// scale), the showcase (tabs + planform with ghost lengths + WAIST/TIP/TAIL
// labels + specs), the terrain map (dots that select a model), and the compare
// table. Ski planform geometry is the board's exact math (hw / planPath).
//
// Data is the board's `MODELS` / `STORY` (real Summit specs; [CONFIRM] kept).
// Mount points in the section carry data-fs-hero / data-fs-tabs / data-fs-show
// / data-fs-terrain / data-fs-compare. Progressive enhancement: the section's
// static copy (eyebrows, headings, CTAs) is server-rendered; this fills the
// drawings and model-driven detail.

import { Component } from '@theme/component';

const MODELS = [
  { n: '91', name: 'Summit 91', cat: 'On-Piste All Terrain', line: 'Quick, nimble rippers for hard snow.', core: 'Beech and aspen', struct: 'Titanal', shape: 'Early-rise tip, camber underfoot', best: 'Firm groomers, chalky steeps, bumps. An everyday ski for East Coast snow.', tipU: 0.86, tailU: 0.05, waistU: 0.53, rk: [0.13, 0.04, 6, 34, 10], tx: 0.12, ty: 0.18,
    L: [[175, 132, 91, 114, 16.9], [182, 133, 91, 115, 17.7]] },
  { n: '97', name: 'Summit 97', cat: 'All-Mountain Resort', line: 'The daily driver for every resort condition.', core: 'Maple and ash', struct: 'Titanal', shape: 'Early-rise tip, camber underfoot', best: 'Every resort day: wide enough for boot-top fluff, narrow enough for corduroy.', tipU: 0.85, tailU: 0.05, waistU: 0.53, rk: [0.15, 0.05, 5, 38, 12], tx: 0.38, ty: 0.22,
    L: [[161, 132, 97, 116, 15.5], [168, 133, 97, 117, 16.5], [175, 134, 97, 118, 17.6], [182, 134, 97, 119, 19.0]] },
  { n: '105', name: 'Summit 105', cat: 'Touring', line: 'Light on the way up, wide for the way down.', core: 'Paulownia', struct: 'Carbon-fiber torsion box', shape: 'Rockered tip and tail', best: 'Ski touring and soft-snow days far from the lift.', tipU: 0.82, tailU: 0.07, waistU: 0.52, rk: [0.2, 0.12, 3, 44, 22], tx: 0.74, ty: 0.86,
    L: [[164, 135, 105, 123, 17.5], [171, 135, 105, 123, 19.4], [178, 135, 105, 123, 21.5], [185, 135, 105, 123, 23.8]] },
  { n: '106', name: 'Summit 106', cat: '50/50', line: 'One ski for the resort and the skin track.', core: 'Aspen', struct: 'Carbon-fiber torsion box', shape: 'Low-slung rocker, subtle tip taper', best: 'Half resort, half backcountry, with no compromise on either.', tipU: 0.82, tailU: 0.06, waistU: 0.52, rk: [0.22, 0.1, 3, 40, 18], tx: 0.66, ty: 0.55,
    L: [[165, 138, 106, 124, 16.4], [172, 139, 106, 125, 17.4], [179, 140, 106, 126, 18.7], [186, 141, 106, 127, 19.9]] },
  { n: '107', name: 'Summit 107', cat: 'Off-Piste Resort', line: 'Smooth, stable and powerful off the groomer.', core: 'Aspen', struct: 'Titanal', shape: 'Early-rise tip, camber underfoot [CONFIRM]', best: 'Crud, chop and powder inside the ropes. Carves like a ski half as wide.', tipU: 0.83, tailU: 0.06, waistU: 0.52, rk: [0.17, 0.08, 4, 40, 14], tx: 0.84, ty: 0.24,
    L: [[165, 140, 107, 126, 16.2], [172, 141, 107, 127, 17.3], [179, 142, 107, 128, 18.4], [186, 143, 107, 129, 19.6]] }
];

const STORY = [
  'Built for the days the snow is hard and the sky is dry. Early-rise tips start the turn instantly and camber underfoot grips firm snow at speed, with enough width to stay up in the few fresh tracks you find in the trees.',
  'The 97 mm waist is the all-mountain sweet spot: enough float for boot-top fluff and enough edge for fresh corduroy. Early-rise tip, camber underfoot and the buttery feel that is uniquely Wagner.',
  'A dedicated touring ski. A paulownia core and carbon-fiber torsion box keep it light on the climb, and the 105 mm waist with rockered tip and tail makes the descent worth the effort.',
  'Light enough to skin to the summit, strong enough to tear up the resort. A forgiving, nimble feel with the torsional strength to hold on hardpack, and low-slung rocker that floats in soft snow.',
  'The smooth, stable wide-body for everything off the groomer. Titanal gives it the backbone to cut through crud, it floats when the powder comes, and it carves like a ski half as wide.'
];

const r1 = (v) => Math.round(v * 10) / 10;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function hw(m, s, u) {
  const tip = s[1] / 2, waist = s[2] / 2, tail = s[3] / 2;
  if (u < m.tailU) { const t = u / m.tailU; return tail * (0.5 + 0.5 * Math.sin(t * Math.PI / 2)); }
  if (u < m.waistU) { const t = (u - m.tailU) / (m.waistU - m.tailU); return tail + (waist - tail) * (1 - Math.cos(t * Math.PI)) / 2; }
  if (u < m.tipU) { const t = (u - m.waistU) / (m.tipU - m.waistU); return waist + (tip - waist) * (1 - Math.cos(t * Math.PI)) / 2; }
  const t = (u - m.tipU) / (1 - m.tipU); return tip * Math.sqrt(Math.max(0, 1 - t * t));
}

// horizontal planform, tail left, tip right. sx = units per cm of length, k = units per mm of width
function planPath(m, s, W, H, sx, k) {
  const Lp = s[0] * sx, x0 = (W - Lp) / 2, cy = H / 2, N = 90, top = [], bot = [];
  for (let i = 0; i <= N; i++) { const u = i / N, x = x0 + u * Lp, h = hw(m, s, u) * k; top.push(r1(x) + ' ' + r1(cy - h)); bot.push(r1(x) + ' ' + r1(cy + h)); }
  return {
    d: 'M' + top.join(' L') + ' L' + bot.reverse().join(' L') + ' Z', x0, Lp, cy,
    tipX: r1(x0 + m.tipU * Lp), waistX: r1(x0 + m.waistU * Lp), tailX: r1(x0 + m.tailU * Lp),
    tipH: s[1] / 2 * k, waistH: s[2] / 2 * k, tailH: s[3] / 2 * k
  };
}

class FactorySkis extends Component {
  requiredRefs = [];

  connectedCallback() {
    super.connectedCallback();
    this.m = Number.parseInt(this.dataset.start || '1', 10) || 0;
    this.buildUrl = this.dataset.buildUrl || '#';
    // Per-model Build URLs (keyed by Summit number) pulled from the factory-skis
    // collection in Liquid; fall back to the shared collection URL per model.
    try { this.buildUrls = JSON.parse(this.dataset.buildUrls || '{}'); }
    catch (e) { this.buildUrls = {}; }
    this.designerUrl = this.dataset.designerUrl || '#';
    this.hero = this.querySelector('[data-fs-hero]');
    this.tabsEl = this.querySelector('[data-fs-tabs]');
    this.showEl = this.querySelector('[data-fs-show]');
    this.terrainEl = this.querySelector('[data-fs-terrain]');
    this.compareEl = this.querySelector('[data-fs-compare]');
    this._onClick = this.onClick.bind(this);
    this.addEventListener('click', this._onClick);
    this.renderAll();
  }

  disconnectedCallback() {
    super.disconnectedCallback?.();
    this.removeEventListener('click', this._onClick);
  }

  onClick(e) {
    const pick = e.target.closest('[data-fs-pick]');
    if (!pick) return;
    const i = Number.parseInt(pick.dataset.fsPick, 10);
    if (Number.isNaN(i) || i === this.m) return;
    this.m = i;
    this.renderAll();
  }

  renderAll() {
    this.renderHero();
    this.renderTabs();
    this.renderShowcase();
    this.renderTerrain();
    this.renderCompare();
  }

  renderHero() {
    if (!this.hero) return;
    let marks = '<line x1="20" x2="740" y1="860" y2="860" stroke="rgba(236,238,234,0.22)"></line>';
    MODELS.forEach((x, i) => {
      const sp = x.L[x.L.length - 1], cx = 92 + i * 144, cy = 440, P = planPath(x, sp, 0, 0, 4.4, 0.85);
      const wy = r1(cy - (x.waistU - 0.5) * P.Lp);
      const fill = i === this.m ? 'rgba(236,238,234,0.16)' : 'rgba(236,238,234,0.04)';
      marks += `<g transform="translate(${cx} ${cy}) rotate(-90)"><path class="fs-ski" d="${P.d}" fill="${fill}" stroke="#eceeea" stroke-width="1.4"></path></g>`;
      marks += `<rect x="${r1(cx - P.waistH - 10)}" y="${wy}" width="${r1(P.waistH * 2 + 20)}" height="2" fill="#e8794a"></rect>`;
      marks += `<text x="${cx}" y="888" text-anchor="middle" fill="rgba(236,238,234,0.82)" style="font:12px 'Fragment Mono',monospace;letter-spacing:0.14em">${esc(x.n)} · ${esc(sp[0])}</text>`;
    });
    this.hero.innerHTML = `<svg viewBox="0 0 760 900" width="100%" role="img" aria-label="The five Summit models side by side, drawn to scale from the top" style="display:block">${marks}</svg>`;
  }

  renderTabs() {
    if (!this.tabsEl) return;
    this.tabsEl.innerHTML = MODELS.map((x, i) => {
      const sel = i === this.m;
      return `<button role="tab" type="button" aria-selected="${sel}" data-fs-pick="${i}" class="fs-tab${sel ? ' fs-tab--sel' : ''}">` +
        `<span class="fs-tab__n">${esc(x.n)}</span>` +
        `<span class="fs-tab__cat mono">${esc(x.cat)}</span></button>`;
    }).join('');
  }

  renderShowcase() {
    if (!this.showEl) return;
    const m = MODELS[this.m], mid = m.L[Math.floor(m.L.length / 2)];
    const show = planPath(m, mid, 1200, 220, 5.4, 0.9);
    const ghost = m.L.filter((x) => x !== mid).map((x) => planPath(m, x, 1200, 220, 5.4, 0.9).d).join(' ');
    const rad = m.L.map((x) => x[4]);
    const specs = [
      ['Lengths', m.L.map((x) => x[0]).join(' · ') + ' cm'],
      ['Tip · Waist · Tail', `${mid[1]} · ${mid[2]} · ${mid[3]} mm at ${mid[0]} cm`],
      ['Turn radius', `${Math.min(...rad).toFixed(1)} to ${Math.max(...rad).toFixed(1)} m`],
      ['Core', m.core], ['Structure', m.struct], ['Shape', m.shape], ['Price', 'From $1,550']
    ];
    const svg = `<svg viewBox="0 0 1200 220" width="100%" role="img" aria-label="Top view of the ${esc(m.name)} at ${esc(mid[0])} cm, with its other lengths outlined" style="display:block;overflow:visible">` +
      `<path d="${ghost}" fill="none" stroke="rgba(236,238,234,0.22)" stroke-dasharray="3 4"></path>` +
      `<path class="fs-ski" d="${show.d}" fill="rgba(236,238,234,0.06)" stroke="#eceeea" stroke-width="1.5"></path>` +
      `<line x1="${show.waistX}" x2="${show.waistX}" y1="40" y2="180" stroke="#e8794a" stroke-width="1.5"></line>` +
      `<text x="${show.waistX}" y="26" text-anchor="middle" fill="#e8794a" style="font:11px 'Fragment Mono',monospace;letter-spacing:0.14em">WAIST ${esc(mid[2])} MM</text>` +
      `<text x="${show.tipX}" y="26" text-anchor="middle" fill="rgba(236,238,234,0.82)" style="font:11px 'Fragment Mono',monospace;letter-spacing:0.14em">TIP ${esc(mid[1])}</text>` +
      `<text x="${show.tailX}" y="26" text-anchor="middle" fill="rgba(236,238,234,0.82)" style="font:11px 'Fragment Mono',monospace;letter-spacing:0.14em">TAIL ${esc(mid[3])}</text></svg>`;
    const specRows = specs.map((r) => `<div class="fs-spec"><dt class="mono">${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('');
    this.showEl.innerHTML = svg +
      `<div class="fs-fade fs-show__grid wa-ga">` +
        `<div><p class="fs-show__cat mono">${esc(m.cat)}</p>` +
        `<h3 class="fs-show__name serif">${esc(m.name)}</h3>` +
        `<p class="fs-show__line serif">${esc(m.line)}</p>` +
        `<p class="fs-show__story">${esc(STORY[this.m])}</p>` +
        `<div class="fs-show__actions">` +
          `<a class="fs-btn fs-btn--solid" href="${esc(this.buildUrls[m.n] || this.buildUrl)}">Build the ${esc(m.name)}</a>` +
          `<a class="fs-btn fs-btn--ghost" href="${esc(this.designerUrl)}">Ask a ski designer</a>` +
        `</div></div>` +
        `<dl class="fs-show__specs">${specRows}</dl>` +
      `</div>`;
  }

  renderTerrain() {
    if (!this.terrainEl) return;
    this.terrainEl.innerHTML = MODELS.map((x, i) => {
      const sel = i === this.m;
      const left = (8 + x.tx * 84) + '%', top = (92 - x.ty * 84) + '%';
      return `<button type="button" class="fs-dot${sel ? ' fs-dot--sel' : ''}" data-fs-pick="${i}" aria-pressed="${sel}" aria-label="${esc(x.name)}, ${esc(x.cat)}" style="left:${left};top:${top}">` +
        `<span class="fs-dot__n">${esc(x.n)}</span><span class="fs-dot__cat mono">${esc(x.cat)}</span></button>`;
    }).join('');
  }

  renderCompare() {
    if (!this.compareEl) return;
    const cols = MODELS;
    const head = `<div role="row" class="fs-cmp__row fs-cmp__row--head">` +
      `<span role="columnheader"></span>` +
      cols.map((c, i) => `<span role="columnheader" class="fs-cmp__col${i === this.m ? ' fs-cmp__col--sel' : ''}"><span class="fs-cmp__n">${esc(c.n)}</span><span class="fs-cmp__cat mono">${esc(c.cat)}</span></span>`).join('') +
      `</div>`;
    const rows = [
      ['Best for', (x) => x.best], ['Waist', (x) => x.L[0][2] + ' mm'], ['Lengths', (x) => x.L.map((y) => y[0]).join(', ') + ' cm'],
      ['Turn radius', (x) => `${x.L[0][4].toFixed(1)} to ${x.L[x.L.length - 1][4].toFixed(1)} m`], ['Core', (x) => x.core], ['Structure', (x) => x.struct], ['Shape', (x) => x.shape], ['Price', () => 'From $1,550']
    ].map((r) => `<div role="row" class="fs-cmp__row"><span role="rowheader" class="mono fs-cmp__k">${esc(r[0])}</span>` +
      cols.map((c, i) => `<span role="cell" class="fs-cmp__cell${i === this.m ? ' fs-cmp__cell--sel' : ''}">${esc(r[1](c))}</span>`).join('') + `</div>`).join('');
    const build = `<div class="fs-cmp__row fs-cmp__row--build"><span></span>` +
      cols.map((c) => `<span class="fs-cmp__buildcell"><a class="fs-btn fs-btn--outline-sm" href="${esc(this.buildUrls[c.n] || this.buildUrl)}">Build ${esc(c.n)}</a></span>`).join('') + `</div>`;
    this.compareEl.innerHTML = head + rows + build;
  }
}

if (!customElements.get('factory-skis')) {
  customElements.define('factory-skis', FactorySkis);
}

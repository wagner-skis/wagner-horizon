import { Component } from '@theme/component';

/*
 * <factory-builder> — the Wagner Factory ski builder (board: FactoryBuilder.dc.html).
 *
 * A full-page, self-rendered stage + 7-step stepper that reproduces the concept
 * board 1:1: a graphic topsheet tile, to-scale planform / profile SVGs, a layer
 * stack, a live readout bar, and an itemised review.
 *
 * CART CONTRACT — PRESERVED BYTE-FOR-BYTE from assets/ski-configurator.js.
 * #buildPayload / #calculatePrice / #validate are copied verbatim: the main ski
 * line carries { Binding, Upgrades, Graphic, _Graphic, Travelling, Flex, _Price }
 * and each add-on (binding / flow / graphic) is a child line with { _ski }.
 * The ONLY addition is the new `Boot sole length` property (added, never a rename)
 * when bindings are chosen and a value is entered. Everything else is identical,
 * so existing cart / fulfilment logic keeps working unchanged.
 *
 * Geometry (MODELS, hw, planPath, profilePath, FLEX bars) is baked from the board
 * because per-model shape data is not in the store. Lengths, graphics, colorways,
 * flow and bindings come LIVE from Liquid via the <script data-fb-data> JSON.
 */

const r1 = (v) => Math.round(v * 10) / 10;

// Prices everywhere in this component are in CENTS (same as Shopify variant
// prices and the cart `_Price` property), so money() divides by 100 for display
// exactly like ski-configurator.js #formatMoney. This keeps the payload identical.
const money = (cents) => {
  const currency = window.Shopify?.currency?.active ?? 'USD';
  try {
    return new Intl.NumberFormat(document.documentElement.lang || 'en-US', { style: 'currency', currency }).format((cents || 0) / 100);
  } catch {
    return '$' + ((cents || 0) / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
};

// Baked model geometry (board-verbatim). Keyed by model number.
const MODELS = {
  '91': { name: 'Summit 91', cat: 'On-Piste All Terrain', line: 'Quick, nimble rippers for hard snow.', core: 'Beech and aspen', struct: 'Titanal', shape: 'Early-rise tip, camber underfoot', tipU: 0.86, tailU: 0.05, waistU: 0.53, rk: [0.13, 0.04, 6, 34, 10], L: [[175, 132, 91, 114, 16.9], [182, 133, 91, 115, 17.7]] },
  '97': { name: 'Summit 97', cat: 'All-Mountain Resort', line: 'The daily driver for every resort condition.', core: 'Maple and ash', struct: 'Titanal', shape: 'Early-rise tip, camber underfoot', tipU: 0.85, tailU: 0.05, waistU: 0.53, rk: [0.15, 0.05, 5, 38, 12], L: [[161, 132, 97, 116, 15.5], [168, 133, 97, 117, 16.5], [175, 134, 97, 118, 17.6], [182, 134, 97, 119, 19.0]] },
  '105': { name: 'Summit 105', cat: 'Touring', line: 'Light on the way up, wide for the way down.', core: 'Paulownia', struct: 'Carbon-fiber torsion box', shape: 'Rockered tip and tail', tipU: 0.82, tailU: 0.07, waistU: 0.52, rk: [0.2, 0.12, 3, 44, 22], L: [[164, 135, 105, 123, 17.5], [171, 135, 105, 123, 19.4], [178, 135, 105, 123, 21.5], [185, 135, 105, 123, 23.8]] },
  '106': { name: 'Summit 106', cat: '50/50', line: 'One ski for the resort and the skin track.', core: 'Aspen', struct: 'Carbon-fiber torsion box', shape: 'Low-slung rocker, subtle tip taper', tipU: 0.82, tailU: 0.06, waistU: 0.52, rk: [0.22, 0.1, 3, 40, 18], L: [[165, 138, 106, 124, 16.4], [172, 139, 106, 125, 17.4], [179, 140, 106, 126, 18.7], [186, 141, 106, 127, 19.9]] },
  '107': { name: 'Summit 107', cat: 'Off-Piste Resort', line: 'Smooth, stable and powerful off the groomer.', core: 'Aspen', struct: 'Titanal', shape: 'Early-rise tip, camber underfoot [CONFIRM]', tipU: 0.83, tailU: 0.06, waistU: 0.52, rk: [0.17, 0.08, 4, 40, 14], L: [[165, 140, 107, 126, 16.2], [172, 141, 107, 127, 17.3], [179, 142, 107, 128, 18.4], [186, 143, 107, 129, 19.6]] },
};

const FLEX = [
  ['More forgiving (softer)', 'Easier to bend and turn at slower speeds. Friendly in bumps and trees.', 4],
  ['Standard flex', 'The flex this model was designed around. Our recommendation for most skiers.', 6],
  ['More aggressive (stiffer)', 'More support at speed and in crud. Rewards a strong, forward stance.', 8],
];
const STEPS = ['Model', 'Length', 'Graphic', 'Flex', 'FLOW Bundle', 'Bindings', 'Review'];

// Half-width of the ski at fraction u of the length (tail 0 → tip 1). Board-verbatim.
function hw(m, s, u) {
  const tip = s[1] / 2, waist = s[2] / 2, tail = s[3] / 2;
  if (u < m.tailU) { const t = u / m.tailU; return tail * (0.5 + 0.5 * Math.sin((t * Math.PI) / 2)); }
  if (u < m.waistU) { const t = (u - m.tailU) / (m.waistU - m.tailU); return tail + ((waist - tail) * (1 - Math.cos(t * Math.PI))) / 2; }
  if (u < m.tipU) { const t = (u - m.waistU) / (m.tipU - m.waistU); return waist + ((tip - waist) * (1 - Math.cos(t * Math.PI))) / 2; }
  const t = (u - m.tipU) / (1 - m.tipU); return tip * Math.sqrt(Math.max(0, 1 - t * t));
}

// Horizontal planform, tail left → tip right. sx = units per cm length, k = units per mm width.
function planPath(m, s, W, H, sx, k) {
  const Lp = s[0] * sx, x0 = (W - Lp) / 2, cy = H / 2, N = 90, top = [], bot = [];
  for (let i = 0; i <= N; i++) { const u = i / N, x = x0 + u * Lp, h = hw(m, s, u) * k; top.push(r1(x) + ' ' + r1(cy - h)); bot.push(r1(x) + ' ' + r1(cy + h)); }
  return {
    d: 'M' + top.join(' L') + ' L' + bot.reverse().join(' L') + ' Z', x0, Lp, cy,
    tipX: r1(x0 + m.tipU * Lp), waistX: r1(x0 + m.waistU * Lp), tailX: r1(x0 + m.tailU * Lp),
    tipH: (s[1] / 2) * k, waistH: (s[2] / 2) * k, tailH: (s[3] / 2) * k,
  };
}

// Side profile, tail left → tip right.
function profilePath(m, s, W, base, sx) {
  const Lp = s[0] * sx, x0 = (W - Lp) / 2, [ta, tb, cam, tipR, tailR] = [m.rk[1], m.rk[0], m.rk[2], m.rk[3], m.rk[4]], pts = [], N = 120;
  for (let i = 0; i <= N; i++) {
    const u = i / N; let z = 0;
    if (u < ta) z = tailR * Math.pow((ta - u) / ta, 2);
    else if (u > 1 - tb) z = tipR * Math.pow((u - (1 - tb)) / tb, 2);
    else z = cam * Math.sin((Math.PI * (u - ta)) / (1 - ta - tb));
    pts.push(r1(x0 + u * Lp) + ' ' + r1(base - z));
  }
  return { d: 'M' + pts.join(' L'), x0, Lp, tipC: r1(x0 + (1 - tb) * Lp), tailC: r1(x0 + ta * Lp) };
}

const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

class FactoryBuilder extends Component {
  // --- Cart contract state (shapes identical to ski-configurator.js) ---
  state = {
    skiVariantId: null,
    skiVariantPrice: 0,
    quantity: 1,
    graphic: null, // { variantId, title, imageUrl, price }
    flex: null, // string
    binding: null, // { variantId, title, price }
    flow: null, // { variantId, price }
    travelling: null, // string (trip date)
  };

  // --- Builder UI state ---
  ui = { step: 0, view: 'top', li: 0, ser: 0, gi: 0, cw: 0, flexIdx: 1, bsl: '', added: false, saved: false };

  #data = null;
  #model = null;
  #controller = null;

  connectedCallback() {
    super.connectedCallback();

    try {
      const node = this.querySelector('[data-fb-data]');
      this.#data = node ? JSON.parse(node.textContent) : null;
    } catch {
      this.#data = null;
    }
    if (!this.#data) return; // leave server fallback markup in place

    const d = this.#data;
    this.#model = MODELS[d.modelKey] || MODELS['97'];

    // Seed ski variant (length) — real product variant, like ski-configurator.
    const variants = d.variants || [];
    this.ui.li = Math.min(Math.floor(this.#model.L.length / 2), Math.max(0, variants.length - 1));
    const seed = variants[this.ui.li];
    this.state.skiVariantId = seed ? seed.id : parseInt(d.defaultVariantId, 10);
    this.state.skiVariantPrice = seed ? seed.price : parseInt(d.defaultVariantPrice, 10) || 0;

    // Default flex = Standard (index 1), matches board.
    this.ui.flexIdx = 1;
    this.state.flex = FLEX[1][0];

    // Default graphic = first graphic of the first series (Factory skis always
    // carry a graphic; the board opens on one too, so the Topsheet renders).
    this.#syncGraphicState();

    this.#controller = new AbortController();
    this.addEventListener('click', (e) => this.#onClick(e), { signal: this.#controller.signal });
    this.addEventListener('input', (e) => this.#onInput(e), { signal: this.#controller.signal });
    this.addEventListener('change', (e) => this.#onInput(e), { signal: this.#controller.signal });
    this.addEventListener('submit', (e) => this.#onSubmit(e), { signal: this.#controller.signal });

    this.#render();
    this.#preselectFromUrl();
  }

  disconnectedCallback() {
    this.#controller?.abort();
    super.disconnectedCallback?.();
  }

  // ---------- derived ----------
  #sp() {
    const L = this.#model.L;
    return L[Math.min(this.ui.li, L.length - 1)];
  }
  #variantFor(li) {
    const v = this.#data.variants || [];
    return v.length ? v[Math.min(li, v.length - 1)] : null;
  }
  #currentGraphicItem() {
    const s = this.#data.series || [];
    const series = s[this.ui.ser] || s[0];
    const items = (series && series.items) || [];
    return items[Math.min(this.ui.gi, Math.max(0, items.length - 1))] || null;
  }
  #currentColorway(item) {
    if (!item || !item.variants || item.variants.length < 2) return null;
    return item.variants[Math.min(this.ui.cw, item.variants.length - 1)] || null;
  }

  // Apply the current graphic + colorway selection into the contract `graphic` state.
  #syncGraphicState() {
    const item = this.#currentGraphicItem();
    if (!item) { this.state.graphic = null; return; }
    const cw = this.#currentColorway(item);
    const variant = cw || (item.variants && item.variants[0]) || null;
    this.state.graphic = {
      variantId: variant ? variant.id : item.variantId,
      title: cw ? `${item.title}, ${cw.title}` : item.title,
      imageUrl: (cw && cw.image) || item.image || '',
      price: variant && typeof variant.price === 'number' ? variant.price : item.price || 0,
    };
  }

  // ---------- events ----------
  #onClick(e) {
    const el = e.target.closest('[data-act]');
    if (!el || !this.contains(el)) return;
    const act = el.dataset.act;
    const i = el.dataset.i != null ? parseInt(el.dataset.i, 10) : null;

    switch (act) {
      case 'step': this.ui.step = i; this.ui.view = this.#autoView(i); break;
      case 'view': this.ui.view = el.dataset.view; break;
      case 'length': this.#pickLength(i); break;
      case 'series': this.ui.ser = i; this.ui.gi = 0; this.ui.cw = 0; this.#syncGraphicState(); break;
      case 'graphic': this.ui.gi = i; this.ui.cw = 0; this.ui.view = 'top'; this.#syncGraphicState(); break;
      case 'colorway': this.ui.cw = i; this.ui.view = 'top'; this.#syncGraphicState(); break;
      case 'flex': this.ui.flexIdx = i; this.state.flex = FLEX[i][0]; break;
      case 'flow': this.#pickFlow(el.dataset.flow === 'yes'); this.ui.view = 'build'; break;
      case 'binding': this.#pickBinding(i); break;
      case 'save': this.ui.saved = true; break;
      case 'primary': this.#primary(); return; // #primary renders / navigates itself
      case 'checkout': window.location.href = `${this.#root()}cart`; return;
      case 'noop': e.preventDefault(); return;
      default: return;
    }
    this.#render();
  }

  #onInput(e) {
    const t = e.target;
    if (t.name === 'fb-bsl') { this.ui.bsl = t.value; return; } // no re-render: preserves focus
    if (t.name === 'fb-trip') { this.state.travelling = t.value || null; return; }
    if (t.name === 'fb-qty') {
      const value = parseInt(t.value, 10);
      this.state.quantity = Number.isFinite(value) && value > 0 ? value : 1;
    }
  }

  #pickLength(i) {
    this.ui.li = i;
    const v = this.#variantFor(i);
    if (v) { this.state.skiVariantId = v.id; this.state.skiVariantPrice = v.price; }
    this.ui.view = 'plan';
  }
  #pickFlow(yes) {
    if (yes && this.#data.flow && this.#data.flow.variantId) {
      this.state.flow = { variantId: this.#data.flow.variantId, price: this.#data.flow.price || 0 };
    } else {
      this.state.flow = null;
    }
  }
  #pickBinding(i) {
    const b = (this.#data.bindings || [])[i];
    this.state.binding = b ? { variantId: b.id, title: b.title, price: b.price } : null;
  }
  #autoView(step) {
    return step === 0 || step === 1 ? 'plan' : step === 3 ? 'profile' : step === 4 ? 'build' : 'top';
  }
  #primary() {
    if (this.ui.step < 6) {
      const n = this.ui.step + 1;
      this.ui.step = n;
      this.ui.view = this.#autoView(n);
      this.#render();
    } else if (this.ui.added) {
      window.location.href = `${this.#root()}cart`;
    } else {
      this.#onSubmit();
    }
  }

  // ---------- URL preselect (board deep links: ?graphic=handle[&colorway=title]) ----------
  #preselectFromUrl() {
    let params;
    try { params = new URLSearchParams(window.location.search); } catch { return; }
    const wanted = params.get('graphic') || params.get('colorway');
    if (!wanted) return;
    const colorway = params.get('colorway');
    const series = this.#data.series || [];
    for (let si = 0; si < series.length; si++) {
      const items = series[si].items || [];
      for (let ii = 0; ii < items.length; ii++) {
        const it = items[ii];
        if (it.handle === wanted || it.title === wanted) {
          this.ui.ser = si; this.ui.gi = ii; this.ui.cw = 0;
          if (colorway && it.variants) {
            const ci = it.variants.findIndex((v) => v.title === colorway);
            if (ci >= 0) this.ui.cw = ci;
          }
          this.ui.step = 2; this.ui.view = 'top';
          this.#syncGraphicState();
          this.#render();
          return;
        }
      }
    }
  }

  // ---------- cart (VERBATIM contract) ----------
  async #onSubmit(event) {
    if (event) event.preventDefault();

    const errors = this.#validate();
    this.#renderErrors(errors);
    if (errors.length > 0) {
      this.ui.step = errors[0].step != null ? errors[0].step : this.ui.step;
      this.#render();
      this.#renderErrors(errors);
      return;
    }

    const btn = this.querySelector('[data-act="primary"]');
    btn?.setAttribute('disabled', '');

    try {
      const response = await fetch(`${this.#root()}cart/add.js`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.#buildPayload()),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        this.#renderErrors([data.description || 'Could not add to cart. Please try again.']);
        btn?.removeAttribute('disabled');
        return;
      }
      this.ui.added = true;
      this.#render();
    } catch {
      this.#renderErrors(['Could not add to cart. Please check your connection and try again.']);
      btn?.removeAttribute('disabled');
    }
  }

  #validate() {
    const errors = [];
    if (!this.state.graphic) errors.push({ key: 'graphic', step: 2, message: 'Please select a graphic.' });
    if (!this.state.flex) errors.push({ key: 'flex', step: 3, message: 'Please choose your desired flex.' });
    if (this.state.travelling === '' ) this.state.travelling = null;
    return errors;
  }

  #buildPayload() {
    const { skiVariantId, graphic, flex, binding, flow, travelling, quantity } = this.state;
    const items = [];
    const properties = {};

    if (binding) {
      properties.Binding = binding.title;
      items.push({ quantity: 1, id: binding.variantId, properties: { _ski: skiVariantId } });
      // New property only (never a rename): boot sole length for mounting.
      if (this.ui.bsl) properties['Boot sole length'] = this.ui.bsl;
    }
    if (flow) {
      properties.Upgrades = 'Flow Bundle';
      items.push({ quantity: 1, id: flow.variantId, properties: { _ski: skiVariantId } });
    }

    properties.Graphic = graphic.title;
    properties._Graphic = graphic.imageUrl;
    items.push({ quantity: 1, id: graphic.variantId, properties: { _ski: skiVariantId } });

    if (travelling) properties.Travelling = travelling;
    properties.Flex = flex;
    properties._Price = this.#calculatePrice();

    items.push({ quantity, id: skiVariantId, properties });
    return { items };
  }

  #calculatePrice() {
    const { skiVariantPrice, graphic, flow, binding } = this.state;
    return skiVariantPrice + (graphic?.price ?? 0) + (flow?.price ?? 0) + (binding?.price ?? 0);
  }

  #root() {
    return window.Shopify?.routes?.root ?? '/';
  }

  #renderErrors(errors) {
    const list = this.querySelector('[data-fb-errors]');
    if (!list) return;
    list.innerHTML = '';
    if (!errors || errors.length === 0) { list.hidden = true; return; }
    list.hidden = false;
    for (const err of errors) {
      const li = document.createElement('li');
      li.textContent = typeof err === 'string' ? err : err.message;
      list.appendChild(li);
    }
  }

  // ---------- render ----------
  #render() {
    if (!this.#data) return;
    const vals = this.#vals();
    this.innerHTML = this.#template(vals);
    // keep the data script in the DOM for any later re-read
    if (!this.querySelector('[data-fb-data]')) {
      const s = document.createElement('script');
      s.type = 'application/json';
      s.setAttribute('data-fb-data', '');
      s.textContent = JSON.stringify(this.#data);
      this.appendChild(s);
    }
  }

  #vals() {
    const u = this.ui, m = this.#model, sp = this.#sp();
    const dark = u.view !== 'top';
    const flexName = FLEX[u.flexIdx][0].replace(/ \(.*\)/, '');
    const item = this.#currentGraphicItem();
    const cw = this.#currentColorway(item);
    const gTitle = item ? (cw ? `${item.title}, ${cw.title}` : item.title) : '—';
    const gPrice = this.state.graphic ? this.state.graphic.price : 0;
    const binding = this.state.binding;
    const flowOn = !!this.state.flow;
    const flowPrice = this.#data.flow ? (this.#data.flow.price || 0) : 0;
    const total = this.#calculatePrice();

    // planform (scaled, with ghost outlines of the other lengths)
    const W = 1000, sx = 4.6, k = 1.0;
    const P = planPath(m, sp, W, 300, sx, k);
    const ghost = m.L.filter((x) => x[0] !== sp[0]).map((x) => planPath(m, x, W, 300, sx, k).d).join(' ');
    const pl = {
      d: P.d, ghost, x0: r1(P.x0), x1: r1(P.x0 + P.Lp), tipX: P.tipX, waistX: P.waistX, tailX: P.tailX,
      tipY1: r1(150 - P.tipH - 18), tipY2: r1(150 + P.tipH + 18),
      waistY1: r1(150 - P.waistH - 46), waistY2: r1(150 + P.waistH + 46),
      tailY1: r1(150 - P.tailH - 18), tailY2: r1(150 + P.tailH + 18), labY: r1(150 - 92),
    };
    const PR = profilePath(m, sp, 1000, 150, 4.6);
    const pr = { d: PR.d, tipC: PR.tipC, tailC: PR.tailC, mid: m.rk[2] >= 5 ? 'CAMBER UNDERFOOT' : 'CAMBER UNDERFOOT, ROCKER AT BOTH ENDS' };

    const gold = '#c9a227';
    const layers = [
      ['Topsheet: ' + gTitle, 'GRAPHIC', '14px', '#2a3138', gold],
      ['Fiberglass', 'STANDARD', '8px', '#3b434b', 'rgba(236,238,234,0.58)'],
      [m.struct, 'BY MODEL', '10px', m.struct === 'Titanal' ? '#9aa3aa' : '#1c1f22', 'rgba(236,238,234,0.58)'],
      [m.core + ' wood core, ' + flexName.toLowerCase(), 'FLEX', '30px', '#8a6a44', gold],
      ['Fiberglass', 'STANDARD', '8px', '#3b434b', 'rgba(236,238,234,0.58)'],
      [flowOn ? 'Aramid impact layer' : 'Aramid impact layer (with FLOW)', flowOn ? 'FLOW' : 'OFF', '6px', flowOn ? '#d8b84a' : 'transparent', flowOn ? gold : 'rgba(236,238,234,0.38)'],
      ['Oversized hardened-steel edges, P-tex sidewalls', 'STANDARD', '6px', '#b8bfc4', 'rgba(236,238,234,0.58)'],
      [flowOn ? 'World Cup base: P-tex 4000 Electra' : 'Extra-thick base', flowOn ? 'FLOW' : 'STANDARD', '10px', flowOn ? '#14171a' : '#30363b', flowOn ? gold : 'rgba(236,238,234,0.58)'],
    ].map((x) => ({ t: x[0], tag: x[1], h: x[2], bg: x[3], bd: x[3] === 'transparent' ? 'rgba(236,238,234,0.38)' : 'rgba(236,238,234,0.12)', tagc: x[4] }));

    const sums = [
      m.name,
      sp[0] + ' cm',
      (this.state.graphic ? gTitle : '—') + ' · +' + money(gPrice),
      flexName,
      flowOn ? 'Added · +' + money(flowPrice) : 'Not added',
      binding ? `${binding.title} · +${money(binding.price)}` : 'None',
      money(total),
    ];

    return {
      m, sp: { tip: sp[1], waist: sp[2], tail: sp[3], len: sp[0], rad: sp[4].toFixed(1) },
      dark, flexName, item, cw, gTitle, gPrice, binding, flowOn, flowPrice, total, pl, pr, layers, sums,
      stageBg: dark ? '#0b1118' : '#f3f4f2', stageFg: dark ? '#eceeea' : '#0b1118', tabBorder: dark ? 'rgba(236,238,234,0.3)' : '#0b1118',
      readouts: [
        ['Length', sp[0], 'cm'], ['Tip · Waist · Tail', `${sp[1]}·${sp[2]}·${sp[3]}`, 'mm'], ['Radius', sp[4].toFixed(1), 'm'],
        ['Core', m.core.split(' ')[0], ''], ['Structure', m.struct === 'Titanal' ? 'Titanal' : 'Carbon', ''], ['Flex', flexName.replace(' flex', ''), ''],
      ],
    };
  }

  #template(v) {
    const u = this.ui, d = this.#data, links = d.links || {};
    const dark = v.dark;

    const steps = STEPS.map((t, i) => {
      const col = i === u.step ? '#0b1118' : i < u.step ? '#0b1118' : '#858e96';
      const line = i === u.step ? '#0b1118' : 'transparent';
      return `<button data-act="step" data-i="${i}" aria-current="${i === u.step ? 'step' : 'false'}" class="mono fb-stepbtn" style="color:${col};border-bottom:2px solid ${line}">${String(i + 1).padStart(2, '0')} ${esc(t)}</button>`;
    }).join('');

    const views = [['top', 'Topsheet'], ['plan', 'Planform'], ['profile', 'Profile'], ['build', 'Construction']].map((vv) => {
      const on = u.view === vv[0];
      const bg = on ? (dark ? '#eceeea' : '#0b1118') : 'transparent';
      const fg = on ? (dark ? '#0b1118' : '#f3f4f2') : (dark ? '#eceeea' : '#0b1118');
      return `<button role="tab" aria-selected="${on}" data-act="view" data-view="${vv[0]}" class="mono fb-viewbtn" style="background:${bg};color:${fg}">${vv[1]}</button>`;
    }).join('');

    const readouts = v.readouts.map((r, i) => `
      <div class="fb-readout" style="border-right:1px solid ${i < 5 ? (dark ? 'rgba(236,238,234,0.18)' : '#d5d9db') : 'transparent'}">
        <dt class="mono" style="font-size:10px;opacity:.62">${esc(r[0])}</dt>
        <dd style="margin:8px 0 0;font-weight:200;font-size:clamp(21px,2.4vw,30px);line-height:1;letter-spacing:-.01em">${esc(r[1])}<span style="font-size:13px;font-weight:400;margin-left:4px;opacity:.7">${esc(r[2])}</span></dd>
      </div>`).join('');

    const stage = this.#stage(v);
    const panel = this.#panel(v);

    return `
      <div class="fb-root">
        <header class="fb-head">
          <div class="fb-head-left">
            <a href="${esc(links.factory || '/collections/factory-skis')}" class="mono fb-crumb">Factory Skis</a>
            <span aria-hidden="true" style="color:#858e96">/</span>
            <span class="mono" style="font-size:11px">Build your ${esc(v.m.name)}</span>
          </div>
          <nav class="fb-steps" aria-label="Build steps">${steps}</nav>
          <div class="fb-head-right">
            <button data-act="save" class="mono fb-save">${u.saved ? 'Saved to your Ski File' : 'Save build'}</button>
            <a href="${esc(links.designer || '/pages/ski-designers')}" class="mono fb-talk">Talk to a Ski Designer</a>
          </div>
        </header>
        <div class="fb-main">
          <section class="fb-stage" aria-label="Your skis" style="background:${v.stageBg};color:${v.stageFg}">${stage}
            <dl class="fb-readouts" style="border-top:1px solid ${v.tabBorder}">${readouts}</dl>
          </section>
          <aside class="fb-panel" aria-label="Build steps">${panel}</aside>
        </div>
      </div>`;
  }

  #stage(v) {
    const u = this.ui, dark = v.dark;
    const viewTabs = [['top', 'Topsheet'], ['plan', 'Planform'], ['profile', 'Profile'], ['build', 'Construction']].map((vv) => {
      const on = u.view === vv[0];
      const bg = on ? (dark ? '#eceeea' : '#0b1118') : 'transparent';
      const fg = on ? (dark ? '#0b1118' : '#f3f4f2') : (dark ? '#eceeea' : '#0b1118');
      return `<button role="tab" aria-selected="${on}" data-act="view" data-view="${vv[0]}" class="mono fb-viewbtn" style="background:${bg};color:${fg}">${vv[1]}</button>`;
    }).join('');

    let body = '';
    const item = v.item, cw = v.cw;
    if (u.view === 'top') {
      const imgUrl = (cw && cw.image) || (item && item.image) || '';
      const caption = item ? `${(this.#data.series[u.ser] || {}).title || ''} · ${v.gTitle}${item.artist ? ' · ' + item.artist : ''}` : 'Choose a graphic';
      body = `<div class="fade fb-topwrap">
        ${imgUrl ? `<img class="fb-tile" src="${esc(imgUrl)}" alt="${esc(v.m.name)} in the ${esc(v.gTitle)} graphic">` : `<div class="fb-tile fb-tile--empty" role="img" aria-label="Choose a graphic"><span>TOPSHEET</span></div>`}
        <p class="mono fb-caption">${esc(caption)}</p>
      </div>`;
    } else if (u.view === 'plan') {
      const p = v.pl, sp = v.sp;
      body = `<div class="fade" style="width:100%">
        <svg viewBox="0 0 1000 340" width="100%" role="img" aria-label="Top view of the ${esc(v.m.name)} at ${sp.len} cm: tip ${sp.tip}, waist ${sp.waist}, tail ${sp.tail} millimeters" style="display:block;overflow:visible">
          <path d="${p.ghost}" fill="none" stroke="rgba(236,238,234,0.22)" stroke-width="1" stroke-dasharray="3 4"></path>
          <path class="ski" d="${p.d}" fill="rgba(236,238,234,0.06)" stroke="#eceeea" stroke-width="1.5"></path>
          <line x1="40" x2="960" y1="170" y2="170" stroke="rgba(236,238,234,0.22)" stroke-dasharray="2 6"></line>
          <line x1="${p.tailX}" x2="${p.tailX}" y1="${p.tailY1}" y2="${p.tailY2}" stroke="#eceeea" stroke-width="1"></line>
          <line x1="${p.waistX}" x2="${p.waistX}" y1="${p.waistY1}" y2="${p.waistY2}" stroke="#e8794a" stroke-width="1.5"></line>
          <line x1="${p.tipX}" x2="${p.tipX}" y1="${p.tipY1}" y2="${p.tipY2}" stroke="#eceeea" stroke-width="1"></line>
          <text x="${p.tailX}" y="${p.labY}" text-anchor="middle" fill="rgba(236,238,234,0.82)" style="font:11px 'Fragment Mono',monospace;letter-spacing:.14em">TAIL ${sp.tail}</text>
          <text x="${p.waistX}" y="${p.labY}" text-anchor="middle" fill="#e8794a" style="font:11px 'Fragment Mono',monospace;letter-spacing:.14em">WAIST ${sp.waist}</text>
          <text x="${p.tipX}" y="${p.labY}" text-anchor="middle" fill="rgba(236,238,234,0.82)" style="font:11px 'Fragment Mono',monospace;letter-spacing:.14em">TIP ${sp.tip}</text>
          <line x1="${p.x0}" x2="${p.x1}" y1="312" y2="312" stroke="rgba(236,238,234,0.58)"></line>
          <line x1="${p.x0}" x2="${p.x0}" y1="304" y2="320" stroke="rgba(236,238,234,0.58)"></line>
          <line x1="${p.x1}" x2="${p.x1}" y1="304" y2="320" stroke="rgba(236,238,234,0.58)"></line>
          <text x="500" y="334" text-anchor="middle" fill="rgba(236,238,234,0.82)" style="font:11px 'Fragment Mono',monospace;letter-spacing:.14em">${sp.len} CM · RADIUS ${sp.rad} M</text>
        </svg>
        <p class="mono fb-note">Top view to scale · widths drawn 2.2× · dashed outlines show the other lengths</p>
      </div>`;
    } else if (u.view === 'profile') {
      const p = v.pr;
      body = `<div class="fade" style="width:100%">
        <svg viewBox="0 0 1000 220" width="100%" role="img" aria-label="Side profile of the ${esc(v.m.name)}: ${esc(v.m.shape)}" style="display:block;overflow:visible">
          <line x1="30" x2="970" y1="150" y2="150" stroke="rgba(236,238,234,0.3)" stroke-dasharray="2 6"></line>
          <path class="ski" d="${p.d}" fill="none" stroke="#eceeea" stroke-width="7" stroke-linecap="round"></path>
          <circle cx="${p.tailC}" cy="150" r="5" fill="#e8794a"></circle>
          <circle cx="${p.tipC}" cy="150" r="5" fill="#e8794a"></circle>
          <text x="${p.tipC}" y="186" text-anchor="middle" fill="rgba(236,238,234,0.82)" style="font:11px 'Fragment Mono',monospace;letter-spacing:.14em">TIP CONTACT</text>
          <text x="${p.tailC}" y="186" text-anchor="middle" fill="rgba(236,238,234,0.82)" style="font:11px 'Fragment Mono',monospace;letter-spacing:.14em">TAIL CONTACT</text>
          <text x="500" y="122" text-anchor="middle" fill="rgba(236,238,234,0.82)" style="font:11px 'Fragment Mono',monospace;letter-spacing:.14em">${esc(p.mid)}</text>
        </svg>
        <p class="fb-shape">${esc(v.m.shape)}</p>
        <p class="mono fb-note">Side view · heights drawn 8× · shape is illustrative until Wagner supplies rocker data [CONFIRM]</p>
      </div>`;
    } else {
      const rows = v.layers.map((ly) => `
        <div class="fb-layer">
          <div style="height:${ly.h};background:${ly.bg};border:1px solid ${ly.bd}"></div>
          <div class="fb-layer-label"><span style="font-size:15px">${esc(ly.t)}</span><span class="mono" style="font-size:10px;color:${ly.tagc}">${esc(ly.tag)}</span></div>
        </div>`).join('');
      body = `<div class="fade fb-build">${rows}<p class="mono fb-note" style="margin-top:26px">Layer stack, tip to base · gold marks what your choices change</p></div>`;
    }

    return `
      <div class="fb-toprow">
        <div>
          <p class="mono" style="margin:0;font-size:11px;opacity:.7">Wagner Factory · ${esc(v.m.cat)}</p>
          <h1 class="fb-title">${esc(v.m.name)}</h1>
          <p class="fb-line">${esc(v.m.line)}</p>
        </div>
        <div class="wa-scrollx fb-views" role="tablist" aria-label="View" style="border:1px solid ${v.tabBorder}">${viewTabs}</div>
      </div>
      <div class="fb-view">${body}</div>`;
  }

  #panel(v) {
    const u = this.ui, d = this.#data, links = d.links || {};
    const rows = STEPS.map((t, i) => {
      const open = u.step === i;
      const sum = open ? '' : v.sums[i];
      const head = `<button data-act="step" data-i="${i}" aria-expanded="${open}" class="fb-row-head">
          <span class="mono fb-row-num">${String(i + 1).padStart(2, '0')}</span>
          <span class="fb-row-title" style="font-size:${open ? '30px' : '17px'};font-family:${open ? "'Instrument Serif',Georgia,serif" : 'inherit'}">${esc(t)}</span>
          <span class="fb-row-sum">${esc(sum)}</span>
        </button>`;
      return `<div class="fb-row">${head}${open ? this.#stepBody(i, v) : ''}</div>`;
    }).join('');

    const added = u.added
      ? `<p class="fade fb-added">Added to your cart. Your build is saved to your <a href="${esc(links.skifile || '#')}" data-act="${links.skifile ? '' : 'noop'}" style="color:#0b1118">Ski File</a>, and your ski designer will confirm the details by email.</p>`
      : '';
    const primaryLabel = u.step < 6 ? `Continue to ${STEPS[u.step + 1]}` : u.added ? 'Go to checkout' : `Add to cart · ${money(v.total)}`;

    return `
      <div class="scroll fb-scroll">${rows}</div>
      <div class="fb-foot">
        ${added}
        <ul class="fb-errors" data-fb-errors hidden></ul>
        <div class="fb-foot-row">
          <div>
            <p class="mono" style="margin:0;font-size:10px;color:#59616a">Your build</p>
            <p class="fb-total">${money(v.total)}</p>
          </div>
          <p class="mono fb-ships">Handbuilt in Telluride<br>Ships in ${esc(d.ships || '[CONFIRM]')} business days</p>
        </div>
        <button data-act="primary" class="fb-primary">${esc(primaryLabel)}</button>
      </div>`;
  }

  #stepBody(i, v) {
    const u = this.ui, d = this.#data, links = d.links || {};
    const sel = (on) => (on ? '2px solid #0b1118' : '1px solid #d5d9db');

    if (i === 0) {
      const opts = (links.models || []).map((ml) => {
        const mm = MODELS[ml.key];
        if (!mm) return '';
        const on = ml.key === d.modelKey;
        const path = planPath(mm, mm.L[mm.L.length - 1], 380, 44, 2.0, 0.28).d;
        const inner = `
          <span class="fb-model-top"><span class="fb-model-name">${esc(mm.name)}</span><span class="mono" style="font-size:10px;color:#59616a">${esc(mm.cat)}</span></span>
          <svg viewBox="0 0 380 44" width="100%" aria-hidden="true" style="display:block;margin:8px 0 6px"><path d="${path}" fill="${on ? '#0b1118' : '#ffffff'}" stroke="#0b1118" stroke-width="1"></path></svg>
          <span class="fb-model-bot"><span>${esc(mm.line)}</span><span class="mono" style="font-size:10px">${mm.L[0][2]} MM WAIST</span></span>`;
        return on
          ? `<div class="opt fb-model fb-model--current" aria-current="true" style="border:${sel(true)}">${inner}</div>`
          : `<a class="opt fb-model" href="${esc(ml.url || '#')}"${ml.url ? '' : ' data-act="noop"'} style="border:${sel(false)}">${inner}</a>`;
      }).join('');
      return `<div class="fade fb-step">${opts}<p class="fb-help">Not sure which? <a href="${esc(links.factory || '/collections/factory-skis')}" style="color:#0b1118">Compare the five models</a></p></div>`;
    }

    if (i === 1) {
      const L = this.#model.L;
      const opts = L.map((x, li) => {
        const on = li === u.li;
        return `<button class="opt fb-len" data-act="length" data-i="${li}" aria-pressed="${on}" style="border:${sel(on)}">
            <span class="fb-len-num">${x[0]}<span style="font-size:13px;font-weight:400;margin-left:4px">cm</span></span>
            <span class="mono fb-len-dims">${x[1]}·${x[2]}·${x[3]} · R ${x[4].toFixed(1)} m</span>
          </button>`;
      }).join('');
      return `<div class="fade fb-step"><div class="fb-len-grid">${opts}</div><p class="fb-help2">Shorter turns quicker. Longer gives more stability at speed and more float. A ski designer checks every Factory order before we press [CONFIRM].</p></div>`;
    }

    if (i === 2) {
      const series = d.series || [];
      const serTabs = series.map((s, si) => {
        const on = si === u.ser;
        return `<button role="tab" aria-selected="${on}" data-act="series" data-i="${si}" class="fb-ser" style="background:${on ? '#0b1118' : 'transparent'};color:${on ? '#f3f4f2' : '#0b1118'}">${esc(s.title)} <span class="mono" style="font-size:10px;opacity:.75">+${money(s.price || 0)}</span></button>`;
      }).join('');
      const items = (series[u.ser] || {}).items || [];
      const grid = items.map((it, ii) => {
        const on = ii === u.gi;
        const img = (it.image) || '';
        return `<button data-act="graphic" data-i="${ii}" aria-pressed="${on}" aria-label="${esc(it.title)}" title="${esc(it.title)}" class="fb-g" style="border:${sel(on)}">
            ${img ? `<img class="fb-g-img" src="${esc(img)}" alt="" loading="lazy">` : `<span class="fb-g-img fb-g-img--empty"></span>`}
            <span class="fb-g-t">${esc(it.title)}</span>
          </button>`;
      }).join('');
      const item = this.#currentGraphicItem();
      let cwBlock = '';
      if (item && item.variants && item.variants.length > 1) {
        const cws = item.variants.map((cv, ci) => {
          const on = ci === u.cw;
          return `<button data-act="colorway" data-i="${ci}" aria-pressed="${on}" class="fb-cw" style="border:${sel(on)}">${esc(cv.title)}</button>`;
        }).join('');
        cwBlock = `<p class="mono fb-cw-label">${esc(item.title)} colorways</p><div class="fb-cw-row">${cws}</div>`;
      }
      const count = `${items.length} graphics in ${esc((series[u.ser] || {}).title || '')}`;
      return `<div class="fade fb-step">
        <div role="tablist" aria-label="Graphic series" class="fb-ser-row">${serTabs}</div>
        <div class="fb-g-grid">${grid}</div>
        ${cwBlock}
        <p class="fb-help">${count} · <a href="${esc(links.gallery || '/collections/graphics')}" style="color:#0b1118">Open the full gallery</a></p>
      </div>`;
    }

    if (i === 3) {
      const opts = FLEX.map((f, fi) => {
        const on = fi === u.flexIdx;
        const bars = Array.from({ length: 10 }, (_, j) => `<span style="flex:1;height:6px;background:${j < f[2] ? '#0b1118' : '#d5d9db'}"></span>`).join('');
        return `<button class="opt fb-flex" data-act="flex" data-i="${fi}" aria-pressed="${on}" style="border:${sel(on)}">
            <span class="fb-flex-top"><span style="font-size:17px;font-weight:500">${esc(f[0])}</span><span class="mono" style="font-size:10px;color:#59616a">Included</span></span>
            <span aria-hidden="true" class="fb-flex-bars">${bars}</span>
            <span class="fb-flex-desc">${esc(f[1])}</span>
          </button>`;
      }).join('');
      return `<div class="fade fb-step">${opts}</div>`;
    }

    if (i === 4) {
      const flowPrice = d.flow ? (d.flow.price || 0) : 0;
      const on = !!this.state.flow;
      const opts = [['No, thank you', false, 'Included'], ['Yes, add the FLOW Bundle', true, '+' + money(flowPrice)]].map((o) => {
        const isOn = this.state.flow ? o[1] === true : o[1] === false;
        return `<button class="opt fb-flow" data-act="flow" data-flow="${o[1] ? 'yes' : 'no'}" aria-pressed="${isOn}" style="border:${sel(isOn)}"><span>${esc(o[0])}</span><span class="mono" style="font-size:11px">${esc(o[2])}</span></button>`;
      }).join('');
      return `<div class="fade fb-step">
        <p class="fb-help2">Faster and tougher. Two upgrades we fit in the factory, sold together.</p>
        <ul class="fb-flow-list">
          <li><strong>World Cup Base.</strong> P-tex 4000 Electra, a high-carbon base that glides better in every condition.</li>
          <li><strong>Aramid Impact Resistance.</strong> Aramid reinforcement in the sidewalls, edges and base.</li>
        </ul>
        ${opts}
      </div>`;
    }

    if (i === 5) {
      const noBind = !this.state.binding;
      let out = `<div class="fade fb-step"><p class="fb-help2">Optional. Add bindings and we mount them in Telluride, so your skis arrive ready to ski [CONFIRM mounting is included].</p>`;
      out += `<p class="mono fb-bind-group">No bindings</p>`;
      out += `<button class="opt fb-bind" data-act="binding" data-i="-1" aria-pressed="${noBind}" style="border:${sel(noBind)}"><span>Skis only, flat</span><span class="mono" style="font-size:11px">Included</span></button>`;
      const binds = d.bindings || [];
      if (binds.length) {
        out += `<p class="mono fb-bind-group">Bindings</p>`;
        out += binds.map((b, bi) => {
          const on = !!this.state.binding && this.state.binding.variantId === b.id;
          return `<button class="opt fb-bind" data-act="binding" data-i="${bi}" aria-pressed="${on}" style="border:${sel(on)}"><span>${esc(b.title)}</span><span class="mono" style="font-size:11px">${money(b.price)}</span></button>`;
        }).join('');
      }
      if (this.state.binding) {
        out += `<label class="fb-bsl">Boot sole length (mm)
          <input inputmode="numeric" name="fb-bsl" value="${esc(u.bsl)}" placeholder="Printed on your boot heel, e.g. 305">
        </label>
        <p class="fb-help">Not sure? Leave it blank and your ski designer will ask before mounting.</p>`;
      }
      out += `</div>`;
      return out;
    }

    // Review
    const sp = v.sp, binding = this.state.binding, flowOn = v.flowOn;
    const lines = [
      [`${v.m.name} · ${v.m.cat}`, sp.len + ' cm', money(this.state.skiVariantPrice)],
      ['Graphic', this.state.graphic ? v.gTitle : '—', '+' + money(v.gPrice)],
      ['Flex', v.flexName, 'Included'],
      ['FLOW Bundle', flowOn ? 'Added' : 'Not added', flowOn ? '+' + money(v.flowPrice) : ''],
      ['Bindings', binding ? binding.title + (u.bsl ? ` · BSL ${esc(u.bsl)} mm` : '') : 'None', binding ? '+' + money(binding.price) : ''],
    ].map((x) => `<div class="fb-rev-row"><dt>${esc(x[0])}</dt><dd>${esc(x[1])} <span class="mono" style="font-size:11px;margin-left:8px">${esc(x[2])}</span></dd></div>`).join('');
    return `<div class="fade fb-step">
      <dl class="fb-rev">${lines}</dl>
      <label class="fb-trip">Skiing soon? Your trip date (optional)
        <input type="date" name="fb-trip" value="${esc(this.state.travelling || '')}">
      </label>
      <p class="fb-help">We plan the press schedule around trip dates where we can [CONFIRM].</p>
      <div class="fb-custom">
        <p class="mono" style="margin:0;font-size:10px;color:rgba(236,238,234,0.82)">Want it built around you instead?</p>
        <p style="margin:8px 0 0;font-size:14px;line-height:21px">Custom skis are designed from your Skier DNA by a ski designer, with your own shape, flex and layup. <a href="${esc(links.skierdna || '/pages/skierdna')}" style="color:#eceeea">Start your Skier DNA</a></p>
      </div>
    </div>`;
  }
}

if (!customElements.get('factory-builder')) {
  customElements.define('factory-builder', FactoryBuilder);
}

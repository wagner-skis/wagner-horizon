import { Component } from '@theme/component';

/*
 * <graphics-gallery> — Wagner graphics gallery (board: GraphicsGallery.dc.html).
 *
 * Grid-first gallery with a detail overlay over the same page (board `isGrid` /
 * `isDetail`). Series chips with live counts, name/artist/colorway search, +24
 * paging, empty state, breadcrumb + prev/next pager, colorway swatches, a "More
 * from {series}" rail, `?series=`/`?graphic=`/`?colorway=` deep links, and inspo-series
 * (Custom Graphics) gating of the Factory CTA.
 *
 * Graphics are Shopify products from up to five series collections (a product's
 * variants are its colorways). Series name / blurb / available-on come from the
 * section settings with board-verbatim defaults. No price is shown — graphics are
 * "Included in your build [CONFIRM]".
 */

const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const up = (v) => String(v || '').toUpperCase();

class GraphicsGallery extends Component {
  #data = null;
  #items = []; // flattened: { si, handle, title, artist, desc, image, variants:[{title,image}], seriesName, availableOn, blurb, inspo, factoryOk }
  #controller = null;
  state = { series: -1, q: '', limit: 24, open: -1, variant: 0 };

  connectedCallback() {
    super.connectedCallback();
    try {
      const node = this.querySelector('[data-gg-data]');
      this.#data = node ? JSON.parse(node.textContent) : null;
    } catch {
      this.#data = null;
    }
    if (!this.#data) return;

    (this.#data.series || []).forEach((s, si) => {
      (s.items || []).forEach((it) => {
        this.#items.push({
          si, handle: it.handle, title: it.title, artist: it.artist || '', desc: it.desc || '',
          image: it.image || '', variants: it.variants || [],
          seriesName: s.title, availableOn: s.availableOn || '', blurb: s.blurb || '',
          inspo: !!s.inspo, factoryOk: s.factoryOk !== false,
        });
      });
    });

    // Deep links: ?series=<collection handle> filters the grid;
    // ?graphic=<handle>[&colorway=<title>] opens a graphic's detail.
    try {
      const params = new URLSearchParams(window.location.search);
      const seriesHandle = params.get('series');
      if (seriesHandle) {
        const si = (this.#data.series || []).findIndex((s) => s.handle === seriesHandle);
        if (si >= 0) this.state.series = si;
      }
      const wanted = params.get('graphic');
      if (wanted) {
        const idx = this.#items.findIndex((x) => x.handle === wanted);
        if (idx >= 0) {
          this.state.open = idx;
          const cw = params.get('colorway');
          if (cw) {
            const vi = this.#items[idx].variants.findIndex((v) => v.title === cw);
            if (vi >= 0) this.state.variant = vi;
          }
        }
      }
    } catch { /* ignore */ }

    this.#controller = new AbortController();
    this.addEventListener('click', (e) => this.#onClick(e), { signal: this.#controller.signal });
    this.addEventListener('input', (e) => this.#onInput(e), { signal: this.#controller.signal });
    this.addEventListener('change', (e) => this.#onInput(e), { signal: this.#controller.signal });
    this.#render();
  }

  disconnectedCallback() {
    this.#controller?.abort();
    super.disconnectedCallback?.();
  }

  #setState(patch) { Object.assign(this.state, patch); this.#render(); }

  #onClick(e) {
    const el = e.target.closest('[data-act]');
    if (!el || !this.contains(el)) return;
    const act = el.dataset.act;
    const i = el.dataset.i != null ? parseInt(el.dataset.i, 10) : null;
    switch (act) {
      case 'series': this.#setState({ series: i, limit: 24 }); break;
      case 'open': this.#setState({ open: i, variant: 0 }); window.scrollTo({ top: 0, behavior: 'smooth' }); break;
      case 'more': this.#setState({ limit: this.state.limit + 24 }); break;
      case 'variant': this.#setState({ variant: i }); break;
      case 'backAll': this.#setState({ open: -1, series: -1 }); break;
      case 'backSeries': this.#setState({ open: -1, series: i }); break;
      case 'noop': e.preventDefault(); break;
      default: break;
    }
  }

  #onInput(e) {
    if (e.target.name === 'gg-search') this.#setState({ q: e.target.value || '', limit: 24 });
  }

  #matches() {
    const q = (this.state.q || '').trim().toLowerCase();
    const sr = this.state.series;
    return this.#items.map((x, i) => i).filter((i) => {
      const x = this.#items[i];
      return (sr < 0 || x.si === sr) &&
        (!q || x.title.toLowerCase().includes(q) || x.artist.toLowerCase().includes(q) || x.variants.some((v) => (v.title || '').toLowerCase().includes(q)));
    });
  }

  #meta(x) {
    const n = x.variants.length;
    return up(x.seriesName) + (n > 1 ? ` · ${n} COLORWAYS` : (x.artist ? ` · ${up(x.artist)}` : ''));
  }

  #card(i) {
    const x = this.#items[i];
    const sw = x.variants.slice(0, 6).map((v) => `<span class="gg-sw" style="background-image:url(${esc(v.image || x.image)})"></span>`).join('');
    return `<button class="gg-card card" data-act="open" data-i="${i}">
        <span class="gg-card-img"><span class="gg-tile tile" style="background-image:url(${esc(x.image)})"></span></span>
        <span class="gg-card-t">${esc(x.title)}</span>
        <span class="gg-card-meta">${esc(this.#meta(x))}</span>
        ${sw ? `<span class="gg-sw-row">${sw}</span>` : ''}
      </button>`;
  }

  #render() {
    if (!this.#data) return;
    const html = this.state.open >= 0 ? this.#detail() : this.#grid();
    this.innerHTML = this.#hero() + html;
    if (!this.querySelector('[data-gg-data]')) {
      const s = document.createElement('script');
      s.type = 'application/json'; s.setAttribute('data-gg-data', '');
      s.textContent = JSON.stringify(this.#data);
      this.appendChild(s);
    }
  }

  #hero() {
    const total = this.#items.length;
    return `<section class="gg-hero">
      <div class="gg-hero-inner">
        <div class="gg-hero-lead">
          <p class="mono gg-hero-eyebrow">GRAPHICS · ${total} TOPSHEETS · 5 SERIES</p>
          <h1 class="gg-hero-h1">Your topsheet, <em>your story.</em></h1>
        </div>
        <div class="gg-hero-aside">
          <p class="gg-hero-blurb">Browse by series and open any graphic to see every colorway. You choose yours when we build your skis, Custom or Factory.</p>
          <p class="mono gg-hero-note">NOT SOLD SEPARATELY · APPLIED WHEN WE BUILD YOUR SKIS</p>
        </div>
      </div>
      <div aria-hidden="true" class="gg-grind wagner-grind wagner-grind--night wagner-grind--above-fold"></div>
      <div aria-hidden="true" class="gg-glint wagner-grind-glint"></div>
    </section>`;
  }

  #grid() {
    const sr = this.state.series;
    const chips = [{ label: 'All', count: this.#items.length, i: -1 }]
      .concat((this.#data.series || []).map((s, i) => ({ label: s.title, count: this.#items.filter((x) => x.si === i).length, i })))
      .map((c) => {
        const on = sr === c.i;
        return `<button role="tab" aria-selected="${on}" data-act="series" data-i="${c.i}" class="gg-chip" style="background:${on ? '#0b1118' : 'transparent'};color:${on ? '#f3f4f2' : '#0b1118'}">${esc(c.label)} <span class="mono gg-chip-count">${c.count}</span></button>`;
      }).join('');

    const series = this.#data.series || [];
    const seriesName = sr < 0 ? 'Every graphic' : (series[sr] || {}).title || '';
    const seriesBlurb = sr < 0 ? 'House graphics, guest artists, James Niehues trail maps, real wood veneers, and graphics made for other skiers.' : (series[sr] || {}).blurb || '';
    const appliesLine = sr < 0 ? 'AVAILABLE ON CUSTOM AND FACTORY SKIS, EXCEPT WHERE MARKED' : 'AVAILABLE ON ' + up((series[sr] || {}).availableOn);

    const matches = this.#matches();
    const shown = matches.slice(0, this.state.limit);
    const cards = shown.map((i) => this.#card(i)).join('');
    const empty = matches.length === 0
      ? `<p class="gg-empty">No graphics match. Your ski designer can make one for you: <a href="${esc((this.#data.links || {}).designer || '/pages/ski-designers')}">Talk to a Ski Designer</a></p>` : '';
    const hasMore = matches.length > this.state.limit;

    return `
      <div class="gg-toolbar">
        <div class="gg-toolbar-inner">
          <div role="tablist" aria-label="Series" class="gg-chips">${chips}</div>
          <label class="gg-search mono">SEARCH<input type="search" name="gg-search" value="${esc(this.state.q)}" placeholder="Name or artist"></label>
        </div>
      </div>
      <section class="gg-seriesband">
        <h2 class="gg-series-h2">${esc(seriesName)}</h2>
        <p class="gg-series-blurb">${esc(seriesBlurb)} <span class="mono gg-series-applies">${esc(appliesLine)}</span></p>
      </section>
      <section class="gg-gridwrap">
        <div class="gg-grid">${cards}</div>
        ${empty}
        <div class="gg-more">
          <p class="mono gg-count">SHOWING ${shown.length} OF ${matches.length}</p>
          ${hasMore ? `<button data-act="more" class="gg-more-btn">Show more graphics</button>` : ''}
        </div>
      </section>`;
  }

  #detail() {
    const open = this.state.open;
    const x = this.#items[open];
    if (!x) { this.state.open = -1; return this.#grid(); }
    const links = this.#data.links || {};
    const list = this.#items.map((y, i) => i).filter((i) => this.#items[i].si === x.si);
    const k = list.indexOf(open);
    const pi = list[(k - 1 + list.length) % list.length];
    const ni = list[(k + 1) % list.length];
    const v = x.variants.length ? x.variants[Math.min(this.state.variant, x.variants.length - 1)] : null;
    const stageImg = (v && v.image) || x.image;
    const byLine = x.artist ? ` · ${x.si === 0 ? 'DESIGNED BY' : 'BY'} ${up(x.artist)}` : '';
    const counter = `${String(k + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;

    const swatches = x.variants.length
      ? `<p class="mono gg-cw-count">${x.variants.length} COLORWAYS</p>
         <div class="gg-cw-wrap">${x.variants.map((w, j) => {
           const on = j === this.state.variant;
           return `<button data-act="variant" data-i="${j}" aria-pressed="${on}" class="gg-cw" style="border:${on ? '2px solid #1a3a5c' : '1px solid #d5d9db'}">
             <span class="gg-cw-img" style="background-image:url(${esc(w.image || x.image)})"></span>
             <span class="gg-cw-name">${esc(w.title)}</span></button>`;
         }).join('')}</div>` : '';

    const ctas = x.inspo
      ? `<p class="gg-inspo">Made for another skier, shown for inspiration. Your ski designer can make something of your own.</p>
         <a href="${esc(links.designer || '/pages/ski-designers')}" class="gg-cta gg-cta--dark">Start your own graphic</a>`
      : `<a href="${esc(links.skierdna || '/pages/skierdna')}" class="gg-cta gg-cta--dark">Use on my Custom Skis</a>
         ${x.factoryOk ? `<a href="${esc(links.factory || '/collections/factory-skis')}" class="gg-cta gg-cta--outline">Use on Wagner Factory Skis</a>` : ''}`;

    const related = list.filter((i) => i !== open).slice(Math.max(0, k - 1), Math.max(0, k - 1) + 4).map((i) => this.#card(i)).join('');

    return `
      <section class="gg-crumbwrap">
        <nav aria-label="Breadcrumb" class="gg-crumb mono">
          <button data-act="backAll">GRAPHICS</button><span aria-hidden="true" class="gg-slash">/</span>
          <button data-act="backSeries" data-i="${x.si}">${esc(up(x.seriesName))}</button><span aria-hidden="true" class="gg-slash">/</span>
          <span>${esc(up(x.title))}</span>
        </nav>
        <div class="gg-pager mono">
          <button data-act="open" data-i="${pi}" aria-label="Previous graphic">&lt; ${esc(this.#items[pi].title)}</button>
          <span class="gg-counter">${counter}</span>
          <button data-act="open" data-i="${ni}" aria-label="Next graphic">${esc(this.#items[ni].title)} &gt;</button>
        </div>
      </section>
      <section class="gg-detail">
        <div class="gg-detail-media">
          <div class="gg-stage"><span role="img" aria-label="${esc(x.title)}${v ? ', ' + esc(v.title) : ''} topsheet on a pair of Wagner skis" class="gg-stage-img" style="background-image:url(${esc(stageImg)})"></span></div>
          ${swatches}
        </div>
        <div class="gg-detail-info">
          <p class="mono gg-series-eyebrow">${esc(up(x.seriesName))}${esc(byLine)}</p>
          <h1 class="gg-detail-h1">${esc(x.title)}</h1>
          ${v ? `<p class="gg-detail-vname">${esc(v.title)}</p>` : ''}
          ${x.desc ? `<p class="gg-detail-desc">${esc(x.desc)}</p>` : ''}
          <dl class="gg-facts">
            <div class="gg-fact"><dt class="mono">AVAILABLE ON</dt><dd>${esc(x.availableOn)}</dd></div>
            <div class="gg-fact"><dt class="mono">PRICE</dt><dd>Included in your build [CONFIRM]</dd></div>
            <div class="gg-fact"><dt class="mono">CHANGES</dt><dd>Colors can be adjusted with your ski designer [CONFIRM]</dd></div>
          </dl>
          ${ctas}
          <p class="gg-notsure">Not sure? <a href="${esc(links.designer || '/pages/ski-designers')}">Talk to a Ski Designer</a></p>
          <p class="mono gg-detail-note">NOT SOLD SEPARATELY · APPLIED WHEN WE BUILD YOUR SKIS</p>
        </div>
      </section>
      ${related ? `<section class="gg-related">
        <h2 class="gg-related-h2">More from <em>${esc(x.seriesName)}</em></h2>
        <div class="gg-grid gg-grid--related">${related}</div>
      </section>` : ''}`;
  }
}

if (!customElements.get('graphics-gallery')) {
  customElements.define('graphics-gallery', GraphicsGallery);
}

import { Component } from '@theme/component';

/**
 * <wagner-levers> — the home "What we control" education panel.
 *
 * All copy and data live in the section's blocks; the section writes them into a
 * <script type="application/json" data-wl-data> element. This component reads that
 * JSON and swaps text + slides the lever markers on each chip press. No copy lives
 * here. One delegated click listener on the element.
 *
 * Server-rendered in its first-condition state, so it reads with JavaScript off.
 */
class WagnerLevers extends Component {
  requiredRefs = [];

  connectedCallback() {
    super.connectedCallback();
    if (this.dataset.ready) return;
    this.dataset.ready = '1';

    const data = this.querySelector('[data-wl-data]');
    if (!data) return;
    try {
      this.D = JSON.parse(data.textContent);
    } catch (e) {
      return;
    }
    this.state = { cond: 0, terrain: 1, feel: 1 };

    this.addEventListener('click', (event) => {
      const button = event.target.closest(
        'button[data-wl-cond], button[data-wl-terrain], button[data-wl-feel]'
      );
      if (!button) return;
      if (button.dataset.wlCond !== undefined) {
        this.state.cond = Number(button.dataset.wlCond);
        this.renderCond();
        this.track(button.textContent.trim(), this.state.cond + 1);
      } else if (button.dataset.wlTerrain !== undefined) {
        this.state.terrain = Number(button.dataset.wlTerrain);
        this.renderSpec();
      } else if (button.dataset.wlFeel !== undefined) {
        this.state.feel = Number(button.dataset.wlFeel);
        this.renderSpec();
      }
    });
  }

  /** Publish the store analytics event so Skier DNA starts can be traced here. */
  track(condition, position) {
    try {
      if (window.Shopify && window.Shopify.analytics && typeof window.Shopify.analytics.publish === 'function') {
        window.Shopify.analytics.publish('wagner_levers_select', { condition, position });
      }
    } catch (e) {
      /* analytics is best-effort */
    }
  }

  setPressed(attr, index) {
    const key = 'wl' + attr.charAt(0).toUpperCase() + attr.slice(1);
    this.querySelectorAll('button[data-wl-' + attr + ']').forEach((button) => {
      const on = Number(button.dataset[key]) === index;
      button.classList.toggle('is-on', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  renderCond() {
    const condition = this.D.C[this.state.cond];
    if (!condition) return;
    this.setPressed('cond', this.state.cond);
    const goal = this.querySelector('[data-wl-goal]');
    if (goal) goal.textContent = condition.goal;
    const trade = this.querySelector('[data-wl-trade]');
    if (trade) trade.textContent = condition.trade;
    this.querySelectorAll('[data-wl-lever]').forEach((row, i) => {
      const lever = condition.set[i];
      if (!lever) return;
      const setting = row.querySelector('[data-wl-setting]');
      const marker = row.querySelector('[data-wl-marker]');
      const why = row.querySelector('[data-wl-why]');
      if (setting) setting.textContent = lever[1];
      if (marker) marker.style.left = lever[0] + '%';
      if (why) why.textContent = lever[2];
    });
  }

  renderSpec() {
    if (!this.D.T || !this.D.F) return;
    this.setPressed('terrain', this.state.terrain);
    this.setPressed('feel', this.state.feel);
    const terrain = this.D.T[this.state.terrain];
    const feel = this.D.F[this.state.feel];
    if (!terrain || !feel) return;
    const base = Number(this.D.baseLength || 185);
    const r1 = this.querySelector('[data-wl-r1]');
    const r2 = this.querySelector('[data-wl-r2]');
    const r3 = this.querySelector('[data-wl-r3]');
    const onsnow = this.querySelector('[data-wl-onsnow]');
    if (r1) r1.textContent = base + feel.dl;
    if (r2) r2.textContent = terrain.w;
    if (r3) r3.textContent = (Math.round((terrain.r + feel.dr) * 10) / 10).toFixed(1);
    if (onsnow) onsnow.textContent = terrain.line + ' ' + feel.line;
  }
}

if (!customElements.get('wagner-levers')) {
  customElements.define('wagner-levers', WagnerLevers);
}

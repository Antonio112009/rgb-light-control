// The preview uses the same controls and editor as the production card.
import { html, render } from 'lit';
import { icon } from '../icons';

class MockHaCard extends HTMLElement {
  connectedCallback() {
    if (!this.shadowRoot) {
      this.attachShadow({ mode: 'open' }).innerHTML = `
        <style>
          :host {
            display: block;
            background: var(--card-background-color);
            border: 1px solid var(--divider-color);
            border-radius: 20px;
          }
        </style>
        <slot></slot>`;
    }
  }
}

class MockHaIcon extends HTMLElement {
  static get observedAttributes() { return ['icon']; }

  connectedCallback() {
    this._render();
  }

  attributeChangedCallback() {
    this._render();
  }

  _render() {
    const name = this.getAttribute('icon')?.split(':').pop();
    const glyphs = {
      palette: 'colors', 'weather-sunny': 'sun', 'weather-sunset': 'sun',
      'file-word-box': 'bulb', speedometer: 'wheel',
    };
    render(html`
      <style>
        :host { display: inline-flex; }
        svg { width: var(--mdc-icon-size); height: var(--mdc-icon-size); }
      </style>
      ${name === 'thermometer' ? html`
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
          <path d="M9 13.5V5a3 3 0 1 1 6 0v8.5a5 5 0 1 1-6 0ZM12 10v7m0 0v1"/>
        </svg>` : icon(glyphs[name] || 'settings')}
    `, this.shadowRoot || this.attachShadow({ mode: 'open' }));
  }
}

customElements.define('ha-card', MockHaCard);
customElements.define('ha-icon', MockHaIcon);

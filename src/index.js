import { LitElement, html, nothing } from 'lit';
import { keyed } from 'lit/directives/keyed.js';
import { repeat } from 'lit/directives/repeat.js';
import { styleMap } from 'lit/directives/style-map.js';
import { headerPower, headerPowerTarget, lightEntries, lightsToShow, lightTone, tileLayout } from './lights.mjs';
import { levels, lightBatches, temperatureLimits, temperaturePayload } from './group.mjs';
import { Adjustments, confirmed, sameColor } from './adjustments.mjs';
import { LampColors, lightMode, needsMode, RGB_COLOR_MODES, WHITE_COLOR_MODES } from './light-modes.mjs';
import { powerHistory } from './power-history';
import { isRussian, label } from './labels';
import { icon } from './icons';
import { ScopedRegistryHost } from '@lit-labs/scoped-registry-mixin';

import style from './style';
import defaultConfig from './defaults';
import LightEntityCardEditor from './index-editor';
import buildElementDefinitions from './buildElementDefinitions';
import globalElementLoader from './globalElementLoader';

// ── Constants ──────────────────────────────────────────────────────────────────

const MIRED_KELVIN_FACTOR = 1000000;
const DEFAULT_RGB = [255, 255, 255];
const REPORT_TIMEOUT_MS = 2500;
const LOOKS = [
  { key: 'warm', kelvin: 2700, tone: '#ffad59' },
  { key: 'studio', kelvin: 4000, tone: '#ffe2b3' },
  { key: 'daylight', kelvin: 5600, tone: '#9ccfff' },
  { key: 'dusk', hs: [275, 65], tone: '#cb94ff' },
];

const PRESET_COLORS = [
  { name: 'Red', hs: [0, 100], color: '#ff625f' },
  { name: 'Orange', hs: [30, 100], color: '#ff9b48' },
  { name: 'Yellow', hs: [60, 100], color: '#ffda54' },
  { name: 'Green', hs: [120, 100], color: '#54d47c' },
  { name: 'Cyan', hs: [180, 100], color: '#37d1da' },
  { name: 'Blue', hs: [240, 100], color: '#5186ff' },
  { name: 'Purple', hs: [270, 100], color: '#a173fa' },
  { name: 'Pink', hs: [320, 100], color: '#f560ae' },
];

const BRIGHTNESS_MODES = ['hs', 'rgb', 'rgbw', 'rgbww', 'white', 'brightness', 'color_temp', 'xy'];

// Feature bitmask values (deprecated HA API, kept for backward compat)
const FEATURE_BRIGHTNESS = 1;
const FEATURE_COLOR_TEMP = 2;
const FEATURE_EFFECT_LIST = 4;
const FEATURE_COLOR = 16;
const FEATURE_WHITE_VALUE = 128;

const CMD_ON = 'turn_on';
const CMD_OFF = 'turn_off';
const ALL = 'all';

const editorName = 'rgb-light-controller-editor';
customElements.define(editorName, LightEntityCardEditor);

// ── Component ──────────────────────────────────────────────────────────────────

class LightEntityCard extends ScopedRegistryHost(LitElement) {
  static get elementDefinitions() {
    return buildElementDefinitions(
      [
        globalElementLoader('ha-card'),
        globalElementLoader('ha-icon'),
      ],
      LightEntityCard,
    );
  }

  static get properties() {
    return {
      hass: {},
      config: {},
      _selected: { state: true },
      _groupView: { state: true },
      _drag: { state: true },
      _commandError: { state: true },
    };
  }

  static get styles() {
    return style;
  }

  constructor() {
    super();
    this._preferences = new Map();
    this._adjustments = new Adjustments(() => this.requestUpdate());
    this._requests = new Map();
  }

  setConfig(config) {
    const entries = lightEntries(config);
    if (!entries.length) throw Error('Provide entity or a non-empty entities list.');
    if (config.columns != null && ![1, 2, 3, 4].includes(config.columns)) {
      throw Error('columns must be a number from 1 to 4.');
    }

    const next = { ...defaultConfig, ...config };
    this._appearance = tileLayout(next);
    if (next.entity !== this.config?.entity || next.expanded !== this.config?.expanded
      || next.consolidate_entities !== this.config?.consolidate_entities) {
      this._selected = undefined;
    }
    this.config = next;
  }

  static async getConfigElement() {
    return document.createElement(editorName);
  }

  static getStubConfig(hass) {
    const entity = Object.keys(hass.states).find(id => id.startsWith('light.'))
      || Object.keys(hass.states).find(id => id.startsWith('switch.'));
    return { entity };
  }

  willUpdate() {
    if (!this.config || !this.hass) return;
    this._lights = lightsToShow(this.config, this.hass.states);
    this._headerTarget = headerPowerTarget(this.config, this.hass.states);
    const ids = new Set(this._lights.map(({ state }) => state.entity_id));
    if (this._drag && this._drag.id !== ALL
      && (!ids.has(this._drag.id) || this._isUnavailable(this.hass.states[this._drag.id]))) {
      this._drag = null;
    }
    for (const id of this._preferences.keys()) {
      if (!ids.has(id)) this._preferences.delete(id);
    }
    for (const id of this._adjustments.byLamp.keys()) {
      if (!ids.has(id) || this._isUnavailable(this.hass.states[id])) this._adjustments.cancel(id);
    }
    const activeTarget = id => (ids.has(id) || id === this._headerTarget?.id) && !this._isUnavailable(this.hass.states[id]);
    for (const id of this._requests.keys()) {
      if (!activeTarget(id)) this._requests.delete(id);
    }
    if (this._commandError && !this._commandError.ids.some(activeTarget)) {
      this.clearError();
    }
    for (const light of this._lights) {
      const { state } = light;
      const id = state.entity_id;
      const prefs = this._preferences.get(id) || {
        view: 'colors', colors: new LampColors(id, this.hass.user?.id),
      };
      this._preferences.set(id, prefs);
      // Render pending values without modifying Home Assistant's state objects.
      // A second adjustment (e.g. saturation after a preset) uses the new hue.
      const pending = this._adjustments.reconcile(id, state);
      if (this.isEntityOn(state)) {
        prefs.offMode = undefined;
        if (!pending?.has('color') && !this._inEffectMode(state) && prefs.lastReport !== state) {
          prefs.colors.remember(state);
          prefs.lastReport = state;
        }
      }
      if (pending) {
        const attributes = { ...state.attributes };
        for (const { payload } of pending.values()) Object.assign(attributes, payload);
        const color = pending.get('color')?.payload;
        if (color?.hs_color) attributes.color_mode = 'hs';
        if (color?.color_temp_kelvin || color?.color_temp) attributes.color_mode = 'color_temp';
        if (color?.white) attributes.color_mode = 'white';
        if (color?.rgbw_color) attributes.color_mode = 'rgbw';
        if (color?.rgbww_color) attributes.color_mode = 'rgbww';
        light.state = { ...state, attributes };
      }
    }

    this._lamps = this._lights.map(({ state }) => state).filter(state => state.entity_id.startsWith('light.'));
    if (this._selected === ALL) {
      if (this._lamps.length < 2) this._select(null);
    } else if (this._selected && !ids.has(this._selected)) {
      this._selected = undefined;
    }
    if (this._selected === undefined) {
      const open = this.config.expanded ?? this._lights.length === 1;
      this._selected = open === ALL && this._lamps.length >= 2
        ? ALL : open ? this._lights[0].state.entity_id : null;
    }
    this._syncHistory();
  }

  _syncHistory() {
    const id = this.config.show_power_history && this._selected === ALL
      && this._lamps.every(lamp => this._isUnavailable(lamp)) && this._headerTarget?.id;
    const state = id && this.hass.states[id];
    const key = state ? `${id}/${state.last_changed}` : null;
    if (this._history?.key === key) return;
    clearTimeout(this._refreshHistory);
    const events = id && this._history?.id === id ? this._history.events : null;
    const history = { key, id, events };
    this._history = history;
    if (!key || !this.hass.callApi || !this.isConnected) return;
    const path = `history/period?filter_entity_id=${encodeURIComponent(id)}&minimal_response&no_attributes`;
    this.hass.callApi('GET', path).then(([events]) => {
      if (this._history !== history) return;
      history.events = events;
      this.requestUpdate();
    }).catch(() => { /* Recorder is optional. The live state still works. */ });
    this._refreshHistory = setTimeout(() => {
      history.key = undefined;
      this._syncHistory();
    }, 5 * 60 * 1000);
  }

  connectedCallback() {
    super.connectedCallback();
    this.requestUpdate();
  }

  disconnectedCallback() {
    clearTimeout(this._refreshHistory);
    this._history = null;
    for (const id of this._adjustments.byLamp.keys()) this._adjustments.cancel(id);
    this._requests.clear();
    super.disconnectedCallback();
  }

  getCardSize() {
    if (!this.config || !this.hass) return 1;
    const lights = lightsToShow(this.config, this.hass.states);
    const count = lights.length;
    if (count === 1 && (this._isUnavailable(lights[0].state) || !this._canAdjust(lights[0].state))) return 1;
    const rows = count > 1 ? Math.ceil(count / this.config.columns) : 0;
    const open = (count === 1 && this.config.hide_header)
      || (this._selected === undefined ? this.config.expanded ?? count === 1 : this._selected);
    return 1 + rows * (this._appearance.layout === 'standard' ? 2 : 1) + (open ? 4 : 0);
  }

  _label(key) {
    return label(this.hass, key);
  }

  // ── Helpers ────────────────────────────────────────────────────────────────

  isEntityOn(stateObj) {
    return stateObj.state === 'on';
  }

  /**
   * True when the entity is unavailable / unknown / missing — i.e. the
   * underlying device is offline or HA hasn't received state yet.
   */
  _isUnavailable(stateObj) {
    if (!stateObj) return true;
    return stateObj.state === 'unavailable' || stateObj.state === 'unknown';
  }

  /** Returns the supported color modes for this device. */
  _colorModes(stateObj) {
    return stateObj.attributes.supported_color_modes || [];
  }

  _supportsWhite(stateObj) {
    return this._colorModes(stateObj).some(m => WHITE_COLOR_MODES.includes(m));
  }

  _isFixedWhite() {
    return this.config.fixed_white === true;
  }

  /**
   * Returns true when the light is currently running an effect/scene.
   * In this state HA-style integrations (e.g. ha-ledvance-lights v1.4.2+)
   * report `brightness`, `color_temp_kelvin` and `hs_color` as null because
   * the device value isn't a meaningful single colour/level.
   */
  _inEffectMode(stateObj) {
    const effect = stateObj.attributes.effect;
    if (!effect) return false;
    const lower = String(effect).toLowerCase();
    return lower !== 'none' && lower !== 'off';
  }

  /**
   * Checks whether a feature should be displayed.
   * @return {boolean} true if the feature should be shown
   */
  shouldShowFeature(featureName, stateObj, group = false) {
    if (this.config.force_features && !group) return true;

    // WLED custom attributes
    if (featureName === 'speed' && 'speed' in stateObj.attributes) return true;
    if (featureName === 'intensity' && 'intensity' in stateObj.attributes) return true;

    // In effect/scene mode brightness/colour/temp values are not meaningful;
    // keep the effect picker visible but hide the level/colour controls.
    if (!group && this._inEffectMode(stateObj)
      && ['brightness', 'colorTemp', 'color', 'whiteValue', 'warmWhiteValue'].includes(featureName)) {
      return false;
    }

    const colorModes = this._colorModes(stateObj);
    const legacyFlags = stateObj.attributes.supported_features || 0;

    let supported;
    switch (featureName) {
      case 'brightness':
        supported = !!(FEATURE_BRIGHTNESS & legacyFlags)
          || 'brightness' in stateObj.attributes
          || colorModes.some(m => BRIGHTNESS_MODES.includes(m));
        break;
      case 'colorTemp':
        supported = !!(FEATURE_COLOR_TEMP & legacyFlags)
          || colorModes.includes('color_temp');
        break;
      case 'effectList':
        supported = !!(FEATURE_EFFECT_LIST & legacyFlags)
          || (stateObj.attributes.effect_list && stateObj.attributes.effect_list.length > 0);
        break;
      case 'color':
        supported = !!(FEATURE_COLOR & legacyFlags)
          || colorModes.some(m => RGB_COLOR_MODES.includes(m));
        break;
      case 'whiteValue':
        supported = !!(FEATURE_WHITE_VALUE & legacyFlags)
          || 'white_value' in stateObj.attributes
          || colorModes.some(m => ['rgbw', 'rgbww'].includes(m));
        break;
      case 'warmWhiteValue':
        supported = colorModes.includes('rgbww');
        break;
      default:
        return false;
    }

    if (!supported) return false;
    if (!group && !this.config.persist_features && !this.isEntityOn(stateObj)) return false;
    return true;
  }

  // ── Overview and selected light ────────────────────────────────────────────

  render() {
    if (!this.hass || !this.config) return nothing;
    const lights = this._lights;
    const single = lights.length === 1;
    const selected = single && this.config.hide_header
      ? lights[0]
      : lights.find(({ state }) => state.entity_id === this._selected);

    return html`
      <ha-card class="controller ${this._appearance.layout} ${this.config.child_card ? 'nested' : ''}">
        ${!single ? this._groupHeader(lights) : nothing}
        ${single
          ? this.config.hide_header && !this._isUnavailable(lights[0].state) ? nothing : this._tile(lights[0], true)
          : html`<div class="tiles" style="--columns: ${Math.min(this.config.columns, lights.length)}">
              ${repeat(lights, item => item.state.entity_id, item => this._tile(item, false))}
            </div>`}
        ${this._commandError ? this._errorMessage() : nothing}
        ${this._selected === ALL ? this._groupPanel() : nothing}
        ${selected ? keyed(selected.state.entity_id, this._details(selected, single)) : nothing}
      </ha-card>
    `;
  }

  clearError() {
    this._commandError = null;
  }

  _errorMessage() {
    const { ids, message } = this._commandError;
    const names = this._lights.filter(({ state }) => ids.includes(state.entity_id)).map(({ title }) => title);
    if (!names.length && this._headerTarget) names.push(this._headerTarget.name);
    return html`
      <div class="command-error" role="alert">
        ${icon('alert')}
        <div>
          <strong>${this._label('commandFailed')} · ${names.join(', ')}</strong>
          ${message ? html`<div>${message}</div>` : nothing}
        </div>
        <button class="dismiss" aria-label=${this._label('dismiss')} @click=${this.clearError}>${icon('close')}</button>
      </div>
    `;
  }

  _groupHeader(lights) {
    const active = this._selected === ALL;
    const groupButton = this._lamps.length >= 2 ? html`
      <button class="group-select" aria-expanded=${active} aria-controls=${active ? 'controls' : nothing}
        @click=${() => this._select(active ? null : ALL)}>
        ${icon('settings')}${this._label('allLights')}
      </button>` : nothing;
    if (this.config.hide_header) return groupButton;
    const on = lights.filter(({ state }) => this.isEntityOn(state)).length;
    const title = this.config.header || this.hass.states[this.config.entity]?.attributes.friendly_name
      || this._label('lights');
    const unavailable = lights.every(({ state }) => this._isUnavailable(state));
    const count = isRussian(this.hass)
      ? unavailable ? `Недоступно ${lights.length} из ${lights.length}` : `Включено ${on} из ${lights.length}`
      : unavailable ? `${lights.length} unavailable` : `${on} of ${lights.length} on`;

    return html`
      <header class="group-header">
        <div class="group-title">
          <h2>${title}</h2>
          <span class="status">${count}</span>
        </div>
        ${groupButton}
        ${this._headerTarget ? this._externalPower(headerPower(this.config, false)) : this._powerControl(headerPower(this.config, false), {
          on: on > 0,
          disabled: unavailable,
          toggle: () => this._toggleAll(lights, !on),
        })}
      </header>
    `;
  }

  _externalPower(style) {
    const { id, name, on, disabled } = this._headerTarget;
    return this._powerControl(style, {
      name, on, disabled, external: true,
      toggle: () => {
        // A pending slider update must not turn a lamp back on after power-off.
        if (on) this._lights.forEach(({ state }) => this._beforePowerOff(state));
        this._queueCommand([id], {}, on ? CMD_OFF : CMD_ON);
      },
    });
  }

  _beforePowerOff(state) {
    if (!this._inEffectMode(state)) this._preferences.get(state.entity_id).colors.remember(state);
    this._adjustments.cancel(state.entity_id);
  }

  _powerOnPayload(state) {
    if (!state.entity_id.startsWith('light.') || this._inEffectMode(state)) return {};
    const { colors, offMode } = this._preferences.get(state.entity_id);
    const mode = offMode || colors.mode;
    // With no remembered value, keep the device's own power-on behavior.
    if (!offMode && !(mode === 'rgb' ? colors.hs : colors.kelvin)) return {};
    if (mode === 'rgb' && !this.shouldShowFeature('color', state, true)) return {};
    if (mode === 'white' && !this.shouldShowFeature('colorTemp', state, true) && !this._supportsWhite(state)) return {};
    return this._modePayload(state, mode) || {};
  }

  _toggleAll(lights, turnOn) {
    const byDomain = new Map();
    for (const { state } of lights) {
      if (!turnOn) this._beforePowerOff(state);
      if (!this._isUnavailable(state) && this.isEntityOn(state) !== turnOn) {
        const domain = state.entity_id.split('.')[0];
        if (!byDomain.has(domain)) byDomain.set(domain, []);
        byDomain.get(domain).push(state);
      }
    }
    for (const [domain, states] of byDomain) {
      if (turnOn && domain === 'light') {
        for (const { ids, payload } of lightBatches(states, lamp => this._powerOnPayload(lamp))) {
          this._queueCommand(ids, payload, CMD_ON);
        }
      } else {
        this._queueCommand(states.map(state => state.entity_id), {}, turnOn ? CMD_ON : CMD_OFF);
      }
    }
  }

  _statusParts(state) {
    if (!this.isEntityOn(state)) {
      return [this.hass.formatEntityState?.(state) || this._label(state.state)];
    }
    const attrs = state.attributes;
    if (this._inEffectMode(state)) return [attrs.effect];
    const parts = [];
    if (attrs.brightness != null) {
      const brightness = this._dragValue(state, 'brightness', attrs.brightness);
      parts.push(`${Math.round(brightness * 100 / 255)}%`);
    }
    const kelvin = attrs.color_temp_kelvin || (attrs.color_temp && Math.round(MIRED_KELVIN_FACTOR / attrs.color_temp));
    if (kelvin && (!attrs.color_mode || attrs.color_mode === 'color_temp')) {
      parts.push(`${this._dragValue(state, 'color_temp', kelvin)} K`);
    } else if (RGB_COLOR_MODES.includes(attrs.color_mode)) {
      parts.push('RGB');
    }
    return parts.length ? parts : [this.hass.formatEntityState?.(state) || this._label('on')];
  }

  _tone(state) {
    const attrs = state.attributes;
    const [hue, saturation] = this._dragValue(state, 'wheel', attrs.hs_color || []);
    const picking = this._dragValue(state, 'wheel', null) || this._dragValue(state, 'saturation', null) != null;
    const kelvin = this._dragValue(state, 'color_temp', null);
    return lightTone({
      ...attrs,
      color_mode: picking ? 'hs' : kelvin ? 'color_temp' : attrs.color_mode,
      hs_color: hue == null ? null : [hue, this._dragValue(state, 'saturation', saturation)],
      color_temp_kelvin: kelvin ?? attrs.color_temp_kelvin,
    });
  }

  _powerControl(style, { on, disabled, toggle, name, external = false }) {
    if (style === 'hidden') return nothing;
    const action = name ? this._label(on ? 'turnOff' : 'turnOn') : this._label(on ? 'allOff' : 'allOn');
    const label = name ? `${disabled ? this._label('unavailable') : action} · ${name}` : action;
    const isSwitch = style === 'switch';
    return html`
      <button class="power ${external ? 'external' : name ? 'individual' : 'all'} ${isSwitch ? 'toggle' : style}"
        role=${isSwitch ? 'switch' : nothing} aria-checked=${isSwitch ? on : nothing}
        aria-pressed=${!isSwitch && !disabled && (!name || external) ? on : nothing}
        aria-label=${isSwitch ? name || this._label('group_power') : label}
        title=${label} ?disabled=${disabled} @click=${toggle}>
        ${isSwitch && external ? html`<span class="relay-state">${disabled ? '—' : this._label(on ? 'on' : 'off')}</span>` : nothing}
        ${isSwitch ? html`<span class="track"></span>` : icon('power')}
        ${style === 'label' ? html`<span>${action}</span>` : nothing}
      </button>
    `;
  }

  _lampPower(style, state, name) {
    return this._powerControl(style, {
      name, on: this.isEntityOn(state), disabled: this._isUnavailable(state),
      toggle: () => this._setToggle(state),
    });
  }

  _tile({ state, title, power }, single) {
    const id = state.entity_id;
    const name = single ? this.config.header || title : title;
    const offline = this._isUnavailable(state);
    const showNames = this._appearance.showNames || (single && offline);
    const showStatus = this._appearance.layout !== 'icons' || (single && offline);
    const status = this._statusParts(state);
    const description = [name, ...status].join(' · ');
    const on = this.isEntityOn(state);
    const canOpen = !single || (!offline && (Boolean(this._headerTarget) || power === 'hidden' || this._canAdjust(state)));
    const active = this._selected === id;
    const symbol = offline ? state.state === 'unknown' ? 'unknown' : 'offline'
      : id.startsWith('switch.') ? 'switch' : 'bulb';
    const customIcon = !offline && this.config.show_header_icon && state.attributes.icon;
    const info = html`
      ${!single || offline || !showNames || !showStatus || this.config.show_header_icon ? html`
        <span class="symbol" aria-hidden="true">
          ${customIcon ? html`<ha-icon icon=${customIcon}></ha-icon>` : icon(symbol)}
        </span>` : nothing}
      ${showNames || showStatus ? html`
        <span class="caption">
          ${showNames ? html`<span class="name">${name}</span>` : nothing}
          ${showStatus ? html`
            <span class="status">${status[0]}${status[1] ? html`<span> · ${status[1]}</span>` : nothing}</span>
          ` : nothing}
        </span>` : nothing}
    `;

    return html`
      <div class="tile ${single ? 'single' : ''} ${on ? 'on' : offline ? 'offline' : ''} ${active && canOpen ? 'active' : ''}"
        style=${styleMap({ '--tone': this._tone(state) })}>
        ${!canOpen
          ? html`<div class="summary" role="img" aria-label=${description} title=${description}>${info}</div>`
          : html`<button class="summary" aria-label=${description} title=${description}
              aria-expanded=${active} aria-controls=${active ? 'controls' : nothing}
              @click=${() => this._select(active ? null : id)}>
              ${info}${single ? icon(active ? 'up' : 'down') : nothing}
            </button>`}
        ${single && this.config.hide_header ? nothing
          : single && this._headerTarget ? this._externalPower(power) : this._lampPower(power, state, name)}
      </div>
    `;
  }

  _select(id) {
    this._drag = null;
    this._selected = id;
  }

  _canAdjust(state) {
    if (state.entity_id.startsWith('switch.')) return false;
    if (!this.isEntityOn(state) && !this.config.persist_features && !this.config.force_features) return false;
    if (this.config.effects_list && (this.config.effects_list !== true || state.attributes.effect_list?.length)) return true;
    return [
      ['brightness', 'brightness'], ['speed', 'speed'], ['intensity', 'intensity'],
      ['color_temp', 'colorTemp'], ['white_value', 'whiteValue'], ['warm_white_value', 'warmWhiteValue'],
    ].some(([option, feature]) => this.config[option] && this.shouldShowFeature(feature, state))
      || this.shouldShowFeature('color', state);
  }

  _details({ state, title, power }, single) {
    const offline = this._isUnavailable(state);
    if (offline && single) return nothing;
    const canAdjust = !offline && this._canAdjust(state);
    const panelPower = !offline && (!single || Boolean(this._headerTarget) || (power === 'hidden' && !this.config.hide_header));
    if (!offline && !panelPower && !canAdjust) return nothing;
    const showTitle = !single || (!this.config.hide_header && !this._appearance.showNames);
    const showStatus = offline || this._appearance.layout === 'icons' || (single && panelPower);
    const name = single ? this.config.header || title : title;
    const [hue] = this._dragValue(state, 'wheel', state.attributes.hs_color || [0]);
    return html`
      <section id="controls" class="${single ? 'inline' : 'panel'}"
        style=${styleMap({ '--tone': this._tone(state), '--saturated': `hsl(${hue} 100% 62%)` })}>
        ${panelPower || showTitle ? html`
          <div class="panel-heading">
            <div class="panel-info">
              ${showTitle ? html`<h3>${name}</h3>` : nothing}
              ${showStatus ? html`<span class="status">${this._statusParts(state).join(' · ')}${offline ? ` · ${state.entity_id}` : ''}</span>` : nothing}
            </div>
            ${panelPower ? this._lampPower('label', state, name) : nothing}
            ${single ? nothing : html`
              <button class="close" aria-label=${this._label('close')}
                @click=${() => this._closePanel()}>${icon('up')}</button>`}
          </div>` : nothing}
        ${canAdjust ? this._controls(state) : nothing}
      </section>
    `;
  }

  _closePanel() {
    this.renderRoot.querySelector('.active button.summary, .group-select[aria-expanded=true]')?.focus({ preventScroll: true });
    this._select(null);
  }

  // Mode changes preserve power. Explicit values can also turn on an off lamp.
  _groupPanel() {
    const lamps = this._lamps.filter(state => !this._isUnavailable(state));
    const supporting = feature => lamps.filter(state => this.shouldShowFeature(feature, state, true));
    const colors = supporting('color');
    const ranges = new Map();
    if (this.config.color_temp && !this._isFixedWhite()) {
      for (const lamp of supporting('colorTemp')) {
        const range = this._getColorTempRange(lamp);
        if (range) ranges.set(lamp, range);
      }
    }
    const white = this.config.white_value ? supporting('whiteValue') : [];
    const warm = this.config.warm_white_value && !this._isFixedWhite() ? supporting('warmWhiteValue') : [];
    const fixed = lamps.filter(lamp => this._colorModes(lamp).includes('white')
      || (this._isFixedWhite() && this.shouldShowFeature('colorTemp', lamp, true)));
    const tabs = [];
    if (ranges.size || white.length || warm.length || fixed.length) tabs.push('white');
    if (colors.length) {
      tabs.push('colors');
      if (this.config.color_picker) tabs.push('wheel');
    }
    const whites = new Set([...ranges.keys(), ...white, ...warm, ...fixed]);
    const dual = colors.filter(lamp => whites.has(lamp) && this.isEntityOn(lamp) && !this._inEffectMode(lamp));
    const currentColors = colors.filter(lamp => this.isEntityOn(lamp));
    const active = dual.length ? lightMode(dual[0].attributes) : null;
    const uniformMode = active && dual.every(lamp => lightMode(lamp.attributes) === active);
    let view = tabs.includes(this._groupView) ? this._groupView
      : this.config.quick_presets && colors.length ? 'colors' : tabs[0];
    if (uniformMode && active === 'white') view = 'white';
    if (uniformMode && active === 'rgb' && view === 'white') view = 'colors';
    const hs = currentColors[0]?.attributes.hs_color;
    const uniform = hs && currentColors.every(({ attributes }) =>
      !WHITE_COLOR_MODES.includes(attributes.color_mode)
      && sameColor(attributes.hs_color, hs));
    // This local model supplies a cursor and a drag identity, never an HA target.
    const group = { entity_id: ALL, attributes: { hs_color: uniform ? hs : null } };
    const [hue] = this._dragValue(group, 'wheel', group.attributes.hs_color || []);
    const tone = view === 'white' ? '#ffbf63' : hue != null ? this._tone(group) : 'var(--focus)';
    const simpleRange = key => this.config[key] ? this._groupRange(group, key, supporting(key),
      this.config[`${key}_icon`], state => state.attributes[key], (_, value) => ({ [key]: value })) : nothing;
    const whiteRange = (targets, index) => this._groupRange(group,
      index === 3 ? 'white_value' : 'warm_white_value', targets,
      index === 3 ? this.config.white_icon : this.config.warm_white_icon,
      state => this._getWhiteValue(state, index), (state, value) => this._whitePayload(state, index, value));
    const effects = this._groupEffects(supporting('effectList'));
    const brightness = simpleRange('brightness');
    const speed = simpleRange('speed');
    const intensity = simpleRange('intensity');
    const adjustable = tabs.length || [brightness, speed, intensity, effects].some(item => item !== nothing);
    const presets = this.config.quick_presets ? this._quickPresets(colors, ranges) : nothing;
    const heading = !lamps.length && this._history?.key ? 'connection' : presets !== nothing ? 'quick_presets' : 'allLights';

    return html`
      <section id="controls" class="panel collective"
        style=${styleMap({ '--tone': tone, '--saturated': hue == null ? 'var(--focus)' : `hsl(${hue} 100% 62%)` })}>
        <div class="panel-heading">
          <h3>${this._label(heading)} ${this._targetCount(lamps)}</h3>
          <button class="close" aria-label=${this._label('close')} @click=${this._closePanel}>${icon('up')}</button>
        </div>
        ${!lamps.length && this._history?.key
          ? powerHistory(this.hass, this._headerTarget, this._history.events)
          : !adjustable ? html`<span class="status">${this._label(lamps.length ? 'noControls' : 'unavailable')}</span>`
          : lamps.some(lamp => !this.isEntityOn(lamp))
            ? html`<span class="status notice">${this._label('willTurnOn')}</span>` : nothing}
        ${presets}
        ${brightness}
        ${this._modeButtons(tabs, view, tab => {
          this._groupView = tab;
          this._applyToLights(dual, lamp => this._switchPayload(lamp, tab), 0);
        })}
        ${view === 'white' ? html`
          ${ranges.size ? this._groupRange(group, 'color_temp', [...ranges.keys()], this.config.temperature_icon,
            lamp => ranges.get(lamp).kelvin, (lamp, value) => temperaturePayload(value, ranges.get(lamp)),
            temperatureLimits([...ranges.values()])) : nothing}
          ${fixed.length ? html`
            <button class="fixed-white" @click=${() => this._applyToLights(fixed, lamp => {
              if (this._colorModes(lamp).includes('white')) return { white: lamp.attributes.brightness || 255 };
              const range = this._getColorTempRange(lamp);
              return range ? temperaturePayload(4000, range) : { color_temp_kelvin: 4000 };
            })}>${icon('sun')}${this._label('setWhite')}${this._targetCount(fixed)}</button>` : nothing}
          ${whiteRange(white, 3)}
          ${whiteRange(warm, 4)}
        ` : colors.length ? html`
          ${this._palette(group, view, hs_color => this._applyToLights(colors, () => ({ hs_color })))}
          ${this._groupRange(group, 'saturation', colors, 'palette',
            lamp => this._dragValue(group, 'wheel', lamp.attributes.hs_color)?.[1],
            (lamp, value) => ({ hs_color: [lamp.attributes.hs_color?.[0] ?? 0, value] }), [0, 100])}
        ` : nothing}
        ${effects}
        ${speed}
        ${intensity}
      </section>`;
  }

  _quickPresets(colors, ranges) {
    const whites = [...ranges.keys()];
    const looks = LOOKS.filter(({ hs, kelvin }) => hs ? colors.length
      : whites.some(lamp => kelvin >= ranges.get(lamp).minK && kelvin <= ranges.get(lamp).maxK));
    if (!looks.length) return nothing;
    return html`
      <div class="presets" role="group" aria-label=${this._label('quick_presets')}>
        ${looks.map(({ key, kelvin, hs, tone }) => {
          const targets = hs ? colors : whites;
          const getPayload = lamp => hs ? { hs_color: hs } : temperaturePayload(kelvin, ranges.get(lamp));
          const active = targets.every(lamp => confirmed(lamp, getPayload(lamp)));
          return html`
            <button class="preset" style=${styleMap({ '--tint': tone })} aria-pressed=${active}
              @click=${() => {
                this._groupView = hs ? 'colors' : 'white';
                this._applyToLights(targets, getPayload);
              }}>
              ${icon(key)}
              <span>${this._label(key)} ${this._targetCount(targets)}</span>
              <small>${hs ? 'RGB' : `${kelvin} K`}</small>
            </button>`;
        })}
      </div>`;
  }

  _targetCount(targets) {
    if (targets.length === this._lamps.length) return nothing;
    const ids = new Set(targets.map(state => state.entity_id));
    const names = this._lights.filter(({ state }) => ids.has(state.entity_id)).map(({ title }) => title);
    return html`<small class="targets" title=${names.join(', ')}>${targets.length}/${this._lamps.length}</small>`;
  }

  _groupRange(group, key, targets, iconName, read, payload, limits = [key === 'brightness' ? 1 : 0, 255]) {
    if (!targets.length) return nothing;
    const [min, max] = limits;
    const on = targets.filter(lamp => this.isEntityOn(lamp));
    const spread = levels((on.length ? on : targets).map(read), Math.round((min + max) / 2));
    const value = Math.max(min, Math.min(max, spread.value));
    return this._range(group, key, iconName, min, max, value,
      e => this._applyToLights(targets, lamp => payload(lamp, e.target.valueAsNumber)), { ...spread, targets });
  }

  _groupEffects(targets) {
    if (!this.config.effects_list || !targets.length) return nothing;
    const options = new Map();
    for (const lamp of targets) {
      for (const effect of this._effectsFor(lamp)) {
        const supported = lamp.attributes.effect_list;
        if (supported?.length && !supported.includes(effect)) continue;
        if (!options.has(effect)) options.set(effect, []);
        options.get(effect).push(lamp);
      }
    }
    if (!options.size) return nothing;
    const current = targets[0].attributes.effect;
    const selected = targets.every(lamp => lamp.attributes.effect === current) ? current : null;
    return html`
      <label class="effects">
        ${this._label('effects_list')}
        <select @change=${e => {
          const effect = e.target.value;
          this._applyToLights(options.get(effect), () => ({ effect }));
        }}>
          ${options.has(selected) ? nothing : html`<option value="" selected disabled>—</option>`}
          ${[...options].map(([effect, lamps]) => html`
            <option value=${effect} .selected=${selected === effect}>
              ${effect}${lamps.length < this._lamps.length ? ` (${lamps.length}/${this._lamps.length})` : ''}
            </option>`)}
        </select>
      </label>`;
  }

  _controls(state) {
    const prefs = this._preferences.get(state.entity_id);
    const rgb = this.shouldShowFeature('color', state);
    const white = this._supportsWhite(state) || this.shouldShowFeature('colorTemp', state)
      || this.shouldShowFeature('whiteValue', state);
    const active = this.isEntityOn(state) || this._adjustments.byLamp.get(state.entity_id)?.has('color');
    const preferred = active ? lightMode(state.attributes) : prefs.offMode || prefs.colors.mode;
    const mode = !rgb || (white && preferred === 'white') ? 'white' : 'rgb';
    const view = mode === 'white' ? 'white' : this.config.color_picker ? prefs.view : 'colors';
    const tabs = [];
    if (white) tabs.push('white');
    if (rgb) {
      tabs.push('colors');
      if (this.config.color_picker) tabs.push('wheel');
    }
    if (!active) {
      const attrs = { ...state.attributes };
      if (prefs.colors.hs) attrs.hs_color = prefs.colors.hs;
      if (prefs.colors.kelvin) {
        attrs.color_temp_kelvin = prefs.colors.kelvin;
        attrs.color_temp = Math.round(MIRED_KELVIN_FACTOR / prefs.colors.kelvin);
      }
      state = { ...state, attributes: attrs };
    }

    return html`
      ${this._createSlider(state, 'brightness')}
      ${this._modeButtons(tabs, view, tab => {
        if (tab !== 'white') prefs.view = tab;
        if (!active) prefs.offMode = tab === 'white' ? 'white' : 'rgb';
        const payload = this._switchPayload(state, tab);
        if (payload) this._queueCommand([state.entity_id], payload, undefined, 0);
        this.requestUpdate();
      })}
      ${view === 'white' ? html`
        ${!this._isFixedWhite() ? this._createColorTemperature(state) : nothing}
        ${this._createWhiteSlider(state, 'white_value')}
        ${!this._isFixedWhite() ? this._createWhiteSlider(state, 'warm_white_value') : nothing}
      ` : html`
        ${this._palette(state, view, hs => this._callService({ hs_color: hs }, state))}
        ${this._createSaturationSlider(state)}
      `}
      ${this._createEffectList(state)}
      ${this._createSlider(state, 'speed')}
      ${this._createSlider(state, 'intensity')}
    `;
  }

  _modeButtons(tabs, view, select) {
    if (tabs.length < 2) return nothing;
    return html`
      <div class="modes">
        ${tabs.map(tab => html`
          <button aria-pressed=${view === tab} @click=${() => select(tab)}>
            ${icon(tab === 'white' ? 'sun' : tab)}${this._label(tab)}
          </button>`)}
      </div>`;
  }

  _modePayload(state, mode) {
    const colors = this._preferences.get(state.entity_id).colors;
    const range = this.shouldShowFeature('colorTemp', state, true) ? this._getColorTempRange(state) : null;
    return colors.restore(mode, state.attributes, range, this._isFixedWhite());
  }

  _switchPayload(lamp, view) {
    const mode = view === 'white' ? 'white' : 'rgb';
    if (!needsMode(lamp, mode)) return;
    // A slider or wheel selection may still be waiting for its first report.
    this._preferences.get(lamp.entity_id).colors.remember(lamp);
    return this._modePayload(lamp, mode);
  }

  _palette(state, view, pick) {
    if (view === 'wheel') return this._createColorPicker(state, pick);
    const currentHs = state.attributes.hs_color || [0, 0];
    const colors = this.config.preset_colors || PRESET_COLORS;

    return html`
      <div class="swatches">
        ${colors.map(c => {
          const dh = Math.abs(currentHs[0] - c.hs[0]) % 360;
          const selected = Math.min(dh, 360 - dh) < 15 && currentHs[1] > 50;
          return html`
            <button style=${styleMap({ '--swatch': c.color })} aria-pressed=${selected}
              title=${this._label(c.name)} aria-label=${this._label(c.name)}
              @click=${() => pick(c.hs)}>
              <span>${selected ? icon('check') : nothing}</span>
            </button>
          `;
        })}
      </div>
    `;
  }

  // A local HS wheel keeps opening a light independent of HA's lazy more-info dialog.
  _createColorPicker(state, pick) {
    const [hue, current] = this._dragValue(state, 'wheel', state.attributes.hs_color || [0, 0]);
    const saturation = state.attributes.hs_color || this._drag?.key === 'wheel'
      ? this._dragValue(state, 'saturation', current) : current;
    const angle = (hue - 90) * Math.PI / 180;
    const x = 50 + Math.cos(angle) * saturation / 2;
    const y = 50 + Math.sin(angle) * saturation / 2;
    return html`
      <div class="wheel" tabindex="0" role="slider" aria-label=${this._label('hue')}
        aria-valuemin="0" aria-valuemax="359" aria-valuenow=${Math.round(hue) % 360}
        @pointerdown=${e => {
          if (e.button !== 0 || !e.isPrimary) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          this._wheelMove(e, state);
        }}
        @pointermove=${e => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) this._wheelMove(e, state);
        }}
        @pointerup=${e => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
          this._wheelMove(e, state);
          pick(this._drag.value);
          this._drag = null;
        }}
        @pointercancel=${() => { this._drag = null; }}
        @keydown=${e => {
          const steps = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 };
          if (!steps[e.key]) return;
          e.preventDefault();
          const next = (hue + 360 + steps[e.key] * (e.shiftKey ? 10 : 1)) % 360;
          pick([next, saturation]);
        }}>
        <span style="left: ${x}%; top: ${y}%"></span>
      </div>
    `;
  }

  _wheelMove(event, state) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    const hue = Math.round(Math.atan2(y, x) * 180 / Math.PI + 450) % 360;
    const sat = Math.min(100, Math.round(200 * Math.hypot(x, y)));
    this._drag = { id: state.entity_id, key: 'wheel', value: [hue, sat] };
  }

  _dragValue(state, key, fallback) {
    const drag = this._drag;
    if (drag?.key !== key) return fallback;
    if (drag.id === state.entity_id) return drag.value;
    if (drag.id !== ALL || !state.entity_id.startsWith('light.') || !this.isEntityOn(state)) return fallback;
    const feature = { wheel: 'color', saturation: 'color', brightness: 'brightness', color_temp: 'colorTemp' }[key];
    return feature && this.shouldShowFeature(feature, state, true) ? drag.value : fallback;
  }

  _range(state, key, iconName, min, max, initial, change, group) {
    const value = this._dragValue(state, key, initial);
    const fill = max > min ? (value - min) * 100 / (max - min) : 0;
    const showPercent = key === 'brightness'
      ? this.config.show_brightness_percent ?? this.config.show_slider_percent
      : this.config.show_slider_percent;
    const format = number => key === 'color_temp' ? number : Math.round(number * 100 / max);
    const unit = key === 'color_temp' ? ' K' : '%';
    const mixed = group && format(group.min) !== format(group.max);
    const display = group && this._drag?.key !== key;
    const text = display && group.min === null ? '—'
      : display && mixed ? `${format(group.min)}–${format(group.max)}${unit}` : `${format(value)}${unit}`;
    const title = this._label(key);
    return html`
      <label class="range ${this.config.full_width_sliders ? 'wide' : ''} ${key}">
        <span class="range-title" title=${title}>
          <ha-icon icon="hass:${iconName}"></ha-icon><span>${title}</span>
          ${group ? this._targetCount(group.targets) : nothing}
        </span>
        <input type="range" min=${min} max=${max} .value=${String(value)}
          aria-label=${title} aria-valuetext=${text} style="--fill: ${fill}%"
          @input=${e => { this._drag = { id: state.entity_id, key, value: e.target.valueAsNumber }; }}
          @pointercancel=${() => { this._drag = null; }}
          @change=${e => { change(e); this._drag = null; }}>
        ${showPercent || mixed || key === 'color_temp' ? html`<span class="value">${text}</span>` : nothing}
      </label>
    `;
  }

  _createSlider(state, key) {
    if (!this.config[key] || !this.shouldShowFeature(key, state)) return nothing;
    const value = state.attributes[key] ?? 0;
    return this._range(state, key, this.config[`${key}_icon`], key === 'brightness' ? 1 : 0, 255,
      value, e => this._setAttrValue(e, state, key));
  }

  _createSaturationSlider(state) {
    const hs = this._dragValue(state, 'wheel', state.attributes.hs_color || [0, 0]);
    return this._range(state, 'saturation', 'palette', 0, 100, Math.round(hs[1]),
      e => this._setSaturation(e, state));
  }

  _setSaturation(event, stateObj) {
    const newSat = parseInt(event.target.value, 10);
    if (isNaN(newSat)) return;
    const hs = stateObj.attributes.hs_color || [0, 0];
    if (Math.round(hs[1]) === newSat) return;
    this._callService({ hs_color: [hs[0], newSat] }, stateObj);
  }

  // ── Color Temperature ──────────────────────────────────────────────────────

  _getColorTempRange(stateObj) {
    const attrs = stateObj.attributes;
    const usesKelvin = attrs.min_color_temp_kelvin !== undefined;

    let kelvin;
    let minK;
    let maxK;

    if (usesKelvin) {
      kelvin = attrs.color_temp_kelvin;
      minK = attrs.min_color_temp_kelvin;
      maxK = attrs.max_color_temp_kelvin;
      if (!minK || !maxK) return null;
    } else {
      const minMired = attrs.min_mireds;
      const maxMired = attrs.max_mireds;
      if (!minMired || !maxMired) return null;
      kelvin = attrs.color_temp ? Math.round(MIRED_KELVIN_FACTOR / attrs.color_temp) : null;
      minK = Math.round(MIRED_KELVIN_FACTOR / maxMired);
      maxK = Math.round(MIRED_KELVIN_FACTOR / minMired);
    }

    const validKelvin = typeof kelvin === 'number' && Number.isFinite(kelvin) && kelvin > 0
      ? kelvin
      : null;

    const configuredMin = this._parseKelvinConfig(this.config.min_color_temp_kelvin);
    const configuredMax = this._parseKelvinConfig(this.config.max_color_temp_kelvin);
    const requestedMin = configuredMin ?? minK;
    const requestedMax = configuredMax ?? maxK;
    const effectiveMinK = this._clampKelvin(Math.min(requestedMin, requestedMax), minK, maxK);
    const effectiveMaxK = this._clampKelvin(Math.max(requestedMin, requestedMax), minK, maxK);
    const clampedKelvin = validKelvin === null
      ? null
      : this._clampKelvin(validKelvin, effectiveMinK, effectiveMaxK);

    if (effectiveMinK > effectiveMaxK) return null;

    minK = effectiveMinK;
    maxK = effectiveMaxK;

    return { usesKelvin, kelvin: clampedKelvin, minK, maxK };
  }

  _parseKelvinConfig(value) {
    if (value === null || value === undefined || value === '') return null;
    const parsed = Number.parseInt(value, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
  }

  _clampKelvin(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  _createColorTemperature(stateObj) {
    if (this.config.color_temp === false) return html``;
    if (!this.shouldShowFeature('colorTemp', stateObj)) return html``;

    const range = this._getColorTempRange(stateObj);
    if (!range) return html``;

    const { kelvin, minK, maxK } = range;
    return this._range(stateObj, 'color_temp', this.config.temperature_icon, minK, maxK,
      kelvin ?? Math.round((minK + maxK) / 2), e => {
        const next = e.target.valueAsNumber;
        this._callService(temperaturePayload(next, range), stateObj);
      });
  }

  // ── White Value ────────────────────────────────────────────────────────────

  _getWhiteValue(stateObj, index = 3) {
    const { rgbw_color, rgbww_color, white_value } = stateObj.attributes;

    if (rgbw_color && index === 3) return rgbw_color[3] ?? 0;
    if (rgbww_color && index < rgbww_color.length) return rgbww_color[index] ?? 0;
    if (index === 3 && white_value !== undefined) return white_value ?? 0;
    return 0;
  }

  _createWhiteSlider(state, key) {
    const warm = key === 'warm_white_value';
    if (!this.config[key] || !this.shouldShowFeature(warm ? 'warmWhiteValue' : 'whiteValue', state)) return nothing;
    const index = warm ? 4 : 3;
    return this._range(state, key, warm ? this.config.warm_white_icon : this.config.white_icon,
      0, 255, this._getWhiteValue(state, index),
      e => this._callService(this._whitePayload(state, index, e.target.valueAsNumber), state));
  }

  // ── Effect List ────────────────────────────────────────────────────────────

  _effectsFor(state) {
    const source = this.config.effects_list;
    if (Array.isArray(source)) return source;
    if (typeof source === 'string' && this.hass.states[source]) {
      return this.hass.states[source].attributes.options || [];
    }
    return state.attributes.effect_list || [];
  }

  _createEffectList(stateObj) {
    if (!this.config.effects_list || (!this.config.persist_features && !this.isEntityOn(stateObj))) return nothing;
    const effectList = this._effectsFor(stateObj);
    if (!effectList.length) return nothing;
    return html`
      <label class="effects">
        ${this._label('effects_list')}
        <select @change=${e => this._setEffect(e, stateObj)}>
          ${!effectList.includes(stateObj.attributes.effect)
            ? html`<option value="" selected disabled>${stateObj.attributes.effect || '—'}</option>` : nothing}
          ${effectList.map(effect => html`
            <option value=${effect} .selected=${effect === stateObj.attributes.effect}>${effect}</option>
          `)}
        </select>
      </label>
    `;
  }

  // ── Service Calls ──────────────────────────────────────────────────────────

  _setAttrValue(event, stateObj, attrName) {
    const newValue = parseInt(event.target.value, 10);
    if (isNaN(newValue) || parseInt(stateObj.attributes[attrName], 10) === newValue) return;
    this._callService({ [attrName]: newValue }, stateObj);
  }

  _whitePayload(stateObj, index, newValue) {
    const colorModes = this._colorModes(stateObj);
    const { rgbw_color, rgbww_color, rgb_color } = stateObj.attributes;

    if (colorModes.includes('rgbw') && index === 3) {
      const rgb = rgbw_color ? rgbw_color.slice(0, 3) : (rgb_color || DEFAULT_RGB);
      return { rgbw_color: [rgb[0], rgb[1], rgb[2], newValue] };
    } else if (colorModes.includes('rgbww')) {
      let base;
      if (rgbww_color) base = rgbww_color;
      else if (rgbw_color) base = [rgbw_color[0], rgbw_color[1], rgbw_color[2], rgbw_color[3], 0];
      else {
        const rgb = rgb_color || DEFAULT_RGB;
        base = [rgb[0], rgb[1], rgb[2], 0, 0];
      }
      const color = [...base];
      color[index] = newValue;
      return { rgbww_color: color };
    } else {
      return { white_value: newValue };
    }
  }

  _setToggle(stateObj) {
    const on = this.isEntityOn(stateObj);
    if (on) this._beforePowerOff(stateObj);
    this._callService(on ? {} : this._powerOnPayload(stateObj), stateObj, on ? CMD_OFF : CMD_ON);
  }

  _setEffect(event, stateObj) {
    if (!event.target.value) return;
    this._callService({ effect: event.target.value }, stateObj);
  }

  /**
   * Debounced service call to prevent overwhelming lights during rapid slider changes.
   */
  _callService(payload, stateObj, state) {
    // Hard-block service calls to unavailable entities — HA would log an error
    // and the optimistic UI would desync from the real device state.
    if (this._isUnavailable(stateObj)) return;

    this._queueCommand([stateObj.entity_id], payload, state);
  }

  _applyToLights(lamps, getPayload, delay) {
    for (const { ids, payload } of lightBatches(lamps, getPayload)) {
      this._queueCommand(ids, payload, undefined, delay);
    }
  }

  _queueCommand(ids, payload, state, delay = this.config.service_debounce_ms) {
    // Power and effect commands supersede all pending adjustments to these devices.
    if (state || payload.effect) {
      ids.forEach(id => this._adjustments.cancel(id));
      this._executeService(payload, ids, state);
      this.requestUpdate();
      return;
    }

    // Debounce before sending, then wait for a matching state per lamp.
    const transition = Math.max(0, parseFloat(this.config.transition) || 0);
    this._adjustments.queue(ids, payload,
      Number.isFinite(delay) && delay >= 0 ? delay : defaultConfig.service_debounce_ms,
      REPORT_TIMEOUT_MS + transition * 1000,
      targets => this._executeService(payload, targets), id => this.hass.states[id]);
  }

  async _executeService(payload, ids, state) {
    const targets = ids.filter(id => !this._isUnavailable(this.hass.states[id]));
    if (!targets.length) return false;
    let entityType = targets[0].split('.')[0];
    if (entityType === 'group') entityType = 'homeassistant';

    const transition = parseFloat(this.config.transition) || 0;
    if (transition > 0 && entityType === 'light') {
      payload = { ...payload, transition };
    }

    // A slow response must not overwrite a newer result for the same lamp.
    const request = Symbol();
    targets.forEach(id => this._requests.set(id, request));
    const current = id => this._requests.get(id) === request;
    try {
      await this.hass.callService(entityType, state || CMD_ON, {
        entity_id: targets.length === 1 ? targets[0] : targets,
        ...payload,
      });
      if (this._commandError?.ids.some(current)) this.clearError();
      return true;
    } catch (error) {
      const failed = targets.filter(current);
      const message = typeof error === 'string' ? error : error?.message;
      if (failed.length) this._commandError = { ids: failed, message };
      return false;
    } finally {
      targets.filter(current).forEach(id => this._requests.delete(id));
    }
  }
}

// ── Registration ─────────────────────────────────────────────────────────────

customElements.define('rgb-light-controller', LightEntityCard);
window.customCards = window.customCards || [];
window.customCards.push({
  type: 'rgb-light-controller',
  name: 'RGB Light Controller',
  description: 'Control lights and switches',
});

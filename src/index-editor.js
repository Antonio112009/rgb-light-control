import { LitElement, html, nothing } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import style from './style-editor';
import defaultConfig from './defaults';
import { icon } from './icons';
import { label } from './labels';
import { HEADER_POWER, TILE_LAYOUTS, TILE_POWER, headerPower, isPowerEntity, lightEntries, lightName, lightsToShow, tileLayout } from './lights.mjs';
import { fireEvent } from './utils/fire-event';

const controls = [
  'brightness', 'color_temp', 'white_value', 'warm_white_value', 'color_picker',
  'effects_list', 'speed', 'intensity', 'persist_features', 'fixed_white',
];

const icons = {
  brightness_icon: 'brightness', temperature_icon: 'color_temp', white_icon: 'white_value',
  warm_white_icon: 'warm_white_value', speed_icon: 'speed', intensity_icon: 'intensity',
};

export default class LightEntityCardEditor extends LitElement {
  static get styles() {
    return style;
  }

  static get properties() {
    return { hass: {}, _config: { state: true } };
  }

  setConfig(config) {
    this._config = config;
  }

  _label(key) {
    return label(this.hass, key);
  }

  _change(patch) {
    const config = { ...this._config, ...patch };
    for (const key of Object.keys(patch)) {
      if (config[key] === undefined || config[key] === '') delete config[key];
    }
    this._config = config;
    fireEvent(this, 'config-changed', { config });
  }

  _setEntries(entries) {
    // Keep the original shorthand when possible, without touching unrelated YAML.
    if (entries.length === 1 && !entries[0].name && !entries[0].tile_power) {
      this._change({ entity: entries[0].entity, entities: undefined });
    } else {
      this._change({ entity: undefined, entities: entries.map(e => e.name || e.tile_power ? e : e.entity) });
    }
  }

  _move(entries, from, to) {
    const next = [...entries];
    [next[from], next[to]] = [next[to], next[from]];
    this._setEntries(next);
  }

  _entry(entries, item, i, available) {
    const { entity, name } = item;
    const state = this.hass.states[entity];
    const title = lightName(entity, state);
    const group = this._config.entity && Array.isArray(state?.attributes.entity_id);
    const action = (key, disabled, fn) => html`
      <button type="button" aria-label="${this._label(key)} · ${name || title}"
        title=${this._label(key)} ?disabled=${disabled} @click=${fn}>
        ${icon(key === 'remove' ? 'close' : key)}
      </button>`;

    return html`
      <div class="entry">
        <span class="entry-icon">${icon(entity.startsWith('switch.') ? 'switch' : 'bulb')}</span>
        <div class="identity">
          <input type="text" aria-label="${this._label('name')} · ${entity}" placeholder=${title}
            .value=${(group ? this._config.header : name) || ''} @change=${e => {
              const next = e.target.value.trim();
              if (group) {
                this._change({ header: next });
              } else {
                this._setEntries(entries.map(entry => entry === item ? { ...entry, name: next } : entry));
              }
            }}>
          <select aria-label="${this._label('device')} · ${entity}" title=${entity}
            @change=${e => this._setEntries(entries.map(entry =>
              entry === item ? { ...entry, entity: e.target.value } : entry))}>
            <option value=${entity} selected>${entity}</option>
            ${available.map(id => html`<option value=${id}>${id}</option>`)}
          </select>
        </div>
        ${action('up', !i, () => this._move(entries, i, i - 1))}
        ${action('down', i === entries.length - 1, () => this._move(entries, i, i + 1))}
        ${action('remove', entries.length === 1, () => this._setEntries(entries.filter(entry => entry !== item)))}
      </div>
    `;
  }

  _checkbox(key, fallback) {
    const checked = this._config[key] ?? fallback ?? defaultConfig[key];
    return html`
      <label class="option">
        <span>${this._label(key)}</span>
        <input type="checkbox" name=${key} .checked=${Boolean(checked)}
          @change=${e => this._change({ [key]: e.target.checked })}>
      </label>
    `;
  }

  _powerOption(name, caption, options, value, change) {
    return html`
      <label class="option power-option">
        <span>${caption}</span>
        <select name=${name} @change=${e => change(e.target.value)}>
          ${options.map(option => html`
            <option value=${option} .selected=${option === value}>${this._label(`power_${option}`)}</option>`)}
        </select>
      </label>`;
  }

  _tileOverrides(entries) {
    return html`
      <h3>${this._label('tile_overrides')}</h3>
      ${entries.map(item => this._powerOption(`tile_power_${item.entity}`,
        item.name || lightName(item.entity, this.hass.states[item.entity]),
        ['default', ...TILE_POWER], item.tile_power ?? 'default', value => {
          const next = { ...item, tile_power: value };
          if (value === 'default') delete next.tile_power;
          this._setEntries(entries.map(entry => entry === item ? next : entry));
        }))}
    `;
  }

  _powerTarget() {
    const selected = this._config.header_power_entity || '';
    const states = this.hass.states;
    const ids = Object.keys(states).filter(isPowerEntity).sort();
    if (selected && !states[selected]) ids.unshift(selected);
    return html`
      <label class="power-target field">
        <span>${this._label('header_power_entity')}</span>
        <select name="header_power_entity" @change=${e => this._change({ header_power_entity: e.target.value })}>
          <option value="" .selected=${!selected}>${this._label('card_devices')}</option>
          ${ids.map(id => html`
            <option value=${id} .selected=${selected === id}>
              ${states[id] ? lightName(id, states[id]) : this._label('unavailable')} · ${id}
            </option>`)}
        </select>
        ${selected ? html`<small>${this._label('header_power_hint')}</small>` : nothing}
      </label>`;
  }

  _field(key, caption = key, numeric = false) {
    return html`
      <label class="field">
        <span>${this._label(caption)}</span>
        <input type=${numeric ? 'number' : 'text'} name=${key} min="0" step="any"
          .value=${String(this._config[key] ?? '')} placeholder=${defaultConfig[key] ?? ''}
          @input=${e => this._change({ [key]: numeric && e.target.value ? e.target.valueAsNumber : e.target.value })}>
      </label>
    `;
  }

  render() {
    if (!this.hass || !this._config) return nothing;
    const entries = lightEntries(this._config);
    const available = Object.keys(this.hass.states)
      .filter(id => /^(light|switch|group)\./.test(id) && !entries.some(e => e.entity === id)).sort();
    const devices = lightsToShow(this._config, this.hass.states);
    const count = devices.length;
    const multi = devices.filter(({ state }) => state.entity_id.startsWith('light.')).length > 1;
    const single = count === 1;
    const { layout, showNames } = tileLayout(this._config);
    const group = Array.isArray(this.hass.states[this._config.entity]?.attributes.entity_id);

    return html`
      ${this._field('header')}
      <section>
        <h3>${this._label('lights')}</h3>
        ${repeat(entries, e => e.entity, (entry, i) => this._entry(entries, entry, i, available))}
        ${available.length ? html`
          <label class="add">
            ${icon('plus')}${this._label('add')}
            <select aria-label=${this._label('add')} @change=${e => {
              this._setEntries([...entries, { entity: e.target.value }]);
              e.target.value = '';
            }}>
              <option value="" disabled selected>${this._label('add')}</option>
              ${available.map(id => html`<option value=${id}>${lightName(id, this.hass.states[id])} · ${id}</option>`)}
            </select>
          </label>` : nothing}
      </section>
      <details open>
        <summary>${this._label('layout')}${icon('down')}</summary>
        ${group ? this._checkbox('consolidate_entities') : nothing}
        <div class="layouts" role="group" aria-label=${this._label('tile_layout')}>
          ${TILE_LAYOUTS.map(value => html`
            <button type="button" value=${value} aria-pressed=${layout === value}
              @click=${() => this._change({ tile_layout: value, shorten_cards: undefined })}>
              ${icon(value === 'icons' ? 'bulb' : value)}${this._label(`layout_${value}`)}
            </button>`)}
        </div>
        ${this._checkbox('show_names', showNames)}
        ${single ? nothing : html`
          <div class="option">
            <span>${this._label('columns')}</span>
            <div class="columns" role="group" aria-label=${this._label('columns')}>
              ${[1, 2, 3, 4].map(n => html`
                <button type="button" ?disabled=${n > count} aria-pressed=${n === Math.min(count, this._config.columns ?? defaultConfig.columns)}
                  @click=${() => this._change({ columns: n })}>${n}</button>`)}
            </div>
          </div>`}
        ${this._config.hide_header ? nothing : this._powerOption('header_power',
          this._label(single ? 'header_power' : 'group_power'), HEADER_POWER,
          headerPower(this._config, single), header_power => this._change({ header_power }))}
        ${this._config.hide_header || this._config.header_power === 'hidden' ? nothing : this._powerTarget()}
        ${single ? nothing : this._powerOption('tile_power', this._label('tile_power'), TILE_POWER,
          this._config.tile_power ?? defaultConfig.tile_power, tile_power => this._change({ tile_power }))}
        ${multi ? html`
          <label class="option power-option">
            <span>${this._label('onLoad')}</span>
            <select name="expanded" @change=${e => {
              const value = e.target.value;
              this._change({ expanded: value === 'all' ? 'all' : value === 'first' });
            }}>
              <option value="closed" .selected=${!this._config.expanded}>${this._label('closed')}</option>
              <option value="first" .selected=${this._config.expanded === true}>${this._label('first')}</option>
              <option value="all" .selected=${this._config.expanded === 'all'}>${this._label('allLights')}</option>
            </select>
          </label>
          ${this._checkbox('quick_presets')}
          ${this._config.header_power_entity && !this._config.hide_header && this._config.header_power !== 'hidden'
            ? this._checkbox('show_power_history') : nothing}` : this._checkbox('expanded', single)}
        ${this._checkbox('show_slider_percent')}
        ${this._checkbox('full_width_sliders')}
      </details>
      <details>
        <summary>${this._label('controls')}${icon('down')}</summary>
        ${controls.map(key => this._checkbox(key))}
        ${this._checkbox('show_brightness_percent', this._config.show_slider_percent)}
      </details>
      <details>
        <summary>${this._label('advanced')}${icon('down')}</summary>
        ${['show_header_icon', 'hide_header', 'child_card', 'force_features'].map(key => this._checkbox(key))}
        ${entries.length > 1 ? this._tileOverrides(entries) : nothing}
        <div class="fields">
          ${['min_color_temp_kelvin', 'max_color_temp_kelvin', 'transition', 'service_debounce_ms'].map(key => this._field(key, key, true))}
        </div>
        <h3>${this._label('icons')}</h3>
        <div class="fields">
          ${Object.entries(icons).map(([key, title]) => this._field(key, title))}
        </div>
      </details>
    `;
  }
}

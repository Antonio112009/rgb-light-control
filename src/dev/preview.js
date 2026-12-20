import { html, render } from 'lit';
import { icon } from '../icons';
import { label } from '../labels';
import { lightTone } from '../lights.mjs';

const card = document.querySelector('rgb-light-controller');
const editor = document.querySelector('rgb-light-controller-editor');
const root = document.documentElement;
const text = (ru, en) => root.lang === 'ru' ? ru : en;
const show = (id, content) => render(content, document.getElementById(id));
const modes = ['hs', 'color_temp'];
const fixtures = [
  ['light.light_front_left', 'Передняя левая', 'Front left', 'on', 190, [30, 85], 2800],
  ['light.light_front_right', 'Передняя правая', 'Front right', 'on', 142, [263, 79]],
  ['light.light_rear_left', 'Задняя левая', 'Rear left', 'off', 255, [0, 100], 4100],
  ['light.light_rear_right', 'Задняя правая', 'Rear right', 'on', 97, [195, 83]],
  ['light.floor', 'Торшер', 'Floor lamp', 'on', 225, [0, 0], 3500, ['color_temp']],
  ['light.strip', 'Подсветка', 'Light strip', 'on', 176, [335, 86], null, ['rgbww']],
  ['light.desk', 'Настольная лампа', 'Desk lamp', 'unavailable', 160, [0, 0], null, ['brightness']],
  ['switch.outlet', 'Розетка', 'Outlet', 'off'],
  ['switch.studio_power', 'Питание студии', 'Studio power', 'on'],
];
const corners = fixtures.slice(0, 4).map(([id]) => id);
const params = new URLSearchParams(location.search);
const studio = params.has('studio');
const demoLayout = params.has('icons') ? 'icons' : params.has('compact') || params.has('relay') || studio ? 'compact' : 'standard';
const failNext = new Set();
let states, config, lastCall, simulatedId;
let single = false;
let copyStatus, copyTimeout;

function reset(demo = false) {
  lastCall = '';
  failNext.clear();
  card.clearError();
  simulatedId = corners[0];
  states = {};
  for (const [id, ru, en, state, brightness, hs_color, kelvin, supported = modes] of fixtures) {
    const attrs = id.startsWith('switch.') ? {} : {
      brightness, hs_color, color_temp_kelvin: kelvin || null,
      color_mode: kelvin ? 'color_temp' : supported[0],
      min_color_temp_kelvin: 2000, max_color_temp_kelvin: 6500,
      supported_color_modes: supported, effect: 'None',
      effect_list: ['None', 'Rainbow', 'Breathe', 'Strobe', 'Color Loop', 'Candle'],
    };
    if (id === 'light.strip') Object.assign(attrs, { rgbww_color: [210, 0, 80, 0, 0], speed: 128, intensity: 95 });
    states[id] = { entity_id: id, state, attributes: { ...attrs, friendly_name: text(ru, en) } };
  }
  states['group.living_room'] = {
    entity_id: 'group.living_room', state: 'on', attributes: { entity_id: corners, friendly_name: text('Гостиная', 'Living room') },
  };
  if (studio) {
    for (const id of corners) {
      states[id].state = params.has('poweroff') ? 'unavailable' : 'on';
      Object.assign(states[id].attributes, { brightness: 194, color_mode: 'hs', hs_color: [320, 82], color_temp_kelvin: null });
    }
    if (params.has('poweroff')) states['switch.studio_power'].state = 'off';
  }
  if (demo && (params.has('offline') || params.has('unknown') || params.has('error'))) {
    if (params.has('offline')) states[simulatedId].state = 'unavailable';
    else if (params.has('unknown')) states[simulatedId].state = 'unknown';
    else failNext.add(simulatedId);
    document.getElementById('simulator').parentElement.open = true;
  }
  setDemo(single);
}

function setDemo(one) {
  single = one;
  config = {
    type: 'custom:rgb-light-controller',
    ...(single ? { entity: corners[0] } : { entities: corners, header: text('Гостиная', 'Living room') }),
    expanded: true, show_header_icon: true, full_width_sliders: true, show_slider_percent: true,
    ...(!single && demoLayout !== 'standard' ? {
      tile_layout: demoLayout, columns: demoLayout === 'icons' ? 4 : 2, expanded: failNext.has(corners[0]), persist_features: true,
    } : {}),
    ...(params.has('relay') ? { header_power_entity: 'switch.studio_power', header_power: 'switch' } : {}),
    ...(studio && !single ? {
      header: text('Студия', 'Studio lights'), header_power_entity: 'switch.studio_power', header_power: 'switch',
      expanded: 'all', quick_presets: params.has('presets'), show_power_history: params.has('history'),
    } : {}),
  };
  update();
}

async function service(domain, action, { entity_id, transition, ...data }) {
  lastCall = `${domain}.${action} ${JSON.stringify({ entity_id, ...data, transition })}`;
  const ids = Array.isArray(entity_id) ? entity_id : states[entity_id].attributes.entity_id || [entity_id];
  const failed = ids.find(id => failNext.has(id));
  if (failed) {
    failNext.delete(failed);
    simulatedId = failed;
    const message = text('Устройство не ответило вовремя.', 'The device did not respond in time.');
    lastCall = `${message} ${lastCall}`;
    update();
    throw new Error(message);
  }
  for (const id of ids) {
    if (studio) await new Promise(resolve => setTimeout(resolve, id === ids[0] ? 320 : 90));
    const target = states[id];
    target.state = action === 'turn_on' ? 'on' : 'off';
    if (studio && id === 'switch.studio_power') {
      for (const lamp of corners) states[lamp].state = target.state === 'on' ? 'on' : 'unavailable';
    }
    Object.assign(target.attributes, data);
    if (data.hs_color) Object.assign(target.attributes, { color_mode: 'hs', color_temp_kelvin: null });
    if (data.color_temp_kelvin) Object.assign(target.attributes, { color_mode: 'color_temp', hs_color: [30, 15] });
    if (data.rgbw_color) target.attributes.color_mode = 'rgbw';
    if (data.rgbww_color) target.attributes.color_mode = 'rgbww';
    if (data.white) target.attributes.color_mode = 'white';
    if (studio) update();
  }
  simulatedId = ids[0];
  update();
}

function update() {
  states['group.living_room'].state = corners.some(id => states[id].state === 'on') ? 'on' : 'off';
  const hass = { states: structuredClone(states), language: root.lang, callService: service, callApi: async () => [
    [1330, 1299, 970, 870, 541, 505, 165, 108, 55, 25].map((mins, i) => ({
      last_changed: new Date(Date.now() - 60000 * mins).toISOString(), state: i % 2 ? 'off' : 'on',
    })),
  ] };
  card.setConfig(config);
  card.hass = hass;
  editor.setConfig(config);
  editor.hass = hass;
  const dark = root.dataset.theme === 'dark';
  show('banner', html`
    <div class="toolbar">
      <div class="brand"><span class="logo">${icon('sun')}</span>RGB Light Controller</div>
      <div class="actions">
        <button @click=${() => {
          root.lang = text('en', 'ru');
          if (studio && ['Студия', 'Studio lights'].includes(config.header)) config.header = text('Студия', 'Studio lights');
          if (['Гостиная', 'Living room'].includes(config.header)) config.header = text('Гостиная', 'Living room');
          for (const [id, ru, en] of fixtures) states[id].attributes.friendly_name = text(ru, en);
          states['group.living_room'].attributes.friendly_name = text('Гостиная', 'Living room');
          update();
        }}>${text('EN', 'RU')}</button>
        <button aria-label=${text('Сменить тему', 'Switch theme')}
          @click=${() => { root.dataset.theme = dark ? 'light' : 'dark'; update(); }}>
          ${dark ? icon('sun') : html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/></svg>`}
        </button>
      </div>
    </div>`);
  show('preview', html`
    <div class="row">
      <h2>${text('Предпросмотр', 'Preview')}</h2>
      <div class="tabs">
        <button aria-pressed=${!single} @click=${() => setDemo(false)}>${text('Группа', 'Group')}</button>
        <button aria-pressed=${single} @click=${() => setDemo(true)}>${text('Одна лампа', 'Single')}</button>
      </div>
    </div>`);
  show('settings', html`
    <div class="row">
      <h2>${text('Настройки карточки', 'Card settings')}</h2>
      <button class="reset" @click=${() => reset()}>${text('Сбросить', 'Reset')}</button>
    </div>`);
  show('yaml-title', html`${icon('code')}${text('YAML карточки', 'Card YAML')}${icon('down')}`);
  // Quote free text so pasted names, punctuation and numbers survive YAML parsing.
  const yaml = Object.entries(config).map(([key, value]) => {
    if (key !== 'entities') return `${key}: ${JSON.stringify(value)}`;
    return 'entities:\n' + value.map(entry => {
      if (typeof entry === 'string') return `  - ${entry}`;
      const { entity, ...options } = entry;
      return [`  - entity: ${entity}`, ...Object.entries(options)
        .map(([option, v]) => `    ${option}: ${JSON.stringify(v)}`)].join('\n');
    }).join('\n');
  }).join('\n');
  show('yaml', html`
    <pre>${yaml}</pre>
    <button @click=${async () => {
      try {
        await navigator.clipboard.writeText(yaml);
        copyStatus = text('Скопировано', 'Copied');
      } catch {
        window.getSelection().selectAllChildren(document.querySelector('#yaml pre'));
        copyStatus = text('Скопируйте выделенный текст', 'Copy selected text');
      }
      update();
      clearTimeout(copyTimeout);
      copyTimeout = setTimeout(() => { copyStatus = ''; update(); }, 2000);
    }}>${copyStatus || text('Скопировать YAML', 'Copy YAML')}</button>`);
  show('simulator', html`${icon('settings')}${text('Симулятор устройств', 'Device simulator')}${icon('down')}`);
  renderSimulation(hass);
}

function renderSimulation(hass) {
  const target = states[simulatedId];
  const attrs = target.attributes;
  const unavailable = target.state === 'unavailable' || target.state === 'unknown';
  const select = (name, value, options, change) => html`
    <label>${name}
      <select @change=${e => { change(e.target.value); update(); }}>
        ${options.map(([id, title]) => html`<option value=${id} .selected=${value === id}>${title}</option>`)}
      </select>
    </label>`;
  const range = (key, value, min, max, change) => html`
    <label>${label(hass, key)}
      <input type="range" min=${min} max=${max} .value=${value}
        @input=${e => { change(e.target.valueAsNumber); update(); }}>
      <output>${Math.round(value)}</output>
    </label>`;
  show('state', html`
    <div class="bulb ${unavailable ? 'offline' : ''}" style="--glow: ${target.state === 'on' ? lightTone(attrs) : '#72747c'}">
      <span style="opacity: ${target.state === 'on' ? Math.sqrt((attrs.brightness ?? 255) / 255) : unavailable ? 1 : 0.45}">
        ${icon(unavailable ? target.state === 'unknown' ? 'unknown' : 'offline' : 'bulb')}
      </span>
    </div>
    ${select(text('Устройство', 'Device'), simulatedId,
      fixtures.map(([id]) => [id, states[id].attributes.friendly_name]), id => { simulatedId = id; })}
    ${select(text('Состояние', 'State'), target.state,
      ['on', 'off', 'unavailable', 'unknown'].map(key => [key, label(hass, key)]), v => {
        target.state = v;
        failNext.delete(simulatedId);
      })}
    ${unavailable ? html`<small>${text('Карточка пропускает это устройство при управлении группой.',
      'Group commands skip this device.')}</small>` : html`
      ${select(text('Следующая команда', 'Next command'), failNext.has(simulatedId) ? 'error' : 'ok',
        [['ok', text('Выполнить', 'Succeed')], ['error', text('Ошибка', 'Fail')]],
        v => v === 'error' ? failNext.add(simulatedId) : failNext.delete(simulatedId))}
      ${failNext.has(simulatedId) ? html`<small>${text(
        'Измените яркость или питание этой лампы на карточке. Ошибка появится один раз.',
        'Adjust this light’s brightness or power on the card. The command will fail once.')}</small>` : ''}
    `}
    ${attrs.hs_color && !unavailable ? html`
      ${select(text('Возможности', 'Supported modes'), attrs.supported_color_modes.join(','),
        ['hs,color_temp', 'hs,color_temp,rgbw', 'hs,color_temp,rgbww', 'rgbww', 'hs', 'color_temp', 'brightness']
          .map(v => [v, v.replaceAll(',', ' + ')]), v => {
          attrs.supported_color_modes = v.split(',');
          attrs.color_mode = attrs.supported_color_modes[0];
        })}
      ${range('brightness', attrs.brightness, 1, 255, v => { attrs.brightness = v; })}
      ${range('color_temp', attrs.color_temp_kelvin || 4000, 2000, 6500, v => {
        attrs.color_temp_kelvin = v;
        attrs.color_mode = 'color_temp';
      })}
      ${range('hue', attrs.hs_color[0], 0, 359, v => { attrs.hs_color[0] = v; attrs.color_mode = 'hs'; })}
      ${range('saturation', attrs.hs_color[1], 0, 100, v => { attrs.hs_color[1] = v; attrs.color_mode = 'hs'; })}
      ${['speed', 'intensity', 'white_value'].map(k => range(k, attrs[k] || 0, 0, 255, v => { attrs[k] = v; }))}
      ${select(label(hass, 'effects_list'), attrs.effect, attrs.effect_list.map(v => [v, v]), v => { attrs.effect = v; })}
    ` : ''}
    <small>${lastCall}</small>
  `);
}

editor.addEventListener('config-changed', e => {
  config = e.detail.config;
  update();
});

reset(true);

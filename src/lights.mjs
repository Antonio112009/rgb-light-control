export const TILE_POWER = ['hidden', 'icon', 'switch'];
export const HEADER_POWER = [...TILE_POWER, 'label'];
export const TILE_LAYOUTS = ['standard', 'compact', 'icons'];

export function tileLayout(config) {
  const layout = config.tile_layout ?? (config.shorten_cards ? 'compact' : 'standard');
  if (!TILE_LAYOUTS.includes(layout)) throw Error('tile_layout must be standard, compact or icons.');
  return { layout, showNames: config.show_names ?? (layout !== 'icons') };
}

export function headerPower(config, single) {
  return config.header_power ?? (single ? 'switch' : 'icon');
}

export const isPowerEntity = id => typeof id === 'string' && /^(light|switch|input_boolean|group)\.\w+$/.test(id);

// Only an omitted target uses the card's devices. A missing relay must never
// turn the button back into a command to all lamps.
export function headerPowerTarget(config, states) {
  const id = config.header_power_entity;
  if (id == null || config.hide_header || config.header_power === 'hidden') return null;
  const state = states[id];
  return {
    id, name: lightName(id, state), on: state?.state === 'on',
    disabled: state?.state !== 'on' && state?.state !== 'off',
  };
}

// Both the card and the editor accept the original entity or an ordered list.
export function lightEntries(config) {
  if (config.header_power_entity != null && !isPowerEntity(config.header_power_entity)) {
    throw Error('header_power_entity must be a light, switch, input_boolean or group entity ID.');
  }
  if (config.header_power != null && !HEADER_POWER.includes(config.header_power)) {
    throw Error('header_power must be hidden, icon, switch or label.');
  }
  if (config.tile_power != null && !TILE_POWER.includes(config.tile_power)) {
    throw Error('tile_power must be hidden, icon or switch.');
  }
  const values = config.entities ?? (config.entity ? [config.entity] : []);
  if (!Array.isArray(values)) throw Error('entities must be a list.');
  const result = new Map();
  for (const value of values) {
    const entry = typeof value === 'string' ? { entity: value } : value;
    if (!/^(light|switch|group)\.[\w]+$/.test(entry?.entity)) {
      throw Error('Expected a light, switch or group entity ID.');
    }
    if (entry.tile_power != null && !TILE_POWER.includes(entry.tile_power)) {
      throw Error('tile_power must be hidden, icon or switch.');
    }
    if (!result.has(entry.entity)) result.set(entry.entity, entry);
  }
  return [...result.values()];
}

export function lightsToShow(config, states) {
  let entries = lightEntries(config);
  // Only an individual HA group expands. A list is an explicit choice of targets.
  if (!config.entities && !config.consolidate_entities) {
    const members = states[config.entity]?.attributes.entity_id;
    if (Array.isArray(members)) {
      const ids = members.filter(id => /^(light|switch|group)\./.test(id));
      if (ids.length) entries = lightEntries({ entities: ids });
    }
  }
  return entries.map(({ entity, name, tile_power }) => {
    const state = states[entity] ?? { entity_id: entity, state: 'unavailable', attributes: {} };
    const power = entries.length === 1 ? headerPower(config, true) : tile_power ?? config.tile_power ?? 'hidden';
    return { state, title: name || lightName(entity, state), power };
  });
}

export function lightName(id, state) {
  return state?.attributes.friendly_name || id.split('.').pop().split('_')
    .filter(Boolean).map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

export function lightTone(attrs) {
  const kelvin = attrs.color_temp_kelvin || (attrs.color_temp && 1000000 / attrs.color_temp);
  if (kelvin && (!attrs.color_mode || attrs.color_mode === 'color_temp')) {
    const fraction = Math.max(0, Math.min(1, (kelvin - 2200) / 4300));
    return `color-mix(in srgb, #ffae46, #9ecfff ${Math.round(100 * fraction)}%)`;
  }
  if (attrs.hs_color) {
    const [hue, saturation] = attrs.hs_color;
    return `hsl(${hue} ${saturation}% ${94 - 0.32 * saturation}%)`;
  }
  if (attrs.rgb_color) return `rgb(${attrs.rgb_color.join(',')})`;
  return '#ffbf63';
}

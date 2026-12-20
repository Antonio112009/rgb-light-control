// The mean positions the thumb. Keep the actual spread visible until the user
// sets a value for the whole group.
export function levels(values, fallback = 0) {
  const valid = values.filter(Number.isFinite);
  if (!valid.length) return { value: fallback, min: null, max: null };
  return {
    value: Math.round(valid.reduce((sum, value) => sum + value, 0) / valid.length),
    min: Math.min(...valid),
    max: Math.max(...valid),
  };
}

export function temperatureLimits(ranges) {
  // Prefer the range every lamp can reach. With disjoint ranges each lamp
  // takes the closest supported value.
  const lows = ranges.map(range => range.minK);
  const highs = ranges.map(range => range.maxK);
  const min = Math.max(...lows);
  const max = Math.min(...highs);
  return min < max ? [min, max] : [Math.min(...lows), Math.max(...highs)];
}

export function temperaturePayload(kelvin, range) {
  const value = Math.min(range.maxK, Math.max(kelvin, range.minK));
  return range.usesKelvin ? { color_temp_kelvin: value } : { color_temp: Math.round(1000000 / value) };
}

// One HA service call per distinct set of parameters, including when some
// devices need their own mired value, hue or RGBW channels.
export function lightBatches(states, getPayload) {
  const batches = new Map();
  for (const state of states) {
    if (!state.entity_id.startsWith('light.') || !['on', 'off'].includes(state.state)) continue;
    const payload = getPayload(state);
    if (!payload) continue;
    const key = JSON.stringify(payload);
    if (!batches.has(key)) batches.set(key, { payload, ids: [] });
    batches.get(key).ids.push(state.entity_id);
  }
  return [...batches.values()];
}

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { levels, lightBatches, temperatureLimits, temperaturePayload } from '../src/group.mjs';

const lamp = (id, state = 'on') => ({ entity_id: id, state });

test('one target list for identical changes, including off lights and excluding unavailable devices', () => {
  const states = [
    lamp('light.left'), lamp('light.right', 'off'), lamp('switch.outlet'),
    lamp('light.offline', 'unavailable'), lamp('light.missing', 'unknown'), lamp('group.room'),
  ];
  assert.deepEqual(lightBatches(states, () => ({ brightness: 112 })), [
    { ids: ['light.left', 'light.right'], payload: { brightness: 112 } },
  ]);
});

test('different hues stay separate when setting saturation for all lamps', () => {
  const states = [lamp('light.left'), lamp('light.right'), lamp('light.rear')];
  const batches = lightBatches(states, state => ({
    hs_color: [state.entity_id === 'light.right' ? 210 : 45, 80],
  }));
  assert.deepEqual(batches, [
    { ids: ['light.left', 'light.rear'], payload: { hs_color: [45, 80] } },
    { ids: ['light.right'], payload: { hs_color: [210, 80] } },
  ]);
});

test('the common temperature range respects each lamp and its native units', () => {
  const warm = { minK: 2000, maxK: 5000, usesKelvin: true };
  const cool = { minK: 2800, maxK: 6500, usesKelvin: false };
  assert.deepEqual(temperatureLimits([warm, cool]), [2800, 5000]);
  assert.deepEqual(temperaturePayload(4000, warm), { color_temp_kelvin: 4000 });
  assert.deepEqual(temperaturePayload(4000, cool), { color_temp: 250 });
});

test('disjoint temperature ranges clamp safely on each device', () => {
  const warm = { minK: 2000, maxK: 3000, usesKelvin: true };
  const cool = { minK: 5000, maxK: 6500, usesKelvin: false };
  assert.deepEqual(temperatureLimits([warm, cool]), [2000, 6500]);
  assert.deepEqual(temperaturePayload(4000, warm), { color_temp_kelvin: 3000 });
  assert.deepEqual(temperaturePayload(4000, cool), { color_temp: 200 });
});

test('the slider reports the actual spread of known values and handles missing readings', () => {
  assert.deepEqual(levels([0, null, 51, 130, undefined]), { min: 0, max: 130, value: 60 });
  assert.deepEqual(levels([null], 120), { min: null, max: null, value: 120 });
});

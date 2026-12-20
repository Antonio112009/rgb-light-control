import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LampColors, lightMode, needsMode } from '../src/light-modes.mjs';
import { lightBatches } from '../src/group.mjs';

const on = (attributes, entity_id = 'light.a') => ({ entity_id, state: 'on', attributes });
const hs = (h, s = 80) => ({ color_mode: 'hs', hs_color: [h, s] });
const white = k => ({ color_mode: 'color_temp', color_temp_kelvin: k, hs_color: [30, 15] });
const range = { minK: 2200, maxK: 6500, usesKelvin: true };

test('each card starts from HA and follows later reports from other controllers', () => {
  const lamp = new LampColors();
  const original = hs(193.4, 75.6);
  lamp.remember(on(original));
  original.hs_color[0] = 0;
  lamp.remember(on(white(4610)));
  for (const state of ['off', 'unknown', 'unavailable']) lamp.remember({ state, attributes: hs(25) });
  assert.deepEqual(lamp.restore('rgb', {}), { hs_color: [193.4, 75.6] });
  const fresh = new LampColors();
  assert.equal(fresh.hs, undefined);
  assert.equal(fresh.kelvin, undefined);
  for (const card of [lamp, fresh]) {
    card.remember(on(hs(340)));
    card.remember(on(white(3200)));
    assert.deepEqual(card.restore('white', {}, range), { color_temp_kelvin: 3200 });
    assert.deepEqual(card.restore('rgb', {}), { hs_color: [340, 80] });
  }
});

test('mixed group returns to each previous color without waking lamps or resending RGB', () => {
  const states = ['a', 'b', 'c', 'd', 'e', 'f'].map(id => on(white(3300), 'light.' + id));
  const memories = states.map((_, i) => {
    const memory = new LampColors();
    memory.remember(on(hs(i === 1 ? 110 : 280)));
    memory.remember(on(white(3300)));
    return memory;
  });
  states[3].state = 'off';
  states[4].state = 'unavailable';
  states[5].attributes = hs(95);
  const batches = lightBatches(states, lamp => needsMode(lamp, 'rgb')
    ? memories[states.indexOf(lamp)].restore('rgb', lamp.attributes) : null);
  assert.deepEqual(batches, [
    { ids: ['light.a', 'light.c'], payload: { hs_color: [280, 80] } },
    { ids: ['light.b'], payload: { hs_color: [110, 80] } },
  ]);
  assert.equal(needsMode(states[3], 'rgb'), false);
  assert.equal(needsMode(states[4], 'rgb'), false);
  assert.equal(needsMode(states[0], 'white'), false);
  assert.equal(needsMode(states[5], 'white'), true);
});

test('white modes never overwrite the last hue and respect Kelvin and mired limits', () => {
  const memory = new LampColors();
  memory.remember(on(hs(283)));
  memory.remember(on({ color_temp: 250, hs_color: [29, 12] }));
  assert.deepEqual(memory.restore('white', {}, { ...range, maxK: 3100 }), { color_temp_kelvin: 3100 });
  assert.deepEqual(memory.restore('white', {}, { ...range, usesKelvin: false }), { color_temp: 250 });
  assert.deepEqual(memory.restore('white', { supported_color_modes: ['white'], brightness: 92 }), { white: 92 });
  for (const mode of ['rgbw', 'rgbww']) {
    const attrs = { supported_color_modes: [mode] };
    const value = memory.restore('white', attrs);
    const reported = { ...value, color_mode: mode, hs_color: [0, 0] };
    assert.equal(lightMode(reported), 'white');
    memory.remember(on(reported));
  }
  assert.deepEqual(memory.restore('rgb', {}), { hs_color: [283, 80] });
});

test('no browser storage reads or writes during RGB and white changes', t => {
  const old = globalThis.window;
  let accesses = 0;
  globalThis.window = { get localStorage() { accesses++; throw Error('unexpected storage use'); } };
  t.after(() => {
    if (old === undefined) delete globalThis.window;
    else globalThis.window = old;
  });
  const lamp = new LampColors();
  lamp.remember(on(hs(170)));
  lamp.remember(on(white(3500)));
  assert.deepEqual(lamp.restore('rgb', {}), { hs_color: [170, 80] });
  assert.equal(accesses, 0);
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LampColors, lightMode, needsMode } from '../src/light-modes.mjs';
import { lightBatches } from '../src/group.mjs';

const on = (attributes, entity_id = 'light.a') => ({ entity_id, state: 'on', attributes });
const hs = (h, s = 80) => ({ color_mode: 'hs', hs_color: [h, s] });
const white = k => ({ color_mode: 'color_temp', color_temp_kelvin: k, hs_color: [30, 15] });
const range = { minK: 2200, maxK: 6500, usesKelvin: true };

function browser(t) {
  const entries = new Map();
  const old = globalThis.window;
  globalThis.window = { localStorage: {
    getItem: key => entries.get(key) ?? null,
    setItem: (key, value) => entries.set(key, value),
  } };
  t.after(() => {
    if (old === undefined) delete globalThis.window;
    else globalThis.window = old;
  });
  return entries;
}

test('RGB survives white, off, a missing device, a page reload and a new white report', t => {
  browser(t);
  const lamp = new LampColors('light.a', 'user');
  const original = hs(193.4, 75.6);
  lamp.remember(on(original));
  original.hs_color[0] = 0;
  lamp.remember(on(white(4610)));
  for (const state of ['off', 'unknown', 'unavailable']) lamp.remember({ state, attributes: hs(25) });
  const fresh = new LampColors('light.a', 'user');
  assert.equal(fresh.mode, 'white');
  assert.deepEqual(fresh.restore('white', {}, range), { color_temp_kelvin: 4610 });
  fresh.remember(on(white(3200)));
  assert.deepEqual(fresh.restore('rgb', {}), { hs_color: [193.4, 75.6] });
  fresh.remember(on(hs(340)));
  assert.deepEqual(fresh.restore('white', {}, range), { color_temp_kelvin: 3200 });
  assert.equal(new LampColors('light.a', 'user').mode, 'rgb');
  assert.equal(new LampColors('light.a', 'other').hs, undefined);
  assert.equal(new LampColors('light.b', 'user').hs, undefined);
});

test('mixed group returns to each previous color without waking lamps or resending RGB', t => {
  browser(t);
  const states = ['a', 'b', 'c', 'd', 'e', 'f'].map(id => on(white(3300), 'light.' + id));
  const memories = states.map(({ entity_id }, i) => {
    const memory = new LampColors(entity_id, 'user');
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
  const memory = new LampColors('light.a');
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

test('invalid or blocked storage falls back safely and no arbitrary fields are sent', t => {
  const entries = browser(t);
  const { key } = new LampColors('light.a');
  for (const invalid of ['{', '{"hs":[800,-7],"kelvin":-1}', '{"hs":[0,70,88],"mode":"invalid"}']) {
    entries.set(key, invalid);
    const lamp = new LampColors('light.a');
    assert.deepEqual(lamp.restore('rgb', {}), { hs_color: [0, 100] });
    assert.deepEqual(lamp.restore('white', {}, range), { color_temp_kelvin: 4350 });
  }
  entries.set(key, '{"mode":"rgb","hs":[0,0],"entity_id":"light.other","brightness":200}');
  assert.deepEqual(new LampColors('light.a').restore('rgb', {}), { hs_color: [0, 0] });
  Object.defineProperty(window, 'localStorage', { get() { throw Error('Blocked'); } });
  const lamp = new LampColors('light.a');
  lamp.remember(on(hs(170)));
  assert.deepEqual(lamp.restore('rgb', {}), { hs_color: [170, 80] });
});

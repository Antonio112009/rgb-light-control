import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lightEntries, lightsToShow, tileLayout } from '../src/lights.mjs';

const states = {
  'light.left': { entity_id: 'light.left', state: 'on', attributes: { friendly_name: 'Left lamp' } },
  'switch.rear_right': { entity_id: 'switch.rear_right', state: 'off', attributes: {} },
  'group.room': {
    entity_id: 'group.room', state: 'on',
    attributes: { entity_id: ['light.left', 'sensor.room', 'switch.rear_right', 'light.missing'] },
  },
};

test('tile layouts keep compact YAML working and prefer an explicit layout', () => {
  assert.deepEqual(tileLayout({}), { layout: 'standard', showNames: true });
  assert.deepEqual(tileLayout({ shorten_cards: true }), { layout: 'compact', showNames: true });
  assert.deepEqual(tileLayout({ shorten_cards: true, tile_layout: 'icons' }), { layout: 'icons', showNames: false });
  assert.throws(() => tileLayout({ tile_layout: 'unknown' }), /tile_layout/);
});

test('names can be hidden or shown in every tile layout without changing the device name', () => {
  for (const tile_layout of ['standard', 'compact', 'icons']) {
    for (const show_names of [true, false]) {
      const config = { tile_layout, show_names, entities: [{ entity: 'light.left', name: 'Desk' }] };
      assert.deepEqual(tileLayout(config), { layout: tile_layout, showNames: show_names });
      assert.equal(lightsToShow(config, states)[0].title, 'Desk');
    }
  }
});

test('a single light keeps its HA state and friendly name', () => {
  const [light] = lightsToShow({ entity: 'light.left' }, states);
  assert.equal(light.state, states['light.left']);
  assert.equal(light.title, 'Left lamp');
});

test('an ordered list keeps per-light names and addresses each target once', () => {
  const lights = lightsToShow({
    entities: ['switch.rear_right', { entity: 'light.left', name: 'Desk' }, 'light.left'],
  }, states);
  assert.deepEqual(lights.map(light => light.title), ['Rear Right', 'Desk']);
  assert.equal(states['light.left'].attributes.friendly_name, 'Left lamp');
});

test('an HA group skips non-lights and preserves missing members as unavailable', () => {
  const lights = lightsToShow({ entity: 'group.room' }, states);
  assert.deepEqual(lights.map(light => light.state.state), ['on', 'off', 'unavailable']);
  assert.equal(lights[2].state.entity_id, 'light.missing');
});

test('a consolidated group and a group listed explicitly each remain a single target', () => {
  const single = lightsToShow({ entity: 'group.room', consolidate_entities: true }, states);
  assert.equal(single[0].state, states['group.room']);
  assert.deepEqual(lightsToShow({ entities: ['group.room'] }, states), single);
});

test('malformed items and unsupported domains are rejected', () => {
  for (const entities of ['light.left', [null], ['sensor.room'], [{ name: 'Desk' }]]) {
    assert.throws(() => lightEntries({ entities }));
  }
});

test('tiles default to no shortcut and a standalone device keeps its switch', () => {
  const tiles = lightsToShow({ entities: ['light.left', 'switch.rear_right'] }, states);
  assert.deepEqual(tiles.map(tile => tile.power), ['hidden', 'hidden']);
  assert.equal(lightsToShow({ entity: 'light.left' }, states)[0].power, 'switch');
  assert.equal(lightsToShow({ entity: 'light.left', header_power: 'hidden' }, states)[0].power, 'hidden');
});

test('each explicit tile can override or inherit its power shortcut independently of the header', () => {
  const entities = [
    { entity: 'light.left', tile_power: 'icon' },
    { entity: 'switch.rear_right', tile_power: 'hidden' },
    'light.missing',
  ];
  for (const header_power of ['icon', 'switch', 'label', 'hidden']) {
    const tiles = lightsToShow({ entities, header_power, tile_power: 'switch' }, states);
    assert.deepEqual(tiles.map(tile => tile.power), ['icon', 'hidden', 'switch']);
  }
});

test('an expanded HA group uses the card tile setting and rejects invalid power styles', () => {
  const tiles = lightsToShow({ entity: 'group.room', tile_power: 'icon' }, states);
  assert.ok(tiles.every(tile => tile.power === 'icon'));
  assert.throws(() => lightEntries({ entity: 'light.left', header_power: 'invalid' }), /header_power/);
  assert.throws(() => lightEntries({ entities: [{ entity: 'light.left', tile_power: 'label' }] }), /tile_power/);
});

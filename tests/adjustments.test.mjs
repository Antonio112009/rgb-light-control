import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setTimeout as wait } from 'node:timers/promises';
import { Adjustments, confirmed, sameColor } from '../src/adjustments.mjs';
import { DAY, powerSessions } from '../src/history.mjs';

const on = attributes => ({ state: 'on', attributes });
const hue = angle => ({ hs_color: [angle, 80] });
const makeQueue = () => new Adjustments(() => {});
const ok = async () => true;

test('a group retains the chosen hue across service completion and staggered reports', async () => {
  const q = makeQueue();
  const ids = ['a', 'b', 'c', 'd'];
  const sent = [];
  q.queue(ids, hue(331), 0, 2500, async targets => { sent.push(targets); return true; });
  assert.ok(q.reconcile('a', on(hue(331))));
  await wait(5);
  assert.deepEqual(sent, [ids]);
  for (const id of ids) {
    const pending = q.reconcile(id, on(hue(330)));
    assert.deepEqual(pending.get('color').payload, hue(331));
    assert.equal(q.reconcile(id, on(hue(331))), undefined);
  }
  assert.equal(q.byLamp.size, 0);
});

test('individual changes, independent brightness and power-off can split one batch', async () => {
  const q = makeQueue();
  const calls = [];
  const send = async ids => { calls.push(ids); return true; };
  q.queue(['a', 'b', 'c'], hue(1), 0, 2500, send);
  q.queue(['b'], hue(2), 0, 2500, send);
  q.queue(['b'], { brightness: 87 }, 0, 2500, send);
  q.cancel('c');
  await wait(5);
  assert.deepEqual(calls, [['a'], ['b'], ['b']]);
  assert.equal(q.reconcile('a', on(hue(1))), undefined);
  assert.equal(q.reconcile('b', on({ ...hue(1), brightness: 86 })).size, 1);
  assert.equal(q.reconcile('b', on(hue(2))), undefined);
});

test('a late service failure and an old state cannot clear a newer command', async () => {
  const q = makeQueue();
  let resolve;
  q.queue(['a'], hue(1), 0, 2500, () => new Promise(done => { resolve = done; }));
  await wait(5);
  q.queue(['a'], hue(2), 0, 2500, ok);
  resolve(false);
  await wait(5);
  assert.deepEqual(q.reconcile('a', on(hue(1))).get('color').payload, hue(2));
  q.cancel('a');
});

test('failed and unconfirmed services return to the reported state', async () => {
  const q = makeQueue();
  q.queue(['a'], hue(4), 0, 2500, async () => false);
  q.queue(['b'], hue(5), 0, 15, ok);
  await wait(5);
  assert.equal(q.byLamp.has('a'), false);
  assert.equal(q.byLamp.has('b'), true);
  await wait(25);
  assert.equal(q.byLamp.size, 0);
});

test('matching accounts for hue wrap, brightness rounding and the actual white mode', () => {
  assert.ok(sameColor([360, 90], [0, 90]));
  assert.ok(sameColor([120, 0], [340, 0]));
  assert.ok(!confirmed(on({ ...hue(15), color_mode: 'color_temp' }), hue(15)));
  assert.ok(confirmed(on({ color_temp_kelvin: 3997 }), { color_temp_kelvin: 4000 }));
  assert.ok(confirmed(on({ rgbww_color: [1, 2, 3, 4, 5] }), { rgbww_color: [1, 2, 3, 4, 5] }));
  assert.ok(!confirmed({ state: 'off', attributes: { brightness: 120 } }, { brightness: 120 }));
});

test('power history clips the first interval, skips unknown time and includes a running session', () => {
  const events = [[-20, 'on'], [1, 'on'], [10, 'unavailable'], [20, 'off'], [25, 'on'], [50, 'off'],
    [90, 'on'], [100, 'on'], [DAY + 1, 'off']].map(([when, state]) => ({ last_changed: new Date(when).toISOString(), state }));
  assert.deepEqual(powerSessions(events, DAY), [{ from: 0, to: 10 }, { from: 25, to: 50 }, { from: 90, to: DAY }]);
  assert.deepEqual(powerSessions([], DAY), []);
});

test('rapid RGB -> white -> RGB waits for each lamp to actually come back to RGB', async () => {
  const q = makeQueue();
  const rgb = on({ color_mode: 'hs', ...hue(180) });
  const white = on({ color_mode: 'color_temp', color_temp_kelvin: 4000, ...hue(180) });
  const ids = ['a', 'b'];
  q.queue(ids, { color_temp_kelvin: 4000 }, 0, 2500, ok, () => rgb);
  await wait(5);
  q.queue(ids, hue(180), 0, 2500, ok, () => rgb);
  await wait(5);
  assert.ok(q.reconcile('a', rgb));
  assert.deepEqual(q.reconcile('a', white).get('color').payload, hue(180));
  assert.equal(q.reconcile('a', rgb), undefined);
  assert.ok(q.reconcile('b', rgb));
  assert.ok(q.reconcile('b', white));
  assert.equal(q.reconcile('b', rgb), undefined);
});

test('a mode change supersedes queued color and level and requires both reports', async () => {
  const q = makeQueue();
  const payload = { color_temp_kelvin: 4600, brightness: 60 };
  q.queue(['a'], hue(2), 150, 2500, ok);
  q.queue(['a'], { brightness: 60 }, 150, 2500, ok);
  q.queue(['a'], payload, 0, 2500, ok);
  await wait(5);
  const pending = q.reconcile('a', on({ ...payload, brightness: 195 }));
  assert.equal(pending.size, 1);
  assert.equal(pending.get('color').payload, payload);
  assert.equal(q.reconcile('a', on(payload)), undefined);
});

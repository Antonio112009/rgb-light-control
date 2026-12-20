// HA may acknowledge a service call before the device sends a state update.
// Keep each lamp's preview until that lamp confirms it, even in a group call.
const isModeChange = payload => payload.brightness != null && Object.keys(payload).length > 1;
const near = (a, b, tolerance) => Number.isFinite(a) && Math.abs(a - b) <= tolerance;

export function sameColor(a, b) {
  if (!a || !b || !near(a[1], b[1], 0.5)) return false;
  const diff = Math.abs(a[0] - b[0]) % 360;
  return Math.min(diff, 360 - diff) <= 0.5 || (a[1] === 0 && b[1] === 0);
}

export function confirmed(state, payload) {
  if (state?.state !== 'on') return false;
  const attrs = state.attributes;
  if (isModeChange(payload) && attrs.brightness !== payload.brightness) return false;
  if (payload.hs_color) {
    // HA also derives hs_color from white light. That is not an RGB reply.
    return !['white', 'color_temp'].includes(attrs.color_mode) && sameColor(attrs.hs_color, payload.hs_color);
  }
  if (payload.color_temp_kelvin || payload.color_temp) {
    if (attrs.color_mode && attrs.color_mode !== 'color_temp') return false;
    return payload.color_temp_kelvin
      ? near(attrs.color_temp_kelvin, payload.color_temp_kelvin, 5)
      : near(attrs.color_temp, payload.color_temp, 1);
  }
  return Object.entries(payload).every(([key, value]) => {
    if (key === 'white') return attrs.color_mode === 'white' && near(attrs.brightness, value, 1);
    if (Array.isArray(value)) return value.every((v, i) => near(attrs[key]?.[i], v, 1));
    return near(attrs[key], value, key === 'brightness' ? 1 : 0);
  });
}

export class Adjustments {
  constructor(update) {
    this.byLamp = new Map();
    this.update = update;
  }

  cancel(id, channel, expected) {
    const pending = this.byLamp.get(id);
    if (!pending) return;
    for (const [key, command] of pending) {
      if ((channel && channel !== key) || (expected && expected !== command)) continue;
      command.ids.delete(id);
      if (!command.ids.size) clearTimeout(command.timer);
      pending.delete(key);
    }
    if (!pending.size) this.byLamp.delete(id);
  }

  reconcile(id, state) {
    const pending = this.byLamp.get(id);
    if (!pending) return;
    for (const [key, command] of pending) {
      if (!command.sent) continue;
      // For RGB -> white -> RGB, HA may still show the original RGB while
      // the first command is in flight. It cannot confirm the return trip.
      if (!confirmed(state, command.payload)) command.awaitChange.delete(id);
      else if (!command.awaitChange.has(id)) this.cancel(id, key);
    }
    return this.byLamp.get(id);
  }

  queue(ids, payload, delay, timeout, send, reported) {
    const channel = isModeChange(payload) ? 'color'
      : ['brightness', 'speed', 'intensity'].find(key => key in payload) || 'color';
    const command = { payload, ids: new Set(ids), sent: false, awaitChange: new Set() };
    for (const id of ids) {
      if (reported && this.byLamp.get(id)?.get(channel)?.sent && confirmed(reported(id), payload)) {
        command.awaitChange.add(id);
      }
      if (isModeChange(payload)) this.cancel(id, 'brightness');
      this.cancel(id, channel);
      const pending = this.byLamp.get(id) || new Map();
      pending.set(channel, command);
      this.byLamp.set(id, pending);
    }
    const finish = () => {
      if (!command.ids.size) return;
      for (const id of command.ids) this.cancel(id, channel, command);
      this.update();
    };
    command.timer = setTimeout(async () => {
      command.sent = true;
      // A device can clamp a value or never report it. Always return to HA.
      command.timer = setTimeout(finish, timeout);
      if (!await send([...command.ids])) finish();
    }, delay);
    this.update();
  }
}

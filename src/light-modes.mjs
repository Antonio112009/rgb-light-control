import { temperaturePayload } from './group.mjs';

export const RGB_COLOR_MODES = ['hs', 'rgb', 'rgbw', 'rgbww', 'xy'];
export const WHITE_COLOR_MODES = ['color_temp', 'white'];

const between = (v, max) => Number.isFinite(v) && v >= 0 && v <= max;
const validHs = hs => Array.isArray(hs) && hs.length === 2 && between(hs[0], 360) && between(hs[1], 100);
const validKelvin = k => Number.isFinite(k) && k > 0;

export function lightMode(attrs) {
  const mode = attrs.color_mode;
  // HA also calculates hs_color for color_temp. Trust the active mode first.
  if (WHITE_COLOR_MODES.includes(mode)) return 'white';
  const channels = mode === 'rgbww' ? attrs.rgbww_color : mode === 'rgbw' ? attrs.rgbw_color : null;
  if (channels && channels.slice(0, 3).every(v => v === 0) && channels.slice(3).some(v => v > 0)) return 'white';
  if (RGB_COLOR_MODES.includes(mode)) return 'rgb';
  if (!mode && (attrs.color_temp_kelvin || attrs.color_temp)) return 'white';
  if (!mode && validHs(attrs.hs_color)) return 'rgb';
}

// Per-card context for explicit mode changes only. Power commands never use it.
export class LampColors {
  remember(state) {
    if (state.state !== 'on') return;
    const attrs = state.attributes;
    const mode = lightMode(attrs);
    if (!mode) return;
    this.mode = mode;
    if (mode === 'rgb' && validHs(attrs.hs_color)) {
      this.hs = [...attrs.hs_color];
    } else if (mode === 'white') {
      const k = attrs.color_temp_kelvin || (attrs.color_temp && Math.round(1000000 / attrs.color_temp));
      if (validKelvin(k)) this.kelvin = k;
    }
  }

  restore(mode, attrs, range, fixedWhite = false) {
    const payload = this.modeValues(mode, attrs, range, fixedWhite);
    const level = attrs.brightness;
    // Dedicated white already carries the level. Unknown levels stay unknown.
    if (!payload || payload.white || !Number.isInteger(level) || level < 1 || level > 255) return payload;
    return { ...payload, brightness: level };
  }

  modeValues(mode, attrs, range, fixedWhite) {
    if (mode === 'rgb') return { hs_color: this.hs || [0, 100] };
    if (mode !== 'white') return;
    const modes = attrs.supported_color_modes || [];
    if (range && !fixedWhite) {
      return temperaturePayload(Math.round(this.kelvin || (range.minK + range.maxK) / 2), range);
    }
    if (modes.includes('white')) return { white: attrs.brightness || 255 };
    if (modes.includes('rgbw')) return { rgbw_color: [0, 0, 0, 255] };
    if (modes.includes('rgbww')) return { rgbww_color: [0, 0, 0, 255, 255] };
    if (range) return temperaturePayload(4000, range);
    if (modes.includes('color_temp')) return { color_temp_kelvin: 4000 };
  }
}

// A group can be mixed. Switch just the lamps that still need a change.
export function needsMode(state, mode) {
  return state.state === 'on' && lightMode(state.attributes) !== mode;
}

// ha_ledvance_lights floors both conversions between HA and Tuya units.
// Pick the closest input that reads back as the original integer.
function ledvanceInput(value, min, span, steps) {
  const raw = Math.ceil((value - min) * steps / span);
  const input = min + Math.ceil(raw * span / steps);
  return Math.min(min + span, input);
}

export function modeCommands(payload, ledvance) {
  if (!ledvance || !payload.brightness) return [payload];
  if (payload.hs_color) {
    // The integration copies the current native level directly into HSV.
    return [{ hs_color: payload.hs_color }];
  }
  if (!payload.color_temp_kelvin) return [payload];
  // In RGB mode this integration interprets brightness as an HSV edit,
  // overriding temperature. Select white first so the second call sets DP22.
  const k = payload.color_temp_kelvin;
  const color_temp_kelvin = k >= 2700 && k <= 6500 ? ledvanceInput(k, 2700, 3800, 1000) : k;
  return [{ color_temp_kelvin }, { brightness: ledvanceInput(payload.brightness, 0, 255, 990) }];
}

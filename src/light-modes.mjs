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

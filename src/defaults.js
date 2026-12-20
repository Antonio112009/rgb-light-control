export default {
  columns: 2,
  tile_power: 'hidden',
  shorten_cards: false,
  consolidate_entities: false,
  child_card: false,
  hide_header: false,
  show_header_icon: false,
  header: '',

  persist_features: false,
  brightness: true,
  color_temp: true,
  white_value: true,
  warm_white_value: true,
  color_picker: true,
  effects_list: false,
  speed: true,
  intensity: true,

  fixed_white: false, // true = white mode shows only brightness (no color temp slider)

  force_features: false,

  show_slider_percent: false,
  full_width_sliders: false,
  min_color_temp_kelvin: null,
  max_color_temp_kelvin: null,
  transition: 0,
  service_debounce_ms: 250,

  brightness_icon: 'weather-sunny',
  white_icon: 'file-word-box',
  warm_white_icon: 'weather-sunset',
  temperature_icon: 'thermometer',
  speed_icon: 'speedometer',
  intensity_icon: 'transit-connection-horizontal',
};

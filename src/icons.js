import { svg } from 'lit';

const paths = {
  warm: 'M2 17h20M5 21h14M6 17a6 6 0 0 1 12 0M12 4v3M4 8l2 2M20 8l-2 2',
  studio: 'M12 2a10 10 0 1 1 0 20 10 10 0 1 1 0-20M14 8H3m13 4L10 2M9 16l7-13m-6 13h11M8 12l6 10m1-14L8 21',
  daylight: 'M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2M12 6a6 6 0 1 0 0 12 6 6 0 1 0 0-12',
  dusk: 'M10 3A9.5 9.5 0 1 0 21 15 9 9 0 0 1 10 3ZM17 3v6m-3-3h6',
  history: 'M3 11a9 9 0 1 1 2.5 7M3 5v6h6m3-4v5l3 2',
  standard: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  compact: 'M4 5h16a1 1 0 0 1 1 1v3H3V6a1 1 0 0 1 1-1ZM4 15h16a1 1 0 0 1 1 1v3H3v-3a1 1 0 0 1 1-1Z',
  code: 'm7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  power: 'M12 2v10 M6.5 5.4A9 9 0 1 0 17.5 5.4',
  down: 'm6 9 6 6 6-6',
  up: 'm6 15 6-6 6 6',
  close: 'M6 6l12 12M6 18 18 6',
  plus: 'M5 12h14M12 5v14',
  bulb: 'M9 18h6M10 21h4M9 15.2C9 13 5.8 12.2 5.8 8a6.2 6.2 0 1 1 12.4 0c0 4.2-3.2 5-3.2 7.2Z',
  switch: 'M8 5a7 7 0 0 0 0 14h8a7 7 0 0 0 0-14ZM16 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6',
  offline: 'M2 2l20 20M9 18h6M10 21h4M9 15c0-2-3-3-3-7M9 3a6.1 6.1 0 0 1 8 9',
  unknown: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2.2c-1.4 1-2 1.3-2 2.8M12 17h.01',
  alert: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 7v6M12 17h.01',
  sun: 'M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5M12 6.8a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 1 0 0-10.4',
  colors: 'M12 3a9 9 0 1 0 0 18c1.9 0 2.4-1.4 2-2.6-.7-2-.4-3.4 2.1-3.4H18c2 0 3-1.3 3-3.4C21 6.7 16.8 3 12 3ZM7 12h.2M9 8h.2M13.5 7h.2M17 10h.2',
  wheel: 'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 3v6m0 6v6M4.2 7.5l5.2 3m5.2 3 5.2 3M4.2 16.5l5.2-3m5.2-3 5.2-3M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6',
  check: 'm5 12 4 4L19 6',
  settings: 'M4 7h4m5 0h7M4 17h7m5 0h4M10.5 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM13.5 14.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z',
};

export const icon = name => svg`
  <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none"
    stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d=${paths[name]}></path>
  </svg>`;

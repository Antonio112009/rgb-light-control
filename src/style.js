import { css } from 'lit';

export default css`
  :host {
    display: block;
    container-type: inline-size;
    font-family: var(--ha-font-family-body, inherit);
    font-variant-numeric: tabular-nums;
    --ink: var(--primary-text-color, #252731);
    --muted: var(--secondary-text-color, #676972);
    --surface: var(--ha-card-background, var(--card-background-color, white));
    --soft: color-mix(in srgb, var(--ink) 5%, var(--surface));
    --line: color-mix(in srgb, var(--ink) 11%, transparent);
    --focus: var(--primary-color, #1784ce);
  }
  *, *::before, *::after { box-sizing: border-box; }
  .controller {
    display: block;
    color: var(--ink);
    padding: clamp(12px, 4cqi, 20px);
    font-size: 14px;
    line-height: 1.35;
    --gap: 10px;
  }
  .compact, .icons { padding: 10px; --gap: 6px; }
  .nested { background: transparent; padding: 0; border: 0; box-shadow: none; }
  button, input, select {
    color: inherit;
    font: inherit;
    font-variant-numeric: tabular-nums;
    background: none;
    border: 0;
    padding: 0;
    margin: 0;
    min-width: 0;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  button {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
    gap: 7px;
    transition: background-color 160ms, color 160ms, transform 140ms;
  }
  button:disabled { opacity: .46; cursor: default; }
  button:active:not(:disabled) { transform: scale(.97); }
  :focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
  svg { flex: none; }
  .group-header, .panel-heading, .effects {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
  }
  .group-header { margin: 0 2px 16px; gap: 16px; }
  .group-title { flex: 1; min-width: 0; }
  .group-header .power, .single .external { min-height: 48px; border-radius: 24px; }
  .group-header .power.icon, .single .external.icon { width: 48px; height: 48px; }
  .group-header .power svg, .single .external svg { width: 23px; height: 23px; }
  .group-header .power[aria-pressed=true], .single .external[aria-pressed=true] {
    color: var(--focus);
    background: color-mix(in srgb, var(--focus) 17%, var(--surface));
  }
  h2, h3 { margin: 0; font-weight: 600; letter-spacing: -.02em; overflow-wrap: anywhere; }
  h2 { font-size: 20px; }
  h3 { font-size: 16px; }
  .status {
    display: block;
    color: var(--muted);
    font-size: 13px;
    margin-top: 2px;
    font-weight: 400;
  }
  .power, .group-select, .fixed-white {
    flex-shrink: 0;
    background: var(--soft);
    font-weight: 500;
    padding: 0 12px;
    min-height: 36px;
    max-width: 54%;
    font-size: 13px;
    border-radius: 20px;
  }
  .power svg, .group-select svg { width: 16px; }
  .power.icon { width: 38px; height: 38px; padding: 0; }
  .power.icon svg { width: 19px; }
  .panel-info { flex: 1; min-width: 0; overflow-wrap: anywhere; }
  .panel-heading .power { margin-inline-start: auto; }
  .group-select { color: var(--focus); background: color-mix(in srgb, var(--focus) 10%, transparent); min-height: 44px; border-radius: 22px; }
  .group-select[aria-expanded=true] { box-shadow: inset 0 0 0 1.5px currentColor; }
  .group-select:has(+ .power) {
    position: relative;
    margin-inline-end: 16px;
  }
  .group-select:has(+ .power)::after {
    content: "";
    position: absolute;
    inset-inline-end: -17px;
    width: 1px;
    height: 26px;
    background: var(--line);
    pointer-events: none;
  }
  .controller > .group-select { margin-bottom: var(--gap); }
  .fixed-white { max-width: 100%; }
  .targets { color: var(--muted); font-size: 12px; font-weight: 500; }
  .notice { margin-top: -6px; font-size: 12px; }
  .presets {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(80px, 100%), 1fr));
    gap: 6px;
    margin-bottom: 6px;
  }
  @container (min-width: 361px) and (max-width: 380px) {
    .presets { grid-template-columns: repeat(auto-fit, minmax(74px, 1fr)); }
  }
  .preset {
    flex-direction: column;
    gap: 1px;
    min-height: 76px;
    background: radial-gradient(ellipse at 50% 0%, color-mix(in srgb, var(--tint) 28%, transparent), transparent 88%),
      var(--soft);
    font-size: 13px;
    font-weight: 600;
    overflow-wrap: anywhere;
    border-radius: 13px;
  }
  .preset svg { margin-bottom: 4px; color: color-mix(in srgb, var(--tint) 68%, var(--ink)); }
  .preset small { color: var(--muted); font-size: 11px; font-weight: 500; }
  .preset[aria-pressed=true] { box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--tint) 70%, var(--ink)); }
  @container (max-width: 360px) {
    .presets:has(> :nth-child(4)) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .preset { min-height: 72px; }
  }
  .supply {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px;
    border-radius: 13px;
    background: var(--soft);
  }
  .supply svg { color: var(--muted); }
  .history {
    display: grid;
    gap: 0;
    justify-content: stretch;
    text-align: start;
    padding: 10px 6px 2px;
    font-size: 13px;
  }
  .history-title, .ticks, .session {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }
  .history-title { font-weight: 500; flex-wrap: wrap; }
  .history-title strong { margin-inline-start: auto; }
  .history-title svg, .session span + span, .ticks, .recent { color: var(--muted); }
  .recent { margin-block: 18px 3px; font-weight: 500; font-size: 12px; }
  .ticks { font-size: 11px; margin-top: 5px; }
  .timeline {
    display: block;
    position: relative;
    height: 16px;
    overflow: hidden;
    margin-top: 12px;
    border-radius: 5px;
    background: repeating-linear-gradient(90deg, var(--line) 0 calc(100% / 48 - 1px), transparent 0 calc(100% / 48));
  }
  .timeline span { position: absolute; background: var(--focus); height: 100%; min-width: 2px; }
  .session { padding: 9px 0; }
  .session + .session { border-top: 1px solid var(--line); }
  @container (max-width: 480px) {
    .group-header:has(.group-select + .label) { flex-wrap: wrap; }
    .group-header .group-select:has(+ .label) { order: 1; flex-basis: 100%; max-width: none; margin: 0; }
    .group-header .group-select:has(+ .label)::after { display: none; }
  }
  @container (max-width: 380px) {
    .group-header:has(.group-select) { flex-wrap: wrap; row-gap: 10px; }
    .group-header .group-select { order: 1; flex-basis: 100%; max-width: none; margin: 0; }
    .group-header .group-select::after { display: none; }
  }
  @container (max-width: 320px) {
    .panel-heading { gap: 5px; }
    .panel-heading .power { padding-inline: 8px; }
    .panel-heading h3 { font-size: 14px; }
  }
  .tiles {
    display: grid;
    gap: var(--gap);
    grid-template-columns: repeat(min(var(--columns), var(--fit, 4)), minmax(0, 1fr));
  }
  /* Keep a tappable target even for a card nested inside a narrow column. */
  @container (max-width: 248px) { .tiles { --fit: 3; } }
  @container (max-width: 186px) { .tiles { --fit: 2; } }
  @container (max-width: 126px) { .tiles { --fit: 1; } }
  .tiles .tile {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    container-type: inline-size;
  }
  .tile {
    position: relative;
    min-width: 0;
    display: flex;
    border-radius: 15px;
    background: var(--soft);
    --accent: color-mix(in srgb, var(--tone) 76%, var(--ink));
    transition: background-color 180ms, box-shadow 180ms;
  }
  .tile.on {
    background: radial-gradient(ellipse at 6% 0%, color-mix(in srgb, var(--tone) 13%, transparent), transparent 82%),
      color-mix(in srgb, var(--tone) 6%, var(--soft));
  }
  .tiles .active {
    box-shadow: inset 0 0 0 1.5px var(--accent);
  }
  .tiles .active:not(.on) { --accent: var(--muted); }
  .offline .symbol, .offline .status {
    color: color-mix(in srgb, var(--warning-color, #e99425) 70%, var(--ink));
  }
  .command-error {
    display: flex;
    align-items: center;
    gap: 9px;
    margin-top: 12px;
    border-radius: 12px;
    padding: 9px 5px 9px 12px;
    background: color-mix(in srgb, var(--error-color, #e34242) 10%, transparent);
    font-size: 13px;
    overflow-wrap: anywhere;
  }
  .command-error > svg { color: color-mix(in srgb, var(--error-color, #e34242) 68%, var(--ink)); }
  .command-error strong { font-weight: 600; }
  .dismiss { margin-inline-start: auto; flex: none; width: 36px; height: 36px; }
  .summary {
    min-width: 0;
    width: 100%;
    padding: 12px 14px;
    text-align: start;
    overflow-wrap: anywhere;
    border-radius: inherit;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 9px;
  }
  .summary:active:not(:disabled) { transform: none; }
  .symbol {
    width: 30px;
    height: 30px;
    display: grid;
    place-items: center;
    color: var(--muted);
    --mdc-icon-size: 25px;
  }
  .symbol svg { width: 27px; height: 27px; stroke-width: 1.65; }
  .on .symbol {
    color: var(--accent);
    filter: drop-shadow(0 0 8px color-mix(in srgb, var(--tone) 52%, transparent));
  }
  .on .symbol svg { fill: var(--tone); }
  .caption { min-width: 0; max-width: 100%; }
  .name { font-weight: 600; font-size: 15px; }
  .tile .power {
    position: absolute;
    top: 5px;
    inset-inline-end: 6px;
  }
  .tiles .power { max-width: 100%; }
  .tiles .power.icon { top: 8px; inset-inline-end: 9px; }
  .toggle {
    padding: 0;
    background: transparent;
    width: 49px;
    min-height: 44px;
    flex: none;
  }
  .track {
    display: block;
    width: 35px;
    height: 21px;
    background: color-mix(in srgb, var(--ink) 24%, transparent);
    border-radius: 12px;
    padding: 3px;
    transition: background-color 180ms;
  }
  .track::before {
    content: "";
    display: block;
    background: white;
    width: 15px;
    height: 15px;
    box-shadow: 0 1px 3px #14233430;
    border-radius: 50%;
    transition: transform 200ms ease;
  }
  [aria-checked=true] .track { background: var(--accent, var(--focus)); }
  [aria-checked=true] .track::before { transform: translateX(var(--travel, 14px)); }
  [aria-checked=true]:dir(rtl) .track::before { transform: translateX(calc(-1 * var(--travel, 14px))); }
  .group-header .toggle, .single .external.toggle { width: 60px; }
  .relay-state { display: none; }
  @container (min-width: 410px) {
    .group-header .external.toggle { width: auto; padding: 0 4px; gap: 9px; }
    .group-header .relay-state { display: block; color: var(--muted); }
    .group-header [aria-checked=true] .relay-state { color: var(--focus); }
  }
  .group-header .track, .single .external .track {
    width: 52px;
    height: 30px;
    border-radius: 16px;
    --travel: 22px;
  }
  .group-header .track::before, .single .external .track::before { width: 24px; height: 24px; }
  .tile.single { background: none; }
  .single .summary, .compact .summary {
    flex-direction: row;
    align-items: center;
    gap: 8px;
    flex: 1;
    padding: 9px 0 9px 9px;
  }
  .single .summary { padding: 0; }
  .single .name { font-size: 16px; }
  .single .summary > svg { margin-inline-start: auto; color: var(--muted); }
  .single .power, :is(.compact, .icons) .tile .power { position: static; align-self: center; }
  :is(.compact, .icons) .tiles .power.icon { margin-inline-end: 6px; width: 34px; min-height: 34px; height: 34px; }
  .compact .tiles .summary:only-child { padding-inline-end: 9px; }
  :is(.compact, .icons) .group-header { margin-bottom: 10px; }
  .compact .symbol { width: 22px; }
  .compact .symbol svg { width: 22px; }
  .compact .name { font-size: 14px; }
  .compact .status { font-size: 12px; }
  .icons .tiles .summary {
    align-items: center;
    justify-content: center;
    text-align: center;
    min-height: 56px;
    padding: 10px 6px;
    gap: 5px;
  }
  .icons .symbol { width: 34px; height: 34px; --mdc-icon-size: 30px; }
  .icons .symbol svg { width: 32px; height: 32px; }
  .icons .tiles .name { font-size: 13px; }
  .tiles .name { display: block; text-wrap: balance; }
  .tiles .summary:only-child:has(.status:only-child) { align-items: center; justify-content: center; }
  .tiles .status:only-child { margin: 0; }
  @container (max-width: 380px) {
    .compact .tiles .status { font-size: 11px; }
    .tiles .toggle { width: 44px; }
  }
  @container (max-width: 204px) {
    .compact .tiles .summary:not(:only-child):has(.name) .symbol { display: none; }
    .compact .tiles .name { font-size: 13px; }
  }
  @container (max-width: 144px) {
    .tiles .tile .summary {
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding-inline: 5px;
      gap: 4px;
    }
    .compact .tiles .summary { padding-block: 7px; }
    .compact .tiles .summary:only-child { padding-inline-end: 5px; }
    .compact .tiles .symbol { height: 22px; }
    .compact .tiles .summary:not(:only-child):has(.name) .symbol { display: grid; }
    .tiles .tile .power {
      position: static;
      grid-area: 2 / 1;
      justify-self: center;
      margin: 0 0 4px;
    }
    .tiles .tile .power.icon { margin-inline-end: 0; }
    .tiles .tile .name {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
      margin-inline: auto;
      max-width: 10ch;
      font-size: 13px;
      line-height: 1.25;
    }
    .tiles .status { font-size: 11px; }
  }
  @container (max-width: 100px) {
    .tiles .tile .summary { padding-inline: 3px; }
    .compact .tiles .summary:only-child { padding-inline-end: 3px; }
    .tiles .tile .name { font-size: clamp(11px, 18cqi, 12px); letter-spacing: -.025em; }
  }
  @container (max-width: 90px) {
    .tiles .status span { display: none; }
  }
  @container (max-width: 74px) {
    .tiles .offline .status {
      font-size: clamp(10px, 16cqi, 11px);
      letter-spacing: -.035em;
      margin-inline: -2px;
    }
  }

  /* At most one control panel is mounted in a card. */
  #controls {
    display: grid;
    gap: 12px;
    --accent: color-mix(in srgb, var(--tone) 88%, var(--ink));
    animation: reveal 170ms ease-out;
  }
  @keyframes reveal {
    from { opacity: .35; transform: translateY(-3px); }
  }
  #controls:not(:has(> *)) { display: none; }
  .panel { margin-top: 16px; border-top: 1px solid var(--line); padding-top: 12px; }
  .panel-heading { min-height: 32px; }
  .close { width: 36px; height: 36px; margin-block: -2px; color: var(--muted); flex: none; }
  .single + .inline, .command-error + .inline { margin-top: 12px; }
  :is(.compact, .icons) #controls { gap: 8px; }
  .range {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    column-gap: 10px;
    font-size: 13px;
    font-weight: 500;
  }
  .range-title { display: inline-flex; gap: 7px; align-items: center; }
  ha-icon { --mdc-icon-size: 18px; }
  .range-title ha-icon { color: var(--muted); }
  .value { text-align: end; }
  .range:not(.wide) .value { min-width: 4.2ch; white-space: nowrap; }
  .range.color_temp:not(.wide) .value { min-width: 6.5ch; }
  .collective .range:not(.wide) .value { min-width: 8.5ch; }
  .collective .color_temp:not(.wide) .value { min-width: 12ch; }
  .wide { grid-template-columns: minmax(0, 1fr) auto; }
  .wide input { grid-column: 1 / -1; grid-row: 2; }
  .wide .value { grid-row: 1; grid-column: 2; }
  input[type=range] {
    appearance: none;
    width: 100%;
    height: 32px;
    --rail: linear-gradient(to right, var(--accent) var(--fill), var(--line) var(--fill));
  }
  .color_temp input { --rail: var(--ha-slider-background, linear-gradient(to right, #ffae46, #ffe7c0, #e1edff, #88b9ff)); }
  .saturation input { --rail: linear-gradient(to right, #e7e8ee, var(--saturated)); }
  input[type=range]:dir(rtl) { transform: scaleX(-1); direction: ltr; }
  input[type=range]::-webkit-slider-runnable-track {
    height: 8px;
    background: var(--rail);
    border-radius: 4px;
  }
  input[type=range]::-moz-range-track {
    height: 8px;
    background: var(--rail);
    border-radius: 4px;
  }
  input[type=range]::-webkit-slider-thumb {
    appearance: none;
    margin-top: -6px;
    width: 20px;
    height: 20px;
    background: white;
    border: 1px solid #18253b20;
    border-radius: 50%;
    box-shadow: 0 1px 5px #0e192c40;
  }
  input[type=range]::-moz-range-thumb {
    width: 19px;
    height: 19px;
    background: white;
    border: 1px solid #18253b20;
    border-radius: 50%;
    box-shadow: 0 1px 5px #0e192c40;
  }
  .modes {
    display: flex;
    padding: 4px;
    border-radius: 13px;
    background: var(--soft);
    gap: 3px;
  }
  .modes button {
    flex: 1;
    font-size: 13px;
    font-weight: 500;
    min-height: 34px;
    color: var(--muted);
  }
  .modes svg { width: 17px; }
  .modes [aria-pressed=true] {
    background: var(--surface);
    box-shadow: 0 1px 4px #18253b1f;
    color: var(--ink);
  }
  .swatches { display: flex; flex-wrap: wrap; justify-content: space-around; }
  .swatches button { flex: 1 1 12.5%; min-width: 32px; height: 40px; }
  .swatches span {
    display: grid;
    place-items: center;
    width: clamp(23px, 7cqi, 32px);
    aspect-ratio: 1;
    border-radius: 50%;
    background: var(--swatch);
    box-shadow: inset 0 0 0 1px #38435718;
    transition: transform 140ms;
  }
  .swatches [aria-pressed=true] span {
    outline: 2px solid var(--swatch);
    outline-offset: 2px;
  }
  .swatches svg { color: white; stroke-width: 2.5; filter: drop-shadow(0 1px 2px #122138aa); }
  .wheel {
    position: relative;
    margin: 8px auto;
    width: min(80%, 200px);
    aspect-ratio: 1;
    border-radius: 50%;
    background: radial-gradient(circle closest-side, white, transparent),
      conic-gradient(red, yellow, lime, cyan, blue, magenta, red);
    cursor: crosshair;
    touch-action: none;
  }
  .wheel span {
    position: absolute;
    transform: translate(-50%, -50%);
    width: 20px;
    height: 20px;
    border: 3px solid white;
    border-radius: 50%;
    box-shadow: 0 1px 5px #0e192c60, inset 0 0 2px #0e192c60;
    pointer-events: none;
  }
  .effects select {
    background: var(--soft);
    border-radius: 9px;
    padding: 8px;
    max-width: 65%;
  }
  @container (max-width: 325px) {
    .range:not(.wide) .range-title span, .modes svg { display: none; }
    .name { font-size: 14px; }
    .status { font-size: 12px; }
  }
  @container (max-width: 290px) {
    .swatches button { flex-basis: 25%; }
    .modes button { font-size: 12px; }
    .group-header { align-items: start; flex-wrap: wrap; }
    .all { max-width: 100%; }
  }
  @container (max-width: 250px) {
    .single .summary { flex-direction: column; align-items: flex-start; gap: 5px; }
    .single .summary > svg { position: absolute; inset-inline-end: 2px; bottom: 0; width: 16px; }
    .single .caption { width: 100%; padding-inline-end: 16px; }
    .single .summary:not(:only-child):not(:has(.symbol)) { padding-top: 40px; }
    .single.tile .power { position: absolute; top: -7px; inset-inline-end: -4px; }
    .single.tile .power.label { width: 38px; padding: 0; }
    .single .power.label span, .panel-heading .power.label span { display: none; }
    .single .name { font-size: 14px; }
    .range { column-gap: 6px; }
  }
  @media (hover: hover) {
    .preset:hover, .history:hover { background-color: color-mix(in srgb, var(--ink) 9%, var(--surface)); }
    .power:hover:not(:disabled), .group-select:hover, .fixed-white:hover, .close:hover, .dismiss:hover, .modes [aria-pressed=false]:hover,
    .tiles button.summary:hover { background-color: color-mix(in srgb, var(--ink) 6%, transparent); }
    .single button.summary:hover { color: var(--focus); }
    .swatches button:hover span { transform: scale(1.09); }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, #controls { transition: none; animation: none; }
  }
`;

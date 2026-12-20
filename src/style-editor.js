import { css } from 'lit';

export default css`
  :host {
    display: block;
    container-type: inline-size;
    font-size: 14px;
    color: var(--primary-text-color, #212327);
    --muted: var(--secondary-text-color, #636875);
    --accent: var(--primary-color, #0879ce);
    --line: color-mix(in srgb, currentColor 11%, transparent);
    --soft: color-mix(in srgb, var(--primary-text-color, #212327) 5%, transparent);
  }
  * { box-sizing: border-box; }
  button, input, select {
    color: inherit;
    font: inherit;
    cursor: pointer;
    background: transparent;
    border: 0;
    margin: 0;
    min-width: 0;
    padding: 0;
    border-radius: 8px;
  }
  input:not([type=checkbox]) { cursor: text; width: 100%; }
  input::placeholder { color: var(--muted); }
  :focus-visible, .add:focus-within { outline: 2px solid var(--accent); outline-offset: 2px; }
  h3, summary { font-size: 15px; font-weight: 600; }
  h3 { margin: 18px 0 6px; }
  section { padding-bottom: 16px; }
  .field { font-weight: 500; font-size: 13px; }
  .field input {
    border: 1px solid var(--line);
    padding: 10px 12px;
    margin-top: 6px;
    font-size: 14px;
    font-weight: 400;
  }
  .fields {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(144px, 100%), 1fr));
    gap: 10px;
    padding: 8px 0 12px;
  }
  .entry, .add, .columns, .option, summary { display: flex; align-items: center; }
  .entry { padding: 8px 0; }
  .entry + .entry { border-top: 1px solid var(--line); }
  .entry-icon { display: flex; color: var(--muted); margin-inline-end: 10px; }
  .identity { flex: 1; min-width: 0; margin-inline-end: 5px; }
  .entry input { font-weight: 500; padding: 2px 0; border-radius: 2px; }
  .entry input::placeholder { color: inherit; opacity: 1; }
  .entry input:hover { background: var(--soft); }
  .identity select {
    max-width: 100%;
    color: var(--muted);
    display: block;
    font-size: 12px;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
  }
  button { display: grid; place-items: center; width: 32px; height: 32px; color: var(--muted); }
  button:disabled { opacity: .24; cursor: default; }
  button:hover:not(:disabled) { background: var(--soft); color: inherit; }
  .add {
    position: relative;
    justify-content: center;
    font-weight: 500;
    color: var(--accent);
    background: color-mix(in srgb, var(--accent) 10%, transparent);
    border-radius: 9px;
    gap: 6px;
    padding: 9px;
    margin-top: 8px;
  }
  .add:hover { background: color-mix(in srgb, var(--accent) 16%, transparent); }
  .add select { position: absolute; inset: 0; opacity: 0; width: 100%; height: 100%; }
  details { border-top: 1px solid var(--line); }
  details[open] { padding-bottom: 10px; }
  summary { list-style: none; padding: 15px 0; cursor: pointer; justify-content: space-between; }
  summary::-webkit-details-marker { display: none; }
  details[open] summary svg { transform: rotate(180deg); }
  .option { justify-content: space-between; min-height: 36px; gap: 8px; cursor: pointer; }
  .power-option { min-height: 42px; }
  .power-option span { overflow-wrap: anywhere; min-width: 0; }
  .power-option select {
    flex: none;
    background: var(--soft);
    width: 140px;
    max-width: 48%;
    padding: 7px 9px;
    font-size: 13px;
    font-weight: 500;
  }
  .power-target { display: grid; gap: 6px; padding: 5px 0 10px; }
  .power-target select {
    width: 100%;
    background: var(--soft);
    text-overflow: ellipsis;
    padding: 10px;
  }
  .power-target small { font-size: 12px; font-weight: 400; color: var(--muted); }
  .columns, .layouts { background: var(--soft); padding: 3px; border-radius: 10px; }
  .columns button { height: 26px; font-weight: 500; }
  .layouts {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 3px;
    margin-bottom: 8px;
  }
  .layouts button {
    width: 100%;
    height: auto;
    gap: 5px;
    padding: 9px 0;
    font-size: 13px;
    font-weight: 500;
    overflow-wrap: anywhere;
  }
  .layouts button[aria-pressed=true] svg { color: var(--accent); }
  @container (max-width: 295px) {
    .layouts button { font-size: 12px; }
    .layouts { grid-template-columns: 1fr 1.2fr 1fr; }
  }
  .columns [aria-pressed=true], .layouts [aria-pressed=true] {
    background: var(--ha-card-background, var(--card-background-color, white));
    color: inherit;
    box-shadow: 0 1px 3px #14233422;
  }
  input[type=checkbox] {
    appearance: none;
    background: color-mix(in srgb, currentColor 25%, transparent);
    border-radius: 12px;
    padding: 3px;
    width: 34px;
    flex: none;
  }
  input[type=checkbox]::before {
    content: "";
    display: block;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: white;
    box-shadow: 0 1px 3px #14233422;
  }
  input[type=checkbox]:checked { background: var(--accent); }
  input[type=checkbox]:checked::before { transform: translateX(14px); }
  @media (prefers-reduced-motion: no-preference) {
    input, button, .add { transition: background-color 160ms; }
    input::before, summary svg { transition: transform 160ms; }
  }
`;

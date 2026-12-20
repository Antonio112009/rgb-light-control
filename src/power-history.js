import { html, nothing } from 'lit';
import { DAY, powerSessions } from './history.mjs';
import { icon } from './icons';
import { isRussian, label } from './labels';
import { fireEvent } from './utils/fire-event';

export function powerHistory(hass, target, events) {
  const { id, disabled, on } = target;
  const t = key => label(hass, key);
  const current = hass.states[id];
  const now = Date.now();
  const fmt = new Intl.DateTimeFormat(hass.language || 'en', {
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    timeZone: hass.locale?.time_zone === 'local' ? undefined : hass.config?.time_zone,
  });
  const time = value => fmt.format(value);
  const duration = ms => {
    const min = Math.floor(ms / 60000);
    const h = isRussian(hass) ? 'ч' : 'h';
    const m = isRussian(hass) ? 'мин' : 'min';
    if (ms && !min) return `< 1 ${m}`;
    return `${min >= 60 ? Math.floor(min / 60) + ' ' + h + ' ' : ''}${min % 60} ${m}`;
  };
  const sessions = events?.length ? powerSessions([...events, current], now) : [];
  const total = sessions.reduce((sum, { from, to }) => sum + to - from, 0);
  return html`
    <div class="supply">
      ${icon(disabled ? 'unknown' : 'power')}
      <div>
        <strong>${disabled ? t('unavailable') : t(on ? 'relayOn' : 'relayOff')}</strong>
        <span class="status">${disabled ? target.name : t(on ? 'relayOnHint' : 'relayOffHint')}</span>
      </div>
    </div>
    <button class="history" @click=${e => fireEvent(e.currentTarget, 'hass-more-info', { entityId: id })}>
      <span class="history-title">${icon('history')}${t('powerHistory')}
        <strong>${events?.length ? duration(total) : t('noHistory')}</strong>
      </span>
      ${events?.length ? html`
        <span class="timeline" aria-hidden="true">
          ${sessions.map(({ from, to }) => html`
            <span style="left: ${100 * (1 - (now - from) / DAY)}%; width: ${100 * (to - from) / DAY}%"></span>`)}
        </span>
        <span class="ticks" dir="ltr">
          ${[1, .75, .5, .25].map(f => html`<span>${time(now - f * DAY)}</span>`)}
          <span>${t('now')}</span>
        </span>
        ${sessions.length ? html`<span class="recent">${t('recent')}</span>` : nothing}
        ${sessions.slice(-3).reverse().map(({ from, to }) => html`
          <span class="session">
            <span dir="ltr">${time(from)} – ${to === now ? t('now') : time(to)}</span>
            <span>${duration(to - from)}</span>
          </span>`)}
      ` : nothing}
    </button>`;
}

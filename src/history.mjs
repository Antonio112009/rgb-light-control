export const DAY = 86400000;

// The first recorded state can predate the requested interval. Count only
// observed "on" time and leave gaps in the recorder out of the total.
export function powerSessions(events, now) {
  const start = now - DAY;
  const sessions = [];
  let since;
  for (const event of events) {
    const time = Date.parse(event.last_changed);
    if (!Number.isFinite(time) || time > now) continue;
    if (event.state === 'on') {
      since ??= time;
    } else if (since != null) {
      if (time > Math.max(start, since)) sessions.push({ from: Math.max(start, since), to: time });
      since = undefined;
    }
  }
  if (since != null && since < now) sessions.push({ from: Math.max(start, since), to: now });
  return sessions;
}

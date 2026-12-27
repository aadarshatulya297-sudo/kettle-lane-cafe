// hours.js: the cafe's opening hours, and the sign at the top of the page that says whether it is open.
// Nothing here touches the page, so check.mjs can test every function on its own.
//
// HOURS has one entry for each day, in the order JavaScript numbers them: date.getDay() is 0 on Sunday,
// 1 on Monday, and so on to 6 on Saturday. A day is null when the cafe is closed all day, or the opening
// and closing times as 24-hour text: { open: '07:30', close: '21:00' }. The closing time itself is closed.

export const HOURS = [
  { open: '08:00', close: '14:00' },   // Sunday
  { open: '07:30', close: '21:00' },   // Monday
  null,                                // Tuesday: closed
  { open: '07:30', close: '21:00' },   // Wednesday
  { open: '07:30', close: '21:00' },   // Thursday
  { open: '07:30', close: '23:00' },   // Friday
  { open: '08:00', close: '23:00' },   // Saturday
];

export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const SOON = 30;                 // "Closing soon" in the last 30 minutes

const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;

// '21:00' becomes '9:00 pm', '07:30' becomes '7:30 am', '12:00' is '12:00 pm' and '00:15' is '12:15 am'.
export function formatTime(time) {
  const [h, m] = time.split(':').map(Number);
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
}

/**
 * Convert 24-hour "HH:MM" text into minutes since midnight.
 * Throws an Error for any invalid time string.
 */
export function toMinutes(time) {
  if (typeof time !== 'string') {
    throw new Error(`Invalid time: expected string, got ${typeof time}`);
  }
  const match = TIME_PATTERN.exec(time);
  if (!match) {
    throw new Error(`Invalid 24-hour time "${time}"`);
  }
  return Number(match[1]) * 60 + Number(match[2]);
}

/**
 * Return true when the cafe is open at the given Date according to the weekly schedule.
 * Opening minute is inclusive; closing minute is exclusive.
 */
export function isOpen(hours, date) {
  const entry = hours[date.getDay()];
  if (!entry) return false;
  const current = date.getHours() * 60 + date.getMinutes();
  const open = toMinutes(entry.open);
  const close = toMinutes(entry.close);
  return current >= open && current < close;
}

/**
 * Return the human-readable status message for the cafe at the given Date.
 */
export function statusText(hours, date) {
  const todayIndex = date.getDay();
  const current = date.getHours() * 60 + date.getMinutes();

  if (isOpen(hours, date)) {
    const today = hours[todayIndex];
    const closeMinutes = toMinutes(today.close);
    const remaining = closeMinutes - current;
    const formattedClose = formatTime(today.close);
    return remaining > SOON
      ? `Open now, until ${formattedClose}`
      : `Closing soon, at ${formattedClose}`;
  }

  for (let offset = 0; offset <= 7; offset += 1) {
    const dayIndex = (todayIndex + offset) % 7;
    const entry = hours[dayIndex];
    if (!entry) continue;

    if (offset === 0 && current >= toMinutes(entry.open)) {
      continue;
    }

    const formattedOpen = formatTime(entry.open);
    if (offset === 0) {
      return `Closed now, opens at ${formattedOpen}`;
    }
    if (offset === 1) {
      return `Closed now, opens tomorrow at ${formattedOpen}`;
    }
    return `Closed now, opens ${DAY_NAMES[dayIndex]} at ${formattedOpen}`;
  }

  return 'Closed for now';
}

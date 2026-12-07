export const SEASON_LABELS = { advent: 'Mùa Vọng', christmas: 'Mùa Giáng Sinh' };
export const SEASON_EMOJI = { advent: '🕯️', christmas: '⭐' };

function utcDate(year, month, day) {
  const date = new Date(0);
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCFullYear(year, month - 1, day);
  return date;
}

export function getLiturgicalSeason(dateStr) {
  if (typeof dateStr !== 'string') return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!match) return null;
  const [, yearStr, monthStr, dayStr] = match;
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  const date = utcDate(year, month, day);
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;

  if (month === 12 && day >= 25) return 'christmas';
  if (month === 1) {
    const epiphany = utcDate(year, 1, 2);
    epiphany.setUTCDate(2 + (7 - epiphany.getUTCDay()) % 7);
    const baptismDay = epiphany.getUTCDate() + (epiphany.getUTCDate() >= 7 ? 1 : 7);
    return day <= baptismDay ? 'christmas' : null;
  }
  if (month === 11 || month === 12) {
    const advent = utcDate(year, 11, 27);
    advent.setUTCDate(27 + (7 - advent.getUTCDay()) % 7);
    if (date >= advent) return 'advent';
  }
  return null;
}

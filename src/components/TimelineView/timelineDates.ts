import { toIsoDate } from '../Calendar/Calendar';

/* The timeline's date arithmetic, apart from its drawing so the drag can
   share it. Dates are local `YYYY-MM-DD` throughout, the same as Calendar's,
   so a plain string compare is a chronological one. */

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY_MS = 86400000;

export interface TimelineScale {
  /** The first and last day drawn, `YYYY-MM-DD`. */
  start: string;
  end: string;
  /** How many days are drawn, both ends included. */
  days: number;
  /** The first of each month inside the range, by day offset from `start`. */
  months: { offset: number; label: string }[];
  /** Every Monday inside the range, with its ISO week number. */
  weeks: { offset: number; n: number }[];
  /** Every Saturday inside the range, and how many of its two days are in it. */
  weekends: { offset: number; days: number }[];
  /** The middle of today's column, as a day offset, or null when today is
   *  outside the range. */
  today: number | null;
}

export type TimelineMarkKind = 'bar' | 'end' | 'start';

export interface TimelineMark {
  /** 'bar' has both dates; 'end' is a diamond on an end with no start;
   *  'start' an outlined diamond on a start with no end. */
  kind: TimelineMarkKind;
  /** Day offset of its first column, and how many columns it covers. */
  offset: number;
  span: number;
  /** A bar that runs on past the range's edge is cut there and says so. */
  clippedStart: boolean;
  clippedEnd: boolean;
}

function parseDay(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** Whole days from `a` to `b`, both `YYYY-MM-DD`. Rounded, so a clock change
 *  between them never makes a day 23 hours long. */
export function daysBetween(a: string, b: string): number {
  return Math.round((parseDay(b).getTime() - parseDay(a).getTime()) / DAY_MS);
}

/** `YYYY-MM-DD` moved by `n` days. */
function addDays(iso: string, n: number): string {
  const d = parseDay(iso);
  d.setDate(d.getDate() + n);
  return toIsoDate(d);
}

/** The ISO-8601 week number: weeks start on Monday, and week 1 is the one
 *  with the year's first Thursday in it. */
export function isoWeek(iso: string): number {
  const [y, m, d] = iso.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d));
  t.setUTCDate(t.getUTCDate() - ((t.getUTCDay() + 6) % 7) + 3);
  const firstThursday = new Date(Date.UTC(t.getUTCFullYear(), 0, 4));
  firstThursday.setUTCDate(firstThursday.getUTCDate() - ((firstThursday.getUTCDay() + 6) % 7) + 3);
  return 1 + Math.round((t.getTime() - firstThursday.getTime()) / (7 * DAY_MS));
}

/** The range a timeline draws and the marks on its scale. With no `from`
 *  and `to`, it runs from three days before the earliest of `dates` and
 *  today to four days after the latest, and is at least `minDays` long. */
export function timelineScale({
  dates = [], today, from, to, minDays = 56,
}: { dates?: string[]; today: string; from?: string; to?: string; minDays?: number }): TimelineScale {
  let lo = today;
  let hi = today;
  for (const d of dates) {
    if (d < lo) lo = d;
    if (d > hi) hi = d;
  }
  /* One day longer than the task board's range. The board counted the days
     from its first to its last and drew that many columns, which left the
     last padded day off the end of the track. Here both ends are counted, so
     `end` is a whole column like every other day. */
  const start = from ?? addDays(lo, -3);
  let end = to ?? addDays(hi, 4);
  if (!to && daysBetween(start, end) + 1 < minDays) end = addDays(start, minDays - 1);
  const days = Math.max(1, daysBetween(start, end) + 1);

  const months: TimelineScale['months'] = [];
  const weeks: TimelineScale['weeks'] = [];
  const weekends: TimelineScale['weekends'] = [];
  for (let i = 0; i < days; i += 1) {
    const day = addDays(start, i);
    const weekday = parseDay(day).getDay();
    /* The range's own first day is not a month start unless it is the 1st:
       a label there would sit on top of the next month's a few days in. */
    if (day.endsWith('-01')) months.push({ offset: i, label: `${MONTHS[Number(day.slice(5, 7)) - 1]} ${day.slice(0, 4)}` });
    if (weekday === 1) weeks.push({ offset: i, n: isoWeek(day) });
    if (weekday === 6) weekends.push({ offset: i, days: Math.min(2, days - i) });
  }
  const t = daysBetween(start, today);
  return { start, end: addDays(start, days - 1), days, months, weeks, weekends, today: t >= 0 && t < days ? t + 0.5 : null };
}

/** Where an item's mark sits on a scale, or null when it has no date or
 *  falls wholly outside the range. Dates given the wrong way round are
 *  drawn from the earlier to the later. */
export function timelineMark(start: string, end: string, scale: Pick<TimelineScale, 'start' | 'days'>): TimelineMark | null {
  const at = (d: string) => daysBetween(scale.start, d);
  const last = scale.days - 1;
  if (start && end) {
    const a = Math.min(at(start), at(end));
    const z = Math.max(at(start), at(end));
    if (z < 0 || a > last) return null;
    const from = Math.max(0, a);
    const to = Math.min(last, z);
    return { kind: 'bar', offset: from, span: to - from + 1, clippedStart: a < 0, clippedEnd: z > last };
  }
  const one = end || start;
  if (!one) return null;
  const o = at(one);
  if (o < 0 || o > last) return null;
  return { kind: end ? 'end' : 'start', offset: o, span: 1, clippedStart: false, clippedEnd: false };
}

/** What a drag picks up: the whole mark, or one of its ends. */
export type TimelineDragKind = 'move' | 'start' | 'end';

export interface TimelineDates {
  /** `YYYY-MM-DD`, or '' for a date the item does not have. */
  start: string;
  end: string;
}

/** The dates after a drag of `days` whole days, positive later. A move
 *  shifts whatever dates there are and adds none. Dragging an end moves that
 *  end, and on a diamond, which has only one date, draws out the one it lacks
 *  from the diamond's day: the board's rule, so a due-only diamond's start
 *  handle gives it a start and makes it a bar. An end never passes the other
 *  one; it stops on the same day, a one-day bar. Dates given the wrong way
 *  round are put the right way first. */
export function moveDates(dates: TimelineDates, kind: TimelineDragKind, days: number): TimelineDates {
  let { start, end } = dates;
  if (start && end && start > end) [start, end] = [end, start];
  if (kind === 'move') {
    return { start: start && addDays(start, days), end: end && addDays(end, days) };
  }
  const base = kind === 'start' ? start || end : end || start;
  if (!base) return { start, end };
  const moved = addDays(base, days);
  if (kind === 'start') return { start: end && moved > end ? end : moved, end };
  return { start, end: start && moved < start ? start : moved };
}

/** `28 Nov 2026`, or `28 Nov` without the year. */
export function formatDay(iso: string, year = true): string {
  const day = `${Number(iso.slice(8, 10))} ${MONTHS[Number(iso.slice(5, 7)) - 1]}`;
  return year ? `${day} ${iso.slice(0, 4)}` : day;
}

/** The dates in words, as a screen reader hears them and the drag label shows them. */
export function describeDates({ start, end }: TimelineDates, year = true): string {
  if (start && end) {
    const [a, z] = start <= end ? [start, end] : [end, start];
    return `${formatDay(a, year)} to ${formatDay(z, year)}`;
  }
  if (end) return `Ends ${formatDay(end, year)}`;
  if (start) return `Starts ${formatDay(start, year)}, no end date`;
  return 'No dates';
}

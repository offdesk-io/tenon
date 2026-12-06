/* The parts of CalendarView's drag that need no React and no DOM, kept apart
   so the tests can hold them without a browser, as BoardView's boardState
   is. No imports, so Node can load this file as it is. */

/** An item the calendar keeps on the day it was dropped on. Unsettled, it is
 *  waiting on the app's answer and drawn faded. Settled, the app has said yes
 *  and the calendar keeps it there until the app's items catch up. */
export interface CalendarHold {
  /** The day it was dropped on, `YYYY-MM-DD`. */
  to: string;
  /** Its day in the app's items when it was dropped. */
  was: string;
  settled: boolean;
}

/** Whether a hold still has work to do. An unsettled one always has. A
 *  settled one stands until the item's day in the app's items is no longer
 *  the one it was dropped from, whether it moved where it was put or
 *  somewhere else. An item that has left the items, or lost its date, takes
 *  its hold with it. */
export function calendarHoldStands(hold: CalendarHold, day: string | null | undefined): boolean {
  if (!hold.settled) return true;
  return day === hold.was;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** `day` moved by whole days, through the local calendar so a change of
 *  clocks never skips or repeats one. */
export function addDays(day: string, n: number): string {
  const [y, m, d] = day.split('-').map(Number);
  const at = new Date(y, m - 1, d + n);
  return `${at.getFullYear()}-${pad(at.getMonth() + 1)}-${pad(at.getDate())}`;
}

/** Where an arrow key carries a held item from `from`, among `days`, the
 *  days of the shown months in order. Left and right go to the day before
 *  and after, across a gap between months that are not side by side. Up and
 *  down go a week, and stop at the edge of what is shown. Null for no move,
 *  or a key that is not an arrow. */
export function stepDay(days: string[], from: string, key: string): string | null {
  const at = days.indexOf(from);
  if (at < 0) return null;
  if (key === 'ArrowLeft' || key === 'ArrowRight') return days[at + (key === 'ArrowLeft' ? -1 : 1)] ?? null;
  if (key === 'ArrowUp' || key === 'ArrowDown') {
    const to = addDays(from, key === 'ArrowUp' ? -7 : 7);
    return days.includes(to) ? to : null;
  }
  return null;
}

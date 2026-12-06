import { useId, useState } from 'react';
import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils';
import { toIsoDate } from '../Calendar/Calendar';
import { ViewStatusPill } from '../ViewStatus/ViewStatus';
import type { ViewStatus } from '../ViewStatus/ViewStatus';
import './CalendarView.css';

/* Month grids with things placed on their days, for a page whose question is
   "what happens when". Came from the posts dashboard's calendar, where each
   post sat on its day with its time, its title and a status pill, and the
   months with posts in them were laid side by side when the screen was wide.

   Calendar is the date picker: one small month you choose a day from. This
   is the page, and it shares Calendar's arithmetic (weeks from Monday, dates
   as local YYYY-MM-DD) so the two never disagree about which day is which.
   Each month is a table, weeks as rows and weekdays as column heads, because
   that is what a screen reader can walk by row and column. */

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];

export type CalendarViewLayout = 'grid' | 'stack';

export interface CalendarViewItemContext {
  /** The day it sits on, as `YYYY-MM-DD`. */
  date: string;
  /** `HH:MM`, or empty for an item with no time. */
  time: string;
}

export interface CalendarViewProps<T> extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  items: T[];
  getKey: (item: T) => string;
  /** `YYYY-MM-DD`, or a date and time as `YYYY-MM-DDTHH:MM`. An item with
   *  no date, or one that does not parse, is left off. */
  getDate: (item: T) => string | null | undefined;
  /** `HH:MM`, when the time is held apart from the date. */
  getTime?: (item: T) => string | null | undefined;
  /** Draws an item. Without it: time, title, and a status pill. */
  renderItem?: (item: T, ctx: CalendarViewItemContext) => ReactNode;
  getTitle?: (item: T) => ReactNode;
  getStatus?: (item: T) => ViewStatus | null | undefined;
  /** Makes the default entry a button. */
  onOpen?: (item: T) => void;
  /** The months to draw, as `YYYY-MM`. Unset: every month from the first
   *  item's to the last item's, or this month when there are none. */
  months?: string[];
  /** Today as `YYYY-MM-DD`. Defaults to the clock; pass it to keep a test steady. */
  today?: string;
  /** 'grid' sets months side by side where they fit; 'stack' one under another. */
  layout?: CalendarViewLayout;
  /** The days of the weeks either side of the month: 'muted' draws their
   *  numbers on a quieter fill, 'blank' leaves the cells empty. Items on
   *  them are drawn in their own month and never twice. */
  outsideDays?: 'muted' | 'blank';
  /** The month titles' element. */
  monthTitleAs?: ElementType;
  /** The most items a day draws. A day with more draws that many, in its
   *  usual order, and a button that opens its whole list in place and
   *  folds it again. Unset: every item. */
  maxPerDay?: number;
  /** The button's words on a folded day: 'See all (n)' unless set. */
  seeAllLabel?: (count: number) => ReactNode;
  /** The button's words on an opened day: 'Show fewer' unless set. */
  showFewerLabel?: ReactNode;
}

type Dated<T> = { item: T; date: string; time: string; order: number };

/** `YYYY-MM-DD` and `HH:MM` out of what an app stores, or null. */
export function splitDateTime(value: string | null | undefined): { date: string; time: string } | null {
  const m = /^(\d{4}-\d{2}-\d{2})(?:[T ](\d{2}:\d{2}))?/.exec(value ?? '');
  return m ? { date: m[1], time: m[2] ?? '' } : null;
}

/** The weeks of a month, Monday first, each day as `YYYY-MM-DD`, with the
 *  days of the months either side filling the first and last week. */
export function monthWeeks(year: number, month: number): string[][] {
  const lead = (new Date(year, month, 1).getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  const cells = Math.ceil((lead + days) / 7) * 7;
  const weeks: string[][] = [];
  for (let i = 0; i < cells; i += 1) {
    if (i % 7 === 0) weeks.push([]);
    weeks[weeks.length - 1].push(toIsoDate(new Date(year, month, 1 - lead + i)));
  }
  return weeks;
}

function monthRange(first: string, last: string): string[] {
  const out: string[] = [];
  let [y, m] = first.split('-').map(Number);
  const [ly, lm] = last.split('-').map(Number);
  while (y < ly || (y === ly && m <= lm)) {
    out.push(`${y}-${String(m).padStart(2, '0')}`);
    m += 1;
    if (m > 12) { m = 1; y += 1; }
  }
  return out;
}

export function CalendarView<T>({
  items, getKey, getDate, getTime, renderItem, getTitle, getStatus, onOpen, months, today,
  layout = 'grid', outsideDays = 'muted', monthTitleAs: Title = 'h2', maxPerDay,
  seeAllLabel = (count) => `See all (${count})`, showFewerLabel = 'Show fewer', className, ...rest
}: CalendarViewProps<T>) {
  const base = useId();
  const now = today ?? toIsoDate(new Date());
  /* A busy day would stretch its whole week, so past the limit it folds. The
     days opened are held here by date, so one stays open while the items
     change around it. A limit under 1 is no limit. */
  const limit = maxPerDay != null && maxPerDay >= 1 ? Math.floor(maxPerDay) : Infinity;
  const [openDays, setOpenDays] = useState<ReadonlySet<string>>(() => new Set());
  const toggleDay = (day: string) => setOpenDays((prev) => {
    const next = new Set(prev);
    if (!next.delete(day)) next.add(day);
    return next;
  });

  const byDay = new Map<string, Dated<T>[]>();
  items.forEach((item, order) => {
    const at = splitDateTime(getDate(item));
    if (!at) return;
    const time = getTime?.(item) || at.time;
    const list = byDay.get(at.date) ?? [];
    list.push({ item, date: at.date, time, order });
    byDay.set(at.date, list);
  });
  /* Untimed first, as the day's standing items, then by the clock. Equal
     times keep the order the app gave. */
  byDay.forEach((list) => list.sort((a, b) =>
    (a.time === b.time ? 0 : !a.time ? -1 : !b.time ? 1 : a.time < b.time ? -1 : 1) || a.order - b.order));

  const dates = [...byDay.keys()].sort();
  const shown = months ?? (dates.length
    ? monthRange(dates[0].slice(0, 7), dates[dates.length - 1].slice(0, 7))
    : [now.slice(0, 7)]);

  const entry = (d: Dated<T>) => {
    if (renderItem) return renderItem(d.item, { date: d.date, time: d.time });
    const inner = (
      <>
        {d.time && <time className="tenon-calendar-view__time" dateTime={`${d.date}T${d.time}`}>{d.time}</time>}
        <span className="tenon-calendar-view__entry-title">{getTitle ? getTitle(d.item) : getKey(d.item)}</span>
        {getStatus && <ViewStatusPill status={getStatus(d.item)} />}
      </>
    );
    return onOpen
      ? <button type="button" className="tenon-calendar-view__entry tenon-calendar-view__entry--button" onClick={() => onOpen(d.item)}>{inner}</button>
      : <div className="tenon-calendar-view__entry">{inner}</div>;
  };

  return (
    <div className={cx('tenon-calendar-view', `tenon-calendar-view--${layout}`, className)} {...rest}>
      {shown.map((ym) => {
        const [y, m] = ym.split('-').map(Number);
        const titleId = `${base}-${ym}`;
        return (
          <section key={ym} className="tenon-calendar-view__month" aria-labelledby={titleId} data-month={ym}>
            <Title id={titleId} className="tenon-calendar-view__title">{MONTHS[m - 1]} {y}</Title>
            <table className="tenon-calendar-view__table" aria-labelledby={titleId}>
              <thead>
                <tr>
                  {WEEKDAYS.map((w) => <th key={w} scope="col" abbr={w}>{w.slice(0, 3)}</th>)}
                </tr>
              </thead>
              <tbody>
                {monthWeeks(y, m - 1).map((week) => (
                  <tr key={week[0]}>
                    {week.map((day) => {
                      const outside = day.slice(0, 7) !== ym;
                      const list = outside ? [] : byDay.get(day) ?? [];
                      const folds = list.length > limit;
                      const open = folds && openDays.has(day);
                      const listId = `${base}-${day}`;
                      return (
                        <td
                          key={day}
                          data-day={day}
                          aria-current={day === now && !outside ? 'date' : undefined}
                          className={cx(
                            'tenon-calendar-view__day',
                            outside && 'tenon-calendar-view__day--outside',
                            day === now && !outside && 'tenon-calendar-view__day--today',
                          )}
                        >
                          {outside && outsideDays === 'blank' ? null : (
                            <time className="tenon-calendar-view__date" dateTime={day}>{Number(day.slice(8))}</time>
                          )}
                          {list.length > 0 && (
                            <ul id={folds ? listId : undefined} className="tenon-calendar-view__items">
                              {(folds && !open ? list.slice(0, limit) : list).map((d) => <li key={getKey(d.item)}>{entry(d)}</li>)}
                            </ul>
                          )}
                          {/* One button for both states, so focus stays on it
                              when the list opens above it. */}
                          {folds && (
                            <button
                              type="button"
                              className="tenon-calendar-view__more"
                              aria-expanded={open}
                              aria-controls={listId}
                              onClick={() => toggleDay(day)}
                            >
                              {open ? showFewerLabel : seeAllLabel(list.length)}
                            </button>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        );
      })}
    </div>
  );
}

import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { DragEvent, ElementType, FocusEvent, HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { cx } from '../../utils';
import { toIsoDate } from '../Calendar/Calendar';
import { trackNode } from '../BoardView/boardState';
import { afterPicture, claim, startDrag } from '../Reorder/reorderCore';
import { ViewStatusPill, plainText } from '../ViewStatus/ViewStatus';
import type { ViewStatus } from '../ViewStatus/ViewStatus';
import { calendarHoldStands, stepDay } from './calendarDrag';
import type { CalendarHold } from './calendarDrag';
import './CalendarView.css';

/* Month grids with things placed on their days, for a page whose question is
   "what happens when". Came from the posts dashboard's calendar, where each
   post sat on its day with its time, its title and a status pill, and the
   months with posts in them were laid side by side when the screen was wide.

   Calendar is the date picker: one small month you choose a day from. This
   is the page, and it shares Calendar's arithmetic (weeks from Monday, dates
   as local YYYY-MM-DD) so the two never disagree about which day is which.
   Each month is a table, weeks as rows and weekdays as column heads, because
   that is what a screen reader can walk by row and column.

   With `onMoveItem` an item can be dragged to another day, the way a card is
   dragged between BoardView's columns and on the same reorderCore: the fade
   waits a tick for the browser's picture, the picture is the whole item, the
   day cell claims the drop, and the drop is the real end of the drag, since
   an item redrawn on another day may never get its dragend. The calendar
   never moves an item itself. It draws the app's items, plus the ones it is
   holding: one waiting on the app's answer, faded and not draggable, or one
   the app has said yes to and not yet moved in its items. A hold lets go
   once the items show the item off the day it left.

   The wrapper each item sits in is what is dragged and what takes focus, so
   an entry the app draws needs no drag or key handling of its own, and a
   click on a button or checkbox inside it still reaches that control. Space
   picks a focused item up, the arrows carry it a day or a week, Space or
   Enter puts it down through the same `onMoveItem`, and Escape puts it back,
   each step said in a live region. Only the days of the months shown take a
   drop; the days either side belong to another month's grid. */

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];

export type CalendarViewLayout = 'grid' | 'stack';

export interface CalendarViewItemContext {
  /** The day it sits on, as `YYYY-MM-DD`. */
  date: string;
  /** `HH:MM`, or empty for an item with no time. */
  time: string;
  /** Being dragged, so drawn faded. Always false without `onMoveItem`. */
  dragging: boolean;
  /** Dropped and waiting on the app's answer. */
  pending: boolean;
  /** Picked up from the keyboard. */
  held: boolean;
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
  /** Makes every item draggable to another day of the months shown, by
   *  pointer or keyboard, and answers the drop with the item and its new day
   *  as `YYYY-MM-DD`; the time is the app's to keep. Returning nothing keeps
   *  the move. A promise holds the item on the new day, faded, until it
   *  settles, and a rejected one, or a throw, puts it back. Unset: nothing
   *  can be dragged and the markup is as it was. */
  onMoveItem?: (item: T, newDate: string) => void | Promise<void>;
}

type Dated<T> = { item: T; date: string; time: string; order: number };
type Held = { key: string; from: string; to: string };

const FOCUSABLE =
  'a[href], button, input, select, textarea, summary, iframe, [contenteditable=""], [contenteditable="true"], [tabindex]';
/** A root that stands for the whole item and that Enter can stand in for. */
const ACTIONABLE = 'a[href], button, [role="button"], [role="link"]';

const isPromise = (v: unknown): v is Promise<void> =>
  !!v && typeof (v as Promise<unknown>).then === 'function';

/** 'Tuesday 3 November 2026', for the live region. */
function dayName(day: string): string {
  const [y, m, d] = day.split('-').map(Number);
  return `${WEEKDAYS[(new Date(y, m - 1, d).getDay() + 6) % 7]} ${d} ${MONTHS[m - 1]} ${y}`;
}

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
  seeAllLabel = (count) => `See all (${count})`, showFewerLabel = 'Show fewer', onMoveItem, className, ...rest
}: CalendarViewProps<T>) {
  const base = useId();
  const hintId = `${base}-hint`;
  const movable = !!onMoveItem;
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

  const [dragging, setDragging] = useState<string | null>(null);
  const [over, setOverState] = useState<string | null>(null);
  const [holdState, setHolds] = useState<Map<string, CalendarHold>>(() => new Map());
  const [held, setHeld] = useState<Held | null>(null);
  const [said, setSaid] = useState('');
  /* Refs beside the state: the handlers need the drag at once, and the state
     behind `dragging` is held back a tick on purpose. */
  const drag = useRef<{ key: string; from: string } | null>(null);
  const overRef = useRef<string | null>(null);
  const nodes = useRef(new Map<string, HTMLElement>());
  /* An item moved to another day is a new element there, so focus is put
     back on it by key after the render that moved it. */
  const refocus = useRef<{ key: string; inner?: number } | null>(null);

  const dated = items.map((item, order) => ({ item, order, at: splitDateTime(getDate(item)) }));
  /* Each item's day in the app's items, which a settled hold waits to see
     change, and the holds that still stand against it. The rest are dropped
     here, as the render reads them, and cleared from state below. */
  const realDay = new Map<string, string>();
  dated.forEach(({ item, at }) => { if (at) realDay.set(getKey(item), at.date); });
  const holds = new Map<string, CalendarHold>();
  const stale: string[] = [];
  holdState.forEach((h, key) => {
    if (calendarHoldStands(h, realDay.get(key))) holds.set(key, h);
    else stale.push(key);
  });
  const waiting = (key: string) => holds.get(key)?.settled === false;

  const byDay = new Map<string, Dated<T>[]>();
  const byKey = new Map<string, T>();
  dated.forEach(({ item, order, at }) => {
    if (!at) return;
    const key = getKey(item);
    byKey.set(key, item);
    const date = held?.key === key ? held.to : holds.get(key)?.to ?? at.date;
    const time = getTime?.(item) || at.time;
    const list = byDay.get(date) ?? [];
    list.push({ item, date, time, order });
    byDay.set(date, list);
  });
  /* Untimed first, as the day's standing items, then by the clock. Equal
     times keep the order the app gave. */
  byDay.forEach((list) => list.sort((a, b) =>
    (a.time === b.time ? 0 : !a.time ? -1 : !b.time ? 1 : a.time < b.time ? -1 : 1) || a.order - b.order));

  /* The range is read from the app's own dates, so a held item carried to
     the edge never adds or takes away a month under it. */
  const dates = [...new Set(realDay.values())].sort();
  const shown = months ?? (dates.length
    ? monthRange(dates[0].slice(0, 7), dates[dates.length - 1].slice(0, 7))
    : [now.slice(0, 7)]);
  /** The days that take a drop: those of the months shown, in order. */
  const targets = movable ? shown.flatMap((ym) => {
    const [y, m] = ym.split('-').map(Number);
    return monthWeeks(y, m - 1).flat().filter((day) => day.slice(0, 7) === ym);
  }) : [];

  const nameOf = (key: string) => {
    const item = byKey.get(key);
    return item && getTitle ? plainText(getTitle(item), key) : key;
  };

  /* Checked again rather than deleted by key, so a hold made for the same
     item since this render is not swept out with the old one. */
  const staleKey = stale.join('\u0000');
  useEffect(() => {
    if (!staleKey) return;
    setHolds((prev) => {
      const next = [...prev].filter(([k, h]) => {
        const item = items.find((i) => getKey(i) === k);
        return calendarHoldStands(h, item === undefined ? undefined : splitDateTime(getDate(item))?.date);
      });
      return next.length === prev.size ? prev : new Map(next);
    });
  }, [staleKey]); // eslint-disable-line react-hooks/exhaustive-deps

  /* An entry whose root is focusable, the default entry with onOpen or one
     the app draws as a link, would be a second stop on the same item, so the
     root leaves the tab order; the controls inside it keep theirs. Run when
     the items drawn change, not on every render. */
  const drawnSig = movable ? [...byDay].map(([day, list]) => `${day}:${list.map((d) => getKey(d.item)).join(',')}`).join('|') : '';
  useEffect(() => {
    if (!movable) return;
    nodes.current.forEach((el) => {
      const root = el.firstElementChild;
      if (root instanceof HTMLElement && root.matches(FOCUSABLE) && root.getAttribute('tabindex') !== '-1') {
        root.setAttribute('tabindex', '-1');
      }
    });
  }, [drawnSig, movable]);

  /* Focus goes back to an item a key just moved, which is a new element once
     it is on another day. */
  useLayoutEffect(() => {
    const r = refocus.current;
    if (!r) return;
    const el0 = nodes.current.get(r.key);
    if (!el0 || !el0.isConnected) return;
    const el = r.inner == null ? el0 : el0.querySelectorAll<HTMLElement>(FOCUSABLE)[r.inner] ?? el0;
    if (document.activeElement !== el) el.focus();
    refocus.current = null;
  });

  const setOver = (day: string | null) => {
    if (overRef.current === day) return;
    overRef.current = day;
    setOverState(day);
  };

  const end = () => {
    drag.current = null;
    overRef.current = null;
    setDragging(null);
    setOverState(null);
  };

  const commit = (key: string, from: string, to: string, via: 'drag' | 'keyboard') => {
    const item = byKey.get(key);
    if (!item || !onMoveItem) return;
    if (via === 'keyboard') refocus.current = { key };
    if (to === from) {
      if (via === 'keyboard') setSaid(`${nameOf(key)} stayed on ${dayName(from)}.`);
      return;
    }
    let answer: void | Promise<void>;
    try {
      answer = onMoveItem(item, to);
    } catch {
      setSaid(`${nameOf(key)} stayed on ${dayName(from)}.`);
      return;
    }
    const hold: CalendarHold = { to, was: realDay.get(key) ?? from, settled: !isPromise(answer) };
    setHolds((prev) => new Map(prev).set(key, hold));
    /* A drop onto a day that will fold opens it, so the item is seen landing
       rather than vanishing behind See all. */
    const landing = (byDay.get(to) ?? []).filter((d) => getKey(d.item) !== key).length + 1;
    if (landing > limit) setOpenDays((prev) => (prev.has(to) ? prev : new Set(prev).add(to)));
    if (!isPromise(answer)) {
      setSaid(`${nameOf(key)} moved to ${dayName(to)}.`);
      return;
    }
    setSaid(`${nameOf(key)} dropped on ${dayName(to)}, waiting.`);
    const done = (ok: boolean) => {
      setHolds((prev) => {
        if (prev.get(key) !== hold) return prev; // moved again since
        const next = new Map(prev);
        if (ok) next.set(key, { ...hold, settled: true });
        else next.delete(key);
        return next;
      });
      if (via === 'keyboard') refocus.current = { key };
      setSaid(ok ? `${nameOf(key)} moved to ${dayName(to)}.` : `${nameOf(key)} went back to ${dayName(from)}.`);
    };
    answer.then(() => done(true), () => done(false));
  };

  /* ---- pointer drag ---- */

  const itemDrag = (key: string, day: string) => ({
    draggable: true as const,
    onDragStart: (ev: DragEvent<HTMLElement>) => {
      ev.stopPropagation();
      startDrag(ev, key, ev.currentTarget);
      drag.current = { key, from: day };
      afterPicture(() => { if (drag.current?.key === key) setDragging(key); });
    },
    onDragEnd: end,
  });

  /* A day of the months shown. Its own day claims the drag too, so nothing
     above acts on it, but says no and does nothing with the drop. */
  const dayDrop = (day: string) => ({
    onDragOver: (ev: DragEvent<HTMLElement>) => {
      const d = drag.current;
      if (!d) return;
      claim(ev);
      if (day === d.from) {
        if (ev.dataTransfer) ev.dataTransfer.dropEffect = 'none';
        setOver(null);
        return;
      }
      setOver(day);
    },
    onDragLeave: (ev: DragEvent<HTMLElement>) => {
      // Moving onto an item inside the day is not leaving it.
      if (ev.relatedTarget instanceof Node && ev.currentTarget.contains(ev.relatedTarget)) return;
      if (overRef.current === day) setOver(null);
    },
    onDrop: (ev: DragEvent<HTMLElement>) => {
      const d = drag.current;
      if (!d) return;
      claim(ev);
      end();
      if (day !== d.from) commit(d.key, d.from, day, 'drag');
    },
  });

  /* ---- keyboard ---- */

  const onKey = (ev: KeyboardEvent<HTMLElement>, key: string, day: string) => {
    if (ev.target !== ev.currentTarget) return; // a key meant for a control inside the item
    const item = byKey.get(key);
    if (!item) return;
    if (!held || held.key !== key) {
      if (ev.key === 'Enter') {
        const root = ev.currentTarget.firstElementChild;
        if (onOpen) { ev.preventDefault(); onOpen(item); }
        else if (root instanceof HTMLElement && root.matches(ACTIONABLE)) { ev.preventDefault(); root.click(); }
        return;
      }
      if (ev.key !== ' ' || waiting(key)) return;
      ev.preventDefault();
      setHeld({ key, from: day, to: day });
      setSaid(`Picked up ${nameOf(key)}, on ${dayName(day)}. Arrow keys move it a day or a week, Space puts it down, Escape puts it back.`);
      return;
    }
    switch (ev.key) {
      case 'ArrowLeft':
      case 'ArrowRight':
      case 'ArrowUp':
      case 'ArrowDown': {
        ev.preventDefault();
        const to = stepDay(targets, held.to, ev.key);
        if (!to) return;
        refocus.current = { key };
        setHeld({ ...held, to });
        setSaid(to === held.from ? `${dayName(to)}, where it was.` : dayName(to));
        return;
      }
      case ' ':
      case 'Enter': {
        ev.preventDefault();
        const h = held;
        setHeld(null);
        commit(key, h.from, h.to, 'keyboard');
        return;
      }
      case 'Escape':
        ev.preventDefault();
        ev.stopPropagation();
        refocus.current = { key };
        setHeld(null);
        setSaid(`${nameOf(key)} put back on ${dayName(held.from)}.`);
        return;
      default:
    }
  };

  /* Tabbing away from a held item puts it back, into one of its own controls
     included, since the keys only move it from the wrapper. A blur with
     nowhere to go is the item itself being redrawn on another day, and is
     ignored, and so is a blur from a control inside it. */
  const onBlur = (ev: FocusEvent<HTMLElement>, key: string) => {
    if (ev.target !== ev.currentTarget) return;
    if (!held || held.key !== key || !ev.relatedTarget) return;
    const to = ev.relatedTarget as HTMLElement;
    if (ev.currentTarget.contains(to)) {
      refocus.current = { key, inner: [...ev.currentTarget.querySelectorAll(FOCUSABLE)].indexOf(to) };
    }
    setHeld(null);
    setSaid(`${nameOf(key)} put back on ${dayName(held.from)}.`);
  };

  const entry = (d: Dated<T>) => {
    const key = getKey(d.item);
    if (renderItem) {
      return renderItem(d.item, {
        date: d.date, time: d.time, dragging: key === dragging, pending: waiting(key), held: held?.key === key,
      });
    }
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
                      /* A folded day still draws an item it is holding, so
                         one carried or dropped there is seen, and focus has
                         somewhere to go. */
                      const drawn = folds && !open
                        ? list.filter((d, i) => i < limit || held?.key === getKey(d.item) || waiting(getKey(d.item)))
                        : list;
                      const target = movable && !outside && (over === day || (held?.to === day && held.from !== day));
                      return (
                        <td
                          key={day}
                          data-day={day}
                          aria-current={day === now && !outside ? 'date' : undefined}
                          className={cx(
                            'tenon-calendar-view__day',
                            outside && 'tenon-calendar-view__day--outside',
                            day === now && !outside && 'tenon-calendar-view__day--today',
                            target && 'tenon-calendar-view__day--drop',
                          )}
                          {...(movable && !outside ? dayDrop(day) : {})}
                        >
                          {outside && outsideDays === 'blank' ? null : (
                            <time className="tenon-calendar-view__date" dateTime={day}>{Number(day.slice(8))}</time>
                          )}
                          {list.length > 0 && (
                            <ul id={folds ? listId : undefined} className="tenon-calendar-view__items">
                              {drawn.map((d) => {
                                const key = getKey(d.item);
                                if (!movable) return <li key={key}>{entry(d)}</li>;
                                const pending = waiting(key);
                                return (
                                  <li
                                    key={key}
                                    ref={trackNode(nodes.current, key)}
                                    className={cx(
                                      'tenon-calendar-view__item',
                                      !pending && 'tenon-calendar-view__item--draggable',
                                      pending && 'tenon-calendar-view__item--pending',
                                      held?.key === key && 'tenon-calendar-view__item--held',
                                    )}
                                    data-calendar-item={key}
                                    data-tenon-dragging={key === dragging ? '' : undefined}
                                    tabIndex={0}
                                    aria-describedby={hintId}
                                    aria-busy={pending || undefined}
                                    onKeyDown={(ev) => onKey(ev, key, d.date)}
                                    onBlur={(ev) => onBlur(ev, key)}
                                    {...(pending ? {} : itemDrag(key, d.date))}
                                  >
                                    {entry(d)}
                                  </li>
                                );
                              })}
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
      {movable && (
        <>
          <span id={hintId} className="tenon-calendar-view__hint" hidden>
            Space picks the item up. Arrow keys move it a day or a week, Space puts it down, Escape puts it back.
          </span>
          <div className="tenon-calendar-view__live" role="status" aria-live="polite">{said}</div>
        </>
      )}
    </div>
  );
}

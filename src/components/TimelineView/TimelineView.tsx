import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils';
import { toIsoDate } from '../Calendar/Calendar';
import { splitDateTime } from '../CalendarView/CalendarView';
import { groupItems } from '../ListView/ListView';
import { plainText } from '../ViewStatus/ViewStatus';
import './TimelineView.css';

/* Things across dates, one lane per group, for a page whose question is
   "what runs when, and against what". Came from the task board's Timeline:
   the scale with its months, week numbers, weekend stripes and today's
   line, a lane per bucket that folds away, and a bar from a start to an end.

   The board's version also wrote: dragging a bar moved its dates, a grip
   reordered a lane, a handle resized the title column. None of that is here.
   This draws what it is given and changes nothing, so a page that only reads
   dates can use it today; the drag comes later as its own props.

   A thing with both dates is a bar. One with an end and no start is a
   diamond on the end, the board's milestone, rather than a bar backed by a
   start nobody set. One with a start and no end is the same diamond on the
   start, outlined, so a start does not read as a deadline. One with neither
   keeps its row with an empty track, so it is still on the page.

   It uses no hooks. A lane folds as a native <details>, so the browser holds
   it open or shut and nothing here keeps state; an app that wants to keep
   which lanes are shut passes `collapsed` and listens to `onLaneToggle`. */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY_MS = 86400000;

export interface TimelineLaneConfig {
  key: string;
  label: ReactNode;
  /** Colours the lane's dot and its bars with chart.N, 1 to 10. Unset: the
   *  lane's place in the order, round the ten. */
  chart?: number;
}

export interface TimelineLabelContext {
  /** The lane the row is in, or '' for a timeline with no lanes. */
  lane: string;
  /** `YYYY-MM-DD`, or '' when the item has none. */
  start: string;
  end: string;
}

export interface TimelineViewProps<T> extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  items: T[];
  getKey: (item: T) => string;
  /** `YYYY-MM-DD`, or a date and time, which is read as its day. */
  getStart?: (item: T) => string | null | undefined;
  getEnd?: (item: T) => string | null | undefined;
  /** The lane an item belongs to. Unset draws one set of rows with no lane heads. */
  groupBy?: (item: T) => string;
  /** The lanes in the order they are drawn. A lane the items name and this
   *  does not is drawn after them, labelled by its key. */
  lanes?: TimelineLaneConfig[];
  /** Orders the lanes `lanes` does not name, by key. */
  sortLanes?: (a: string, b: string) => number;
  /** Orders the rows inside each lane. Unset keeps the order of `items`. */
  sort?: (a: T, b: T) => number;
  getTitle?: (item: T) => ReactNode;
  /** Draws a row's label. Without it: the title, a button when there is `onOpen`. */
  renderLabel?: (item: T, ctx: TimelineLabelContext) => ReactNode;
  /** Makes the default label a button. */
  onOpen?: (item: T) => void;
  /** Colours one item's mark with chart.N, over its lane's colour. */
  getChart?: (item: T) => number | null | undefined;
  /** Lane keys drawn shut. Read on each render; between renders the
   *  browser keeps whatever the reader opened or shut. */
  collapsed?: string[];
  /** Told when the reader opens or shuts a lane. */
  onLaneToggle?: (key: string, open: boolean) => void;
  /** The first and last day drawn, as `YYYY-MM-DD`. Unset: the items' dates
   *  and today, with a few days either side. */
  from?: string;
  to?: string;
  /** Today as `YYYY-MM-DD`. Defaults to the clock; pass it to keep a test steady. */
  today?: string;
  /** Pixels per day. */
  dayWidth?: number;
  /** The fewest days drawn when `from` and `to` are unset, so three things
   *  next week are not a two-inch strip. */
  minDays?: number;
  /** Draws the lanes named in `lanes` that have nothing in them. */
  showEmptyLanes?: boolean;
  /** What it says when there is nothing in it at all. */
  empty?: ReactNode;
  /** The lane titles' element. */
  laneTitleAs?: ElementType;
  /** Names the scrolling region for a screen reader. */
  label?: string;
}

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
export function addDays(iso: string, n: number): string {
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

const dayOf = (v: string | null | undefined) => splitDateTime(v)?.date ?? '';
const longDate = (iso: string) => `${Number(iso.slice(8))} ${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
const chartClass = (n: number) => `tenon-timeline__chart-${((Math.round(n) - 1) % 10 + 10) % 10 + 1}`;

function describe(mark: TimelineMark | null, start: string, end: string): string {
  if (!start && !end) return 'No dates';
  if (!mark) return 'Outside the dates shown';
  if (mark.kind === 'bar') {
    const [a, z] = start <= end ? [start, end] : [end, start];
    return `${longDate(a)} to ${longDate(z)}`;
  }
  return mark.kind === 'end' ? `Ends ${longDate(end)}` : `Starts ${longDate(start)}, no end date`;
}

export function TimelineView<T>({
  items, getKey, getStart, getEnd, groupBy, lanes, sortLanes, sort, getTitle, renderLabel, onOpen, getChart,
  collapsed, onLaneToggle, from, to, today, dayWidth = 28, minDays = 56, showEmptyLanes = false, empty,
  laneTitleAs: Title = 'h2', label = 'Timeline', className, ...rest
}: TimelineViewProps<T>) {
  const now = today ?? toIsoDate(new Date());
  const drawn = groupItems(items, groupBy, lanes, { sort, sortGroups: sortLanes, showEmpty: showEmptyLanes });
  const total = drawn.reduce((n, g) => n + g.rows.length, 0);

  if (total === 0 && !(groupBy && showEmptyLanes && drawn.length)) {
    return (
      <div className={cx('tenon-timeline', className)} {...rest}>
        <p className="tenon-timeline__empty">{empty ?? 'Nothing here'}</p>
      </div>
    );
  }

  const dated = new Map<T, { start: string; end: string }>();
  for (const item of items) dated.set(item, { start: dayOf(getStart?.(item)), end: dayOf(getEnd?.(item)) });
  const scale = timelineScale({
    dates: [...dated.values()].flatMap((d) => [d.start, d.end]).filter(Boolean),
    today: now, from, to, minDays,
  });
  const px = (days: number) => `${days * dayWidth}px`;
  const trackWidth = px(scale.days);
  const shut = new Set(collapsed ?? []);
  const config = new Map((lanes ?? []).map((l) => [l.key, l]));

  const row = (item: T, lane: string, chart: number) => {
    const { start, end } = dated.get(item)!;
    const mark = timelineMark(start, end, scale);
    const title = getTitle ? getTitle(item) : getKey(item);
    const said = describe(mark, start, end);
    const own = getChart?.(item);
    return (
      <li key={getKey(item)} className="tenon-timeline__row" data-item={getKey(item)}>
        <div className="tenon-timeline__label">
          {renderLabel ? renderLabel(item, { lane, start, end }) : onOpen
            ? <button type="button" className="tenon-timeline__title tenon-timeline__title--button" onClick={() => onOpen(item)}>{title}</button>
            : <span className="tenon-timeline__title">{title}</span>}
        </div>
        <div className="tenon-timeline__track" style={{ width: trackWidth }}>
          {mark && (
            <span
              className={cx(
                'tenon-timeline__mark',
                `tenon-timeline__mark--${mark.kind}`,
                mark.clippedStart && 'tenon-timeline__mark--clipped-start',
                mark.clippedEnd && 'tenon-timeline__mark--clipped-end',
                chartClass(own ?? chart),
              )}
              style={{ left: px(mark.offset), width: px(mark.span) }}
              data-start={start || undefined}
              data-end={end || undefined}
              title={`${plainText(title, getKey(item))}: ${said}`}
            />
          )}
          <span className="tenon-timeline__dates">{said}</span>
        </div>
      </li>
    );
  };

  return (
    <div className={cx('tenon-timeline', !groupBy && 'tenon-timeline--flat', className)} {...rest}>
      <div className="tenon-timeline__scroll" role="region" aria-label={label} tabIndex={0}>
        <div className="tenon-timeline__body">
          <div className="tenon-timeline__row tenon-timeline__row--head" aria-hidden="true">
            <div className="tenon-timeline__label" />
            <div className="tenon-timeline__track" style={{ width: trackWidth }}>
              {scale.months.map((m) => (
                <span key={`m${m.offset}`} className="tenon-timeline__month" style={{ left: px(m.offset) }}>{m.label}</span>
              ))}
              {scale.weeks.map((w) => (
                <span key={`w${w.offset}`} className="tenon-timeline__week" style={{ left: px(w.offset) }}>W{w.n}</span>
              ))}
              {scale.today != null && (
                <span className="tenon-timeline__today-label" style={{ left: px(scale.today) }}>Today</span>
              )}
            </div>
          </div>

          {/* Siblings of the rows rather than inside any one, so each runs
              down every lane at once. */}
          <div className="tenon-timeline__grid" style={{ width: trackWidth }} aria-hidden="true">
            {scale.weekends.map((w) => (
              <span key={`e${w.offset}`} className="tenon-timeline__weekend" style={{ left: px(w.offset), width: px(w.days) }} />
            ))}
            {scale.weeks.map((w) => (
              <span key={`l${w.offset}`} className="tenon-timeline__weekline" style={{ left: px(w.offset) }} />
            ))}
            {scale.today != null && (
              <span className="tenon-timeline__today" style={{ left: px(scale.today) }} data-day={now} />
            )}
          </div>

          {!groupBy ? (
            <ul className="tenon-timeline__rows">{drawn[0].rows.map((item) => row(item, '', 1))}</ul>
          ) : drawn.map((g, i) => {
            const chart = config.get(g.key)?.chart ?? (i % 10) + 1;
            return (
              <details
                key={g.key}
                className="tenon-timeline__lane"
                data-lane={g.key}
                open={!shut.has(g.key)}
                onToggle={onLaneToggle ? (e) => onLaneToggle(g.key, e.currentTarget.open) : undefined}
              >
                <summary className="tenon-timeline__row tenon-timeline__row--lane">
                  <div className="tenon-timeline__label">
                    <span className="tenon-timeline__chevron" aria-hidden="true" />
                    <span className={cx('tenon-timeline__dot', chartClass(chart))} aria-hidden="true" />
                    <Title className="tenon-timeline__lane-title">
                      {g.label}
                      <span className="tenon-timeline__count">{g.rows.length}</span>
                    </Title>
                  </div>
                  <div className="tenon-timeline__track" style={{ width: trackWidth }} />
                </summary>
                {g.rows.length > 0 && <ul className="tenon-timeline__rows">{g.rows.map((item) => row(item, g.key, chart))}</ul>}
              </details>
            );
          })}
        </div>
      </div>
    </div>
  );
}

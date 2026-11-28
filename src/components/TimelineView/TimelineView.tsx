import type { ElementType, HTMLAttributes, KeyboardEvent, PointerEvent, ReactNode } from 'react';
import { cx } from '../../utils';
import { toIsoDate } from '../Calendar/Calendar';
import { describeDates, timelineMark, timelineScale } from './timelineDates';
import { markBlur, markKeyDown, markPointerDown } from './timelineDrag';
import type { DragTarget, TimelineDateChange } from './timelineDrag';
import { splitDateTime } from '../CalendarView/CalendarView';
import { groupItems } from '../ListView/ListView';
import { plainText } from '../ViewStatus/ViewStatus';
import './TimelineView.css';

/* Things across dates, one lane per group, for a page whose question is
   "what runs when, and against what". Came from the task board's Timeline:
   the scale with its months, week numbers, weekend stripes and today's
   line, a lane per bucket that folds away, and a bar from a start to an end.

   The board's version also wrote. Here the drag is the one edit that came
   across, and it writes nothing either: given `onChangeDates`, a mark can be
   dragged to new dates, or its ends dragged, and the view says what the
   reader chose once, on release, for the app to save. Without it, or while
   `locked`, the markup is exactly the read-only one. The board's lane sort,
   row reorder and title-column resize stayed behind, since each wrote the
   board's own order or settings.

   A thing with both dates is a bar. One with an end and no start is a
   diamond on the end, the board's milestone, rather than a bar backed by a
   start nobody set. One with a start and no end is the same diamond on the
   start, outlined, so a start does not read as a deadline. One with neither
   keeps its row with an empty track, so it is still on the page.

   It uses no hooks, the drag included (see timelineDrag.ts). A lane folds as a native <details>, so the browser holds
   it open or shut and nothing here keeps state; an app that wants to keep
   which lanes are shut passes `collapsed` and listens to `onLaneToggle`. */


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
  /** Makes the marks draggable: the whole mark moves its dates, its ends
   *  move one each. Called once, when the reader lets go or presses Enter,
   *  with days only; a time the app keeps beside a date is the app's to keep. */
  onChangeDates?: (item: T, change: TimelineDateChange) => void;
  /** Draws the marks still, as if there were no `onChangeDates`. */
  locked?: boolean;
}

const dayOf = (v: string | null | undefined) => splitDateTime(v)?.date ?? '';
const chartClass = (n: number) => `tenon-timeline__chart-${((Math.round(n) - 1) % 10 + 10) % 10 + 1}`;

export function TimelineView<T>({
  items, getKey, getStart, getEnd, groupBy, lanes, sortLanes, sort, getTitle, renderLabel, onOpen, getChart,
  collapsed, onLaneToggle, from, to, today, dayWidth = 28, minDays = 56, showEmptyLanes = false, empty,
  laneTitleAs: Title = 'h2', label = 'Timeline', onChangeDates, locked = false, className, ...rest
}: TimelineViewProps<T>) {
  const editable = !!onChangeDates && !locked;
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
    const said = mark ? describeDates({ start, end }) : start || end ? 'Outside the dates shown' : 'No dates';
    const own = getChart?.(item);
    const colour = chartClass(own ?? chart);
    const name = plainText(title, getKey(item));
    const target: DragTarget | null = editable && mark ? {
      dates: { start, end }, scale, dayWidth, name, chartClass: colour,
      commit: (change) => onChangeDates!(item, change),
    } : null;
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
                colour,
                target && 'tenon-timeline__mark--editable',
              )}
              style={{ left: px(mark.offset), width: px(mark.span) }}
              data-start={start || undefined}
              data-end={end || undefined}
              title={`${name}: ${said}`}
              {...(target ? {
                tabIndex: 0,
                role: 'button',
                'aria-label': `${name}: ${said}`,
                onPointerDown: (e: PointerEvent<HTMLElement>) => markPointerDown(e, target),
                onKeyDown: (e: KeyboardEvent<HTMLElement>) => markKeyDown(e, target),
                onBlur: markBlur,
              } : {})}
            >
              {/* No handle on an end cut off at the range's edge: the end
                  it would move is somewhere off the scale. */}
              {target && !mark.clippedStart && <span className="tenon-timeline__handle tenon-timeline__handle--start" data-drag="start" />}
              {target && !mark.clippedEnd && <span className="tenon-timeline__handle tenon-timeline__handle--end" data-drag="end" />}
            </span>
          )}
          <span className="tenon-timeline__dates">{said}</span>
        </div>
      </li>
    );
  };

  return (
    <div className={cx('tenon-timeline', !groupBy && 'tenon-timeline--flat', className)} {...rest}>
      {editable && (
        <>
          <p className="tenon-timeline__hint">
            Each bar and diamond can be dragged to new dates, or by either end. With one focused, the arrow keys
            move it a day, Shift with an arrow moves its end and Alt with an arrow its start; Enter keeps the
            change and Escape undoes it.
          </p>
          <div className="tenon-timeline__live" aria-live="polite" />
        </>
      )}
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

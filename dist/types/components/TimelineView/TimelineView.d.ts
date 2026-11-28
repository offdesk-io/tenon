import { ElementType, HTMLAttributes, ReactNode } from 'react';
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
    months: {
        offset: number;
        label: string;
    }[];
    /** Every Monday inside the range, with its ISO week number. */
    weeks: {
        offset: number;
        n: number;
    }[];
    /** Every Saturday inside the range, and how many of its two days are in it. */
    weekends: {
        offset: number;
        days: number;
    }[];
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
/** Whole days from `a` to `b`, both `YYYY-MM-DD`. Rounded, so a clock change
 *  between them never makes a day 23 hours long. */
export declare function daysBetween(a: string, b: string): number;
/** `YYYY-MM-DD` moved by `n` days. */
export declare function addDays(iso: string, n: number): string;
/** The ISO-8601 week number: weeks start on Monday, and week 1 is the one
 *  with the year's first Thursday in it. */
export declare function isoWeek(iso: string): number;
/** The range a timeline draws and the marks on its scale. With no `from`
 *  and `to`, it runs from three days before the earliest of `dates` and
 *  today to four days after the latest, and is at least `minDays` long. */
export declare function timelineScale({ dates, today, from, to, minDays, }: {
    dates?: string[];
    today: string;
    from?: string;
    to?: string;
    minDays?: number;
}): TimelineScale;
/** Where an item's mark sits on a scale, or null when it has no date or
 *  falls wholly outside the range. Dates given the wrong way round are
 *  drawn from the earlier to the later. */
export declare function timelineMark(start: string, end: string, scale: Pick<TimelineScale, 'start' | 'days'>): TimelineMark | null;
export declare function TimelineView<T>({ items, getKey, getStart, getEnd, groupBy, lanes, sortLanes, sort, getTitle, renderLabel, onOpen, getChart, collapsed, onLaneToggle, from, to, today, dayWidth, minDays, showEmptyLanes, empty, laneTitleAs: Title, label, className, ...rest }: TimelineViewProps<T>): import("react").JSX.Element;

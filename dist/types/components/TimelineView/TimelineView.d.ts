import { ElementType, HTMLAttributes, ReactNode } from 'react';
import { TimelineDateChange } from './timelineDrag';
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
export declare function TimelineView<T>({ items, getKey, getStart, getEnd, groupBy, lanes, sortLanes, sort, getTitle, renderLabel, onOpen, getChart, collapsed, onLaneToggle, from, to, today, dayWidth, minDays, showEmptyLanes, empty, laneTitleAs: Title, label, onChangeDates, locked, className, ...rest }: TimelineViewProps<T>): import("react").JSX.Element;

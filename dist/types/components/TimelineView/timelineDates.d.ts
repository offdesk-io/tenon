export declare const MONTHS: string[];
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
export declare function moveDates(dates: TimelineDates, kind: TimelineDragKind, days: number): TimelineDates;
/** `28 Nov 2026`, or `28 Nov` without the year. */
export declare function formatDay(iso: string, year?: boolean): string;
/** The dates in words, as a screen reader hears them and the drag label shows them. */
export declare function describeDates({ start, end }: TimelineDates, year?: boolean): string;

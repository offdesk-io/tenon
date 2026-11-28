import { FocusEvent, KeyboardEvent, PointerEvent } from 'react';
import { TimelineDates, TimelineScale } from './timelineDates';
export interface TimelineDateChange {
    /** The new dates, `YYYY-MM-DD`, or null for a date the item still has none of. */
    start: string | null;
    end: string | null;
    /** The dates as they were drawn before the change. */
    previous: {
        start: string | null;
        end: string | null;
    };
    via: 'pointer' | 'keyboard';
}
export interface DragTarget {
    /** The mark's dates as drawn, days only. */
    dates: TimelineDates;
    scale: Pick<TimelineScale, 'start' | 'days'>;
    dayWidth: number;
    /** The item's title as text, for the live region. */
    name: string;
    /** The chart class the ghost takes, to match the mark. */
    chartClass: string;
    commit: (change: TimelineDateChange) => void;
}
export declare function markPointerDown(e: PointerEvent<HTMLElement>, target: DragTarget): void;
export declare function markKeyDown(e: KeyboardEvent<HTMLElement>, target: DragTarget): void;
export declare function markBlur(e: FocusEvent<HTMLElement>): void;

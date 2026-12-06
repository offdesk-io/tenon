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
export declare function calendarHoldStands(hold: CalendarHold, day: string | null | undefined): boolean;
/** `day` moved by whole days, through the local calendar so a change of
 *  clocks never skips or repeats one. */
export declare function addDays(day: string, n: number): string;
/** Where an arrow key carries a held item from `from`, among `days`, the
 *  days of the shown months in order. Left and right go to the day before
 *  and after, across a gap between months that are not side by side. Up and
 *  down go a week, and stop at the edge of what is shown. Null for no move,
 *  or a key that is not an arrow. */
export declare function stepDay(days: string[], from: string, key: string): string | null;

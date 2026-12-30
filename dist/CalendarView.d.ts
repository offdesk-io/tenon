import * as React from 'react';
interface CalendarViewItemContext {
    /** The day it sits on, as `YYYY-MM-DD`. */
    date: string;
    /** `HH:MM`, or empty for an item with no time. */
    time: string;
    /** Being dragged, so drawn faded. */
    dragging: boolean;
    /** Dropped and waiting on the app's answer. */
    pending: boolean;
    /** Picked up from the keyboard. */
    held: boolean;
}
interface CalendarViewProps<T> extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
    items: T[];
    getKey: (item: T) => string;
    /** `YYYY-MM-DD`, or a date and time as `YYYY-MM-DDTHH:MM`. An item with no date, or one that does not parse, is left
     * off. */
    getDate: (item: T) => string | null | undefined;
    /** `HH:MM`, when the time is held apart from the date. */
    getTime?: (item: T) => string | null | undefined;
    renderItem: (item: T, ctx: CalendarViewItemContext) => React.ReactNode;
    /** The name a screen reader hears for an item. Without it, the item's key. */
    getTitle?: (item: T) => string;
    /** The months to draw, as `YYYY-MM`. Unset: every month from the first item's to the last's, or this month. */
    months?: string[];
    /** The id of a heading elsewhere that names the one month shown. The month then draws no heading of its own. */
    labelledBy?: string;
    /** Today as `YYYY-MM-DD`. Defaults to the clock. */
    today?: string;
    /** The most items a day draws. A day with more draws that many and a button that opens its whole list in place and
     * folds it again. Unset: every item. */
    maxPerDay?: number;
    /** Makes every item draggable to another day of the months shown, by pointer or keyboard, and answers the drop with
     * the item and its new day. Returning nothing keeps the move. A promise holds the item on the new day, faded, until
     * it settles, and a rejected one, or a throw, puts it back. */
    onMoveItem?: (item: T, newDate: string) => void | Promise<void>;
    /** From 1200px up, fill the parent's height. */
    fill?: boolean;
}
declare function CalendarView<T>({ items, getKey, getDate, getTime, renderItem, getTitle, months, labelledBy, today, maxPerDay, onMoveItem, fill, className, ...rest }: CalendarViewProps<T>): React.JSX.Element;
export { CalendarView, type CalendarViewItemContext, type CalendarViewProps };

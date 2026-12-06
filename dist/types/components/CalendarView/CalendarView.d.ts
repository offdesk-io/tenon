import { ElementType, HTMLAttributes, ReactNode } from 'react';
import { ViewStatus } from '../ViewStatus/ViewStatus';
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
/** `YYYY-MM-DD` and `HH:MM` out of what an app stores, or null. */
export declare function splitDateTime(value: string | null | undefined): {
    date: string;
    time: string;
} | null;
/** The weeks of a month, Monday first, each day as `YYYY-MM-DD`, with the
 *  days of the months either side filling the first and last week. */
export declare function monthWeeks(year: number, month: number): string[][];
export declare function CalendarView<T>({ items, getKey, getDate, getTime, renderItem, getTitle, getStatus, onOpen, months, today, layout, outsideDays, monthTitleAs: Title, maxPerDay, seeAllLabel, showFewerLabel, onMoveItem, className, ...rest }: CalendarViewProps<T>): import("react").JSX.Element;

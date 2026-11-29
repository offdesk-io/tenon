import { HTMLAttributes, ReactNode } from 'react';
export interface FilterBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'role' | 'children'> {
    /** Where you are and whose: the view's navigation, its large category filters, OwnerFilter. */
    left?: ReactNode;
    /** The app's own. Empty unless it passes something. */
    center?: ReactNode;
    /** Usually a FilterSearch. Drawn first in the right slot, after Clear all. */
    search?: ReactNode;
    /** Dropdown filters, then the buttons that make or change things: New, Edit. */
    right?: ReactNode;
    /** How far below the top of the page it sticks: a number of pixels or any CSS length.
     *  Unset, it sits under AppHeader, at `--tenon-app-header-height`. Pass 0 for a page with no top bar. */
    top?: number | string;
    /** Sticks under the top bar as the page scrolls. On unless turned off. */
    sticky?: boolean;
    /** How many filters are narrowing the page now. Above nought, with `onClearAll`, Clear all appears and says the number. */
    activeCount?: number;
    /** Puts every filter back. The app does it; the bar only asks. */
    onClearAll?: () => void;
    clearLabel?: string;
    /** Names the landmark: Filter tasks, Filter organisations. */
    'aria-label': string;
    /** Below 640px, what stays at the start of the row, usually the left slot's segmented control. */
    narrowStart?: ReactNode;
    /** Below 640px, what stays at the end, after search: a New button. */
    narrowEnd?: ReactNode;
    /** Below 640px, the filters that move into a bottom sheet, opened from a Filters button with the count. */
    sheet?: ReactNode;
    /** The sheet's title and the button's word. */
    sheetLabel?: string;
    doneLabel?: string;
}
export declare function FilterBar({ left, center, search, right, top, sticky, activeCount, onClearAll, clearLabel, narrowStart, narrowEnd, sheet, sheetLabel, doneLabel, className, style, 'aria-label': label, ...rest }: FilterBarProps): import("react").JSX.Element;

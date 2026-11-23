import { HTMLAttributes, ReactNode } from 'react';
import { ViewStatus } from '../ViewStatus/ViewStatus';
export type TableSortDir = 'ascending' | 'descending';
export interface TableSort {
    key: string;
    dir: TableSortDir;
}
export type TableCellValue = string | number | null | undefined;
/** What a column's summary cell shows: the mean or total of its values
 *  (cells with no value left out), how many rows there are, or the app's own. */
export type TableSummary<T> = 'average' | 'sum' | 'count' | ((items: T[]) => ReactNode);
export interface TableColumn<T> {
    key: string;
    label: ReactNode;
    /** The value sorted on, and drawn when there is no `render` or `status`. */
    value?: (item: T) => TableCellValue;
    /** Draws the cell. Anything goes, a link or a select included. */
    render?: (item: T) => ReactNode;
    /** Draws the cell as a status pill. Sorts by the pill's label when there is no `value`. */
    status?: (item: T) => ViewStatus | null | undefined;
    /** Right-aligned with figures of one width, and sorted largest first. */
    numeric?: boolean;
    /** On when the column has a value to sort on. */
    sortable?: boolean;
    /** How a number is written, in a cell and in a summary. */
    format?: (n: number) => ReactNode;
    summary?: TableSummary<T>;
    /** A cell that keeps to one line, for a date or a short code. */
    nowrap?: boolean;
    /** Set on the column's header and cells. */
    className?: string;
}
export interface TableSummaryGroups<T> {
    by: (item: T) => string;
    /** The groups in the order their rows are drawn. A group not named here
     *  follows, in the order first met. */
    order?: string[];
    label?: (key: string) => ReactNode;
}
export interface TableViewProps<T> extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    items: T[];
    getKey: (item: T) => string;
    columns: TableColumn<T>[];
    /** Says what the table is. Drawn above it; use aria-label instead to keep it unseen. */
    caption?: ReactNode;
    /** The order to start in. Unset keeps the order of `items`. */
    defaultSort?: TableSort;
    /** Holds the sort in the app. Pair it with `onSortChange`. */
    sort?: TableSort | null;
    onSortChange?: (sort: TableSort) => void;
    /** A summary row over every row, in the foot. True labels it "All". */
    summary?: boolean | ReactNode;
    /** A summary row per group, above the overall one. */
    summaryGroups?: TableSummaryGroups<T>;
    /** What the table says when there are no rows. */
    empty?: ReactNode;
    /** In a cell with no value. An en dash unless set. */
    blank?: ReactNode;
    /** Caps the table's height and scrolls it inside, with the header held at the top. */
    maxHeight?: string;
}
/** The items in a column's order. Blank values go last either way, and equal
 *  ones keep the order they came in. */
export declare function sortItems<T>(items: T[], columns: TableColumn<T>[], sort: TableSort | null | undefined): T[];
/** One column's summary over `items`, as a number or the app's own node. */
export declare function summarize<T>(col: TableColumn<T>, items: T[]): ReactNode;
export declare function TableView<T>({ items, getKey, columns, caption, defaultSort, sort: held, onSortChange, summary, summaryGroups, empty, blank, maxHeight, className, style, ...rest }: TableViewProps<T>): import("react").JSX.Element;

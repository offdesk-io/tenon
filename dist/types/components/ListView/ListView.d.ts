import { ElementType, HTMLAttributes, ReactNode } from 'react';
import { ViewStatus } from '../ViewStatus/ViewStatus';
export interface ListGroupConfig {
    key: string;
    label: ReactNode;
    /** A quieter line under the heading. */
    description?: ReactNode;
}
export interface ListRowContext {
    /** The group the row is in, or '' for an ungrouped list. */
    group: string;
    /** Its position in the group, counting from 0. */
    index: number;
}
export interface ListViewProps<T> extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    items: T[];
    getKey: (item: T) => string;
    /** The group an item belongs to. Unset draws one list with no headings. */
    groupBy?: (item: T) => string;
    /** The groups in the order they are drawn, with their labels. A group the
     *  items name and this does not is drawn after them, labelled by its key. */
    groups?: ListGroupConfig[];
    /** Orders the groups `groups` does not name, by key. Unset keeps the order
     *  they are first met in. */
    sortGroups?: (a: string, b: string) => number;
    /** Orders the rows inside each group. Unset keeps the order of `items`. */
    sort?: (a: T, b: T) => number;
    /** Draws a row's content. Without it: title, meta under it, status at the end. */
    renderRow?: (item: T, ctx: ListRowContext) => ReactNode;
    getTitle?: (item: T) => ReactNode;
    getMeta?: (item: T) => ReactNode;
    getStatus?: (item: T) => ViewStatus | null | undefined;
    /** Makes the default row's title a button. */
    onOpen?: (item: T) => void;
    /** Draws the groups named in `groups` that have nothing in them, with a 0. */
    showEmptyGroups?: boolean;
    /** Under a group with nothing in it, when `showEmptyGroups` draws one. */
    emptyGroup?: ReactNode;
    /** What the list says when there is nothing in it at all. */
    empty?: ReactNode;
    /** The group headings' element. */
    groupTitleAs?: ElementType;
}
type Group<T> = {
    key: string;
    label: ReactNode;
    description?: ReactNode;
    rows: T[];
};
/** The items gathered into groups, in drawing order. */
export declare function groupItems<T>(items: T[], groupBy: ((item: T) => string) | undefined, groups?: ListGroupConfig[], { sort, sortGroups, showEmpty }?: {
    sort?: (a: T, b: T) => number;
    sortGroups?: (a: string, b: string) => number;
    showEmpty?: boolean;
}): Group<T>[];
export declare function ListView<T>({ items, getKey, groupBy, groups, sortGroups, sort, renderRow, getTitle, getMeta, getStatus, onOpen, showEmptyGroups, emptyGroup, empty, groupTitleAs: Title, className, ...rest }: ListViewProps<T>): import("react").JSX.Element;
export {};

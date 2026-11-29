import { ElementType, HTMLAttributes, ReactNode } from 'react';
import { ColumnTone } from '../Column/Column';
import { ViewStatus } from '../ViewStatus/ViewStatus';
export interface BoardColumnConfig<T = unknown> {
    key: string;
    label: ReactNode;
    /** One line under the title: what the column is for. */
    description?: ReactNode;
    /** Undefined counts the cards in it; null draws no count. */
    count?: ReactNode;
    tone?: ColumnTone;
    muted?: boolean;
    dashed?: boolean;
    /** First in the head's right-hand group, before the count: a ColumnSort.
     *  The sort is the app's, which hands the board the column's items in order. */
    sort?: ReactNode;
    /** In the head's right-hand group, after the count. */
    action?: ReactNode;
    /** Last in the head's right-hand group: a ColumnFilter. The narrowing is the
     *  app's, which leaves the hidden items out of `items`. */
    filters?: ReactNode;
    footer?: ReactNode;
    /** What the column says when nothing is in it. */
    empty?: ReactNode;
    /** Draws the column as a <details> that folds shut from its head. A folded
     *  column takes no drop, and the arrow keys carry a card past it. */
    collapsible?: boolean;
    /** Only read when `collapsible`. Open unless explicitly false. The board
     *  hands it to the <details> and leaves the folding to the browser after
     *  that, so an app that remembers it listens for the toggle itself. */
    open?: boolean;
    /** Written to data-column-collapse, for whatever remembers the state. */
    collapseKey?: string;
    /** The column's own body, drawn in place of its cards: groups, warnings,
     *  notes between cards. A function is handed the items in the column. A
     *  column with a body is no drop target, and the arrow keys carry a held
     *  card past it. `count` still counts its items unless it says otherwise. */
    body?: ReactNode | ((items: T[]) => ReactNode);
    /** With layout 'fill', the column's share of the row's spare width against
     *  the others'. Default 1. */
    grow?: number;
    /** With layout 'fill', the narrowest the column gets before the row
     *  scrolls sideways: a dimension token by name ('dimension-1400') or any
     *  CSS length. Default --tenon-board-column-min, 380px. */
    minWidth?: string;
    /** On the column, after Tenon's own classes, for an app's own styling. */
    className?: string;
    /** On the column's body, the part that holds the cards or `body`. */
    bodyClassName?: string;
    /** On the column, for an app that finds it by id. */
    id?: string;
}
export type BoardLayout = 'fixed' | 'fill';
export interface BoardMove<T> {
    item: T;
    key: string;
    from: string;
    to: string;
    /** The key of the card it now sits just before in `to`, or null for last. */
    before: string | null;
    /** Its position in `to` once moved, counting from 0. */
    index: number;
    via: 'drag' | 'keyboard';
}
/** True or nothing keeps the move, false puts the card back, and a promise
 *  holds it where it was dropped until it settles. A rejected promise is a no. */
export type BoardMoveAnswer = boolean | void | Promise<boolean | void>;
export interface BoardCardContext {
    column: string;
    /** Being dragged, so drawn faded. */
    dragging: boolean;
    /** Dropped and waiting on the app's answer. */
    pending: boolean;
    /** Picked up from the keyboard. */
    held: boolean;
}
export interface BoardViewProps<T> extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    columns: BoardColumnConfig<T>[];
    /** In the order each column shows them. An item whose column is not in
     *  `columns` is not drawn. */
    items: T[];
    getKey: (item: T) => string;
    getColumn: (item: T) => string;
    onMove: (move: BoardMove<T>) => BoardMoveAnswer;
    /** Asked while a card is over a column. False draws the deny state and the
     *  drop does nothing. Undefined lets every column take every card. */
    canDrop?: (item: T, to: string, from: string) => boolean;
    /** Draws a card. Without it the board draws a Tenon Card from getTitle,
     *  getMeta and getStatus. */
    renderCard?: (item: T, ctx: BoardCardContext) => ReactNode;
    /** The default card's title, and the name a screen reader hears. */
    getTitle?: (item: T) => ReactNode;
    getMeta?: (item: T) => ReactNode;
    getStatus?: (item: T) => ViewStatus | null | undefined;
    /** Enter on a focused card, or a click on the default card. */
    onOpen?: (item: T) => void;
    /** Whether a card can be put in a chosen place inside a column. False is for
     *  a board whose columns are sorted: a drop goes last and the app's sort
     *  places it, and a drop back into its own column does nothing. */
    reorder?: boolean;
    /** Nothing can be picked up. For a preview or a read-only share. */
    locked?: boolean;
    /** The column titles' element. h2 for a board that is the page's content. */
    columnTitleAs?: ElementType;
    /** A strip of column names above the board, below 768px only, with the
     *  column on screen lit. Wraps the board in a div.tenon-board-frame. */
    columnTabs?: boolean;
    /** 'fixed' columns are all one width and the row scrolls once they do not
     *  fit. 'fill' columns share the row's width by their `grow`, down to each
     *  one's `minWidth`, and the row scrolls below that. */
    layout?: BoardLayout;
}
/** The items once `move` is made: the one item taken out, given its new
 *  column by `setColumn`, and put back before `move.before`, or after the last
 *  item already in `move.to`. The sum an app does in its `onMove`. */
export declare function moveBoardItem<T>(items: T[], move: Pick<BoardMove<T>, 'key' | 'to' | 'before'>, getKey: (item: T) => string, getColumn: (item: T) => string, setColumn: (item: T, column: string) => T): T[];
export declare function BoardView<T>({ columns, items, getKey, getColumn, onMove, canDrop, renderCard, getTitle, getMeta, getStatus, onOpen, reorder, locked, columnTitleAs, columnTabs, layout: boardLayout, className, onScroll, ...rest }: BoardViewProps<T>): import("react").JSX.Element;

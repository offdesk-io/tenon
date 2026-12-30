import * as React from 'react';
import { Button } from './Button.js';
interface BoardColumnConfig {
    key: string;
    label: React.ReactNode;
    /** Undefined counts the cards in it; null draws no count. */
    count?: React.ReactNode;
    /** A figure at the head's right end, such as the column's total value. */
    extra?: React.ReactNode;
    /** The line down the column's left edge, any CSS colour. */
    colour?: string;
    /** A quieter head, for a column that is finished or parked. */
    muted?: boolean;
    footer?: React.ReactNode;
    /** What the column says when nothing is in it. */
    empty?: React.ReactNode;
    /** The app sorts this column even when the rest are ordered by hand. */
    sorted?: boolean;
    /** This column's own page size, overriding the board's `pageSize`: the cards it draws before its "See more"
     * button. 0 or less, or none set anywhere, draws every card. */
    pageSize?: number;
}
interface BoardMove<T> {
    item: T;
    key: string;
    from: string;
    to: string;
    /** The key of the card it now sits just before in `to`, or null for last. */
    before: string | null;
    /** The key of the card it now sits just after in `to`, or null for first. */
    after: string | null;
    /** Its position in `to` once moved, counting from 0. */
    index: number;
    via: 'drag' | 'keyboard';
}
/** True or nothing keeps the move, false puts the card back, and a promise holds it where it was dropped until it
 * settles. A rejected promise is a no. */
type BoardMoveAnswer = boolean | void | Promise<boolean | void>;
interface BoardCardContext {
    column: string;
    /** Being dragged, so drawn faded. */
    dragging: boolean;
    /** Dropped and waiting on the app's answer. */
    pending: boolean;
    /** Picked up from the keyboard. */
    held: boolean;
}
interface BoardProps<T> extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
    columns: BoardColumnConfig[];
    /** In the order each column shows them. An item whose column is not in `columns` is not drawn. */
    items: T[];
    getKey: (item: T) => string;
    getColumn: (item: T) => string;
    onMove: (move: BoardMove<T>) => BoardMoveAnswer;
    /** Whether the app sorts the cards, or each lands where it is put. A card put down by hand can also stay in its own
     * column, so `onMove` can be called with the same `from` and `to`. */
    order?: 'sorted' | 'hand';
    /** Sorted: where the app's sort will put the card in another column, counting its other cards from 0. Without it, last. */
    landsAt?: (item: T, to: string) => number;
    /** Asked while a card is over a column. False draws the deny state and the drop does nothing. */
    canDrop?: (item: T, to: string, from: string) => boolean;
    renderCard: (item: T, ctx: BoardCardContext) => React.ReactNode;
    /** The name a screen reader hears for a card. Without it, the card's key. */
    getTitle?: (item: T) => string;
    /** Enter on a focused card. */
    onOpen?: (item: T) => void;
    /** The column titles' element. h2 for a board that is the page's content. */
    columnTitleAs?: 'h2' | 'h3';
    /** Each column head gets a button that folds the column to a narrow rail. */
    foldable?: boolean;
    /** Where the folded columns are kept, per device, as `<foldKey>.<column>`. Without it a fold lasts until the board
     * is drawn again. */
    foldKey?: string;
    /** The most cards a column draws before its "See more" button, which draws that many more on each press. Unset
     * draws every card; a consumer opts in, e.g. `pageSize={10}`. A column's own `pageSize` overrides it; 0 or less on
     * either draws every card. */
    pageSize?: number;
}
declare function Board<T>({ columns, items, getKey, getColumn, onMove, order, landsAt, canDrop, renderCard, getTitle, onOpen, columnTitleAs, foldable, foldKey, pageSize, className, ...rest }: BoardProps<T>): React.JSX.Element;
interface BoardColumnProps extends Omit<React.ComponentProps<'section'>, 'title'> {
    title: React.ReactNode;
    titleAs?: 'h2' | 'h3';
    count?: React.ReactNode;
    extra?: React.ReactNode;
    colour?: string;
    muted?: boolean;
    footer?: React.ReactNode;
    /** Lights the body while a card is over it: 'accept' in the ring colour, 'deny' in the destructive colour. */
    drop?: 'accept' | 'deny';
    /** Drawn as a narrow rail: its name on its side and its count. Still a place to drop a card. */
    folded?: boolean;
    /** The fold button. Without it the column cannot fold. */
    onFold?: () => void;
    bodyProps?: React.HTMLAttributes<HTMLDivElement>;
}
/*! The board's columns, column head, folded rail and card shell are drawn after @ilinxa/kanban-board 0.6.1
 * (github.com/ilinxa/pro-ui), whose licence follows and is also in board.LICENSE beside this file.
 *
 * @license MIT
 * Copyright (c) 2026 Ilinxa
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
/** One column: 320px wide (the screen less 32px on a phone), the colour's line down its left edge, its head the
 * stage, its body the cards, and a footer under the body. Folded, it is a 40px rail. */
declare function BoardColumn({ title, titleAs: Title, count, extra, colour, muted, footer, drop, folded, onFold, bodyProps, className, style, children, ...props }: BoardColumnProps): React.JSX.Element;
/** The button at the foot of a column that adds to it: a quiet, full-width ghost button with a plus. */
declare function ColumnAdd({ className, children, ...props }: React.ComponentProps<typeof Button>): React.JSX.Element;
export { Board, BoardColumn, ColumnAdd, type BoardMove, type BoardColumnConfig, type BoardCardContext };

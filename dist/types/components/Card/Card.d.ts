import { ReactNode, HTMLAttributes, ElementType } from 'react';
export type CardSlot = ReactNode | {
    __html: string;
};
export type CardElevation = 'flat' | 'raised';
export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'children'> {
    title?: ReactNode;
    /** Above the title, in the accent colour, so a card's mark and its label agree. */
    eyebrow?: CardSlot;
    /** Pushed to the right-hand end of the eyebrow row. A task board's plan card
     *  puts how far the agent got, and whether it stopped to ask, up here. */
    eyebrowEnd?: ReactNode;
    /** Before the title. A position, an index, a key. */
    lead?: ReactNode;
    /** After the title, pushed right. */
    action?: ReactNode;
    tags?: CardSlot;
    meta?: CardSlot;
    summary?: CardSlot;
    /** Unwrapped, between summary and footer. A progress bar, a chart, a preview. */
    body?: ReactNode;
    footer?: CardSlot;
    /** The 4px stripe on the left edge, and the eyebrow's colour. Undefined
     *  draws no mark at all, which is not the same as drawing a grey one. */
    accent?: string;
    elevation?: CardElevation;
    draggable?: boolean;
    dragging?: boolean;
    /** Adds the hover and pointer. Give it an onClick and a role too. */
    interactive?: boolean;
    /** Outlined in the accent, for a card picked out for an action that is
     *  about to happen to it, such as a bulk move. */
    selected?: boolean;
    /** Dims the card and strikes the title through, for a thing that is done.
     *  The card stays full strength while hovered or focused, so it can still be
     *  read and undone. */
    done?: boolean;
    /** Draws a tick box before the title that shows `done` and calls this when
     *  ticked or unticked. */
    onDoneChange?: (done: boolean) => void;
    /** The tick box's name, read with the card's title. 'Done' unless set. */
    doneLabel?: string;
    /** Draws a quiet button at the end of the head, shown on hover or focus,
     *  that takes the card off the list. What that means is the app's. */
    onDismiss?: () => void;
    /** The dismiss button's words: 'Dismiss' unless set, 'Not this week' say. */
    dismissLabel?: ReactNode;
    /** Draws the card as its title alone, faint and with no tick box, for one
     *  dismissed and left in place. With `onRestore` its button reads Restore
     *  rather than Dismiss. */
    dismissed?: boolean;
    onRestore?: () => void;
    /** The restore button's words: 'Restore' unless set. */
    restoreLabel?: ReactNode;
    /** 'article' unless a caller needs the card to be something else. */
    as?: ElementType;
    /** The title's element. A div by default, because a card in a list of cards
     *  is usually not a section of the document. Pass a heading where it is —
     *  nothing is styled off this, the page outline is what cares. */
    titleAs?: ElementType;
    children?: ReactNode;
}
export declare function Card({ title, eyebrow, eyebrowEnd, lead, action, tags, meta, summary, body, footer, accent, elevation, draggable, dragging, interactive, selected, done, onDoneChange, doneLabel, onDismiss, dismissLabel, dismissed, onRestore, restoreLabel, as: Tag, titleAs: Title, className, style, children, ...rest }: CardProps): import("react").JSX.Element;

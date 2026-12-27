import { type DragEvent, type HTMLAttributes, type ReactElement } from 'react';
export interface DropGhostProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** As tall as the card that will land there, in pixels. */
    height: number;
    /** The dragged card is already here. The ghost goes just before it, and base.css hides the card behind it. */
    own?: boolean;
}
/** The gap a dragged card will land in. Its look is in base.css alone, so its class is only what an app gives it. */
export declare const DropGhost: import("react").ForwardRefExoticComponent<DropGhostProps & import("react").RefAttributes<HTMLDivElement>>;
export interface CardMove {
    card: string;
    /** The column it was picked up from. */
    from: string;
    /** The column it is over. */
    to: string;
}
export interface CardDrop extends CardMove {
    /** The card it lands under, '' for the top, or null when `place` named no spot. */
    after: string | null;
}
export interface CardDragOptions {
    /** The card landed. Its own column and its own spot are drops too. */
    onDrop: (drop: CardDrop) => void;
    /** Whether another column takes the card. One that does not shows no ghost, and a drop there does nothing. */
    canDrop?: (move: CardMove) => boolean;
    /** Where the card will land, when that is not where the pointer is: the card it lands under, '' for the top, or null for
     * no ghost. `after` is the pointer's own answer. */
    place?: (at: CardMove & {
        after: string;
    }) => string | null;
    /** Whether a card in the list counts when the pointer's place is worked out. All of them do unless this says no. The
     * top is then just above the first one that counts. */
    counts?: (other: string, card: string) => boolean;
    onStart?: (card: string) => void;
    /** The drag is over, however it ended, after `onDrop`. It is called once. */
    onEnd?: (card: string) => void;
    /** The attribute that holds a card's key on its element. The app writes it. */
    cardAttribute?: string;
}
export interface CardDrag {
    /** The card in the air, to draw faded. It waits a frame, so the browser's picture of the card is not faded too. */
    dragging: string | null;
    /** The card in the air and the column it is over, `to`, at once. */
    over: (CardMove & {
        refused: boolean;
    }) | null;
    /** For a card's element. */
    cardProps: (card: string, column: string) => {
        draggable: true;
        onDragStart: (e: DragEvent<HTMLElement>) => void;
        onDragEnd: () => void;
    };
    /** For the whole column, head and foot included, so a drop anywhere on it lands. */
    columnProps: (column: string) => {
        onDragEnter: (e: DragEvent<HTMLElement>) => void;
        onDragOver: (e: DragEvent<HTMLElement>) => void;
        onDragLeave: (e: DragEvent<HTMLElement>) => void;
        onDrop: (e: DragEvent<HTMLElement>) => void;
        'data-drop-over'?: '';
    };
    /** The column's cards with the ghost among them, when there is one. Each card's React key is its own key. */
    withGhost: (column: string, cards: ReactElement[], ghostClass?: string) => ReactElement[];
}
/**
 * Dragging cards between and within the columns of a board, with a ghost where the card will land. The app draws the
 * columns and the cards, and owns the order and the saving. The hook says where a card is and where it was dropped.
 *
 * The drop is the end of the drag, and it reads its column and place from the drop itself, so a flick that saw one dragover
 * or none still lands. A drop at the height of the last dragover lands where the ghost was, even if it has gone. `dragend` only cleans up, since a card redrawn in another column may never get it.
 */
export declare function useCardDrag(options: CardDragOptions): CardDrag;

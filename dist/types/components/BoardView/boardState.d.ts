/** A card the board keeps where it was dropped. Unsettled, it is waiting on
 *  the app's answer and drawn faded. Settled, the app has said yes and the
 *  board keeps it in place until the app's items catch up. */
export interface BoardHold {
    to: string;
    index: number;
    settled: boolean;
    via: 'drag' | 'keyboard';
    /** The card's column in the app's items when it was dropped. */
    was: string;
    /** The keys of that column, in the items' order, when it was dropped. */
    order: string[];
}
/** The keys of one column, in the order the items give them. */
export declare function columnKeys<T>(items: T[], column: string, getKey: (i: T) => string, getColumn: (i: T) => string): string[];
/** Whether a hold still has work to do. An unsettled one always has. A
 *  settled one stands until the items stop showing the card where it was:
 *  for a move to another column, until its column changes; for a move inside
 *  one, until that column's order does. It compares keys and columns, never
 *  the array, so a caller that builds a new array of the same items every
 *  render does not let the card go early. A card that has left the items
 *  takes its hold with it. */
export declare function holdStands<T>(key: string, hold: BoardHold, items: T[], getKey: (i: T) => string, getColumn: (i: T) => string): boolean;
/** A ref callback that keeps `map` to the cards on the page: set on mount,
 *  gone on unmount, so a removed card leaves no entry behind. */
export declare function trackNode<E>(map: Map<string, E>, key: string): (el: E | null) => void;

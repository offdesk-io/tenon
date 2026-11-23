/* The parts of BoardView's bookkeeping that need no React and no DOM, kept
   apart so the tests can hold them without a browser. No imports, so Node
   can load this file as it is. */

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
export function columnKeys<T>(items: T[], column: string, getKey: (i: T) => string, getColumn: (i: T) => string): string[] {
  const out: string[] = [];
  for (const i of items) if (getColumn(i) === column) out.push(getKey(i));
  return out;
}

/** Whether a hold still has work to do. An unsettled one always has. A
 *  settled one stands until the items stop showing the card where it was:
 *  for a move to another column, until its column changes; for a move inside
 *  one, until that column's order does. It compares keys and columns, never
 *  the array, so a caller that builds a new array of the same items every
 *  render does not let the card go early. A card that has left the items
 *  takes its hold with it. */
export function holdStands<T>(
  key: string, hold: BoardHold, items: T[], getKey: (i: T) => string, getColumn: (i: T) => string,
): boolean {
  if (!hold.settled) return true;
  const item = items.find((i) => getKey(i) === key);
  if (item === undefined || getColumn(item) !== hold.was) return false;
  if (hold.to !== hold.was) return true;
  const now = columnKeys(items, hold.was, getKey, getColumn);
  return now.length === hold.order.length && now.every((k, n) => k === hold.order[n]);
}

/** A ref callback that keeps `map` to the cards on the page: set on mount,
 *  gone on unmount, so a removed card leaves no entry behind. */
export function trackNode<E>(map: Map<string, E>, key: string): (el: E | null) => void {
  return (el) => {
    if (el) map.set(key, el);
    else map.delete(key);
  };
}

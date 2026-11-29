import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, DragEvent, ElementType, FocusEvent, HTMLAttributes, KeyboardEvent, ReactNode, SyntheticEvent } from 'react';
import { cx } from '../../utils';
import { Card } from '../Card/Card';
import { Column, ColumnEmpty } from '../Column/Column';
import type { ColumnDropState, ColumnTone } from '../Column/Column';
import { DropLine } from '../Reorder/DropLine';
import { afterPicture, claim, startDrag } from '../Reorder/reorderCore';
import { ViewStatusPill, plainText } from '../ViewStatus/ViewStatus';
import { columnKeys, holdStands, trackNode } from './boardState';
import type { BoardHold } from './boardState';
import type { ViewStatus } from '../ViewStatus/ViewStatus';
import './BoardView.css';

/* A board of columns, each a stack of cards, that cards are dragged between.

   Three apps had drawn one by now: the task board's tiers, Binder's pipeline
   and the posts dashboard's status columns. Each had a Column per key, its
   own drag code and its own idea of what a drop may do. The shape is the same
   in all three, so it lives here; what a drop means stays with the app.

   The drag carries what the task board and Binder's useColumnDrag learnt,
   through the same reorderCore that useReorder runs on: the fade waits a tick
   for the browser's picture, the picture is the whole card, the column body
   claims the drop so nothing above handles it twice, and the drop is the real
   end of the drag, since a card redrawn in another column may never get its
   dragend. Where it lands is the task board's DropLine, placed by which card
   midpoints the pointer is below.

   The app answers every drop. `canDrop` is asked while the card is still in
   the air, so a column that will refuse it says so before it lands. `onMove`
   answers the drop itself: true or nothing keeps it, false puts it back, and a
   promise holds the card where it was dropped, faded, until the app has asked
   whatever it needed to ask. The board never moves an item itself. It draws
   the app's `items`, plus the cards it is holding: one waiting for an answer,
   or one the app has said yes to and not yet moved in its items, which a
   state update that lands a render later would otherwise show snapping back
   and then jumping. A hold lets go once the items show the move.

   Space picks a focused card up, the arrows carry it between columns and up
   and down one, Space or Enter puts it down through the same `onMove`, and
   Escape puts it back. A live region says each step aloud. Tab goes to the
   card, then to each link or button the app drew inside it, then to the next
   card, so nothing in a card is out of a keyboard's reach. The one thing taken
   out of the tab order is a card whose own root is focusable, a Card given a
   tabIndex or drawn as a link, because the wrapper already is that card and a
   second stop on it would say the same thing twice. Enter on the wrapper then
   does what the root would have: onOpen, or the root's own click.

   Below 768px the columns still sit side by side, one to a screen with the
   edge of the next showing, and the board snaps to a column as it scrolls.
   `columnTabs` adds the task board's strip of column names above it, the
   one on screen lit, so a phone says how many columns there are and which
   one it is looking at. A name scrolls the board to its column.

   A column can fold, as Overview's do, so a row of long columns is not all
   open at once. It is the Column's own <details>, folded by the browser, so
   the board reads whether it is shut off the page rather than from its
   config: a folded column takes no drop, the arrow keys carry a card past
   it, and its cards are no tab stops because a shut <details> draws none of
   them. A card held over a column that is folded under it goes back.

   A column can also draw its own body, for one that holds groups, warnings
   or notes between its cards rather than a list of them: Overview's Tasks
   finished, or Quick wins with what it left out. The board draws that in
   place of the cards and leaves the column out of the drag and the keys.

   `layout="fill"` is for a row that should take the window's width rather
   than sit at 288px a column: Overview's, which bench drew on grid tracks of
   minmax(380px, 1fr) with Tasks finished at twice that. Here the columns
   are flex items with no basis, so the spare width goes by `grow` as a
   grid's fr does, and each stops at its `minWidth`, under which the row
   scrolls sideways. Below 768px it is the fixed board's one column to a
   screen. */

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

type Place = { to: string; index: number };
type Held = Place & { key: string; from: string };
type Over = { column: string; index: number; allowed: boolean };

/** Lay the items into their columns, then put each card the board is holding
 *  (a keyboard pick-up, a drop awaiting its answer) where it is held. */
function layout<T>(
  columns: BoardColumnConfig<T>[], items: T[], getKey: (i: T) => string, getColumn: (i: T) => string,
  holds: Map<string, Place>,
): Map<string, T[]> {
  const out = new Map<string, T[]>(columns.map((c) => [c.key, []]));
  const moved: [T, Place][] = [];
  for (const item of items) {
    const h = holds.get(getKey(item));
    if (h && out.has(h.to)) moved.push([item, h]);
    else out.get(getColumn(item))?.push(item);
  }
  for (const [item, h] of moved) {
    const list = out.get(h.to)!;
    list.splice(Math.max(0, Math.min(h.index, list.length)), 0, item);
  }
  return out;
}

/** The items once `move` is made: the one item taken out, given its new
 *  column by `setColumn`, and put back before `move.before`, or after the last
 *  item already in `move.to`. The sum an app does in its `onMove`. */
export function moveBoardItem<T>(
  items: T[], move: Pick<BoardMove<T>, 'key' | 'to' | 'before'>,
  getKey: (item: T) => string, getColumn: (item: T) => string, setColumn: (item: T, column: string) => T,
): T[] {
  const at = items.findIndex((i) => getKey(i) === move.key);
  if (at < 0) return items;
  const item = setColumn(items[at], move.to);
  const rest = items.filter((_, i) => i !== at);
  let to = move.before == null ? -1 : rest.findIndex((i) => getKey(i) === move.before);
  if (to < 0) {
    let last = -1;
    rest.forEach((i, n) => { if (getColumn(i) === move.to) last = n; });
    to = last < 0 ? rest.length : last + 1;
  }
  rest.splice(to, 0, item);
  return rest;
}

/** How many of the body's cards, the dragged one aside, sit above the pointer. */
function indexAt(body: HTMLElement, y: number, skip: string): number {
  let n = 0;
  body.querySelectorAll<HTMLElement>(':scope > [data-tenon-board-item]').forEach((el) => {
    if (el.dataset.tenonBoardItem === skip) return;
    const r = el.getBoundingClientRect();
    if (y > r.top + r.height / 2) n += 1;
  });
  return n;
}

const FOCUSABLE =
  'a[href], button, input, select, textarea, summary, iframe, [contenteditable=""], [contenteditable="true"], [tabindex]';
/** A root that stands for the whole card and that Enter can stand in for. */
const ACTIONABLE = 'a[href], button, [role="button"], [role="link"]';

/** A dimension token by name, or a CSS length as it is. */
const length = (v: string) => (/^dimension-\d+$/.test(v) ? `var(--tenon-${v})` : v);

/** A fill column's grow and floor, as the custom properties BoardView.css
 *  reads, or nothing when it takes the defaults. */
function fillStyle(col: { grow?: number; minWidth?: string }): CSSProperties | undefined {
  if (col.grow === undefined && col.minWidth === undefined) return undefined;
  const style: Record<string, string | number> = {};
  if (col.grow !== undefined) style['--tenon-board-grow'] = col.grow;
  if (col.minWidth !== undefined) style['--tenon-board-min'] = length(col.minWidth);
  return style as CSSProperties;
}

const isPromise = (v: unknown): v is Promise<boolean | void> =>
  !!v && typeof (v as Promise<unknown>).then === 'function';

/** Whether the column `el` sits in is a folded <details>. Read off the page
 *  rather than the config, since the browser folds it without asking React. */
const foldedAt = (el: Element | null | undefined) => {
  const col = el?.closest?.('[data-board-column]');
  return !!col && col.tagName === 'DETAILS' && !(col as HTMLDetailsElement).open;
};

export function BoardView<T>({
  columns, items, getKey, getColumn, onMove, canDrop, renderCard, getTitle, getMeta, getStatus, onOpen,
  reorder = true, locked = false, columnTitleAs = 'h2', columnTabs = false, layout: boardLayout = 'fixed',
  className, onScroll, ...rest
}: BoardViewProps<T>) {
  const hintId = useId();
  const boardRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(0);
  const [dragging, setDragging] = useState<string | null>(null);
  const [over, setOverState] = useState<Over | null>(null);
  const [holdState, setHolds] = useState<Map<string, BoardHold>>(() => new Map());
  const [held, setHeld] = useState<Held | null>(null);
  const [said, setSaid] = useState('');

  /* Refs beside the state: the handlers need the drag at once, and the state
     behind `dragging` is held back a tick on purpose. */
  const drag = useRef<{ key: string; from: string } | null>(null);
  const overRef = useRef<Over | null>(null);
  const nodes = useRef(new Map<string, HTMLElement>());
  /* A card moved into another column is a new element there, so focus is put
     back on it by key after the render that moved it: on the card, or on the
     nth focusable thing inside it when the focus was heading there. */
  const refocus = useRef<{ key: string; inner?: number } | null>(null);

  /* Holds the items have caught up with are dropped here, as the render
     reads them, and cleared from state by the effect below. */
  const stale: string[] = [];
  const pending = new Map<string, BoardHold>();
  holdState.forEach((h, key) => {
    if (holdStands(key, h, items, getKey, getColumn)) pending.set(key, h);
    else stale.push(key);
  });
  const waiting = (key: string) => pending.get(key)?.settled === false;
  const holds = new Map<string, Place>(pending);
  if (held) holds.set(held.key, held);
  const placed = layout(columns, items, getKey, getColumn, holds);
  const byKey = new Map(items.map((i) => [getKey(i), i]));

  const nameOf = (key: string) => {
    const item = byKey.get(key);
    return item && getTitle ? plainText(getTitle(item), key) : key;
  };
  const labelOf = (col: string) => plainText(columns.find((c) => c.key === col)?.label, col);
  /** The column's cards, without `skip`. */
  const others = (col: string, skip: string) => (placed.get(col) ?? []).filter((i) => getKey(i) !== skip);
  const allowed = (key: string, from: string, to: string) => {
    const item = byKey.get(key);
    return !!item && (!canDrop || to === from || canDrop(item, to, from));
  };

  /* Checked again rather than deleted by key, so a hold made for the same card
     since this render is not swept out with the old one. */
  const staleKey = stale.join('\u0000');
  useEffect(() => {
    if (!staleKey) return;
    setHolds((prev) => {
      const next = [...prev].filter(([k, h]) => holdStands(k, h, items, getKey, getColumn));
      return next.length === prev.size ? prev : new Map(next);
    });
  }, [staleKey]); // eslint-disable-line react-hooks/exhaustive-deps

  /* A card whose root is focusable would be a second stop on the same card,
     so the root leaves the tab order; the controls inside it keep theirs. Run
     when the cards change (which, where, whether they take focus), not on
     every render, since a mounted card's root does not change by itself. */
  const tabbable = !locked || !!onOpen;
  const cardSig = [...placed].map(([c, l]) => `${c}:${l.map(getKey).join(',')}`).join('|');
  useEffect(() => {
    if (!tabbable) return;
    nodes.current.forEach((el) => {
      const root = el.firstElementChild;
      if (root instanceof HTMLElement && root.matches(FOCUSABLE) && root.getAttribute('tabindex') !== '-1') {
        root.setAttribute('tabindex', '-1');
      }
    });
  }, [cardSig, tabbable]);

  /* Focus goes back to a card a key just moved, which is a new element if it
     changed column. */
  useLayoutEffect(() => {
    const r = refocus.current;
    if (!r) return;
    const card = nodes.current.get(r.key);
    if (!card || !card.isConnected) return;
    const el = r.inner == null ? card : card.querySelectorAll<HTMLElement>(FOCUSABLE)[r.inner] ?? card;
    if (document.activeElement !== el) el.focus();
    refocus.current = null;
  });

  const setOver = (o: Over | null) => {
    const a = overRef.current;
    if (a === o || (a && o && a.column === o.column && a.index === o.index && a.allowed === o.allowed)) return;
    overRef.current = o;
    setOverState(o);
  };

  const end = () => {
    drag.current = null;
    overRef.current = null;
    setDragging(null);
    setOverState(null);
  };

  const commit = (key: string, from: string, to: string, index: number, via: BoardMove<T>['via']) => {
    const item = byKey.get(key);
    if (!item) return;
    const list = others(to, key);
    const at = Math.max(0, Math.min(index, list.length));
    const now = (placed.get(from) ?? []).findIndex((i) => getKey(i) === key);
    if (to === from && at === now) {
      if (via === 'keyboard') setSaid(`${nameOf(key)} stayed in ${labelOf(from)}.`);
      return;
    }
    const before = list[at] ? getKey(list[at]) : null;
    let answer: BoardMoveAnswer;
    try {
      answer = onMove({ item, key, from, to, before, index: at, via });
    } catch {
      answer = false;
    }
    if (answer === false) {
      if (via === 'keyboard') refocus.current = { key };
      setSaid(`${nameOf(key)} stayed in ${labelOf(from)}.`);
      return;
    }
    /* What the app's items said before the move, which is what a hold waits
       to see change. Read from the items, not from where the card was drawn,
       since a card can be drawn where an earlier hold put it. */
    const was = getColumn(item);
    const hold: BoardHold = { to, index: at, settled: !isPromise(answer), via, was, order: columnKeys(items, was, getKey, getColumn) };
    setHolds((prev) => new Map(prev).set(key, hold));
    if (via === 'keyboard') refocus.current = { key };
    if (!isPromise(answer)) {
      setSaid(`${nameOf(key)} moved to ${labelOf(to)}.`);
      return;
    }
    setSaid(`${nameOf(key)} dropped on ${labelOf(to)}, waiting.`);
    const done = (ok: boolean) => {
      setHolds((prev) => {
        if (prev.get(key) !== hold) return prev; // moved again since
        const next = new Map(prev);
        if (ok) next.set(key, { ...hold, settled: true });
        else next.delete(key);
        return next;
      });
      if (via === 'keyboard') refocus.current = { key };
      setSaid(ok ? `${nameOf(key)} moved to ${labelOf(to)}.` : `${nameOf(key)} went back to ${labelOf(from)}.`);
    };
    answer.then((ok) => done(ok !== false), () => done(false));
  };

  /* ---- pointer drag ---- */

  const cardDrag = (key: string, col: string) => ({
    draggable: true as const,
    onDragStart: (ev: DragEvent<HTMLElement>) => {
      ev.stopPropagation();
      startDrag(ev, key, ev.currentTarget);
      drag.current = { key, from: col };
      afterPicture(() => { if (drag.current?.key === key) setDragging(key); });
    },
    onDragEnd: end,
  });

  const bodyDrop = (col: string) => ({
    onDragOver: (ev: DragEvent<HTMLElement>) => {
      const d = drag.current;
      if (!d || foldedAt(ev.currentTarget)) return;
      claim(ev);
      const ok = allowed(d.key, d.from, col) && (reorder || col !== d.from);
      if (!ok && ev.dataTransfer) ev.dataTransfer.dropEffect = 'none';
      const index = !ok ? -1 : reorder ? indexAt(ev.currentTarget, ev.clientY, d.key) : others(col, d.key).length;
      setOver({ column: col, index, allowed: ok });
    },
    onDragLeave: (ev: DragEvent<HTMLElement>) => {
      // Moving onto a card inside the body is not leaving it.
      if (ev.relatedTarget instanceof Node && ev.currentTarget.contains(ev.relatedTarget)) return;
      if (overRef.current?.column === col) setOver(null);
    },
    onDrop: (ev: DragEvent<HTMLElement>) => {
      const d = drag.current;
      if (!d || foldedAt(ev.currentTarget)) return;
      claim(ev);
      const o = overRef.current;
      end();
      if (o && o.column === col && o.allowed) commit(d.key, d.from, col, o.index, 'drag');
    },
  });

  /* ---- keyboard ---- */

  /** Whether a column can be carried into: it draws cards, not its own
   *  body, and is not folded. The fold is read off the page when the column
   *  is drawn, and off the config before it is. */
  const takes = (col: BoardColumnConfig<T>) => {
    if (col.body !== undefined) return false;
    const el = columnEls().find((c) => c.dataset.boardColumn === col.key);
    return el ? !foldedAt(el) : !(col.collapsible && col.open === false);
  };

  const position = (key: string, col: string, index: number) =>
    `${labelOf(col)}, ${index + 1} of ${others(col, key).length + 1}`;

  const onKey = (ev: KeyboardEvent<HTMLElement>, key: string, col: string) => {
    if (ev.target !== ev.currentTarget) return; // a key meant for a control inside the card
    const item = byKey.get(key);
    if (!item) return;
    if (!held || held.key !== key) {
      if (ev.key === 'Enter') {
        const root = ev.currentTarget.firstElementChild;
        if (onOpen) { ev.preventDefault(); onOpen(item); }
        else if (root instanceof HTMLElement && root.matches(ACTIONABLE)) { ev.preventDefault(); root.click(); }
        return;
      }
      if (ev.key !== ' ' || locked || waiting(key)) return;
      ev.preventDefault();
      const index = (placed.get(col) ?? []).findIndex((i) => getKey(i) === key);
      setHeld({ key, from: col, to: col, index });
      setSaid(`Picked up ${nameOf(key)}. ${position(key, col, index)}. Arrow keys move it, Space puts it down, Escape puts it back.`);
      return;
    }
    /* The columns a card can be carried into: the one it came from, and any
       other that is open. */
    const keys = columns.filter((c) => c.key === held.from || takes(c)).map((c) => c.key);
    const step = (to: string, index: number) => {
      refocus.current = { key };
      setHeld({ ...held, to, index });
      const no = !allowed(key, held.from, to);
      setSaid(no ? `${labelOf(to)} does not take ${nameOf(key)}.` : position(key, to, index));
    };
    switch (ev.key) {
      case 'ArrowLeft':
      case 'ArrowRight': {
        ev.preventDefault();
        const to = keys[keys.indexOf(held.to) + (ev.key === 'ArrowLeft' ? -1 : 1)];
        if (!to) return;
        const room = others(to, key).length;
        const index = to === held.from && !reorder
          ? (placed.get(held.from) ?? []).findIndex((i) => getKey(i) === key)
          : reorder ? Math.min(held.index, room) : room;
        step(to, Math.max(0, index));
        return;
      }
      case 'ArrowUp':
      case 'ArrowDown': {
        ev.preventDefault();
        if (!reorder) return;
        const index = held.index + (ev.key === 'ArrowUp' ? -1 : 1);
        if (index < 0 || index > others(held.to, key).length) return;
        step(held.to, index);
        return;
      }
      case ' ':
      case 'Enter': {
        ev.preventDefault();
        if (!allowed(key, held.from, held.to)) { setSaid(`${labelOf(held.to)} does not take ${nameOf(key)}.`); return; }
        const h = held;
        setHeld(null);
        refocus.current = { key };
        if (h.to === h.from && !reorder) { setSaid(`${nameOf(key)} stayed in ${labelOf(h.from)}.`); return; }
        commit(key, h.from, h.to, h.index, 'keyboard');
        return;
      }
      case 'Escape':
        ev.preventDefault();
        ev.stopPropagation();
        refocus.current = { key };
        setHeld(null);
        setSaid(`${nameOf(key)} put back in ${labelOf(held.from)}.`);
        return;
      default:
    }
  };

  /* Tabbing away from a card that is held puts it back, into one of its own
     controls included, since the keys only move it from the card. A blur with
     nowhere to go is the card itself being moved to another column, and is
     ignored, and so is a blur from a control inside the card. */
  const onBlur = (ev: FocusEvent<HTMLElement>, key: string) => {
    if (ev.target !== ev.currentTarget) return;
    if (!held || held.key !== key || !ev.relatedTarget) return;
    /* Into one of its own controls: putting the card back redraws it in its
       own column, a new element if it had been carried to another, so the
       focus follows to the same control there. */
    const to = ev.relatedTarget as HTMLElement;
    if (ev.currentTarget.contains(to)) {
      refocus.current = { key, inner: [...ev.currentTarget.querySelectorAll(FOCUSABLE)].indexOf(to) };
    }
    setHeld(null);
    setSaid(`${nameOf(key)} put back in ${labelOf(held.from)}.`);
  };

  /* A held card whose column folds shut under it would be carried on out of
     sight, so it goes back where it came from. */
  const onFold = (ev: SyntheticEvent<HTMLElement>, col: string) => {
    if (!held || (ev.currentTarget as HTMLDetailsElement).open) return;
    if (held.to !== col && held.from !== col) return;
    refocus.current = { key: held.key };
    setHeld(null);
    setSaid(`${nameOf(held.key)} put back in ${labelOf(held.from)}.`);
  };

  /* ---- the column strip ---- */

  const columnEls = () =>
    Array.from(boardRef.current?.querySelectorAll<HTMLElement>(':scope > [data-board-column]') ?? []);

  /* The column on screen is the one whose left edge is nearest the board's,
     which is where the snap puts it. */
  const readScroll = () => {
    const board = boardRef.current;
    if (!board) return;
    const left = board.getBoundingClientRect().left;
    let best = 0;
    let gap = Infinity;
    columnEls().forEach((el, i) => {
      const d = Math.abs(el.getBoundingClientRect().left - left);
      if (d < gap) { gap = d; best = i; }
    });
    setOnScreen(best);
  };

  const showColumn = (i: number) => {
    const board = boardRef.current;
    const el = columnEls()[i];
    if (!board || !el) return;
    const still = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    board.scrollTo({
      left: board.scrollLeft + el.getBoundingClientRect().left - board.getBoundingClientRect().left,
      behavior: still ? 'auto' : 'smooth',
    });
    setOnScreen(i);
  };

  /* The lit name is kept in view in the strip, which scrolls on its own when
     the names do not fit across the screen. */
  useEffect(() => {
    const strip = tabsRef.current;
    const tab = strip?.children[onScreen] as HTMLElement | undefined;
    if (!strip || !tab) return;
    const s = strip.getBoundingClientRect();
    const t = tab.getBoundingClientRect();
    if (t.left < s.left) strip.scrollLeft -= s.left - t.left;
    else if (t.right > s.right) strip.scrollLeft += t.right - s.right;
  }, [onScreen, columnTabs]);

  const defaultCard = (item: T) => (
    <Card
      title={getTitle ? getTitle(item) : getKey(item)}
      meta={getMeta?.(item)}
      footer={getStatus ? <ViewStatusPill status={getStatus(item)} /> : undefined}
      interactive={!!onOpen}
      onClick={onOpen ? () => onOpen(item) : undefined}
    />
  );

  const board = (
    <div
      ref={boardRef}
      className={cx('tenon-board', boardLayout === 'fill' && 'tenon-board--fill', className)}
      onScroll={columnTabs ? (ev) => { readScroll(); onScroll?.(ev); } : onScroll}
      {...rest}
    >
      {columns.map((col) => {
        const list = placed.get(col.key) ?? [];
        /* A column with its own body draws that, takes no drop and is never
           where a held card is, so none of the card drawing below applies. */
        const own = col.body !== undefined;
        const k = held?.to === col.key ? held : null;
        let dropState: ColumnDropState | undefined;
        if (over?.column === col.key && drag.current) {
          dropState = !over.allowed ? (drag.current.from === col.key ? undefined : 'deny')
            : drag.current.from === col.key ? undefined : 'accept';
        } else if (k && k.to !== k.from) {
          dropState = allowed(k.key, k.from, col.key) ? 'accept' : 'deny';
        }

        /* The line goes among the cards that are not being dragged, and not at
           the place the dragged card already sits, where a drop moves nothing.
           It counts from the ref rather than `dragging`, which is a tick late. */
        const carried = drag.current?.key ?? null;
        let line = over?.column === col.key && over.allowed && reorder ? over.index : -1;
        if (line >= 0 && drag.current?.from === col.key && list.findIndex((i) => getKey(i) === carried) === line) line = -1;

        const body: ReactNode[] = [];
        let n = 0;
        for (const item of own ? [] : list) {
          const key = getKey(item);
          if (key !== carried) {
            if (n === line) body.push(<DropLine key="tenon-board-dropline" />);
            n += 1;
          }
          const ctx: BoardCardContext = {
            column: col.key, dragging: key === dragging, pending: waiting(key), held: held?.key === key,
          };
          const canPick = !locked && !ctx.pending;
          body.push(
            <div
              key={key}
              ref={trackNode(nodes.current, key)}
              className={cx(
                'tenon-board__item',
                canPick && 'tenon-board__item--draggable',
                ctx.pending && 'tenon-board__item--pending',
                ctx.held && 'tenon-board__item--held',
              )}
              data-tenon-board-item={key}
              data-tenon-dragging={ctx.dragging ? '' : undefined}
              role="listitem"
              tabIndex={locked && !onOpen ? undefined : 0}
              aria-describedby={locked ? undefined : hintId}
              aria-busy={ctx.pending || undefined}
              onKeyDown={(ev) => onKey(ev, key, col.key)}
              onBlur={(ev) => onBlur(ev, key)}
              {...(canPick ? cardDrag(key, col.key) : {})}
            >
              {renderCard ? renderCard(item, ctx) : defaultCard(item)}
            </div>,
          );
        }
        if (line >= 0 && n === line) body.push(<DropLine key="tenon-board-dropline" />);

        return (
          <Column
            key={col.key}
            title={col.label}
            titleAs={columnTitleAs}
            desc={col.description}
            count={col.count === undefined ? list.length : col.count}
            sort={col.sort}
            action={col.action}
            filters={col.filters}
            footer={col.footer}
            tone={col.tone}
            muted={col.muted}
            dashed={col.dashed}
            dropState={dropState}
            collapsible={col.collapsible}
            open={col.open}
            collapseKey={col.collapseKey}
            onToggle={col.collapsible ? (ev) => onFold(ev, col.key) : undefined}
            style={boardLayout === 'fill' ? fillStyle(col) : undefined}
            className={col.className}
            bodyClassName={col.bodyClassName}
            id={col.id}
            data-board-column={col.key}
            bodyProps={own ? undefined : { role: list.length ? 'list' : undefined, ...(locked ? {} : bodyDrop(col.key)) }}
          >
            {own ? (typeof col.body === 'function' ? col.body(list) : col.body) : list.length ? body : (
              <>
                {line === 0 && <DropLine key="tenon-board-dropline" />}
                <ColumnEmpty>{col.empty ?? 'Nothing here'}</ColumnEmpty>
              </>
            )}
          </Column>
        );
      })}
      {!locked && (
        <span id={hintId} className="tenon-board__hint" hidden>
          Space picks the card up. Arrow keys move it, Space puts it down, Escape puts it back.
        </span>
      )}
      <div className="tenon-board__live" role="status" aria-live="polite">{said}</div>
    </div>
  );

  if (!columnTabs) return board;
  return (
    <div className="tenon-board-frame">
      <div ref={tabsRef} className="tenon-board__tabs" role="group" aria-label="Columns">
        {columns.map((col, i) => (
          <button
            key={col.key}
            type="button"
            className="tenon-board__tab"
            aria-current={i === onScreen ? 'true' : undefined}
            data-board-tab={col.key}
            onClick={() => showColumn(i)}
          >
            {col.label}
          </button>
        ))}
      </div>
      {board}
    </div>
  );
}

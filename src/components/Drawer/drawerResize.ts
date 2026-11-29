import type { KeyboardEvent, MouseEvent, PointerEvent } from 'react';

/* Dragging the drawer's left edge to make it wider, from the task board's
   drawer, where the width is remembered across reloads.

   It is plain event handlers rather than hooks, as the timeline's drag is,
   so the drawer adds no hook of its own for it. The width lives on the panel
   as --tenon-drawer-width while the pointer is down and is written straight
   to the element: React keeps the panel from one render to the next and only
   writes the style when its own value changes, so a render mid-drag does not
   snap it back. The handle's aria-valuenow is the width the reader chose, and
   the handlers read it back from there.

   What is chosen and what is drawn are two numbers. A drag records the width
   asked for, between `min` and `max`; the stylesheet then fits that to the
   window, so a narrow window never quietly overwrites the chosen width. */

export interface DrawerResize {
  min: number;
  max: number;
  /** What double-click or Enter puts it back to. */
  reset: number;
  storageKey?: string;
  onChange?: (width: number) => void;
}

/** Arrow keys move it this far; with Shift, four times as far. */
export const RESIZE_STEP = 16;

export const clampWidth = (px: number, min: number, max: number) =>
  Math.round(Math.min(Math.max(px, min), Math.max(min, max)));

/** The width kept under `key`, or undefined when there is none or no storage. */
export function storedWidth(key: string | undefined): number | undefined {
  if (!key) return undefined;
  try {
    const n = parseInt(globalThis.localStorage?.getItem(key) ?? '', 10);
    return n > 0 ? n : undefined;
  } catch {
    return undefined;
  }
}

function keep(key: string | undefined, px: number) {
  if (!key) return;
  try { globalThis.localStorage?.setItem(key, String(px)); } catch { /* private mode, or no storage */ }
}

/* Draws a width on the panel and the handle, and, once it is settled, keeps
   it and says so. */
function apply(grip: HTMLElement, px: number, o: DrawerResize, settled: boolean) {
  const width = clampWidth(px, o.min, o.max);
  grip.parentElement?.style.setProperty('--tenon-drawer-width', `${width}px`);
  grip.setAttribute('aria-valuenow', String(width));
  if (settled) {
    keep(o.storageKey, width);
    o.onChange?.(width);
  }
  return width;
}

const current = (grip: HTMLElement, o: DrawerResize) => {
  const n = Number(grip.getAttribute('aria-valuenow'));
  return Number.isFinite(n) && n > 0 ? n : o.reset;
};

/* The drag under way, if any: there is one pointer, so at most one. */
let live: (() => void) | null = null;

/** Ends a drag under way without keeping its width: the drawer calls it as
 *  it closes, so Escape mid-drag leaves no resize cursor on the page. */
export function endResize() {
  live?.();
}

export function gripHandlers(o: DrawerResize) {
  return {
    onPointerDown(e: PointerEvent<HTMLElement>) {
      if (e.button !== 0) return;
      e.preventDefault();
      const grip = e.currentTarget;
      const panel = grip.parentElement;
      if (!panel) return;
      grip.setPointerCapture?.(e.pointerId);
      grip.classList.add('tenon-drawer__grip--active');
      document.body.classList.add('tenon-drawer-resizing');
      const from = current(grip, o);
      let last = from;
      /* On the document rather than the handle, so a release still ends
         the drag when the handle has gone from the page under it. */
      const end = () => {
        document.removeEventListener('pointermove', move);
        document.removeEventListener('pointerup', up);
        document.removeEventListener('pointercancel', up);
        grip.classList.remove('tenon-drawer__grip--active');
        document.body.classList.remove('tenon-drawer-resizing');
        if (live === end) live = null;
      };
      /* The panel's right edge is the window's, so the width is the
         distance from it to the pointer. A drawer shut mid-drag ends it
         and keeps nothing. */
      const move = (ev: globalThis.PointerEvent) => {
        if (!grip.isConnected) { end(); return; }
        last = apply(grip, panel.getBoundingClientRect().right - ev.clientX, o, false);
      };
      const up = () => {
        end();
        // A press that never moved the edge changes nothing, and says nothing.
        if (last !== from && grip.isConnected) apply(grip, last, o, true);
      };
      live?.();
      live = end;
      document.addEventListener('pointermove', move);
      document.addEventListener('pointerup', up);
      document.addEventListener('pointercancel', up);
    },
    onDoubleClick(e: MouseEvent<HTMLElement>) {
      apply(e.currentTarget, o.reset, o, true);
    },
    /* The handle sits on the panel's left edge, so Left moves it left and
       makes the panel wider, as the window-splitter pattern has it. */
    onKeyDown(e: KeyboardEvent<HTMLElement>) {
      const grip = e.currentTarget;
      const step = e.shiftKey ? RESIZE_STEP * 4 : RESIZE_STEP;
      const now = current(grip, o);
      const next =
        e.key === 'ArrowLeft' ? now + step
          : e.key === 'ArrowRight' ? now - step
            : e.key === 'Home' ? o.min
              : e.key === 'End' ? o.max
                : e.key === 'Enter' ? o.reset
                  : null;
      if (next === null) return;
      e.preventDefault();
      apply(grip, next, o, true);
    },
  };
}

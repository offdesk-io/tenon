import type { FocusEvent, KeyboardEvent, PointerEvent } from 'react';
import { describeDates, moveDates, timelineMark } from './timelineDates';
import type { TimelineDates, TimelineDragKind, TimelineScale } from './timelineDates';

/* Dragging a mark to new dates, ported from the task board's Timeline.
   The board wrote the dates itself; this hands them to the app once, on
   release, and changes nothing else.

   It is plain event handlers rather than hooks, so the timeline stays a
   function with no hooks in it, edits included. What a drag needs to
   remember lives in the handler's closure while the pointer is down, and a
   keyboard edit, which spans several key presses, in a WeakMap keyed by the
   mark's element. The ghost, the date label and the faded original are drawn
   straight into the DOM, as the board drew them: React keeps the same
   elements from one render to the next and only writes what its own props
   changed, so they survive an unrelated render mid-drag.

   A mouse or pen drags at once, after 3px so a press that barely moved is
   still a press. A finger has to hold still on the mark for 400ms first.
   Until then the page scrolls as it always does, so a swipe that starts on a
   bar scrolls the timeline rather than moving the bar. Once the hold has
   armed the drag, the touchmove that would scroll is cancelled. */

export interface TimelineDateChange {
  /** The new dates, `YYYY-MM-DD`, or null for a date the item still has none of. */
  start: string | null;
  end: string | null;
  /** The dates as they were drawn before the change. */
  previous: { start: string | null; end: string | null };
  via: 'pointer' | 'keyboard';
}

export interface DragTarget {
  /** The mark's dates as drawn, days only. */
  dates: TimelineDates;
  scale: Pick<TimelineScale, 'start' | 'days'>;
  dayWidth: number;
  /** The item's title as text, for the live region. */
  name: string;
  /** The chart class the ghost takes, to match the mark. */
  chartClass: string;
  commit: (change: TimelineDateChange) => void;
}

const HOLD_MS = 400;
const TOUCH_SLOP = 8;
const CLICK_SLOP = 3;
/* How long a ghost waits for the app to redraw the mark at its new dates
   before giving up and showing the mark where it was. An app that saves
   to a server is given that long; one that turns the change down is seen to
   do so when it runs out. */
const HOLD_GHOST_MS = 3000;
const LIFTED = 'tenon-timeline__mark--lifted';

interface Session {
  target: DragTarget;
  mark: HTMLElement;
  /** Where the edit started from, the right way round. */
  from: TimelineDates;
  current: TimelineDates;
  ghost: HTMLSpanElement | null;
  label: HTMLSpanElement | null;
}

const pending = new WeakMap<HTMLElement, Session>();

function open(target: DragTarget, mark: HTMLElement): Session {
  mark.classList.add(LIFTED);
  const from = moveDates(target.dates, 'move', 0);
  return { target, mark, from, current: from, ghost: null, label: null };
}

/* Puts the ghost where the dates now are and the label above it. */
function draw(s: Session) {
  const { target, mark, current } = s;
  const m = timelineMark(current.start, current.end, target.scale);
  if (!s.ghost) {
    s.ghost = document.createElement('span');
    s.ghost.setAttribute('aria-hidden', 'true');
    mark.parentElement?.appendChild(s.ghost);
  }
  s.ghost.hidden = !m;
  if (m) {
    s.ghost.className = [
      'tenon-timeline__mark', `tenon-timeline__mark--${m.kind}`, 'tenon-timeline__mark--ghost', target.chartClass,
      m.clippedStart ? 'tenon-timeline__mark--clipped-start' : '',
      m.clippedEnd ? 'tenon-timeline__mark--clipped-end' : '',
    ].filter(Boolean).join(' ');
    s.ghost.style.left = `${m.offset * target.dayWidth}px`;
    s.ghost.style.width = `${m.span * target.dayWidth}px`;
  }
  const root = mark.closest('.tenon-timeline');
  if (!s.label && root) {
    s.label = document.createElement('span');
    s.label.className = 'tenon-timeline__drag-label';
    s.label.setAttribute('aria-hidden', 'true');
    root.appendChild(s.label);
  }
  if (s.label) {
    s.label.textContent = describeDates(current, false);
    const r = (m ? s.ghost : mark).getBoundingClientRect();
    s.label.style.left = `${r.left + r.width / 2}px`;
    s.label.style.top = `${r.top}px`;
  }
}

function say(mark: HTMLElement, text: string) {
  const live = mark.closest('.tenon-timeline')?.querySelector('.tenon-timeline__live');
  if (live) live.textContent = text;
}

const same = (a: TimelineDates, b: TimelineDates) => a.start === b.start && a.end === b.end;

/* Ends an edit. A kept change goes to the app and the ghost stays where it
   landed until the app redraws the mark, so a save that lands a render
   later never shows the mark jump back and forward again. */
function close(s: Session, keep: boolean, via: TimelineDateChange['via']) {
  s.label?.remove();
  const changed = keep && !same(s.current, s.from);
  const settle = () => { s.ghost?.remove(); s.mark.classList.remove(LIFTED); };
  if (!changed) { settle(); return; }
  const watch = new MutationObserver(() => { watch.disconnect(); clearTimeout(timer); settle(); });
  watch.observe(s.mark, { attributes: true, attributeFilter: ['style', 'data-start', 'data-end'] });
  const timer = setTimeout(() => { watch.disconnect(); settle(); }, HOLD_GHOST_MS);
  s.target.commit({
    start: s.current.start || null,
    end: s.current.end || null,
    previous: { start: s.from.start || null, end: s.from.end || null },
    via,
  });
}

export function markPointerDown(e: PointerEvent<HTMLElement>, target: DragTarget) {
  if (e.button !== 0 || !e.isPrimary) return;
  const mark = e.currentTarget;
  const held = pending.get(mark);
  if (held) { pending.delete(mark); close(held, false, 'keyboard'); }

  const handle = (e.target as HTMLElement).closest<HTMLElement>('[data-drag]');
  const kind = (handle?.dataset.drag ?? 'move') as TimelineDragKind;
  const { pointerId: id, clientX: x0, clientY: y0 } = e;
  const touch = e.pointerType === 'touch';
  let armed = !touch;
  let moved = false;
  let s: Session | null = null;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const block = (ev: Event) => ev.preventDefault();
  const begin = () => { if (!s) { s = open(target, mark); draw(s); } };

  const move = (ev: globalThis.PointerEvent) => {
    if (ev.pointerId !== id) return;
    const dx = ev.clientX - x0;
    if (!armed) {
      if (Math.hypot(dx, ev.clientY - y0) > TOUCH_SLOP) end(false);
      return;
    }
    if (!moved && Math.abs(dx) < CLICK_SLOP) return;
    moved = true;
    ev.preventDefault();
    begin();
    s!.current = moveDates(s!.from, kind, Math.round(dx / target.dayWidth));
    draw(s!);
  };
  const up = (ev: globalThis.PointerEvent) => { if (ev.pointerId === id) end(true); };
  const cancel = (ev: globalThis.PointerEvent) => { if (ev.pointerId === id) end(false); };
  const key = (ev: globalThis.KeyboardEvent) => { if (ev.key === 'Escape') { ev.preventDefault(); end(false); } };

  function end(keep: boolean) {
    clearTimeout(timer);
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', up);
    window.removeEventListener('pointercancel', cancel);
    window.removeEventListener('keydown', key, true);
    window.removeEventListener('touchmove', block);
    window.removeEventListener('contextmenu', block, true);
    if (s) close(s, keep, 'pointer');
  }

  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', up);
  window.addEventListener('pointercancel', cancel);
  window.addEventListener('keydown', key, true);
  if (touch) {
    timer = setTimeout(() => {
      armed = true;
      window.addEventListener('touchmove', block, { passive: false });
      window.addEventListener('contextmenu', block, true);
      begin();
    }, HOLD_MS);
  } else {
    try { mark.setPointerCapture(id); } catch { /* the pointer is already gone */ }
  }
}

/* Arrows move the mark a day, Shift with an arrow its end and Alt with an
   arrow its start. Nothing goes to the app until Enter or Space; Escape, or
   leaving the mark, puts it back, as a held card on the board does. */
export function markKeyDown(e: KeyboardEvent<HTMLElement>, target: DragTarget) {
  const mark = e.currentTarget;
  let s = pending.get(mark);
  const step = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0;
  if (step) {
    e.preventDefault();
    if (!s) { s = open(target, mark); pending.set(mark, s); }
    s.current = moveDates(s.current, e.shiftKey ? 'end' : e.altKey ? 'start' : 'move', step);
    draw(s);
    say(mark, `${target.name}: ${describeDates(s.current)}. Enter to keep, Escape to undo.`);
  } else if (s && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    pending.delete(mark);
    say(mark, `${target.name}: ${same(s.current, s.from) ? 'unchanged' : describeDates(s.current)}.`);
    close(s, true, 'keyboard');
  } else if (s && e.key === 'Escape') {
    e.preventDefault();
    e.stopPropagation();
    pending.delete(mark);
    say(mark, `${target.name}: put back, ${describeDates(s.from)}.`);
    close(s, false, 'keyboard');
  }
}

export function markBlur(e: FocusEvent<HTMLElement>) {
  const s = pending.get(e.currentTarget);
  if (!s) return;
  pending.delete(e.currentTarget);
  say(s.mark, `${s.target.name}: put back, ${describeDates(s.from)}.`);
  close(s, false, 'keyboard');
}

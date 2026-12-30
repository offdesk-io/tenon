import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import { RiAddLine, RiArrowLeftDoubleLine, RiArrowRightDoubleLine } from '@remixicon/react';
import { cn } from './cn.js';
import { Button } from './Button.js';
import { useCardDrag } from './CardDrag.js';
/** The keys of a column's cards in the app's items, as one string to compare. */
const orderOf = (col, items, getKey, getColumn) => items.filter((i) => getColumn(i) === col).map(getKey).join('\u0000');
/** Whether a hold still has work to do: an unsettled one always has, a settled one until the items move the card
 * out of the column it was in, or, put down in that same column, until they show it in another order. It never compares
 * the array itself, so a caller that builds a new array of the same items every render does not let the card go early. A
 * card that has left the items takes its hold with it. */
function holdStands(key, hold, items, getKey, getColumn) {
    if (!hold.settled)
        return true;
    const item = items.find((i) => getKey(i) === key);
    if (item === undefined || getColumn(item) !== hold.was)
        return false;
    return hold.to !== hold.was || orderOf(hold.was, items, getKey, getColumn) === hold.order;
}
/** Lay the items into their columns, then put each card the board is holding where it is held, in the order they were
 * put down, since one can stand beside another. */
function lay(columns, items, getKey, getColumn, holds) {
    const out = new Map(columns.map((c) => [c.key, []]));
    const moved = new Map();
    for (const item of items) {
        const h = holds.get(getKey(item));
        if (h && out.has(h.to))
            moved.set(getKey(item), item);
        else
            out.get(getColumn(item))?.push(item);
    }
    holds.forEach((h, key) => {
        const item = moved.get(key);
        if (item === undefined)
            return;
        const list = out.get(h.to);
        const at = (k) => (k == null ? -1 : list.findIndex((i) => getKey(i) === k));
        const [before, after] = [at(h.before), at(h.after)];
        const index = before >= 0 ? before : after >= 0 ? after + 1 : h.index;
        list.splice(Math.max(0, Math.min(index, list.length)), 0, item);
    });
    return out;
}
const FOCUSABLE = 'a[href], button, input, select, textarea, summary, iframe, [contenteditable=""], [contenteditable="true"], [tabindex]';
const isPromise = (v) => !!v && typeof v.then === 'function';
function Board({ columns, items, getKey, getColumn, onMove, order = 'sorted', landsAt, canDrop, renderCard, getTitle, onOpen, columnTitleAs = 'h2', foldable = false, foldKey, pageSize, className, ...rest }) {
    const hintId = React.useId();
    const byHand = (col) => order === 'hand' && !columns.find((c) => c.key === col)?.sorted;
    const [holdState, setHolds] = React.useState(() => new Map());
    const [held, setHeld] = React.useState(null);
    const [said, setSaid] = React.useState('');
    const [folded, setFolded] = React.useState(() => readFolds(foldKey, columns.map((c) => c.key)));
    // How many cards each column draws, kept per column beside the drag state: past the page a column is cut and a
    // "See more" button sits at the foot of its cards.
    const [shown, setShown] = React.useState(() => new Map());
    // The fold button swaps for its opposite, so focus is put on the new one after the render that swapped them.
    const foldFocus = React.useRef(null);
    const root = React.useRef(null);
    const nodes = React.useRef(new Map());
    // A card moved into another column is a new element there, so focus is put back on it by key after the render
    // that moved it: on the card, or on the nth focusable thing inside it when the focus was heading there.
    const refocus = React.useRef(null);
    // Holds the items have caught up with are dropped here, as the render reads them, and cleared from state below.
    const stale = [];
    const pending = new Map();
    holdState.forEach((h, key) => {
        if (holdStands(key, h, items, getKey, getColumn))
            pending.set(key, h);
        else
            stale.push(key);
    });
    const waiting = (key) => pending.get(key)?.settled === false;
    const holds = new Map(pending);
    if (held) {
        holds.delete(held.key);
        holds.set(held.key, held);
    }
    const placed = lay(columns, items, getKey, getColumn, holds);
    const byKey = new Map(items.map((i) => [getKey(i), i]));
    const nameOf = (key) => {
        const item = byKey.get(key);
        return item && getTitle ? getTitle(item) : key;
    };
    const labelOf = (col) => {
        const l = columns.find((c) => c.key === col)?.label;
        return typeof l === 'string' || typeof l === 'number' ? String(l) : col;
    };
    /** The column's cards, without `skip`. */
    const others = (col, skip) => (placed.get(col) ?? []).filter((i) => getKey(i) !== skip);
    const placeIn = (col, key) => Math.max(0, (placed.get(col) ?? []).findIndex((i) => getKey(i) === key));
    /** The page size that applies to a column: its own, else the board's. Below 1 there is no cut. */
    const capOf = (col) => {
        const size = columns.find((c) => c.key === col)?.pageSize ?? pageSize;
        return size != null && size >= 1 ? Math.floor(size) : Infinity;
    };
    /** A card in the air — dragged, held from the keyboard, or held by a drop — stays drawn even past its column's cut. */
    const carried = (key) => key === drag.dragging || held?.key === key || pending.has(key);
    /** The cards of a column as they are drawn: the first page, plus any card in the air. */
    const visible = (col) => {
        const list = placed.get(col) ?? [];
        const cap = shown.get(col) ?? capOf(col);
        return list.filter((item, i) => i < cap || carried(getKey(item)));
    };
    /** The visible cards of a column, without `skip`: where a drop on a cut column lands. */
    const visOthers = (col, skip) => visible(col).filter((i) => getKey(i) !== skip);
    /** Sorted: where the card would sit in the column. Its own place in its own, and the app's sort says for another. */
    const sortedPlace = (key, from, to, own) => {
        const item = byKey.get(key);
        if (to === from)
            return own;
        const last = visOthers(to, key).length;
        return item && landsAt ? Math.max(0, Math.min(landsAt(item, to), last)) : last;
    };
    const allowed = (key, from, to) => {
        const item = byKey.get(key);
        return !!item && (!canDrop || to === from || canDrop(item, to, from));
    };
    // Checked again rather than deleted by key, so a hold made for the same card since this render stays.
    const staleKey = stale.join('\u0000');
    React.useEffect(() => {
        if (!staleKey)
            return;
        setHolds((prev) => {
            const next = [...prev].filter(([k, h]) => holdStands(k, h, items, getKey, getColumn));
            return next.length === prev.size ? prev : new Map(next);
        });
    }, [staleKey]); // eslint-disable-line react-hooks/exhaustive-deps
    // A card whose root is focusable would be a second stop on the same card, so the root leaves the tab order; the
    // controls inside it keep theirs. Run when the cards change, not on every render.
    const cardSig = [...placed].map(([c, l]) => `${c}:${l.map(getKey).join(',')}`).join('|');
    const shownSig = [...shown].map(([c, n]) => `${c}:${n}`).join('|');
    React.useEffect(() => {
        nodes.current.forEach((el) => {
            const root = el.firstElementChild;
            if (root instanceof HTMLElement && root.matches(FOCUSABLE) && root.getAttribute('tabindex') !== '-1') {
                root.setAttribute('tabindex', '-1');
            }
        });
    }, [cardSig, shownSig]);
    // Focus goes back to a card a key just moved, which is a new element if it changed column.
    React.useLayoutEffect(() => {
        const r = refocus.current;
        if (!r)
            return;
        const card = nodes.current.get(r.key);
        if (!card || !card.isConnected)
            return;
        const el = r.inner == null ? card : card.querySelectorAll(FOCUSABLE)[r.inner] ?? card;
        if (document.activeElement !== el)
            el.focus();
        refocus.current = null;
    });
    React.useLayoutEffect(() => {
        const key = foldFocus.current;
        if (!key)
            return;
        foldFocus.current = null;
        const col = Array.from(root.current?.querySelectorAll('[data-board-column]') ?? []).find((el) => el.dataset.boardColumn === key);
        col?.querySelector('[data-slot=board-fold]')?.focus();
    });
    const fold = (key) => {
        const next = new Set(folded);
        if (next.has(key))
            next.delete(key);
        else
            next.add(key);
        setFolded(next);
        writeFold(foldKey, key, next.has(key));
        foldFocus.current = key;
    };
    /** `own` is the card's place in `from`, where a drop changes nothing. */
    const commit = (key, from, to, index, own, via) => {
        const item = byKey.get(key);
        if (!item)
            return;
        const list = visOthers(to, key);
        const at = Math.max(0, Math.min(index, list.length));
        if (to === from && at === own) {
            if (via === 'keyboard')
                setSaid(`${nameOf(key)} stayed in ${labelOf(from)}.`);
            return;
        }
        const before = list[at] ? getKey(list[at]) : null;
        const after = at > 0 ? getKey(list[at - 1]) : null;
        let answer;
        try {
            answer = onMove({ item, key, from, to, before, after, index: at, via });
        }
        catch {
            answer = false;
        }
        if (answer === false) {
            if (via === 'keyboard')
                refocus.current = { key };
            setSaid(`${nameOf(key)} stayed in ${labelOf(from)}.`);
            return;
        }
        // What the app's items said before the move, which is what a hold waits to see change.
        const was = getColumn(item);
        const hold = {
            to, index: at, before, after, settled: !isPromise(answer), via, was,
            order: orderOf(was, items, getKey, getColumn),
        };
        setHolds((prev) => {
            const next = new Map(prev);
            next.delete(key); // so the last one put down is laid last
            return next.set(key, hold);
        });
        if (via === 'keyboard')
            refocus.current = { key };
        const moved = `${nameOf(key)} moved to ${byHand(to) ? position(key, to, at) : labelOf(to)}.`;
        if (!isPromise(answer)) {
            setSaid(moved);
            return;
        }
        setSaid(`${nameOf(key)} dropped on ${labelOf(to)}, waiting.`);
        const done = (ok) => {
            setHolds((prev) => {
                if (prev.get(key) !== hold)
                    return prev; // moved again since
                const next = new Map(prev);
                if (ok)
                    next.set(key, { ...hold, settled: true });
                else
                    next.delete(key);
                return next;
            });
            if (via === 'keyboard')
                refocus.current = { key };
            setSaid(ok ? moved : `${nameOf(key)} went back to ${labelOf(from)}.`);
        };
        answer.then((ok) => done(ok !== false), () => done(false));
    };
    /* ---- pointer drag ---- */
    /** Where a dragged card lands, given the card it is under: '' for the top. A folded column has no places, so there it
     * goes last. */
    const dropPlace = (m) => {
        if (!byHand(m.to))
            return sortedPlace(m.card, m.from, m.to, placeIn(m.from, m.card));
        const list = visOthers(m.to, m.card);
        if (foldable && folded.has(m.to))
            return m.to === m.from ? placeIn(m.from, m.card) : list.length;
        return list.findIndex((i) => getKey(i) === m.after) + 1;
    };
    const drag = useCardDrag({
        canDrop: (m) => allowed(m.card, m.from, m.to),
        place: (m) => {
            const at = dropPlace(m);
            return at > 0 ? getKey(others(m.to, m.card)[at - 1]) : '';
        },
        onDrop: (m) => { if (byHand(m.to) || m.to !== m.from)
            commit(m.card, m.from, m.to, dropPlace(m), placeIn(m.from, m.card), 'drag'); },
        cardAttribute: 'data-board-item',
    });
    /* ---- keyboard ---- */
    const position = (key, col, index) => `${labelOf(col)}, ${index + 1} of ${others(col, key).length + 1}`;
    const onKey = (ev, key, col) => {
        if (ev.target !== ev.currentTarget)
            return; // a key meant for a control inside the card
        const item = byKey.get(key);
        if (!item)
            return;
        if (!held || held.key !== key) {
            if (ev.key === 'Enter') {
                if (onOpen) {
                    ev.preventDefault();
                    onOpen(item);
                }
                return;
            }
            if (ev.key !== ' ' || waiting(key))
                return;
            ev.preventDefault();
            const index = placeIn(col, key);
            setHeld({ key, from: col, to: col, index, own: index });
            setSaid(`Picked up ${nameOf(key)}. ${position(key, col, index)}. Arrow keys move it, Space puts it down, Escape puts it back.`);
            return;
        }
        const keys = columns.map((c) => c.key);
        switch (ev.key) {
            case 'ArrowLeft':
            case 'ArrowRight': {
                ev.preventDefault();
                const to = keys[keys.indexOf(held.to) + (ev.key === 'ArrowLeft' ? -1 : 1)];
                if (!to)
                    return;
                // By hand it keeps its height as it crosses, as far as the next column goes.
                const index = byHand(to) ? Math.min(held.index, others(to, key).length) : sortedPlace(key, held.from, to, held.own);
                refocus.current = { key };
                setHeld({ ...held, to, index });
                setSaid(!allowed(key, held.from, to) ? `${labelOf(to)} does not take ${nameOf(key)}.` : position(key, to, index));
                return;
            }
            case 'ArrowUp':
            case 'ArrowDown': {
                // In a sorted column nothing moves, and the keys are only kept from scrolling the page under a held card.
                ev.preventDefault();
                const index = held.index + (ev.key === 'ArrowUp' ? -1 : 1);
                if (!byHand(held.to) || index < 0 || index > others(held.to, key).length)
                    return;
                refocus.current = { key };
                setHeld({ ...held, index });
                setSaid(position(key, held.to, index));
                return;
            }
            case ' ':
            case 'Enter': {
                ev.preventDefault();
                if (!allowed(key, held.from, held.to)) {
                    setSaid(`${labelOf(held.to)} does not take ${nameOf(key)}.`);
                    return;
                }
                const h = held;
                setHeld(null);
                refocus.current = { key };
                commit(key, h.from, h.to, h.index, h.own, 'keyboard');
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
    /* Tabbing away from a held card puts it back, into one of its own controls included, since the keys only move it
     * from the card. A blur with nowhere to go is the card itself being moved to another column, and is ignored. */
    const onBlur = (ev, key) => {
        if (ev.target !== ev.currentTarget)
            return;
        if (!held || held.key !== key || !ev.relatedTarget)
            return;
        const to = ev.relatedTarget;
        if (ev.currentTarget.contains(to)) {
            refocus.current = { key, inner: [...ev.currentTarget.querySelectorAll(FOCUSABLE)].indexOf(to) };
        }
        setHeld(null);
        setSaid(`${nameOf(key)} put back in ${labelOf(held.from)}.`);
    };
    return (_jsxs("div", { ref: root, "data-slot": "board", className: cn('flex min-h-[calc(100dvh-10rem)] items-stretch gap-3 overflow-x-auto pb-2 max-md:snap-x max-md:snap-mandatory max-md:overscroll-x-contain', className), ...rest, children: [columns.map((col) => {
                const list = placed.get(col.key) ?? [];
                const shownCards = visible(col.key);
                const hidden = list.length - shownCards.length;
                const k = held?.to === col.key ? held : null;
                let drop;
                if (drag.over?.to === col.key) {
                    drop = drag.over.from === col.key ? undefined : drag.over.refused ? 'deny' : 'accept';
                }
                else if (k && k.to !== k.from) {
                    drop = allowed(k.key, k.from, col.key) ? 'accept' : 'deny';
                }
                const cards = drag.withGhost(col.key, shownCards.map((item) => {
                    const key = getKey(item);
                    const ctx = { column: col.key, dragging: key === drag.dragging, pending: waiting(key), held: held?.key === key };
                    return (_jsx("div", { ref: (el) => { if (el)
                            nodes.current.set(key, el);
                        else
                            nodes.current.delete(key); }, "data-slot": "board-item", "data-board-item": key, "data-dragging": ctx.dragging ? '' : undefined, "data-held": ctx.held ? '' : undefined, className: cn('relative rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-dragging:opacity-40', !ctx.pending && 'cursor-grab active:cursor-grabbing', ctx.pending && 'cursor-progress opacity-55', 
                        // Picked up from the keyboard: lifted, and ringed in the text colour rather than the focus ring.
                        ctx.held && 'shadow-lg ring-2 ring-foreground ring-offset-1 ring-offset-background focus-visible:ring-foreground'), role: "listitem", tabIndex: 0, "aria-describedby": hintId, "aria-busy": ctx.pending || undefined, onKeyDown: (ev) => onKey(ev, key, col.key), onBlur: (ev) => onBlur(ev, key), ...(ctx.pending ? {} : drag.cardProps(key, col.key)), children: renderCard(item, ctx) }, key));
                }));
                return (_jsx(BoardColumn, { title: col.label, titleAs: columnTitleAs, count: col.count === undefined ? list.length : col.count, extra: col.extra, colour: col.colour, muted: col.muted, footer: col.footer, drop: drop, 
                    // A card carried from the keyboard opens a folded column while it is over it, so it stays in sight.
                    folded: foldable && folded.has(col.key) && !k, onFold: foldable ? () => fold(col.key) : undefined, "data-board-column": col.key, bodyProps: { role: list.length ? 'list' : undefined }, ...drag.columnProps(col.key), children: cards.length ? (_jsxs(_Fragment, { children: [cards, hidden > 0 && (_jsxs(Button, { type: "button", variant: "ghost", "data-slot": "board-more", className: "h-8 w-full shrink-0 justify-start text-xs text-muted-foreground hover:text-foreground", onClick: () => setShown((prev) => {
                                    const next = new Map(prev);
                                    const cap = capOf(col.key);
                                    next.set(col.key, (next.get(col.key) ?? cap) + cap);
                                    return next;
                                }), children: ["See more (", hidden, ")"] }))] })) : (_jsx("div", { "data-slot": "board-empty", className: "pointer-events-none flex h-12 items-center justify-center rounded-sm border border-dashed border-border/60 text-xs text-muted-foreground", children: col.empty ?? 'Nothing here' })) }, col.key));
            }), _jsx("span", { id: hintId, hidden: true, children: "Space picks the card up. Arrow keys move it, Space puts it down, Escape puts it back." }), _jsx("div", { className: "sr-only", role: "status", "aria-live": "polite", children: said })] }));
}
/* ---- folds, kept per device when the board has a key ---- */
function readFolds(foldKey, keys) {
    const out = new Set();
    if (!foldKey)
        return out;
    for (const k of keys) {
        try {
            if (localStorage.getItem(`${foldKey}.${k}`) === 'folded')
                out.add(k);
        }
        catch {
            // Storage can be off (a private window); every column starts open.
        }
    }
    return out;
}
function writeFold(foldKey, key, isFolded) {
    if (!foldKey)
        return;
    try {
        if (isFolded)
            localStorage.setItem(`${foldKey}.${key}`, 'folded');
        else
            localStorage.removeItem(`${foldKey}.${key}`);
    }
    catch {
        // The column still folds, it just isn't remembered.
    }
}
/** The word after a column's count, for a theme that shows it. */
const countUnit = (count) => (typeof count === 'number' ? (count === 1 ? 'item' : 'items') : undefined);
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
function BoardColumn({ title, titleAs: Title = 'h2', count, extra, colour, muted, footer, drop, folded, onFold, bodyProps, className, style, children, ...props }) {
    const name = typeof title === 'string' ? title : undefined;
    const fill = cn(drop === 'accept' && 'bg-accent/40 ring-1 ring-ring/30', drop === 'deny' && 'bg-destructive/10 ring-1 ring-destructive/40');
    // --column-colour is the same colour for a theme that marks the column another way.
    const line = colour ? { borderInlineStartColor: colour, '--column-colour': colour, ...style } : style;
    if (folded) {
        return (_jsx("section", { "data-slot": "board-column", "data-drop": drop, "data-folded": "", style: line, className: cn('flex w-10 shrink-0 flex-col rounded-md border border-s-2 border-border bg-card/50 max-md:snap-start', className), ...props, children: _jsxs("div", { ...bodyProps, "data-slot": "board-column-body", className: cn('flex flex-1 flex-col items-center justify-between gap-2 rounded-md py-2', fill, bodyProps?.className), children: [_jsx(Button, { "data-slot": "board-fold", type: "button", variant: "ghost", size: "icon", className: "size-6", onClick: onFold, "aria-label": name ? `Expand column ${name}` : 'Expand column', children: _jsx(RiArrowRightDoubleLine, { className: "size-3.5" }) }), _jsx(Title, { className: cn('m-0 text-xs font-medium [transform:rotate(180deg)] [writing-mode:vertical-rl]', muted ? 'text-muted-foreground' : 'text-foreground'), children: title }), count != null && _jsx("span", { "data-slot": "board-count", "data-count-unit": countUnit(count), className: "text-[10px] text-muted-foreground tabular-nums", children: count })] }) }));
    }
    return (_jsxs("section", { "data-slot": "board-column", "data-drop": drop, style: line, className: cn('flex w-80 shrink-0 flex-col rounded-md border-y border-s-4 border-e border-border bg-card/40 max-md:w-[calc(100%-2rem)] max-md:snap-start', className), ...props, children: [_jsxs("div", { "data-slot": "board-column-head", className: "flex items-center gap-1 px-2.5 py-2", children: [_jsxs("div", { className: "flex min-w-0 flex-1 items-center gap-2", children: [_jsx(Title, { className: cn('m-0 truncate text-sm font-medium', muted ? 'text-muted-foreground' : 'text-foreground'), children: title }), count != null && (_jsx("span", { "data-slot": "board-count", "data-count-unit": countUnit(count), className: "shrink-0 rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground tabular-nums", children: count })), extra != null && _jsx("span", { "data-slot": "board-total", className: "ml-auto shrink-0 text-xs text-muted-foreground tabular-nums", children: extra })] }), onFold && (_jsx(Button, { "data-slot": "board-fold", type: "button", variant: "ghost", size: "icon", className: "size-6 shrink-0", onClick: onFold, "aria-label": name ? `Collapse column ${name}` : 'Collapse column', children: _jsx(RiArrowLeftDoubleLine, { className: "size-3.5" }) }))] }), _jsx("div", { ...bodyProps, "data-slot": "board-column-body", className: cn('mx-1.5 mb-1.5 flex min-h-12 flex-1 flex-col gap-2 rounded-sm p-1.5 transition-colors', fill, bodyProps?.className), children: children }), footer ? _jsx("div", { "data-slot": "board-column-footer", className: "border-t border-border/60 px-1.5 py-1.5", children: footer }) : null] }));
}
/** The button at the foot of a column that adds to it: a quiet, full-width ghost button with a plus. */
function ColumnAdd({ className, children, ...props }) {
    return (_jsxs(Button, { type: "button", variant: "ghost", "data-slot": "column-add", className: cn('h-8 w-full justify-start text-xs text-muted-foreground hover:text-foreground', className), ...props, children: [_jsx(RiAddLine, { "aria-hidden": "true", className: "size-3.5" }), children] }));
}
export { Board, BoardColumn, ColumnAdd };

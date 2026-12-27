import { jsx as _jsx } from "react/jsx-runtime";
import { forwardRef, useEffect, useRef, useState } from 'react';
/** The gap a dragged card will land in. Its look is in base.css alone, so its class is only what an app gives it. */
export const DropGhost = forwardRef(function DropGhost({ height, own, style, ...props }, ref) {
    return _jsx("div", { ref: ref, "aria-hidden": "true", ...props, "data-slot": "drop-ghost", "data-own": own ? '' : undefined, style: { height, ...style } });
});
/**
 * The card a pointer at `y` is under, '' for none. Above the list is its top and below it its end, however far it is
 * scrolled. A card counts as passed at its middle, where it is drawn now. The ghost only ever pushes down the cards the
 * pointer has not passed, so they stay not passed and a pointer that is still gets the same answer. To go back, it has to
 * reach the middle of the card above the ghost, so there is no height where a small move flips it to and fro.
 */
function cardAbove(cards, keyOf, y) {
    const list = cards[0]?.parentElement;
    if (!list)
        return '';
    const view = list.getBoundingClientRect();
    if (y < view.top)
        return '';
    if (y > view.bottom)
        return keyOf(cards[cards.length - 1]);
    let above = '';
    for (const el of cards) {
        const box = el.getBoundingClientRect();
        if (y > box.top + box.height / 2)
            above = keyOf(el);
    }
    return above;
}
/**
 * Dragging cards between and within the columns of a board, with a ghost where the card will land. The app draws the
 * columns and the cards, and owns the order and the saving. The hook says where a card is and where it was dropped.
 *
 * The drop is the end of the drag, and it reads its column and place from the drop itself, so a flick that saw one dragover
 * or none still lands. A drop at the height of the last dragover lands where the ghost was, even if it has gone. `dragend` only cleans up, since a card redrawn in another column may never get it.
 */
export function useCardDrag(options) {
    const { canDrop, place, counts, cardAttribute = 'data-card' } = options;
    const [dragging, setDragging] = useState(null);
    const [over, setOver] = useState(null);
    // Beside the state, since a drop can come before the render that would hold it.
    const drag = useRef(null);
    const latest = useRef(options);
    latest.current = options;
    const end = (drop) => {
        const was = drag.current;
        if (!was)
            return;
        drag.current = null;
        was.stop();
        setDragging(null);
        setOver(null);
        if (drop)
            latest.current.onDrop(drop);
        latest.current.onEnd?.(was.card);
    };
    useEffect(() => () => { drag.current?.stop(); drag.current = null; }, []);
    const start = (e, card, from) => {
        drag.current?.stop();
        const el = e.currentTarget;
        const box = el.getBoundingClientRect();
        // Firefox starts no drag that carries nothing. The picture is the whole card, even when a link in it was picked up.
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', card);
        e.dataTransfer.setDragImage?.(el, e.clientX - box.left, e.clientY - box.top);
        const frame = requestAnimationFrame(() => setDragging(card));
        // The pointer is silent during a drag. Moving again with no button down, it says the drag ended unheard, which happens
        // when the app took the card's element off the page.
        const moved = (p) => { if (!p.buttons)
            end(); };
        window.addEventListener('pointermove', moved);
        const stop = () => { cancelAnimationFrame(frame); window.removeEventListener('pointermove', moved); };
        drag.current = { card, from, height: box.height, stop };
        latest.current.onStart?.(card);
    };
    /** What the column makes of the card at this event, or null with no card in the air. */
    const read = (e, column) => {
        const was = drag.current;
        if (!was)
            return null;
        e.preventDefault();
        e.stopPropagation();
        const move = { card: was.card, from: was.from, to: column };
        const refused = column !== was.from && canDrop?.(move) === false;
        e.dataTransfer.dropEffect = refused ? 'none' : 'move';
        let after = null;
        if (!refused) {
            const keyOf = (el) => el.getAttribute(cardAttribute) ?? '';
            const cards = [...e.currentTarget.querySelectorAll(`[${cardAttribute}]`)]
                .filter((el) => keyOf(el) !== was.card && (!counts || counts(keyOf(el), was.card)));
            if (was.last?.to === column && was.last.y === e.clientY && e.type === 'drop')
                after = was.last.after;
            else {
                after = cardAbove(cards, keyOf, e.clientY);
                if (place)
                    after = place({ ...move, after });
                was.last = { to: column, y: e.clientY, after };
            }
            // Over the head or the foot, a list that scrolls brings that end of itself into view.
            const list = cards[0]?.parentElement;
            const view = list?.getBoundingClientRect();
            if (list && view && e.clientY < view.top && after === '')
                list.scrollTop = 0;
            else if (list && view && e.clientY > view.bottom && after === keyOf(cards[cards.length - 1]))
                list.scrollTop = list.scrollHeight;
        }
        return { ...move, refused, after, height: was.height };
    };
    const hover = (e, column) => {
        const now = read(e, column);
        if (now)
            setOver((prev) => (prev && prev.to === column && prev.refused === now.refused && prev.after === now.after && prev.card === now.card ? prev : now));
    };
    return {
        dragging,
        over,
        cardProps: (card, column) => ({ draggable: true, onDragStart: (e) => start(e, card, column), onDragEnd: () => end() }),
        columnProps: (column) => ({
            // The browser drops only on an element whose dragenter was cancelled. A flick can end on one it has just entered.
            onDragEnter: (e) => { e.preventDefault(); hover(e, column); },
            onDragOver: (e) => hover(e, column),
            onDragLeave: (e) => {
                // Going on to something inside the column is not leaving it. Safari may not say where the pointer went, so then its
                // own position does. A column can run past the window, and out there the pointer has left.
                const { currentTarget: el, relatedTarget: to, clientX: x, clientY: y } = e;
                const box = el.getBoundingClientRect();
                const inside = x > Math.max(box.left, 0) && x < Math.min(box.right, window.innerWidth) && y > Math.max(box.top, 0) && y < Math.min(box.bottom, window.innerHeight);
                if (to instanceof Node ? el.contains(to) : inside)
                    return;
                setOver((prev) => (prev?.to === column ? null : prev));
            },
            onDrop: (e) => {
                const at = read(e, column);
                if (at)
                    end(at.refused ? undefined : { card: at.card, from: at.from, to: at.to, after: at.after });
            },
            'data-drop-over': over?.to === column ? '' : undefined,
        }),
        withGhost: (column, cards, ghostClass) => {
            if (!over || over.to !== column || over.after === null)
                return cards;
            const keys = cards.map((c) => String(c.key));
            const first = keys.findIndex((k) => k !== over.card && (!counts || counts(k, over.card)));
            const at = over.after ? keys.indexOf(over.after) + 1 : first < 0 ? keys.length : first;
            const mine = keys.indexOf(over.card);
            const own = mine >= 0 && (at === mine || at === mine + 1);
            // A key of its own for each place. The cards then stay where they are on the page, and only the ghost is made anew.
            const ghost = _jsx(DropGhost, { height: over.height, own: own, className: ghostClass }, `drop-ghost:${own ? '' : at}`);
            return [...cards.slice(0, own ? mine : at), ghost, ...cards.slice(own ? mine : at)];
        },
    };
}

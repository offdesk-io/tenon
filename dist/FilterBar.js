import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { RiSearchLine } from '@remixicon/react';
import { forwardRef, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import { cn } from './cn.js';
import { Input, INPUT } from './Input.js';
/** The row of controls over a list: the page's own at the start, then the search, other controls, and one action. */
export const FilterBar = forwardRef(function FilterBar({ start, search, controls, action, oneRow, className, ...props }, ref) {
    return (_jsxs("div", { ref: ref, "data-slot": "filterbar", className: cn('flex flex-wrap items-center gap-2', oneRow && 'md:flex-nowrap', className), ...props, children: [start && (_jsx("div", { "data-slot": "filterbar-start", className: cn('flex flex-wrap items-center gap-2 max-md:w-full', oneRow && 'min-w-0 md:flex-nowrap'), children: start })), (search || controls || action) && (
            // Its parts sit in the bar's own row, so on a narrow screen they wrap with the page's controls.
            _jsxs("div", { "data-slot": "filterbar-end", className: cn('contents [&>[data-slot=search-field]]:min-w-40 [&>[data-slot=search-field]]:flex-1 max-md:[&>[data-slot=search-field]]:basis-full sm:[&>[data-slot=search-field]]:max-w-64', oneRow && 'md:[&>[data-slot=search-field]]:min-w-56'), children: [search, controls, action && _jsx("div", { "data-slot": "filterbar-action", className: "ml-auto flex shrink-0", children: action })] }))] }));
});
const SEARCH = 'pl-8';
/** Holds the page's own field. React draws nothing in here, so a redraw leaves the field alone. */
function Held({ input, fieldRef }) {
    const holder = useRef(null);
    useImperativeHandle(fieldRef, () => input, [input]);
    useLayoutEffect(() => {
        if (!input) {
            holder.current.replaceChildren();
            return;
        }
        const typing = document.activeElement === input;
        const { slot } = input.dataset;
        const look = cn(INPUT, SEARCH, input.className).split(' ').filter((name) => !input.classList.contains(name));
        input.dataset.slot = 'input';
        input.classList.add(...look);
        holder.current.replaceChildren(input);
        // A field loses the focus when it is moved.
        if (typing)
            input.focus({ preventScroll: true });
        return () => {
            input.classList.remove(...look);
            if (slot === undefined)
                delete input.dataset.slot;
            else
                input.dataset.slot = slot;
        };
    }, [input]);
    return _jsx("div", { ref: holder, className: "contents" });
}
/** A search field with its icon. The class goes on the box round them, and everything else on the field. */
export const SearchField = forwardRef(function SearchField({ className, ...props }, ref) {
    return (_jsxs("div", { "data-slot": "search-field", className: cn('relative min-w-0', className), children: [_jsx(RiSearchLine, { "aria-hidden": "true", className: "pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" }), props.input === undefined ? _jsx(Input, { ref: ref, type: "search", className: SEARCH, ...props }) : _jsx(Held, { input: props.input, fieldRef: ref })] }));
});

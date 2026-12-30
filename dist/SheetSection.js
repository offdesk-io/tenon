import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { RiArrowRightSLine } from '@remixicon/react';
import { cn } from './cn.js';
/* The state each section was last seen in, by element, so a toggle event that changes nothing is not passed on. Some
 * browsers fire one when a <details> is first drawn open; that is the section being drawn, not the reader opening
 * it. */
const seen = new WeakMap();
function toggled(drawnOpen, onToggle) {
    return (e) => {
        const el = e.currentTarget;
        const was = seen.has(el) ? seen.get(el) : drawnOpen;
        seen.set(el, el.open);
        if (el.open !== was)
            onToggle(el.open);
    };
}
/* A click in the title row's action must not also fold the section. A link or a form control there keeps its own
 * click, since cancelling it would cancel what it does. */
function keepFold(e) {
    const at = e.target;
    if (at?.closest?.('[data-slot="sheet-section-action"]') && !at.closest('a[href], input, select, textarea, label')) {
        e.preventDefault();
    }
}
function SheetSection({ title, count, action, collapsible = true, open, collapseKey, onToggle, layout = 'list', className, children, ...rest }) {
    const classes = cn('group/section block min-w-0', 
    // A rule between two sections. The first in a column has nothing above it to be told apart from.
    '[[data-slot=sheet-section]+&]:border-t [[data-slot=sheet-section]+&]:border-t-border [[data-slot=sheet-section]+&]:pt-6', className);
    const head = (_jsxs(_Fragment, { children: [_jsx(RiArrowRightSLine, { "aria-hidden": "true", className: cn('size-4 flex-none text-muted-foreground transition-transform duration-120 ease-[ease] motion-reduce:transition-none', 'group-open/section:rotate-90', !collapsible && 'invisible') }), _jsx("h3", { "data-slot": "sheet-section-title", className: "m-0 min-w-0 font-heading text-sm leading-normal font-semibold text-inherit", children: title }), count != null && count !== false ? (_jsx("span", { className: "ml-1.5 flex-none text-xs text-muted-foreground tabular-nums", children: count })) : null, action ? (_jsx("span", { "data-slot": "sheet-section-action", className: "ml-auto flex flex-none items-center gap-2 whitespace-nowrap", children: action })) : null] }));
    const headClass = 'flex min-w-0 items-center gap-1 text-foreground';
    const body = children != null && children !== false ? (_jsx("div", { className: cn('mt-3 flex min-w-0 flex-col', layout === 'form' ? 'gap-3' : 'gap-2'), children: children })) : null;
    if (!collapsible) {
        return (_jsxs("section", { "data-slot": "sheet-section", className: classes, "data-collapse": collapseKey, ...rest, children: [_jsx("div", { "data-slot": "sheet-section-head", className: headClass, children: head }), body] }));
    }
    return (_jsxs("details", { "data-slot": "sheet-section", className: classes, "data-collapse": collapseKey, open: open !== false, onToggle: onToggle ? toggled(open !== false, onToggle) : undefined, ...rest, children: [_jsx("summary", { "data-slot": "sheet-section-head", className: cn(headClass, "cursor-pointer list-none rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/30 [&::-webkit-details-marker]:hidden [&::marker]:content-['']"), onClick: action ? keepFold : undefined, children: head }), body] }));
}
export { SheetSection };

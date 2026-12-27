import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { forwardRef, useLayoutEffect, useRef, useState, } from 'react';
import { cn } from './cn.js';
const LOOK = {
    tabs: {
        strip: 'rounded-2xl bg-muted p-[3px] text-muted-foreground',
        segment: [
            'rounded-2xl border border-transparent px-2.5 text-foreground/60 not-disabled:hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:text-muted-foreground',
            'data-[state=checked]:bg-background data-[state=checked]:text-foreground data-[state=checked]:shadow-sm dark:data-[state=checked]:border-input dark:data-[state=checked]:bg-input/30',
        ],
    },
    // One border round the row, and a rule between segments.
    outline: {
        strip: 'rounded-2xl',
        segment: [
            'border border-l-0 border-input bg-transparent px-2 text-foreground first:rounded-l-2xl first:border-l last:rounded-r-2xl',
            'not-disabled:hover:bg-muted focus-visible:z-10 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30',
            'data-[state=checked]:bg-muted',
        ],
    },
};
/** How much of the next segment stays in view, so a cut row looks cut. */
const PEEK = 24;
/** Scrolls the row until the segment is in view. The row alone moves: scrollIntoView would move the page too. */
function reveal(row, button) {
    if (!button)
        return;
    const [view, box] = [row.getBoundingClientRect(), button.getBoundingClientRect()];
    const before = box.left - PEEK - view.left;
    const after = box.right + PEEK - view.right;
    if (before < 0)
        row.scrollLeft += before;
    else if (after > 0)
        row.scrollLeft += Math.min(before, after);
}
/** What the two controls share: the row, its segments and its scrolling. */
function Strip({ options, on, segment, variant = 'tabs', className, stripRef, ...props }) {
    const scroller = useRef(null);
    const was = useRef([]);
    // A segment that comes on scrolls into view.
    useLayoutEffect(() => {
        const first = was.current.length === 0;
        const added = options.findIndex((o) => on.includes(o.value) && !was.current.includes(o.value));
        was.current = on;
        const row = scroller.current;
        if (!row || added < 0)
            return;
        const button = row.firstElementChild?.children[added];
        reveal(row, button);
        // The first time, the row may still be measured in a stand-in font.
        const left = row.scrollLeft;
        if (first)
            void document.fonts?.ready.then(() => { if (row.scrollLeft === left)
                reveal(row, button); });
    });
    // So does one that takes focus from the keyboard, which a browser leaves half cut. On a press the row stays still, or
    // the segment would move from under the pointer.
    const onFocus = (e) => {
        if (e.target.matches(':focus-visible'))
            reveal(e.currentTarget, e.target);
    };
    return (
    // The padding is room for a focus ring, which the scrolling would cut, and the margin takes it back from the layout.
    _jsx("div", { ref: scroller, "data-slot": "segmented-control-scroll", onFocus: onFocus, className: "-m-[5px] inline-flex items-start max-w-[calc(100%+10px)] overflow-x-auto overflow-y-hidden p-[5px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", children: _jsx("div", { ref: stripRef, "data-slot": "segmented-control", "data-variant": variant, className: cn('inline-flex h-8 w-fit items-center', LOOK[variant].strip, className), ...props, children: options.map((o, i) => (_jsxs("button", { type: "button", disabled: o.disabled, title: o.title, ...Object.fromEntries(Object.entries(o).filter(([name]) => name.startsWith('data-'))), "data-value": o.value, "data-state": on.includes(o.value) ? 'checked' : 'unchecked', className: cn('inline-flex h-full cursor-pointer items-center justify-center gap-1 text-sm font-medium whitespace-nowrap transition-all outline-none', 'disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0', LOOK[variant].segment, (o.colour || o.count !== undefined) && 'gap-1.5', o.className), ...segment(o, i), children: [o.colour && _jsx("span", { "aria-hidden": "true", "data-slot": "segment-dot", className: "size-2 flex-none rounded-full", style: { backgroundColor: o.colour } }), o.label, o.count !== undefined && _jsx("span", { "data-slot": "segment-count", className: "text-xs font-normal text-foreground/60 tabular-nums dark:text-muted-foreground", children: o.count })] }, o.value))) }) }));
}
/**
 * One of a few views of the same thing. It is a radiogroup: Tab lands on the chosen segment, and the arrow keys move and
 * choose, round the ends, skipping a disabled one.
 */
export const SegmentedControl = forwardRef(function SegmentedControl({ value, onChange, onClear, options, ...props }, ref) {
    // With nothing chosen, Tab comes back to the segment that last had focus, and at first to the first one.
    const [last, setLast] = useState();
    const open = options.filter((o) => !o.disabled);
    const stop = (open.find((o) => o.value === value) ?? open.find((o) => o.value === last) ?? open[0])?.value;
    const onKeyDown = (e, from) => {
        // Space chooses a radio, and Enter does not.
        if (e.key === 'Enter') {
            e.preventDefault();
            return;
        }
        // These would scroll the page.
        if (['Home', 'End', 'PageUp', 'PageDown'].includes(e.key)) {
            e.preventDefault();
            return;
        }
        const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
        if (!step || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey)
            return;
        e.preventDefault();
        for (let i = 1; i <= options.length; i++) {
            const at = (from + step * i + options.length * i) % options.length;
            if (options[at].disabled)
                continue;
            e.currentTarget.parentElement?.children[at]?.focus();
            if (options[at].value !== value)
                onChange(options[at].value);
            return;
        }
    };
    return (_jsx(Strip, { ...props, role: "radiogroup", stripRef: ref, options: options, on: [value], segment: (o, i) => ({
            role: 'radio',
            'aria-checked': o.value === value,
            tabIndex: o.value === stop ? 0 : -1,
            onFocus: () => setLast(o.value),
            onClick: () => (o.value === value ? onClear?.() : onChange(o.value)),
            onKeyDown: (e) => onKeyDown(e, i),
        }) }));
});
/** Any number of a few things, drawn as SegmentedControl is. Each segment is a toggle button and a Tab stop of its own. */
export const SegmentedToggles = forwardRef(function SegmentedToggles({ values, onToggle, ...props }, ref) {
    return (_jsx(Strip, { ...props, role: "group", stripRef: ref, on: values, segment: (o) => ({ 'aria-pressed': values.includes(o.value), onClick: () => onToggle(o.value) }) }));
});

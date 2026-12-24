import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { forwardRef } from 'react';
import { cn } from './cn.js';
/** A chart's key: a chip per series, pressed while the series shows. */
export const SeriesToggles = forwardRef(function SeriesToggles({ series, onToggle, showTotals, chipProps, className, ...props }, ref) {
    return (_jsx("div", { ref: ref, "data-slot": "series-toggles", className: cn('flex flex-wrap gap-1.5', className), ...props, children: series.map((s) => {
            const { className: chipClass, onClick, ...chip } = chipProps?.(s) ?? {};
            return (_jsxs("button", { type: "button", ...chip, "data-slot": "series-toggle", "aria-pressed": !s.hidden, onClick: (e) => {
                    onClick?.(e);
                    onToggle(s.name);
                }, className: cn('inline-flex h-7 cursor-pointer items-center gap-2 rounded-2xl border px-2.5 text-xs font-medium whitespace-nowrap transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30', s.hidden
                    ? 'border-border bg-background text-muted-foreground opacity-60 hover:bg-muted hover:text-foreground dark:bg-transparent'
                    : 'border-transparent bg-secondary text-foreground hover:bg-secondary dark:bg-transparent', chipClass), children: [_jsx("svg", { className: "h-1.5 w-7", viewBox: "0 0 28 6", "aria-hidden": "true", children: _jsx("line", { className: "stroke-2 [vector-effect:non-scaling-stroke]", style: { stroke: s.colour }, x1: "2", y1: "3", x2: "26", y2: "3" }) }), s.name, showTotals && _jsxs(_Fragment, { children: [" ", _jsx("strong", { className: "font-semibold text-foreground", children: s.values.reduce((a, b) => a + b, 0) })] })] }, s.name));
        }) }));
});

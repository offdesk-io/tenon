import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { forwardRef, useEffect, useId, useLayoutEffect, useRef, useState, } from 'react';
import { cn } from './cn.js';
const W = 400;
const H = 150;
const TOP = 10;
const BASE = H - 6;
const LINE = 'fill-none stroke-2 [stroke-linejoin:round] [vector-effect:non-scaling-stroke]';
const GRID = 'stroke-border stroke-1 [vector-effect:non-scaling-stroke]';
const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring';
const f = (x) => x.toFixed(1);
function spotOf(e, type) {
    const shape = e.target.closest('[data-slot="trend-hit"]');
    if (!shape)
        return null;
    return { type, series: shape.getAttribute('data-series'), point: shape.getAttribute('data-point'), shape };
}
/** The tip opens in the browser's top layer, so no panel or drawer round the chart can cut it off. */
function Tip({ id, shape, children }) {
    const ref = useRef(null);
    useLayoutEffect(() => {
        const tip = ref.current;
        tip.showPopover?.();
        return () => tip.hidePopover?.();
    }, []);
    // After every render, since new contents change its size.
    useLayoutEffect(() => {
        const tip = ref.current;
        const place = () => {
            const at = shape.getBoundingClientRect();
            const gap = 6;
            const edge = 8;
            const right = document.documentElement.clientWidth - tip.offsetWidth - edge;
            const above = at.top - gap - tip.offsetHeight;
            tip.style.left = `${Math.round(Math.max(edge, Math.min(at.left + at.width / 2 - tip.offsetWidth / 2, right)))}px`;
            tip.style.top = `${Math.round(above < edge ? at.bottom + gap : above)}px`;
        };
        place();
        window.addEventListener('scroll', place, true);
        window.addEventListener('resize', place);
        return () => {
            window.removeEventListener('scroll', place, true);
            window.removeEventListener('resize', place);
        };
    });
    return (_jsx("div", { ref: ref, id: id, role: "tooltip", popover: "manual", "data-slot": "trend-tip", className: "pointer-events-none fixed inset-auto z-50 m-0 w-max max-w-[calc(100vw-1rem)] rounded-md border-0 bg-popover px-2.5 py-1.5 text-xs text-popover-foreground shadow-md ring-1 ring-foreground/10", children: children }));
}
const defaultTip = (hits) => (_jsxs(_Fragment, { children: [_jsx("div", { className: "text-muted-foreground", children: hits[0].point.label }), hits.map(({ series, value }) => (_jsxs("div", { className: "flex items-center gap-1.5", children: [_jsx("span", { className: "size-2 flex-none rounded-full", style: { backgroundColor: series.color } }), series.name, _jsx("strong", { className: "ml-auto pl-2 font-semibold tabular-nums", children: value })] }, series.name)))] }));
/** Counts over time, one line per series or a stacked bar per point. A tip opens on hover and on keyboard focus. */
export const TrendChart = forwardRef(function TrendChart({ label, points, series, type = 'line', totals, maxLabels = 5, showZeros = false, renderTip = defaultTip, hitProps, className, ...props }, ref) {
    const id = useId();
    const [hovered, setHovered] = useState(null);
    const [focused, setFocused] = useState(null);
    const n = points.length;
    const bars = type === 'bars';
    const shown = series.filter((s) => !s.hidden);
    const at = (s, i) => s.values[i] ?? 0;
    const stack = points.map((_, i) => shown.reduce((sum, s) => sum + at(s, i), 0));
    const peak = Math.max(1, ...(bars ? stack : shown.flatMap((s) => points.map((_, i) => at(s, i)))));
    const col = W / n;
    const cx = (i) => col * (i + 0.5);
    const cy = (v) => BASE - (v / peak) * (BASE - TOP);
    const drawn = (v) => v !== 0 || (showZeros && !bars);
    /* Both control points sit on the vertical midline between the two points they join, which keeps every curve between
       the two values it connects. */
    const curve = (s) => {
        let d = `M0,${f(cy(at(s, 0)))}L${f(cx(0))},${f(cy(at(s, 0)))}`;
        for (let i = 1; i < n; i++) {
            const mx = f((cx(i - 1) + cx(i)) / 2);
            d += `C${mx},${f(cy(at(s, i - 1)))} ${mx},${f(cy(at(s, i)))} ${f(cx(i))},${f(cy(at(s, i)))}`;
        }
        return `${d}L${W},${f(cy(at(s, n - 1)))}`;
    };
    /** What is drawn at a spot: lines that meet share it, while the parts of a bar are each their own. */
    const hitsAt = (spot) => {
        const i = points.findIndex((p) => p.key === spot?.point);
        const own = shown.find((s) => s.name === spot?.series);
        if (!own || i < 0 || spot?.type !== type || !drawn(at(own, i)))
            return [];
        return shown.filter((s) => s === own || (!bars && at(s, i) === at(own, i))).map((s) => ({ series: s, value: at(s, i), point: points[i] }));
    };
    const spot = hovered ?? focused;
    const hits = hitsAt(spot);
    // A shape that goes away sends no event, so its tip would come back with it.
    const gone = spot !== null && hits.length === 0;
    useEffect(() => {
        if (!gone)
            return;
        setHovered(null);
        setFocused(null);
    }, [gone]);
    // Heard anywhere on the page, since a tip opened by the pointer leaves the focus where it was.
    const open = hits.length > 0;
    useEffect(() => {
        if (!open)
            return;
        const onKey = (e) => {
            if (e.key !== 'Escape')
                return;
            setHovered(null);
            setFocused(null);
        };
        document.addEventListener('keydown', onKey, true);
        return () => document.removeEventListener('keydown', onKey, true);
    }, [open]);
    const hit = (s, i) => {
        const { className: hitClass, ...extra } = hitProps?.({ series: s, value: at(s, i), point: points[i] }) ?? {};
        const described = open && spot?.series === s.name && spot.point === points[i].key;
        return {
            tabIndex: 0,
            role: 'img',
            'aria-label': `${s.name}: ${at(s, i)}, ${points[i].label}`,
            'aria-describedby': described ? `${id}tip` : undefined,
            ...extra,
            'data-slot': 'trend-hit',
            'data-series': s.name,
            'data-point': points[i].key,
            className: cn(FOCUS, hitClass),
        };
    };
    const every = Math.max(1, Math.ceil(n / maxLabels));
    return (_jsxs("div", { ref: ref, "data-slot": "trend-chart", className: cn('flex flex-col gap-2', className), ...props, children: [_jsxs("svg", { className: "block h-auto w-full focus-within:overflow-visible", viewBox: `0 0 ${W} ${H}`, role: "group", "aria-label": label, onMouseOver: (e) => setHovered(spotOf(e, type)), onMouseLeave: () => setHovered(null), onFocus: (e) => { if (e.target.matches(':focus-visible'))
                    setFocused(spotOf(e, type)); }, onBlur: () => setFocused(null), children: [points.map((p, i) => _jsx("line", { className: GRID, x1: f(cx(i)), y1: TOP, x2: f(cx(i)), y2: BASE }, p.key)), _jsx("line", { className: GRID, x1: "0", y1: BASE, x2: W, y2: BASE }), bars ? points.map((p, i) => {
                        let sum = 0;
                        return shown.map((s) => {
                            const v = at(s, i);
                            const from = cy(sum);
                            sum += v;
                            if (!drawn(v))
                                return null;
                            return (_jsx("rect", { ...hit(s, i), x: f(cx(i) - col * 0.3), y: f(cy(sum)), width: f(col * 0.6), height: f(from - cy(sum)), fill: s.color }, `${s.name}/${p.key}`));
                        });
                    }) : n > 0 && (_jsxs(_Fragment, { children: [shown.filter((s) => s === series[0]).map((s) => (_jsxs("g", { children: [_jsxs("linearGradient", { id: `${id}fade`, x1: "0", y1: "0", x2: "0", y2: "1", children: [_jsx("stop", { offset: "0", style: { stopColor: s.color, stopOpacity: 0.22 } }), _jsx("stop", { offset: "1", style: { stopColor: s.color, stopOpacity: 0 } })] }), _jsx("path", { stroke: "none", d: `${curve(s)}L${W},${BASE}L0,${BASE}Z`, fill: `url(#${id}fade)` })] }, s.name))), [...shown].reverse().map((s) => (_jsx("path", { "data-slot": "trend-line", "data-series": s.name, className: LINE, style: { stroke: s.color }, d: curve(s) }, s.name))), [...shown].reverse().map((s) => points.map((p, i) => drawn(at(s, i)) && (_jsxs("g", { children: [_jsx("circle", { className: "pointer-events-none", style: { fill: s.color }, cx: f(cx(i)), cy: f(cy(at(s, i))), r: "2.5" }), _jsx("circle", { fill: "transparent", ...hit(s, i), cx: f(cx(i)), cy: f(cy(at(s, i))), r: "8" })] }, `${s.name}/${p.key}`))))] }))] }), _jsx("div", { className: cn('relative', totals ? 'h-10' : 'h-5'), children: points.map((p, i) => {
                    if ((n - 1 - i) % every !== 0)
                        return null;
                    // Shifted by its own place along the line, so the first and last labels stay inside.
                    const place = ((i + 0.5) / n) * 100;
                    return (_jsxs("div", { className: cn('absolute top-0 flex flex-col items-center text-xs whitespace-nowrap text-muted-foreground', i === n - 1 && 'font-semibold text-foreground'), style: { left: `${place}%`, transform: `translateX(-${place}%)` }, children: [_jsx("span", { children: p.label }), totals && _jsxs("span", { children: ["(", totals[i], ")"] })] }, p.key));
                }) }), open && _jsx(Tip, { id: `${id}tip`, shape: spot.shape, children: renderTip(hits) }, `${spot.series}/${spot.point}`)] }));
});

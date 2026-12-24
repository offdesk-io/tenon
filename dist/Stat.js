import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { forwardRef } from 'react';
import { cn } from './cn.js';
const TONES = {
    default: '',
    accent: 'text-accent-text',
    success: 'text-success-text',
    warning: 'text-warning-text',
    error: 'text-error-text',
};
/** One figure with a small label above it and a caption below. With `onClick` it is a button. */
export const Stat = forwardRef(function Stat({ eyebrow, value, caption, tone = 'default', className, onClick, ...props }, ref) {
    const look = 'flex flex-col gap-1 rounded-2xl bg-card px-4 py-3 text-card-foreground shadow-sm ring-1 ring-foreground/5 dark:ring-foreground/10';
    const parts = (_jsxs(_Fragment, { children: [eyebrow && _jsx("span", { className: "text-sm text-muted-foreground", children: eyebrow }), _jsx("span", { className: cn('font-heading text-2xl font-semibold tabular-nums', TONES[tone]), children: value }), caption && _jsx("span", { className: "text-xs text-muted-foreground", children: caption })] }));
    if (!onClick)
        return _jsx("div", { ref: ref, "data-slot": "stat", className: cn(look, className), ...props, children: parts });
    return (_jsx("button", { ref: ref, type: "button", "data-slot": "stat", className: cn(look, 'cursor-pointer text-left outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/30', className), onClick: onClick, ...props, children: parts }));
});

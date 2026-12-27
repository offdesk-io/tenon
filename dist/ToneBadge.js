import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { forwardRef } from 'react';
import { cn } from './cn.js';
import { Badge } from './Badge.js';
const TONE = {
    neutral: 'bg-secondary text-secondary-foreground',
    accent: 'bg-selected text-accent-text',
    success: 'bg-success-subtle text-success-text',
    warning: 'bg-warning-subtle text-warning-text',
    error: 'bg-error-subtle text-error-text',
    info: 'bg-info-subtle text-info-text',
    running: 'bg-running-subtle text-running-text',
    urgent: 'bg-secondary text-status-over',
    soon: 'bg-secondary text-status-soon',
    'chart-1': 'bg-secondary text-[var(--tag-1)]',
    'chart-2': 'bg-secondary text-[var(--tag-2)]',
    'chart-3': 'bg-secondary text-[var(--tag-3)]',
    'chart-4': 'bg-secondary text-[var(--tag-4)]',
    'chart-5': 'bg-secondary text-[var(--tag-5)]',
    'chart-6': 'bg-secondary text-[var(--tag-6)]',
    'chart-7': 'bg-secondary text-[var(--tag-7)]',
    'chart-8': 'bg-secondary text-[var(--tag-8)]',
    'chart-9': 'bg-secondary text-[var(--tag-9)]',
    'chart-10': 'bg-secondary text-[var(--tag-10)]',
};
/** The variant for a tone or a tag color. A tag color wins. */
function badgeVariant(tone, chart) {
    return chart ? `chart-${chart}` : (tone ?? 'neutral');
}
const ToneBadge = forwardRef(function ToneBadge({ className, variant, dot, children, ...props }, ref) {
    const tone = variant ?? 'neutral';
    return (_jsxs(Badge, { ref: ref, variant: "secondary", "data-variant": tone, className: cn(TONE[tone], className), ...props, children: [dot && _jsx("span", { "aria-hidden": "true", className: "size-1.5 flex-none rounded-full bg-current" }), children] }));
});
export { ToneBadge, badgeVariant };

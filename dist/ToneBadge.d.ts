import { type BadgeProps } from './Badge.js';
export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'error' | 'info' | 'running' | 'urgent' | 'soon';
export type BadgeChart = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
export type ToneBadgeVariant = BadgeTone | `chart-${BadgeChart}`;
/** The variant for a tone or a tag color. A tag color wins. */
declare function badgeVariant(tone?: BadgeTone, chart?: BadgeChart): ToneBadgeVariant;
export interface ToneBadgeProps extends Omit<BadgeProps, 'variant'> {
    variant?: ToneBadgeVariant | null;
    /** A dot before the text, in its color. */
    dot?: boolean;
}
declare const ToneBadge: import("react").ForwardRefExoticComponent<ToneBadgeProps & import("react").RefAttributes<HTMLSpanElement>>;
export { ToneBadge, badgeVariant };

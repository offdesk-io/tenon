import { type ButtonHTMLAttributes, type HTMLAttributes } from 'react';
import type { DataAttributes, TrendSeries } from './types.js';
export interface SeriesTogglesProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onToggle'> {
    series: TrendSeries[];
    /** Asks for the series to be shown or hidden. The app keeps which are hidden. */
    onToggle: (name: string) => void;
    /** Print the sum of each series after its name. */
    showTotals?: boolean;
    /** Extra attributes for a series' chip. */
    chipProps?: (series: TrendSeries) => (ButtonHTMLAttributes<HTMLButtonElement> & DataAttributes) | undefined;
}
/** A chart's key: a chip per series, pressed while the series shows. */
export declare const SeriesToggles: import("react").ForwardRefExoticComponent<SeriesTogglesProps & import("react").RefAttributes<HTMLDivElement>>;

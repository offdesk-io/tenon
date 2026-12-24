import { type HTMLAttributes, type ReactNode, type SVGAttributes } from 'react';
import type { DataAttributes, TrendSeries } from './types.js';
export interface TrendPoint {
    key: string;
    /** What is printed under the point. */
    label: string;
}
/** A value drawn on the chart: a point of a line, or one series' part of a bar. */
export interface TrendHit {
    series: TrendSeries;
    value: number;
    point: TrendPoint;
}
export interface TrendChartProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** The chart's name, for a screen reader. */
    label: string;
    /** The days, weeks or months along the bottom, oldest first. */
    points: TrendPoint[];
    /** The first series is drawn on top, with a soft fill under it. In bars it is the bottom part. */
    series: TrendSeries[];
    type?: 'line' | 'bars';
    /** The number printed under each point. */
    totals?: number[];
    /** How many labels fit along the bottom. With more points, every nth is labelled, counted back from the newest. */
    maxLabels?: number;
    /** Draw a line's points at zero too. */
    showZeros?: boolean;
    /** What the tip says. `hits` is every visible series at that exact spot. */
    renderTip?: (hits: TrendHit[]) => ReactNode;
    /** Extra attributes for the shape that takes the pointer and the focus: a point's circle, or a part of a bar. */
    hitProps?: (hit: TrendHit) => (SVGAttributes<SVGElement> & DataAttributes) | undefined;
}
/** Counts over time, one line per series or a stacked bar per point. A tip opens on hover and on keyboard focus. */
export declare const TrendChart: import("react").ForwardRefExoticComponent<TrendChartProps & import("react").RefAttributes<HTMLDivElement>>;

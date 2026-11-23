import { SVGProps } from 'react';
export interface SparklinePoint {
    x: number;
    y: number;
    /** The dot's tooltip, and what a screen reader can reach through it. */
    label?: string;
}
export interface SparklineProps extends Omit<SVGProps<SVGSVGElement>, 'points' | 'width' | 'height'> {
    points: SparklinePoint[];
    /** In px. 150 by 40 unless set. */
    width?: number;
    height?: number;
    /** The right-hand end of the x axis. Defaults to the largest x. */
    xMax?: number;
    /** The top of the y axis. Defaults to the largest y. */
    yMax?: number;
    xScale?: 'linear' | 'sqrt';
    /** x values to draw a dashed upright at. */
    marks?: number[];
    /** A dot on each point. On unless turned off. */
    dots?: boolean;
    /** What the line shows, said in place of the picture. */
    label: string;
}
export declare function Sparkline({ points, width, height, xMax, yMax, xScale, marks, dots, label, className, ...rest }: SparklineProps): import("react").JSX.Element;

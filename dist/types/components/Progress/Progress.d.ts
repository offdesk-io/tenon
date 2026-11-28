import { HTMLAttributes, ReactNode } from 'react';
export type ProgressTone = 'success' | 'accent';
export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
    /** How many are done. */
    value: number;
    /** How many there are. */
    max: number;
    /** The words before the bar, "3/5 steps". Undefined writes "3/5", null
     *  draws the bar alone, and then the bar wants an aria-label. */
    label?: ReactNode;
    /** Green for work getting done, the default; the accent for anything else. */
    tone?: ProgressTone;
}
export declare function Progress({ value, max, label, tone, className, 'aria-label': ariaLabel, ...rest }: ProgressProps): import("react").JSX.Element;

import { type HTMLAttributes, type ReactNode } from 'react';
declare const TONES: {
    default: string;
    accent: string;
    success: string;
    warning: string;
    error: string;
};
export interface StatProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
    /** The small label above the figure. */
    eyebrow?: ReactNode;
    value: ReactNode;
    /** The line under the figure. */
    caption?: ReactNode;
    /** The figure's color. */
    tone?: keyof typeof TONES;
}
/** One figure with a small label above it and a caption below. With `onClick` it is a button. */
export declare const Stat: import("react").ForwardRefExoticComponent<StatProps & import("react").RefAttributes<HTMLElement>>;
export {};

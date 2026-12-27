import { type HTMLAttributes, type ReactElement, type ReactNode, type RefAttributes } from 'react';
import type { DataAttributes } from './types.js';
/** One segment. Any `data-*` attribute goes on its button, less `data-value`, which is always the option's own value. */
export interface SegmentOption<V extends string = string> extends DataAttributes {
    value: V;
    label: ReactNode;
    disabled?: boolean;
    /** A dot before the label, in any CSS color. */
    colour?: string;
    /** A quieter figure after the label. */
    count?: number;
    title?: string;
    className?: string;
    'data-value'?: never;
}
interface StripProps<V extends string> extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'defaultValue' | 'onChange' | 'onToggle' | 'role'> {
    options: readonly SegmentOption<V>[];
    /** A group needs a name: View, Period. */
    'aria-label': string;
    /** 'tabs' is a muted strip whose segments lift when they are on. 'outline' is a row of joined outlined buttons that
     * fill, for a view switch at the start of a filter bar. */
    variant?: 'tabs' | 'outline';
}
export interface SegmentedControlProps<V extends string = string> extends StripProps<V> {
    value: V;
    onChange: (value: V) => void;
    /** Lets the chosen segment be unpicked, by clicking it or pressing Space on it, for a choice that is optional. */
    onClear?: () => void;
}
export interface SegmentedTogglesProps<V extends string = string> extends StripProps<V> {
    /** The values that are on. */
    values: readonly V[];
    /** The value that was pressed. The app decides what that changes. */
    onToggle: (value: V) => void;
}
/**
 * One of a few views of the same thing. It is a radiogroup: Tab lands on the chosen segment, and the arrow keys move and
 * choose, round the ends, skipping a disabled one.
 */
export declare const SegmentedControl: <V extends string = string>(props: SegmentedControlProps<V> & RefAttributes<HTMLDivElement>) => ReactElement;
/** Any number of a few things, drawn as SegmentedControl is. Each segment is a toggle button and a Tab stop of its own. */
export declare const SegmentedToggles: <V extends string = string>(props: SegmentedTogglesProps<V> & RefAttributes<HTMLDivElement>) => ReactElement;
export {};

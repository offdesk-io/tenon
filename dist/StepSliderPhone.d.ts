import { type HTMLAttributes, type ReactElement, type ReactNode, type RefAttributes } from 'react';
import type { DataAttributes } from './types.js';
/** One stop on the belt. Any `data-*` attribute goes on the stop's label, less `data-value`, which is always the stop's own value. */
export interface StepSliderPhoneStep<V extends string = string> extends DataAttributes {
    value: V;
    label: ReactNode;
    /** Colours the fill and the handle's ring at this stop. Any CSS colour. */
    colour?: string;
    title?: string;
    'data-value'?: never;
}
export interface StepSliderPhoneProps<V extends string = string> extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onChange' | 'role'> {
    steps: readonly StepSliderPhoneStep<V>[];
    value: V;
    onChange: (value: V) => void;
    disabled?: boolean;
    /** The width of one stop's slot on the belt, in px. The default shows about five stops across a 390px phone. */
    slotWidth?: number;
    /** Names the field for a screen reader: Kind, Status. */
    'aria-label': string;
}
/**
 * The phone step slider: a fixed set of stops you drag to, tap or arrow-key between, drawn for a narrow screen. The
 * handle stays fixed at the middle of the box and the belt — rail, fill, ticks and labels — slides behind it as you
 * drag, so a slider with many stops still works at 390px. The handle is the role="slider", named by `aria-label` and
 * read out by the stop's name.
 *
 * A drag moves the belt without telling the caller; onChange fires once, when the pointer lifts, or on each arrow, Home
 * or End. While dragging, the stop nearest the handle is the value; the belt snaps to it on release.
 */
export declare const StepSliderPhone: <V extends string = string>(props: StepSliderPhoneProps<V> & RefAttributes<HTMLDivElement>) => ReactElement;

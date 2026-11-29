import { ReactNode } from 'react';
export interface OwnerFilterOwner {
    /** What `value` holds when this owner is picked: an email, an id. */
    key: string;
    label: string;
    /** A face: an image, or markup the app draws. */
    avatar?: ReactNode;
    /** Drawn in a circle when there is no avatar: TP. */
    initial?: string;
    /** How many things are theirs. */
    count?: number;
}
export interface OwnerFilterProps {
    /** In the order to show them. The app sorts, and leaves out anyone with nothing. */
    owners: OwnerFilterOwner[];
    /** '' is everyone, `unassignedValue` is nobody's, anything else an owner's key. */
    value: string;
    onChange: (value: string) => void;
    /** The signed-in person's key. When they are in `owners`, they come second, as Me. */
    me?: string;
    /** The count on Everyone. */
    total?: number;
    /** Lists a choice for things with no owner. A number is its count. */
    unassigned?: boolean | number;
    unassignedValue?: string;
    everyoneLabel?: string;
    meLabel?: string;
    unassignedLabel?: string;
    /** `auto` is segmented buttons up to `segmentedMax` choices, a dropdown above. */
    form?: 'auto' | 'segmented' | 'dropdown';
    segmentedMax?: number;
    /** Names the control for a screen reader: Owner, Handled by. */
    'aria-label'?: string;
    className?: string;
}
export declare function OwnerFilter(props: OwnerFilterProps): import("react").JSX.Element;

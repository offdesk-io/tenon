import { type HTMLAttributes, type ReactNode } from 'react';
import { type InputProps } from './Input.js';
export interface FilterBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** The page's own controls: view switches, segments, chips. */
    start?: ReactNode;
    /** A SearchField. The bar gives it its width. A control that belongs beside it can come before it. */
    search?: ReactNode;
    /** Other controls, after the search. */
    controls?: ReactNode;
    /** The one thing to do, alone at the far end. */
    action?: ReactNode;
    /** From 768px up, keep everything on one row: segments at the start scroll in the space that is left. Without it, what
     * does not fit goes on to the next row. */
    oneRow?: boolean;
}
/** The row of controls over a list: the page's own at the start, then the search, other controls, and one action. */
export declare const FilterBar: import("react").ForwardRefExoticComponent<FilterBarProps & import("react").RefAttributes<HTMLDivElement>>;
interface OwnInput extends Omit<InputProps, 'type'> {
    input?: undefined;
}
interface PageInput {
    /** A search field the page already has. It is moved in as it is, so its id, its listeners and what is typed in it stay,
     * and it is given the look. Everything else about it stays the page's to set. Given another field, or null, it lets the
     * first one go: out of the page and without the look. */
    input: HTMLInputElement | null;
    className?: string;
}
export type SearchFieldProps = OwnInput | PageInput;
/** A search field with its icon. The class goes on the box round them, and everything else on the field. */
export declare const SearchField: import("react").ForwardRefExoticComponent<(PageInput | Omit<OwnInput, "ref">) & import("react").RefAttributes<HTMLInputElement>>;
export {};

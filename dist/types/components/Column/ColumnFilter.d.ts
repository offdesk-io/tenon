import { HTMLAttributes } from 'react';
export interface ColumnFilterOption {
    value: string;
    label: string;
    /** How many cards the option would leave in the column. */
    count: number;
}
export interface ColumnFilterProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
    /** The option in force, or null for all of them. */
    value: string | null;
    /** How many cards the column holds with nothing narrowed. */
    total: number;
    /** Only the options with cards behind them; the app leaves the rest out. */
    options: ColumnFilterOption[];
    onChange: (value: string | null) => void;
    /** The first option's word. */
    allLabel?: string;
    /** Names the control for a screen reader. */
    'aria-label'?: string;
}
export declare function ColumnFilter({ value, total, options, onChange, allLabel, className, 'aria-label': name, ...rest }: ColumnFilterProps): import("react").JSX.Element;

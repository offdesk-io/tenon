import { ButtonHTMLAttributes } from 'react';
export interface ColumnSortProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'children'> {
    /** Whether the column is in this order now. */
    on: boolean;
    onChange: (on: boolean) => void;
    /** The order, in words: "by priority". Drawn while on, and the button's
     *  name either way. */
    label: string;
}
export declare function ColumnSort({ on, onChange, label, className, type, onClick, ...rest }: ColumnSortProps): import("react").JSX.Element;

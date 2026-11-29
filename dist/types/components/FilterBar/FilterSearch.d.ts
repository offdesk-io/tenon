import { InputHTMLAttributes } from 'react';
export interface FilterSearchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'value' | 'onChange'> {
    value: string;
    onChange: (value: string) => void;
    /** Names the field and, on a phone, the button that opens it: Search tasks. */
    'aria-label': string;
    /** The word on the phone's button that empties the field and folds it away. */
    cancelLabel?: string;
}
export declare function FilterSearch({ value, onChange, cancelLabel, 'aria-label': label, className, placeholder, onKeyDown, ...rest }: FilterSearchProps): import("react").JSX.Element;

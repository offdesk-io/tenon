import type { InputProps } from './Input.js';
export interface HeaderSearchHandle {
    /** Puts the cursor in the field, and opens it first where it is an icon. For an app's own shortcut. */
    focus: () => void;
}
export interface HeaderSearchProps extends Omit<InputProps, 'value' | 'defaultValue' | 'onChange' | 'type' | 'id'> {
    value: string;
    onChange: (value: string) => void;
    /** Names the field, and its button on a phone. */
    'aria-label'?: string;
}
/**
 * An app's search, for AppHeader's `search`. From 768px it is a plain field. Below that it is an icon button that opens
 * the field across the bar. It stays open while it has the focus or any text, so a page whose search is already filled
 * starts with it open. The button, now an X, and Escape clear it and close it.
 */
export declare const HeaderSearch: import("react").ForwardRefExoticComponent<Omit<HeaderSearchProps, "ref"> & import("react").RefAttributes<HeaderSearchHandle>>;

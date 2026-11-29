import { ReactNode } from 'react';
export interface DrawerProps {
    open: boolean;
    /** The drawer's name: shown in its head and read out as the dialog's label. */
    title: ReactNode;
    onClose: () => void;
    /** Buttons in the head, before Close. */
    actions?: ReactNode;
    children: ReactNode;
    /** Where focus goes on close, if not back to what had it on open (for an opener that may be gone). */
    returnFocus?: () => HTMLElement | null;
    className?: string;
    /** A line beside the title, such as "Changes save automatically". The first thing to go when the drawer is narrow. */
    caption?: ReactNode;
    /** Close's words. Default 'Close'. */
    closeLabel?: ReactNode;
    /** The panel's width in pixels, read on each render. Unset: 440, or with `resizable` the width last dragged to. */
    width?: number;
    /** A handle on the left edge that drags the width, and moves it from the keyboard. */
    resizable?: boolean;
    /** The width with nothing chosen yet, and what double-click or Enter on the handle puts back. Default 440. */
    defaultWidth?: number;
    /** The narrowest and widest a drag goes. Default 340 and 1200. */
    minWidth?: number;
    maxWidth?: number;
    /** localStorage key the dragged width is kept under, so it outlasts a reload. */
    storageKey?: string;
    /** Told the width when a drag ends, or a key or double-click moves it. */
    onWidthChange?: (width: number) => void;
    /** The handle's name for a screen reader. Default 'Resize the panel'. */
    resizeLabel?: string;
}
/** The drawer head's tools slot, for `createPortal`. Undefined outside a drawer, null for the first render inside one. */
export declare const useDrawerTools: () => HTMLElement | null | undefined;
export declare function Drawer({ open, title, onClose, actions, children, returnFocus, className, caption, closeLabel, width, resizable, defaultWidth, minWidth, maxWidth, storageKey, onWidthChange, resizeLabel, }: DrawerProps): import('react').ReactPortal | null;

import * as React from 'react';
/** The panel head's tools slot, for `createPortal`. Undefined outside a panel, null for the first render inside one. */
declare const useSheetTools: () => HTMLElement | null | undefined;
interface SheetPanelProps {
    open: boolean;
    /** Shown in the head and read out as the dialog's name. */
    title: React.ReactNode;
    onClose: () => void;
    /** Buttons in the head, before Close. */
    actions?: React.ReactNode;
    children: React.ReactNode;
    /** Where focus goes on close, if not back to what had it on open (for an opener that may be gone). */
    returnFocus?: () => HTMLElement | null;
    className?: string;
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
declare function SheetPanel({ open, title, onClose, actions, children, returnFocus, className, resizable, defaultWidth, minWidth, maxWidth, storageKey, onWidthChange, resizeLabel, }: SheetPanelProps): React.JSX.Element;
export { SheetPanel, useSheetTools };
export type { SheetPanelProps };

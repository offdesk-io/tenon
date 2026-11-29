import { KeyboardEvent, MouseEvent, PointerEvent } from 'react';
export interface DrawerResize {
    min: number;
    max: number;
    /** What double-click or Enter puts it back to. */
    reset: number;
    storageKey?: string;
    onChange?: (width: number) => void;
}
/** Arrow keys move it this far; with Shift, four times as far. */
export declare const RESIZE_STEP = 16;
export declare const clampWidth: (px: number, min: number, max: number) => number;
/** The width kept under `key`, or undefined when there is none or no storage. */
export declare function storedWidth(key: string | undefined): number | undefined;
/** Ends a drag under way without keeping its width: the drawer calls it as
 *  it closes, so Escape mid-drag leaves no resize cursor on the page. */
export declare function endResize(): void;
export declare function gripHandlers(o: DrawerResize): {
    onPointerDown(e: PointerEvent<HTMLElement>): void;
    onDoubleClick(e: MouseEvent<HTMLElement>): void;
    onKeyDown(e: KeyboardEvent<HTMLElement>): void;
};

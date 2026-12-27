import * as React from 'react';
import { Dialog, type DialogContentProps } from './Dialog.js';
declare function Modal({ open, ...props }: React.ComponentProps<typeof Dialog>): React.JSX.Element;
/** The last thing Tab reaches in a box: what Shift+Tab from the box itself goes to. A side panel can use it too. */
declare function lastTabbable(box: HTMLElement): HTMLElement | undefined;
declare const SIZES: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
};
export type ModalContentProps = Omit<DialogContentProps, 'initialFocus' | 'finalFocus' | 'showCloseButton'> & {
    size?: keyof typeof SIZES;
    /** Where the focus starts, when no field inside took it as it mounted: the box, or the footer's first button that can
     * be pressed, for a question whose first answer is the safe one. Anything Base UI's own `initialFocus` takes works too,
     * and then decides alone. */
    initialFocus?: 'box' | 'footer' | DialogContentProps['initialFocus'];
    /** ⌘↵ or Ctrl↵ from a text field inside. */
    onSubmitKey?: () => void;
};
declare const ModalContent: React.ForwardRefExoticComponent<Omit<ModalContentProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
/** The head: the title, a quieter subtitle under it, whatever sits at its end, and the close button. */
declare function ModalHeader({ title, subtitle, end, closeButton, className, ...props }: Omit<React.ComponentProps<'div'>, 'title'> & {
    title: React.ReactNode;
    subtitle?: React.ReactNode;
    end?: React.ReactNode;
    closeButton?: boolean;
}): React.JSX.Element;
declare function ModalBody({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
/** Pinned under the body, right-aligned, so the answer never scrolls away. */
declare function ModalFooter({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
export { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, lastTabbable };

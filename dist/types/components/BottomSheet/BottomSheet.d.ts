import { ReactNode } from 'react';
export interface BottomSheetProps {
    open: boolean;
    onClose: () => void;
    title: ReactNode;
    subtitle?: ReactNode;
    /** Pinned under the body: Done, Clear all. Each button takes an equal share of the width. */
    footer?: ReactNode;
    className?: string;
    children: ReactNode;
}
export declare function BottomSheet({ open, onClose, title, subtitle, footer, className, children }: BottomSheetProps): import("react").JSX.Element;

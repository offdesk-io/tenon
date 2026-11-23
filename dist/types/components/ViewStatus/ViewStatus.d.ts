import { ReactNode } from 'react';
import { PillTone } from '../Pill/Pill';
export type ViewStatus = string | {
    label: ReactNode;
    tone?: PillTone;
};
export declare function ViewStatusPill({ status }: {
    status: ViewStatus | null | undefined;
}): import("react").JSX.Element | null;
/** Text for a screen reader announcement, from whatever the app gave as a title. */
export declare function plainText(node: ReactNode, fallback: string): string;

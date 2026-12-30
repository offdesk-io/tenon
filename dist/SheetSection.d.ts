import * as React from 'react';
interface SheetSectionProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title' | 'onToggle'> {
    title: React.ReactNode;
    /** Beside the title, quieter. */
    count?: React.ReactNode;
    /** Buttons at the right of the title row. A click on them does not fold the section. */
    action?: React.ReactNode;
    /** Folds as a <details>. Default true; false is a heading that does not fold, its title lined up with the ones
     * that do. */
    collapsible?: boolean;
    /** Read on each render. Open unless explicitly false; between renders the browser keeps whatever the reader opened
     * or shut. */
    open?: boolean;
    /** Written to data-collapse, for whatever remembers the state. */
    collapseKey?: string;
    /** Told when the reader opens or shuts it, and not when it is first drawn. */
    onToggle?: (open: boolean) => void;
    /** 'list' spaces what is inside 8px apart, for rows and cards; 'form' 12px, for whole fields. */
    layout?: 'list' | 'form';
}
declare function SheetSection({ title, count, action, collapsible, open, collapseKey, onToggle, layout, className, children, ...rest }: SheetSectionProps): React.JSX.Element;
export { SheetSection };
export type { SheetSectionProps };

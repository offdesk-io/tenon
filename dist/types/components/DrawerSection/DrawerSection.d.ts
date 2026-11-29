import { ElementType, HTMLAttributes, ReactNode } from 'react';
export type DrawerSectionLayout = 'list' | 'form';
export interface DrawerSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'onToggle'> {
    title: ReactNode;
    /** The title's element. Default h3, under the drawer's h2. */
    titleAs?: ElementType;
    /** Beside the title, quieter. Drawn whenever given; the task board passes
     *  one only when there is more than one thing in the section. */
    count?: ReactNode;
    /** Buttons at the right of the title row. A click on them does not fold
     *  the section. */
    action?: ReactNode;
    /** Folds as a <details>. Default true; false is a heading that does not
     *  fold, with its title still lined up with the ones that do. */
    collapsible?: boolean;
    /** Read on each render. Open unless explicitly false; between renders the
     *  browser keeps whatever the reader opened or shut. */
    open?: boolean;
    /** Written to data-drawer-collapse, for whatever remembers the state. */
    collapseKey?: string;
    /** Told when the reader opens or shuts it, and not when it is first drawn. */
    onToggle?: (open: boolean) => void;
    /** Inside another section: no rule above it, and a fainter title. */
    sub?: boolean;
    /** 'list' spaces what is inside 8px apart, for rows and cards. 'form'
     *  spaces it 12px, for whole fields. */
    layout?: DrawerSectionLayout;
    /** Drawn in place of the body when there are no children. A subsection
     *  holding only this has nothing to fold, so it is drawn as a heading. */
    empty?: ReactNode;
    children?: ReactNode;
}
export declare function DrawerSection({ title, titleAs: Title, count, action, collapsible, open, collapseKey, onToggle, sub, layout, empty, className, children, ...rest }: DrawerSectionProps): import("react").JSX.Element;

import * as React from 'react';
declare const Panel: React.ForwardRefExoticComponent<Omit<React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>, "ref"> & React.RefAttributes<HTMLElement>>;
declare function PanelHeader({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
export type PanelTitleProps = React.HTMLAttributes<HTMLElement> & {
    /** The title's element: h2 for a section of the page, h3 for one inside a view. */
    as?: React.ElementType;
};
declare function PanelTitle({ as: Title, className, ...props }: PanelTitleProps): React.JSX.Element;
declare function PanelAction({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
declare function PanelContent({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
/** A quiet badge beside the title: how many things the panel holds. */
declare function PanelCount({ className, ...props }: React.ComponentProps<'span'>): React.JSX.Element;
export { Panel, PanelHeader, PanelTitle, PanelAction, PanelContent, PanelCount };

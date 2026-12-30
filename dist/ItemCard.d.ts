import * as React from 'react';
interface ItemCardProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
    eyebrow?: React.ReactNode;
    title?: React.ReactNode;
    /** The title's element: h2 for a card that heads a section, h3 inside a list. */
    titleAs?: React.ElementType;
    /** The accent colour, as a CSS value; travels as --card-accent for the status dot. */
    accent?: string;
    summary?: React.ReactNode;
    tags?: React.ReactNode;
    meta?: React.ReactNode;
    footer?: React.ReactNode;
    interactive?: boolean;
}
declare function ItemCard({ eyebrow, title, titleAs: Title, accent, summary, tags, meta, footer, interactive, className, style, children, ...props }: ItemCardProps): React.JSX.Element;
export { ItemCard };
export type { ItemCardProps };

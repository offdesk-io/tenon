import * as React from 'react';
/** The page margin at each breakpoint, as in docs/layout.md section 3. `Bleed` takes the site's. */
export declare const MARGIN: {
    app: string;
    site: string;
};
export declare const CONTENT: {
    contained: string;
    reading: string;
};
export type PageWidth = 'full' | 'contained' | 'reading';
export type PageProps = React.HTMLAttributes<HTMLElement> & {
    /** More screen shows more things: `full`. The same things bigger: `contained`. Sentences or one form: `reading`. */
    width: PageWidth;
    /** The apps' page margin or the site's wider one. Left out, it is the one an ancestor's `data-layout` names, else the apps'. */
    variant?: 'app' | 'site';
    /** The element, `main` when the page is the app's main content. */
    as?: React.ElementType;
};
/**
 * A page's width and margin. It owns both, so nothing inside it sets a page-wide `max-width` or side padding. The
 * class and any attribute go on the outer element, which holds the margin. A contained or reading page puts its
 * children in a box inside it (`page-content`), which holds the cap.
 */
export declare const Page: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLElement> & {
    /** More screen shows more things: `full`. The same things bigger: `contained`. Sentences or one form: `reading`. */
    width: PageWidth;
    /** The apps' page margin or the site's wider one. Left out, it is the one an ancestor's `data-layout` names, else the apps'. */
    variant?: "app" | "site";
    /** The element, `main` when the page is the app's main content. */
    as?: React.ElementType;
} & React.RefAttributes<HTMLElement>>;

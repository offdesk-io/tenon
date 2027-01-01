import * as React from 'react';
/** A site band whose background runs to both edges of the screen while its content keeps to the Contained width. */
export type BleedProps = React.HTMLAttributes<HTMLElement> & {
    /** The element, `section` for a band with a heading of its own. */
    as?: React.ElementType;
};
/**
 * A band on the site: the class, usually its background and its vertical padding, goes on a full-width outer element,
 * and the content sits in the Contained box inside, at the site's page margin. It sits outside any `Page`, straight in
 * the page's main, and never pulls itself out with negative margins. Apps don't use it.
 */
export declare const Bleed: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLElement> & {
    /** The element, `section` for a band with a heading of its own. */
    as?: React.ElementType;
} & React.RefAttributes<HTMLElement>>;

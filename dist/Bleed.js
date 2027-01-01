import { jsx as _jsx } from "react/jsx-runtime";
import * as React from 'react';
import { cn } from './cn.js';
import { CONTENT, MARGIN } from './Page.js';
/**
 * A band on the site: the class, usually its background and its vertical padding, goes on a full-width outer element,
 * and the content sits in the Contained box inside, at the site's page margin. It sits outside any `Page`, straight in
 * the page's main, and never pulls itself out with negative margins. Apps don't use it.
 */
export const Bleed = React.forwardRef(function Bleed({ as: Root = 'div', className, children, ...props }, ref) {
    return (_jsx(Root, { ref: ref, "data-slot": "bleed", "data-layout": "site", className: cn('w-full', MARGIN.site, className), ...props, children: _jsx("div", { "data-slot": "bleed-content", className: CONTENT.contained, children: children }) }));
});

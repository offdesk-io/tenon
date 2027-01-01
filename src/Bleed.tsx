import * as React from 'react'
import { cn } from './cn.js'
import { CONTENT, MARGIN } from './Page.js'

/** A site band whose background runs to both edges of the screen while its content keeps to the Contained width. */
export type BleedProps = React.HTMLAttributes<HTMLElement> & {
  /** The element, `section` for a band with a heading of its own. */
  as?: React.ElementType
}

/**
 * A band on the site: the class, usually its background and its vertical padding, goes on a full-width outer element,
 * and the content sits in the Contained box inside, at the site's page margin. It sits outside any `Page`, straight in
 * the page's main, and never pulls itself out with negative margins. Apps don't use it.
 */
export const Bleed = React.forwardRef<HTMLElement, BleedProps>(function Bleed(
  { as: Root = 'div', className, children, ...props },
  ref,
) {
  return (
    <Root ref={ref} data-slot="bleed" data-layout="site" className={cn('w-full', MARGIN.site, className)} {...props}>
      <div data-slot="bleed-content" className={CONTENT.contained}>{children}</div>
    </Root>
  )
})

import * as React from 'react'
import { cn } from './cn.js'

/* The width a page takes, from docs/layout.md: Full runs to the page margin, Contained caps its content at the
 * container and centers it, Reading holds the text measure at the margin's edge. The widths and the margin are the
 * layout tokens in the OFFDESK theme; the fallbacks beside them are the same values, for a theme without them. */

/** The page margin at each breakpoint, as in docs/layout.md section 3. `Bleed` takes the site's. */
export const MARGIN = {
  app: 'px-(--page-margin,1rem) lg:px-(--page-margin,1.5rem)',
  site: 'px-(--page-margin,1rem) md:px-(--page-margin,1.5rem) lg:px-(--page-margin,2.5rem) xl:px-(--page-margin,4rem)',
}

export const CONTENT = {
  contained: 'mx-auto w-full max-w-(--container,80rem)',
  reading: 'w-full max-w-(--measure,40rem)',
}

export type PageWidth = 'full' | 'contained' | 'reading'

export type PageProps = React.HTMLAttributes<HTMLElement> & {
  /** More screen shows more things: `full`. The same things bigger: `contained`. Sentences or one form: `reading`. */
  width: PageWidth
  /** The apps' page margin or the site's wider one. Left out, it is the one an ancestor's `data-layout` names, else the apps'. */
  variant?: 'app' | 'site'
  /** The element, `main` when the page is the app's main content. */
  as?: React.ElementType
}

/**
 * A page's width and margin. It owns both, so nothing inside it sets a page-wide `max-width` or side padding. The
 * class and any attribute go on the outer element, which holds the margin. A contained or reading page puts its
 * children in a box inside it (`page-content`), which holds the cap.
 */
export const Page = React.forwardRef<HTMLElement, PageProps>(function Page(
  { width, variant, as: Root = 'div', className, children, ...props },
  ref,
) {
  return (
    <Root
      ref={ref}
      data-slot="page"
      data-width={width}
      data-layout={variant}
      className={cn(MARGIN[variant ?? 'app'], className)}
      {...props}
    >
      {width === 'full' ? children : <div data-slot="page-content" className={CONTENT[width]}>{children}</div>}
    </Root>
  )
})

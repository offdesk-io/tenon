import * as React from 'react'
import { cn } from './cn.js'

/* A list of lines spaced the way a panel spaces its own: activity, search hits,
 * the timeline and the other lists inside a panel. */

export interface RowsProps extends Omit<React.ComponentProps<'ul'>, 'ref'> {
  /** Draws a `ul` or an `ol`. */
  as?: 'ul' | 'ol'
}

function Rows({ as: List = 'ul', className, ...props }: RowsProps) {
  return (
    <List
      data-slot="rows"
      className={cn(
        'm-0 flex list-none flex-col gap-3 p-0',
        '[&>li]:min-w-0 [&>li]:[overflow-wrap:anywhere]',
        className,
      )}
      {...props}
    />
  )
}

export { Rows }
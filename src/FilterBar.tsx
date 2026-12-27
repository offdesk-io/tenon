import { RiSearchLine } from '@remixicon/react'
import { forwardRef, useLayoutEffect, useRef, type HTMLAttributes, type ReactNode } from 'react'
import { cn } from './cn.js'
import { Input, INPUT, type InputProps } from './Input.js'

export interface FilterBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The page's own controls: view switches, segments, chips. */
  start?: ReactNode
  /** A SearchField. The bar gives it its width. A control that belongs beside it can come before it. */
  search?: ReactNode
  /** Other controls, after the search. */
  controls?: ReactNode
  /** The one thing to do, alone at the far end. */
  action?: ReactNode
  /** From 768px up, keep everything on one row: segments at the start scroll in the space that is left. Without it, what
   * does not fit goes on to the next row. */
  oneRow?: boolean
}

/** The row of controls over a list: the page's own at the start, then the search, other controls, and one action. */
export const FilterBar = forwardRef<HTMLDivElement, FilterBarProps>(function FilterBar(
  { start, search, controls, action, oneRow, className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      data-slot="filterbar"
      className={cn('flex flex-wrap items-center gap-2', oneRow && 'md:flex-nowrap', className)}
      {...props}
    >
      {start && (
        <div data-slot="filterbar-start" className={cn('flex flex-wrap items-center gap-2 max-md:w-full', oneRow && 'min-w-0 md:flex-nowrap')}>
          {start}
        </div>
      )}
      {(search || controls || action) && (
        // Its parts sit in the bar's own row, so on a narrow screen they wrap with the page's controls.
        <div
          data-slot="filterbar-end"
          className={cn(
            'contents [&>[data-slot=search-field]]:min-w-40 [&>[data-slot=search-field]]:flex-1 max-md:[&>[data-slot=search-field]]:basis-full sm:[&>[data-slot=search-field]]:max-w-64',
            oneRow && 'md:[&>[data-slot=search-field]]:min-w-56',
          )}
        >
          {search}
          {controls}
          {action && <div data-slot="filterbar-action" className="ml-auto flex shrink-0">{action}</div>}
        </div>
      )}
    </div>
  )
})

interface OwnInput extends Omit<InputProps, 'type'> {
  input?: undefined
}

interface PageInput {
  /** A search field the page already has. It is moved in as it is, so its id, its listeners and what is typed in it stay,
   * and it is given the look. Everything else about it stays the page's to set. */
  input: HTMLInputElement | null
  className?: string
}

export type SearchFieldProps = OwnInput | PageInput

const SEARCH = 'pl-8'

/** Holds the page's own field. React draws nothing in here, so a redraw leaves the field alone. */
function Held({ input }: { input: HTMLInputElement | null }) {
  const holder = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (!input) return
    const typing = document.activeElement === input
    input.dataset.slot = 'input'
    input.className = cn(INPUT, SEARCH, input.className)
    holder.current!.replaceChildren(input)
    // A field loses the focus when it is moved.
    if (typing) input.focus({ preventScroll: true })
  }, [input])
  return <div ref={holder} className="contents" />
}

/** A search field with its icon. The class goes on the box round them, and everything else on the field. */
export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField({ className, ...props }, ref) {
  return (
    <div data-slot="search-field" className={cn('relative min-w-0', className)}>
      <RiSearchLine aria-hidden="true" className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
      {props.input === undefined ? <Input ref={ref} type="search" className={SEARCH} {...props} /> : <Held input={props.input} />}
    </div>
  )
})

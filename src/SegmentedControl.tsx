import {
  forwardRef, useLayoutEffect, useRef, useState,
  type ButtonHTMLAttributes, type FocusEvent, type HTMLAttributes, type KeyboardEvent, type ReactElement, type ReactNode, type Ref, type RefAttributes,
} from 'react'
import { cn } from './cn.js'
import type { DataAttributes } from './types.js'

/** One segment. Any `data-*` attribute goes on its button, less `data-value`, which is always the option's own value. */
export interface SegmentOption<V extends string = string> extends DataAttributes {
  value: V
  label: ReactNode
  disabled?: boolean
  /** A dot before the label, in any CSS color. */
  colour?: string
  /** A quieter figure after the label. */
  count?: number
  title?: string
  className?: string
  'data-value'?: never
}

interface StripProps<V extends string> extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'defaultValue' | 'onChange' | 'onToggle' | 'role'> {
  options: readonly SegmentOption<V>[]
  /** A group needs a name: View, Period. */
  'aria-label': string
  /** 'tabs' is a muted strip whose segments lift when they are on. 'outline' is a row of joined outlined buttons that
   * fill, for a view switch at the start of a filter bar. */
  variant?: 'tabs' | 'outline'
}

export interface SegmentedControlProps<V extends string = string> extends StripProps<V> {
  value: V
  onChange: (value: V) => void
  /** Lets the chosen segment be unpicked, by clicking it or pressing Space on it, for a choice that is optional. */
  onClear?: () => void
}

export interface SegmentedTogglesProps<V extends string = string> extends StripProps<V> {
  /** The values that are on. */
  values: readonly V[]
  /** The value that was pressed. The app decides what that changes. */
  onToggle: (value: V) => void
}

const LOOK = {
  tabs: {
    strip: 'rounded-2xl bg-muted p-[3px] text-muted-foreground',
    segment: [
      'rounded-2xl border border-transparent px-2.5 text-foreground/60 not-disabled:hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:text-muted-foreground',
      'data-[state=checked]:bg-background data-[state=checked]:text-foreground data-[state=checked]:shadow-sm dark:data-[state=checked]:border-input dark:data-[state=checked]:bg-input/30',
    ],
  },
  // One border round the row, and a rule between segments.
  outline: {
    strip: 'rounded-2xl',
    segment: [
      'border border-l-0 border-input bg-transparent px-2 text-foreground first:rounded-l-2xl first:border-l last:rounded-r-2xl',
      'not-disabled:hover:bg-muted focus-visible:z-10 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30',
      'data-[state=checked]:bg-muted',
    ],
  },
}

/** How much of the next segment stays in view, so a cut row looks cut. */
const PEEK = 24

/** Scrolls the row until the segment is in view. The row alone moves: scrollIntoView would move the page too. */
function reveal(row: HTMLElement, button?: Element) {
  if (!button) return
  const [view, box] = [row.getBoundingClientRect(), button.getBoundingClientRect()]
  const before = box.left - PEEK - view.left
  const after = box.right + PEEK - view.right
  if (before < 0) row.scrollLeft += before
  else if (after > 0) row.scrollLeft += Math.min(before, after)
}

/** What the two controls share: the row, its segments and its scrolling. */
function Strip<V extends string>({ options, on, segment, variant = 'tabs', className, stripRef, ...props }: StripProps<V> & {
  role: string
  on: readonly V[]
  segment: (option: SegmentOption<V>, index: number) => ButtonHTMLAttributes<HTMLButtonElement>
  stripRef: Ref<HTMLDivElement>
}) {
  const scroller = useRef<HTMLDivElement>(null)
  const was = useRef<readonly V[]>([])
  // A segment that comes on scrolls into view.
  useLayoutEffect(() => {
    const first = was.current.length === 0
    const added = options.findIndex((o) => on.includes(o.value) && !was.current.includes(o.value))
    was.current = on
    const row = scroller.current
    if (!row || added < 0) return
    const button = row.firstElementChild?.children[added]
    reveal(row, button)
    // The first time, the row may still be measured in a stand-in font.
    const left = row.scrollLeft
    if (first) void document.fonts?.ready.then(() => { if (row.scrollLeft === left) reveal(row, button) })
  })

  // So does one that takes focus from the keyboard, which a browser leaves half cut. On a press the row stays still, or
  // the segment would move from under the pointer.
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    if (e.target.matches(':focus-visible')) reveal(e.currentTarget, e.target)
  }

  return (
    // The padding is room for a focus ring, which the scrolling would cut, and the margin takes it back from the layout.
    <div
      ref={scroller}
      data-slot="segmented-control-scroll"
      onFocus={onFocus}
      className="-m-[5px] inline-flex items-start max-w-[calc(100%+10px)] overflow-x-auto overflow-y-hidden p-[5px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <div
        ref={stripRef}
        data-slot="segmented-control"
        data-variant={variant}
        className={cn('inline-flex h-8 w-fit items-center', LOOK[variant].strip, className)}
        {...props}
      >
        {options.map((o, i) => (
          <button
            key={o.value}
            type="button"
            disabled={o.disabled}
            title={o.title}
            {...Object.fromEntries(Object.entries(o).filter(([name]) => name.startsWith('data-')))}
            data-value={o.value}
            data-state={on.includes(o.value) ? 'checked' : 'unchecked'}
            className={cn(
              'inline-flex h-full cursor-pointer items-center justify-center gap-1 text-sm font-medium whitespace-nowrap transition-all outline-none',
              'disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
              LOOK[variant].segment,
              (o.colour || o.count !== undefined) && 'gap-1.5',
              o.className,
            )}
            {...segment(o, i)}
          >
            {o.colour && <span aria-hidden="true" data-slot="segment-dot" className="size-2 flex-none rounded-full" style={{ backgroundColor: o.colour }} />}
            {o.label}
            {o.count !== undefined && <span data-slot="segment-count" className="text-xs font-normal text-foreground/60 tabular-nums dark:text-muted-foreground">{o.count}</span>}
          </button>
        ))}
      </div>
    </div>
  )
}

/**
 * One of a few views of the same thing. It is a radiogroup: Tab lands on the chosen segment, and the arrow keys move and
 * choose, round the ends, skipping a disabled one.
 */
export const SegmentedControl = forwardRef(function SegmentedControl<V extends string>(
  { value, onChange, onClear, options, ...props }: SegmentedControlProps<V>,
  ref: Ref<HTMLDivElement>,
) {
  // With nothing chosen, Tab comes back to the segment that last had focus, and at first to the first one.
  const [last, setLast] = useState<V>()
  const open = options.filter((o) => !o.disabled)
  const stop = (open.find((o) => o.value === value) ?? open.find((o) => o.value === last) ?? open[0])?.value

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, from: number) => {
    // Space chooses a radio, and Enter does not.
    if (e.key === 'Enter') { e.preventDefault(); return }
    // These would scroll the page.
    if (['Home', 'End', 'PageUp', 'PageDown'].includes(e.key)) { e.preventDefault(); return }
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!step || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return
    e.preventDefault()
    for (let i = 1; i <= options.length; i++) {
      const at = (from + step * i + options.length * i) % options.length
      if (options[at].disabled) continue
      ;(e.currentTarget.parentElement?.children[at] as HTMLElement | undefined)?.focus()
      if (options[at].value !== value) onChange(options[at].value)
      return
    }
  }

  return (
    <Strip
      {...props}
      role="radiogroup"
      stripRef={ref}
      options={options}
      on={[value]}
      segment={(o, i) => ({
        role: 'radio',
        'aria-checked': o.value === value,
        tabIndex: o.value === stop ? 0 : -1,
        onFocus: () => setLast(o.value),
        onClick: () => (o.value === value ? onClear?.() : onChange(o.value)),
        onKeyDown: (e) => onKeyDown(e, i),
      })}
    />
  )
}) as <V extends string = string>(props: SegmentedControlProps<V> & RefAttributes<HTMLDivElement>) => ReactElement

/** Any number of a few things, drawn as SegmentedControl is. Each segment is a toggle button and a Tab stop of its own. */
export const SegmentedToggles = forwardRef(function SegmentedToggles<V extends string>(
  { values, onToggle, ...props }: SegmentedTogglesProps<V>,
  ref: Ref<HTMLDivElement>,
) {
  return (
    <Strip
      {...props}
      role="group"
      stripRef={ref}
      on={values}
      segment={(o) => ({ 'aria-pressed': values.includes(o.value), onClick: () => onToggle(o.value) })}
    />
  )
}) as <V extends string = string>(props: SegmentedTogglesProps<V> & RefAttributes<HTMLDivElement>) => ReactElement

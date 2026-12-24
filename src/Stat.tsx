import { forwardRef, type HTMLAttributes, type ReactNode, type Ref } from 'react'
import { cn } from './cn.js'

const TONES = {
  default: '',
  accent: 'text-accent-text',
  success: 'text-success-text',
  warning: 'text-warning-text',
  error: 'text-error-text',
}

export interface StatProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** The small label above the figure. */
  eyebrow?: ReactNode
  value: ReactNode
  /** The line under the figure. */
  caption?: ReactNode
  /** The figure's color. */
  tone?: keyof typeof TONES
}

/** One figure with a small label above it and a caption below. With `onClick` it is a button. */
export const Stat = forwardRef<HTMLElement, StatProps>(function Stat(
  { eyebrow, value, caption, tone = 'default', className, onClick, ...props },
  ref,
) {
  const look = 'flex flex-col gap-1 rounded-2xl bg-card px-4 py-3 text-card-foreground shadow-sm ring-1 ring-foreground/5 dark:ring-foreground/10'
  const parts = (
    <>
      {eyebrow && <span className="text-sm text-muted-foreground">{eyebrow}</span>}
      <span className={cn('font-heading text-2xl font-semibold tabular-nums', TONES[tone])}>{value}</span>
      {caption && <span className="text-xs text-muted-foreground">{caption}</span>}
    </>
  )
  if (!onClick) return <div ref={ref as Ref<HTMLDivElement>} data-slot="stat" className={cn(look, className)} {...props}>{parts}</div>
  return (
    <button
      ref={ref as Ref<HTMLButtonElement>}
      type="button"
      data-slot="stat"
      className={cn(look, 'cursor-pointer text-left outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/30', className)}
      onClick={onClick}
      {...props}
    >
      {parts}
    </button>
  )
})

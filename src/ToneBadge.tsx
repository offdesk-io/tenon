import { forwardRef } from 'react'
import { cn } from './cn.js'
import { Badge, type BadgeProps } from './Badge.js'

/* A Badge in one of the theme's tones: a status color, or one of the ten tag
 * colors as text on the neutral chip. `urgent` and `soon` are the due-date
 * tones. What each one stands for is the app's to say. */

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'error' | 'info' | 'running' | 'urgent' | 'soon'
export type BadgeChart = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
export type ToneBadgeVariant = BadgeTone | `chart-${BadgeChart}`

const TONE: Record<ToneBadgeVariant, string> = {
  neutral: 'bg-secondary text-secondary-foreground',
  accent: 'bg-selected text-accent-text',
  success: 'bg-success-subtle text-success-text',
  warning: 'bg-warning-subtle text-warning-text',
  error: 'bg-error-subtle text-error-text',
  info: 'bg-info-subtle text-info-text',
  running: 'bg-running-subtle text-running-text',
  urgent: 'bg-secondary text-status-over',
  soon: 'bg-secondary text-status-soon',
  'chart-1': 'bg-secondary text-[var(--tag-1)]',
  'chart-2': 'bg-secondary text-[var(--tag-2)]',
  'chart-3': 'bg-secondary text-[var(--tag-3)]',
  'chart-4': 'bg-secondary text-[var(--tag-4)]',
  'chart-5': 'bg-secondary text-[var(--tag-5)]',
  'chart-6': 'bg-secondary text-[var(--tag-6)]',
  'chart-7': 'bg-secondary text-[var(--tag-7)]',
  'chart-8': 'bg-secondary text-[var(--tag-8)]',
  'chart-9': 'bg-secondary text-[var(--tag-9)]',
  'chart-10': 'bg-secondary text-[var(--tag-10)]',
}

/** The variant for a tone or a tag color. A tag color wins. */
function badgeVariant(tone?: BadgeTone, chart?: BadgeChart): ToneBadgeVariant {
  return chart ? (`chart-${chart}` as const) : (tone ?? 'neutral')
}

export interface ToneBadgeProps extends Omit<BadgeProps, 'variant'> {
  variant?: ToneBadgeVariant | null
  /** A dot before the text, in its color. */
  dot?: boolean
}

const ToneBadge = forwardRef<HTMLSpanElement, ToneBadgeProps>(function ToneBadge({ className, variant, dot, children, ...props }, ref) {
  const tone = variant ?? 'neutral'
  return (
    <Badge ref={ref} variant="secondary" data-variant={tone} className={cn(TONE[tone], className)} {...props}>
      {dot && <span aria-hidden="true" className="size-1.5 flex-none rounded-full bg-current" />}
      {children}
    </Badge>
  )
})

export { ToneBadge, badgeVariant }

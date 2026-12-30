import {
  forwardRef, useRef, useState,
  type HTMLAttributes, type KeyboardEvent, type PointerEvent as ReactPointerEvent, type ReactElement, type ReactNode, type Ref, type RefAttributes,
} from 'react'
import { cn } from './cn.js'
import type { DataAttributes } from './types.js'

/** One stop on the belt. Any `data-*` attribute goes on the stop's label, less `data-value`, which is always the stop's own value. */
export interface StepSliderPhoneStep<V extends string = string> extends DataAttributes {
  value: V
  label: ReactNode
  /** Colours the fill and the handle's ring at this stop. Any CSS colour. */
  colour?: string
  title?: string
  'data-value'?: never
}

export interface StepSliderPhoneProps<V extends string = string>
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onChange' | 'role'> {
  steps: readonly StepSliderPhoneStep<V>[]
  value: V
  onChange: (value: V) => void
  disabled?: boolean
  /** The width of one stop's slot on the belt, in px. The default shows about five stops across a 390px phone. */
  slotWidth?: number
  /** Names the field for a screen reader: Kind, Status. */
  'aria-label': string
}

/** How far the pointer may travel before a press counts as a drag and not a tap on a label. */
const TAP = 6
/** The belt's ease as it snaps to a stop after a drag. */
const SNAP = 'left 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)'

/**
 * The phone step slider: a fixed set of stops you drag to, tap or arrow-key between, drawn for a narrow screen. The
 * handle stays fixed at the middle of the box and the belt — rail, fill, ticks and labels — slides behind it as you
 * drag, so a slider with many stops still works at 390px. The handle is the role="slider", named by `aria-label` and
 * read out by the stop's name.
 *
 * A drag moves the belt without telling the caller; onChange fires once, when the pointer lifts, or on each arrow, Home
 * or End. While dragging, the stop nearest the handle is the value; the belt snaps to it on release.
 */
export const StepSliderPhone = forwardRef(function StepSliderPhone<V extends string>(
  { steps, value, onChange, disabled = false, slotWidth = 72, 'aria-label': label, className, ...props }: StepSliderPhoneProps<V>,
  ref: Ref<HTMLDivElement>,
) {
  const n = steps.length
  const found = steps.findIndex((s) => s.value === value)
  const committed = found < 0 ? 0 : found
  /** How far the belt is pulled from its parked place, in px, while the pointer is down. */
  const [drag, setDrag] = useState<number | null>(null)
  const startX = useRef(0)
  const moved = useRef(false)
  /** The stop under the handle: the committed one at rest, the nearest one while dragging. */
  const idx = drag === null ? committed : Math.max(0, Math.min(n - 1, Math.round(committed - drag / slotWidth)))
  const colour = steps[idx]?.colour

  const commit = (i: number) => { if (i !== committed && i >= 0 && i < n) onChange(steps[i].value) }

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (disabled || n < 1) return
    startX.current = e.clientX
    moved.current = false
    setDrag(0)
    try { e.currentTarget.setPointerCapture?.(e.pointerId) } catch { /* a synthetic pointer in a test has no capture */ }
  }
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (drag === null) return
    const d = e.clientX - startX.current
    if (Math.abs(d) > TAP) moved.current = true
    setDrag(d)
  }
  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (drag === null) return
    const j = Math.max(0, Math.min(n - 1, Math.round(committed - (e.clientX - startX.current) / slotWidth)))
    setDrag(null)
    commit(j)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return
    let j: number | null = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = committed + 1
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = committed - 1
    else if (e.key === 'Home') j = 0
    else if (e.key === 'End') j = n - 1
    if (j === null) return
    e.preventDefault()
    commit(Math.max(0, Math.min(n - 1, j)))
  }

  // The belt's left edge, so that the committed stop sits under the fixed middle: 50% of the box less the stop's place
  // on the belt, plus the drag.
  const beltLeft = `calc(50% - ${(committed + 0.5) * slotWidth - (drag ?? 0)}px)`

  return (
    <div
      ref={ref}
      data-slot="step-slider-phone"
      className={cn(
        'relative h-24 w-full cursor-grab touch-none overflow-hidden select-none active:cursor-grabbing',
        disabled && 'pointer-events-none opacity-50',
        className,
      )}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      {...props}
    >
      {/* The belt: one slot per stop, all of it sliding behind the handle. */}
      <div
        data-slot="step-slider-phone-belt"
        className="absolute top-0 h-full"
        style={{ left: beltLeft, width: n * slotWidth, transition: drag === null ? SNAP : 'none' }}
      >
        <div data-slot="step-slider-phone-rail" className="absolute top-5 left-0 h-1.5 w-full -translate-y-1/2 rounded-full bg-border" />
        <div
          data-slot="step-slider-phone-fill"
          className="absolute top-5 left-0 h-1.5 -translate-y-1/2 rounded-full"
          style={{ width: (idx + 0.5) * slotWidth, backgroundColor: colour ?? 'var(--primary)' }}
        />
        {steps.map((s, i) => (
          <span
            key={s.value}
            data-slot="step-slider-phone-tick"
            className="absolute top-5 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border bg-card"
            style={{ left: (i + 0.5) * slotWidth }}
          />
        ))}
        {steps.map((s, i) => (
          <span
            key={s.value}
            data-slot="step-slider-phone-stop"
            data-i={i}
            {...Object.fromEntries(Object.entries(s).filter(([name]) => name.startsWith('data-')))}
            data-value={s.value}
            title={s.title ?? (typeof s.label === 'string' ? s.label : undefined)}
            className={cn(
              'absolute top-9 cursor-pointer truncate rounded px-1 text-center text-xs leading-[1.3]',
              i === idx ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
            )}
            style={{ left: i * slotWidth, width: slotWidth }}
            onClick={() => { if (!disabled && !moved.current) commit(i) }}
          >
            {s.label}
          </span>
        ))}
      </div>
      {/* The fixed middle: a hairline the belt slides under, and the handle on it. Neither of them moves. */}
      <div aria-hidden="true" data-slot="step-slider-phone-centre" className="absolute top-0 bottom-0 left-1/2 w-px -translate-x-1/2 bg-border" />
      <div
        data-slot="step-slider-phone-handle"
        role="slider"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={Math.max(n - 1, 0)}
        aria-valuenow={idx}
        aria-valuetext={typeof steps[idx]?.label === 'string' ? steps[idx].label : undefined}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : 0}
        onKeyDown={onKeyDown}
        className={cn(
          'absolute top-5 left-1/2 size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-background',
          'outline-none focus-visible:ring-3 focus-visible:ring-ring/30',
        )}
        style={{ borderColor: colour ?? 'var(--primary)' }}
      />
    </div>
  )
}) as <V extends string = string>(props: StepSliderPhoneProps<V> & RefAttributes<HTMLDivElement>) => ReactElement

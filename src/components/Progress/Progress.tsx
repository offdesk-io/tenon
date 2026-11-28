import { useId } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils';
import './Progress.css';

export type ProgressTone = 'success' | 'accent';

export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  /** How many are done. */
  value: number;
  /** How many there are. */
  max: number;
  /** The words before the bar, "3/5 steps". Undefined writes "3/5", null
   *  draws the bar alone, and then the bar wants an aria-label. */
  label?: ReactNode;
  /** Green for work getting done, the default; the accent for anything else. */
  tone?: ProgressTone;
}

/* How far through something a card is: the task board's steps line, a count
   and a thin bar after it. For a card's `body` slot, or anywhere a figure of
   done against total wants a picture. The bar is the progressbar, named by the
   words before it. */
export function Progress({
  value, max, label, tone = 'success', className, 'aria-label': ariaLabel, ...rest
}: ProgressProps) {
  const labelId = useId();
  const done = Math.max(0, Math.min(value, max));
  const pct = max > 0 ? (done / max) * 100 : 0;
  const words = label === undefined ? `${value}/${max}` : label;

  return (
    <div className={cx('tenon-progress', tone !== 'success' && `tenon-progress--${tone}`, className)} {...rest}>
      {words !== null && words !== false ? <span id={labelId} className="tenon-progress__label">{words}</span> : null}
      <span
        className="tenon-progress__bar"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={done}
        aria-valuetext={`${value} of ${max}`}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabel || words === null || words === false ? undefined : labelId}
      >
        <span className="tenon-progress__fill" style={{ width: `${pct}%` }} />
      </span>
    </div>
  );
}

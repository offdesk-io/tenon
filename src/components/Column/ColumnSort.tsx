import type { ButtonHTMLAttributes } from 'react';
import { cx } from '../../utils';
import './Column.css';

export interface ColumnSortProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'children'> {
  /** Whether the column is in this order now. */
  on: boolean;
  onChange: (on: boolean) => void;
  /** The order, in words: "by priority". Drawn while on, and the button's
   *  name either way. */
  label: string;
}

/* The task board's sortbtn, for Column's `sort` slot. Off, it is a faint
   ⇅, because the app's own order is the normal state and needs no
   announcing; on, it says which order the column is in. It is a toggle and
   nothing more: the sort itself is the app's, which hands the column its
   cards already in order. */
export function ColumnSort({ on, onChange, label, className, type = 'button', onClick, ...rest }: ColumnSortProps) {
  return (
    <button
      type={type}
      className={cx('tenon-column-sort', on && 'tenon-column-sort--on', className)}
      aria-pressed={on}
      aria-label={on ? undefined : label}
      onClick={(ev) => { onClick?.(ev); if (!ev.defaultPrevented) onChange(!on); }}
      {...rest}
    >
      {on ? label : <span aria-hidden="true">{'⇅'}</span>}
    </button>
  );
}

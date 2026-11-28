import { useEffect, useRef, useState } from 'react';
import type { FocusEvent, HTMLAttributes, KeyboardEvent } from 'react';
import { cx } from '../../utils';
import './Column.css';

export interface ColumnFilterOption {
  value: string;
  label: string;
  /** How many cards the option would leave in the column. */
  count: number;
}

export interface ColumnFilterProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** The option in force, or null for all of them. */
  value: string | null;
  /** How many cards the column holds with nothing narrowed. */
  total: number;
  /** Only the options with cards behind them; the app leaves the rest out. */
  options: ColumnFilterOption[];
  onChange: (value: string | null) => void;
  /** The first option's word. */
  allLabel?: string;
  /** Names the control for a screen reader. */
  'aria-label'?: string;
}

/* The task board's column filter, for Column's `filters` slot: a field showing
   what the column is narrowed to and how many that leaves, "All 12", and under
   it the options with their counts. A field and not a button, since picking a
   filter is not an action. The panel hangs off its right edge, because a
   column's head ends close to the column's own. The narrowing is the app's:
   it hands the column only the cards the option leaves. */
export function ColumnFilter({
  value, total, options, onChange, allLabel = 'All', className, 'aria-label': name = 'Narrow this column', ...rest
}: ColumnFilterProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  /* Opened from the keyboard, focus goes to the option in force. */
  const focusOnOpen = useRef(false);
  const current = options.find((o) => o.value === value);
  const shown = current ? `${current.label} ${current.count}` : `${allLabel} ${total}`;

  const items = () => Array.from(root.current?.querySelectorAll<HTMLButtonElement>('[role=menuitemradio]') ?? []);
  const button = () => root.current?.querySelector<HTMLButtonElement>('.tenon-column-filter__button');

  useEffect(() => {
    if (!open) return;
    if (focusOnOpen.current) {
      focusOnOpen.current = false;
      (items().find((el) => el.getAttribute('aria-checked') === 'true') ?? items()[0])?.focus();
    }
    const away = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', away);
    return () => document.removeEventListener('mousedown', away);
  }, [open]);

  const key = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && open) { e.preventDefault(); e.stopPropagation(); setOpen(false); button()?.focus(); return; }
    const step = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    if (!open) { focusOnOpen.current = true; setOpen(true); return; }
    const all = items();
    const at = all.indexOf(document.activeElement as HTMLButtonElement);
    all[(at + step + all.length) % all.length]?.focus();
  };

  /* Tabbing out shuts it, so an open panel is never left behind the focus. */
  const blur = (e: FocusEvent) => {
    if (open && !(e.relatedTarget instanceof Node && root.current?.contains(e.relatedTarget))) setOpen(false);
  };

  const pick = (v: string | null) => {
    setOpen(false);
    button()?.focus();
    if (v !== value) onChange(v);
  };

  const item = (v: string | null, label: string, count: number) => (
    <button
      key={v ?? '\u0000all'}
      type="button"
      role="menuitemradio"
      aria-checked={v === value}
      data-value={v ?? undefined}
      className={cx('tenon-column-filter__item', v === value && 'tenon-column-filter__item--on')}
      onClick={() => pick(v)}
    >
      <span>{label}</span>
      <span className="tenon-column-filter__count">{count}</span>
    </button>
  );

  return (
    <div
      ref={root}
      className={cx('tenon-column-filter', open && 'tenon-column-filter--open', className)}
      onKeyDown={key}
      onBlur={blur}
      {...rest}
    >
      <button
        type="button"
        className="tenon-column-filter__button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${name}: ${shown}`}
        onClick={() => setOpen(!open)}
      >
        {shown}
      </button>
      {open && (
        <div className="tenon-column-filter__panel" role="menu" aria-label={name}>
          {item(null, allLabel, total)}
          {options.map((o) => item(o.value, o.label, o.count))}
        </div>
      )}
    </div>
  );
}

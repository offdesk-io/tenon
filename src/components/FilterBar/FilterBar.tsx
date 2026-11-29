import { useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils';
import { Badge } from '../Badge/Badge';
import { BottomSheet } from '../BottomSheet/BottomSheet';
import { Button } from '../Button/Button';
import './FilterBar.css';

export interface FilterBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'role' | 'children'> {
  /** Where you are and whose: the view's navigation, its large category filters, OwnerFilter. */
  left?: ReactNode;
  /** The app's own. Empty unless it passes something. */
  center?: ReactNode;
  /** Usually a FilterSearch. Drawn first in the right slot, after Clear all. */
  search?: ReactNode;
  /** Dropdown filters, then the buttons that make or change things: New, Edit. */
  right?: ReactNode;
  /** How far below the top of the page it sticks: a number of pixels or any CSS length.
   *  Unset, it sits under AppHeader, at `--tenon-app-header-height`. Pass 0 for a page with no top bar. */
  top?: number | string;
  /** Sticks under the top bar as the page scrolls. On unless turned off. */
  sticky?: boolean;
  /** How many filters are narrowing the page now. Above nought, with `onClearAll`, Clear all appears and says the number. */
  activeCount?: number;
  /** Puts every filter back. The app does it; the bar only asks. */
  onClearAll?: () => void;
  clearLabel?: string;
  /** Names the landmark: Filter tasks, Filter organisations. */
  'aria-label': string;
  /** Below 640px, what stays at the start of the row, usually the left slot's segmented control. */
  narrowStart?: ReactNode;
  /** Below 640px, what stays at the end, after search: a New button. */
  narrowEnd?: ReactNode;
  /** Below 640px, the filters that move into a bottom sheet, opened from a Filters button with the count. */
  sheet?: ReactNode;
  /** The sheet's title and the button's word. */
  sheetLabel?: string;
  doneLabel?: string;
}

const said = (label: string, n: number) => (n > 0 ? `${label}, ${n} ${n === 1 ? 'filter' : 'filters'} on` : label);

/* The phone's Filters button and the sheet it opens. The one part of the bar
   that holds state, kept in here so a bar without a sheet has no hooks. */
function FilterSheet({ label, done, count, onClearAll, clearLabel, children }: {
  label: string; done: string; count: number; onClearAll?: () => void; clearLabel: string; children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button className="tenon-filter-bar__sheet-button" aria-haspopup="dialog" aria-label={said(label, count)} onClick={() => setOpen(true)}>
        {label}
        <Badge count={count} aria-hidden="true" />
      </Button>
      <BottomSheet
        open={open}
        onClose={() => setOpen(false)}
        title={label}
        footer={(
          <>
            {count > 0 && onClearAll && (
              <Button variant="ghost" aria-label={said(clearLabel, count)} onClick={onClearAll}>
                {clearLabel}
                <Badge count={count} tone="neutral" aria-hidden="true" />
              </Button>
            )}
            <Button onClick={() => setOpen(false)}>{done}</Button>
          </>
        )}
      >
        <div className="tenon-filter-bar__sheet">{children}</div>
      </BottomSheet>
    </>
  );
}

const has = (n: ReactNode) => n != null && n !== false;

/* The row under an app's top bar that says what the page is showing and
   narrows it, drawn from the task board's bucket strip and Binder's filter
   row, which had grown apart. Three slots in a fixed order so both apps put
   the same kind of thing in the same place. It draws and reports: which
   filters are on, and what clearing them does, are the app's.

   A search landmark, since that is what a row of filters is to a screen
   reader, and named, since a page can have more than one.

   Below 640px a bar given `narrowStart`, `narrowEnd` or `sheet` collapses to
   the task board's phone row: what `narrowStart` holds, a Filters button with
   the count that opens `sheet` in a BottomSheet, the search folded to its
   magnifier, then `narrowEnd`. The slots stay in the page, hidden, so the
   desktop row comes back as it was. The row is CSS alone; only the sheet's
   open state is React's, and a bar without a sheet uses no hooks, so an app
   that links Tenon by path with its own copy of React can render it. */
export function FilterBar({
  left, center, search, right, top, sticky = true, activeCount = 0, onClearAll, clearLabel = 'Clear all',
  narrowStart, narrowEnd, sheet, sheetLabel = 'Filters', doneLabel = 'Done',
  className, style, 'aria-label': label, ...rest
}: FilterBarProps) {
  const collapses = has(narrowStart) || has(narrowEnd) || has(sheet);
  const offset = top === undefined ? undefined : typeof top === 'number' ? `${top}px` : top;
  const clear = activeCount > 0 && onClearAll ? (
    <Button
      variant="ghost"
      className="tenon-filter-bar__clear"
      aria-label={said(clearLabel, activeCount)}
      onClick={onClearAll}
    >
      {clearLabel}
      <Badge count={activeCount} tone="neutral" aria-hidden="true" />
    </Button>
  ) : null;

  return (
    <div
      role="search"
      aria-label={label}
      className={cx('tenon-filter-bar', !sticky && 'tenon-filter-bar--static', collapses && 'tenon-filter-bar--collapses', className)}
      style={offset === undefined ? style : { ...style, top: offset }}
      {...rest}
    >
      <div className="tenon-filter-bar__left">{left}</div>
      {has(center) && <div className="tenon-filter-bar__center">{center}</div>}
      {(clear || has(search) || has(right)) && (
        <div className="tenon-filter-bar__right">
          {clear}
          {has(search) && <div className="tenon-filter-bar__search">{search}</div>}
          {right}
        </div>
      )}
      {has(narrowStart) && <div className="tenon-filter-bar__narrow-start">{narrowStart}</div>}
      {has(sheet) && (
        <FilterSheet label={sheetLabel} done={doneLabel} count={activeCount} onClearAll={onClearAll} clearLabel={clearLabel}>
          {sheet}
        </FilterSheet>
      )}
      {has(narrowEnd) && <div className="tenon-filter-bar__narrow-end">{narrowEnd}</div>}
    </div>
  );
}

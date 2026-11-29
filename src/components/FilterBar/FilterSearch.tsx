import type { InputHTMLAttributes, KeyboardEvent, MouseEvent } from 'react';
import { cx } from '../../utils';
import { Button } from '../Button/Button';
import { Input } from '../Input/Input';
import './FilterSearch.css';

export interface FilterSearchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'value' | 'onChange'> {
  value: string;
  onChange: (value: string) => void;
  /** Names the field and, on a phone, the button that opens it: Search tasks. */
  'aria-label': string;
  /** The word on the phone's button that empties the field and folds it away. */
  cancelLabel?: string;
}

const ROOT = '.tenon-filter-search';

function SearchIcon({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M10.5 4a6.5 6.5 0 1 0 4 11.6l4.4 4.4 1.4-1.4-4.4-4.4A6.5 6.5 0 0 0 10.5 4zm0 2a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z" />
    </svg>
  );
}

/* Folding and unfolding is an attribute on the root, set by the two buttons,
   rather than state. React does not draw `data-open`, so a render leaves it
   alone, and the part keeps the FilterBar's rule of no hooks. */
const unfold = (e: MouseEvent<HTMLElement>) => {
  const root = e.currentTarget.closest(ROOT);
  root?.setAttribute('data-open', '');
  root?.querySelector<HTMLInputElement>('input')?.focus();
};
const fold = (from: HTMLElement, onChange: (v: string) => void) => {
  const root = from.closest(ROOT);
  onChange('');
  root?.removeAttribute('data-open');
  root?.querySelector<HTMLButtonElement>('.tenon-filter-search__open')?.focus();
};

/* The search box for FilterBar's right end: a small Input with a magnifier
   in it. Below 640px it folds to the magnifier alone, the task board's phone
   pattern, and tapping that opens the field with Cancel beside it, which
   empties it and folds it again, as does Escape. While it holds a search the
   folded button wears the accent edge and says what it is searching for. The
   matching is the app's. */
export function FilterSearch({
  value, onChange, cancelLabel = 'Cancel', 'aria-label': label, className, placeholder, onKeyDown, ...rest
}: FilterSearchProps) {
  const escape = (e: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(e);
    if (e.key === 'Escape' && e.currentTarget.closest(ROOT)?.hasAttribute('data-open')) {
      e.preventDefault();
      fold(e.currentTarget, onChange);
    }
  };
  return (
    <div className={cx('tenon-filter-search', value && 'tenon-filter-search--active', className)}>
      <span className="tenon-filter-search__field">
        <SearchIcon className="tenon-filter-search__icon" />
        <Input
          type="search"
          size="sm"
          className="tenon-filter-search__input"
          aria-label={label}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={escape}
          {...rest}
        />
      </span>
      <Button
        iconOnly
        className="tenon-filter-search__open"
        aria-label={value ? `${label}, searching for ${value}` : label}
        onClick={unfold}
      >
        <SearchIcon className="tenon-filter-search__glyph" />
      </Button>
      <Button variant="ghost" className="tenon-filter-search__cancel" onClick={(e) => fold(e.currentTarget, onChange)}>
        {cancelLabel}
      </Button>
    </div>
  );
}

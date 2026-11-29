import type { ReactNode } from 'react';
import { cx } from '../../utils';
import { Dropdown } from '../Dropdown/Dropdown';
import { SegmentedControl } from '../SegmentedControl/SegmentedControl';
import './OwnerFilter.css';

export interface OwnerFilterOwner {
  /** What `value` holds when this owner is picked: an email, an id. */
  key: string;
  label: string;
  /** A face: an image, or markup the app draws. */
  avatar?: ReactNode;
  /** Drawn in a circle when there is no avatar: TP. */
  initial?: string;
  /** How many things are theirs. */
  count?: number;
}

export interface OwnerFilterProps {
  /** In the order to show them. The app sorts, and leaves out anyone with nothing. */
  owners: OwnerFilterOwner[];
  /** '' is everyone, `unassignedValue` is nobody's, anything else an owner's key. */
  value: string;
  onChange: (value: string) => void;
  /** The signed-in person's key. When they are in `owners`, they come second, as Me. */
  me?: string;
  /** The count on Everyone. */
  total?: number;
  /** Lists a choice for things with no owner. A number is its count. */
  unassigned?: boolean | number;
  unassignedValue?: string;
  everyoneLabel?: string;
  meLabel?: string;
  unassignedLabel?: string;
  /** `auto` is segmented buttons up to `segmentedMax` choices, a dropdown above. */
  form?: 'auto' | 'segmented' | 'dropdown';
  segmentedMax?: number;
  /** Names the control for a screen reader: Owner, Handled by. */
  'aria-label'?: string;
  className?: string;
}

interface Choice { value: string; label: string; face?: ReactNode; count?: number }

function face(o: { avatar?: ReactNode; initial?: string }): ReactNode {
  if (o.avatar) return <span className="tenon-owner-filter__face" aria-hidden="true">{o.avatar}</span>;
  if (o.initial) return <span className="tenon-owner-filter__face tenon-owner-filter__face--initial" aria-hidden="true">{o.initial}</span>;
  return undefined;
}

/* The choices in the order both apps had settled on: everyone, me, the
   others as the app listed them, nobody. A value nobody matches, from an old
   link, is still listed, so the filter that is narrowing the page shows. */
function choices(p: OwnerFilterProps, everyone: string, meWord: string, nobody: string, nobodyValue: string): Choice[] {
  const mine = p.me ? p.owners.find((o) => o.key === p.me) : undefined;
  const list: Choice[] = [{ value: '', label: everyone, count: p.total }];
  if (mine) list.push({ value: mine.key, label: meWord, face: face(mine), count: mine.count });
  for (const o of p.owners) {
    if (o === mine) continue;
    list.push({ value: o.key, label: o.label, face: face(o), count: o.count });
  }
  if (p.unassigned) list.push({ value: nobodyValue, label: nobody, count: typeof p.unassigned === 'number' ? p.unassigned : undefined });
  if (p.value && !list.some((c) => c.value === p.value)) {
    list.push({ value: p.value, label: p.value === nobodyValue ? nobody : p.value === p.me ? meWord : p.value });
  }
  return list;
}

/* Whose things the page shows, the same control in both apps: the task
   board's Mine chip and Binder's Handled by dropdown were the same question
   asked two ways. A few choices are segmented buttons, so the answer is in
   view; past `segmentedMax` it folds into a dropdown, since a row of every
   teammate stops fitting. It draws and reports: which things are whose is
   the app's to work out. */
export function OwnerFilter(props: OwnerFilterProps) {
  const {
    value, onChange, unassignedValue = 'none', everyoneLabel = 'Everyone', meLabel = 'Me',
    unassignedLabel = 'Unassigned', form = 'auto', segmentedMax = 4, 'aria-label': label = 'Owner', className,
  } = props;
  const list = choices(props, everyoneLabel, meLabel, unassignedLabel, unassignedValue);
  const segmented = form === 'segmented' || (form === 'auto' && list.length <= segmentedMax);

  if (segmented) {
    return (
      <SegmentedControl
        aria-label={label}
        className={cx('tenon-owner-filter', className)}
        value={value}
        onChange={onChange}
        options={list.map((c) => ({
          value: c.value,
          label: (
            <span className="tenon-owner-filter__choice">
              {c.face}
              <span>{c.label}</span>
              {c.count !== undefined && <span className="tenon-owner-filter__count">{c.count}</span>}
            </span>
          ),
        }))}
      />
    );
  }
  return (
    <Dropdown
      aria-label={label}
      className={cx('tenon-owner-filter', 'tenon-owner-filter--dropdown', className)}
      value={value}
      onChange={onChange}
      options={list.map((c) => ({
        value: c.value,
        label: c.count !== undefined ? `${c.label} ${c.count}` : c.label,
        icon: c.face,
      }))}
    />
  );
}

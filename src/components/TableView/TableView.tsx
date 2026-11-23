import { useState } from 'react';
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils';
import { ViewStatusPill, plainText } from '../ViewStatus/ViewStatus';
import type { ViewStatus } from '../ViewStatus/ViewStatus';
import './TableView.css';

/* A table of items with sortable columns, for a page whose question is "which
   of these did best". Came from the posts dashboard's Posts tab: a row per
   post, headers that sort, figures right-aligned, a status control in a row,
   a small chart in a cell, and averages per category above it all.

   The app defines the columns: what each is called, the value it sorts on,
   how a cell is drawn, whether it is a figure. Sorting is the table's own
   unless the app wants to hold it. A figure column sorts largest first on
   its first click, a text column A to Z, and a cell with no value always
   goes last, whichever way, because a row with nothing to say is not the
   smallest. Each sortable header is a button, so Tab reaches it and Enter or
   Space sorts, and the header carries aria-sort.

   Summary rows sit in the table's foot, in the same columns as the rows they
   sum, so a figure and its average line up: one over every row, and one per
   group when `summaryGroups` names a way to group them. */

export type TableSortDir = 'ascending' | 'descending';
export interface TableSort { key: string; dir: TableSortDir }

export type TableCellValue = string | number | null | undefined;

/** What a column's summary cell shows: the mean or total of its values
 *  (cells with no value left out), how many rows there are, or the app's own. */
export type TableSummary<T> = 'average' | 'sum' | 'count' | ((items: T[]) => ReactNode);

export interface TableColumn<T> {
  key: string;
  label: ReactNode;
  /** The value sorted on, and drawn when there is no `render` or `status`. */
  value?: (item: T) => TableCellValue;
  /** Draws the cell. Anything goes, a link or a select included. */
  render?: (item: T) => ReactNode;
  /** Draws the cell as a status pill. Sorts by the pill's label when there is no `value`. */
  status?: (item: T) => ViewStatus | null | undefined;
  /** Right-aligned with figures of one width, and sorted largest first. */
  numeric?: boolean;
  /** On when the column has a value to sort on. */
  sortable?: boolean;
  /** How a number is written, in a cell and in a summary. */
  format?: (n: number) => ReactNode;
  summary?: TableSummary<T>;
  /** A cell that keeps to one line, for a date or a short code. */
  nowrap?: boolean;
  /** Set on the column's header and cells. */
  className?: string;
}

export interface TableSummaryGroups<T> {
  by: (item: T) => string;
  /** The groups in the order their rows are drawn. A group not named here
   *  follows, in the order first met. */
  order?: string[];
  label?: (key: string) => ReactNode;
}

export interface TableViewProps<T> extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  items: T[];
  getKey: (item: T) => string;
  columns: TableColumn<T>[];
  /** Says what the table is. Drawn above it; use aria-label instead to keep it unseen. */
  caption?: ReactNode;
  /** The order to start in. Unset keeps the order of `items`. */
  defaultSort?: TableSort;
  /** Holds the sort in the app. Pair it with `onSortChange`. */
  sort?: TableSort | null;
  onSortChange?: (sort: TableSort) => void;
  /** A summary row over every row, in the foot. True labels it "All". */
  summary?: boolean | ReactNode;
  /** A summary row per group, above the overall one. */
  summaryGroups?: TableSummaryGroups<T>;
  /** What the table says when there are no rows. */
  empty?: ReactNode;
  /** In a cell with no value. An en dash unless set. */
  blank?: ReactNode;
  /** Caps the table's height and scrolls it inside, with the header held at the top. */
  maxHeight?: string;
}

const NUMBER = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });
const TEXT = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

const isBlank = (v: TableCellValue) => v === null || v === undefined || v === '' || (typeof v === 'number' && Number.isNaN(v));

/** The value a column sorts on: its `value`, or its status pill's label. */
function sortValue<T>(col: TableColumn<T>, item: T): TableCellValue {
  if (col.value) return col.value(item);
  if (col.status) {
    const s = col.status(item);
    if (s == null) return null;
    return typeof s === 'string' ? s : plainText(s.label, '');
  }
  return null;
}

const canSort = <T,>(col: TableColumn<T>) => col.sortable ?? !!(col.value || col.status);

/** The items in a column's order. Blank values go last either way, and equal
 *  ones keep the order they came in. */
export function sortItems<T>(items: T[], columns: TableColumn<T>[], sort: TableSort | null | undefined): T[] {
  const col = sort && columns.find((c) => c.key === sort.key);
  if (!sort || !col) return items;
  const sign = sort.dir === 'ascending' ? 1 : -1;
  return items
    .map((item, i) => ({ item, i, v: sortValue(col, item) }))
    .sort((a, b) => {
      const ab = isBlank(a.v), bb = isBlank(b.v);
      if (ab || bb) return ab === bb ? a.i - b.i : ab ? 1 : -1;
      const c = typeof a.v === 'number' && typeof b.v === 'number' ? a.v - b.v : TEXT.compare(String(a.v), String(b.v));
      return c * sign || a.i - b.i;
    })
    .map((x) => x.item);
}

/** One column's summary over `items`, as a number or the app's own node. */
export function summarize<T>(col: TableColumn<T>, items: T[]): ReactNode {
  const s = col.summary;
  if (!s) return null;
  if (typeof s === 'function') return s(items);
  if (s === 'count') return items.length;
  const nums = items.map((i) => sortValue(col, i)).filter((v): v is number => typeof v === 'number' && !Number.isNaN(v));
  if (!nums.length) return null;
  const total = nums.reduce((a, b) => a + b, 0);
  return s === 'sum' ? total : total / nums.length;
}

export function TableView<T>({
  items, getKey, columns, caption, defaultSort, sort: held, onSortChange, summary, summaryGroups,
  empty, blank = '–', maxHeight, className, style, ...rest
}: TableViewProps<T>) {
  const [own, setOwn] = useState<TableSort | null>(defaultSort ?? null);
  const sort = held !== undefined ? held : own;
  const rows = sortItems(items, columns, sort);

  const choose = (col: TableColumn<T>) => {
    const dir: TableSortDir = sort?.key === col.key
      ? (sort.dir === 'ascending' ? 'descending' : 'ascending')
      : col.numeric ? 'descending' : 'ascending';
    const next = { key: col.key, dir };
    if (held === undefined) setOwn(next);
    onSortChange?.(next);
  };

  const write = (col: TableColumn<T>, v: ReactNode) => {
    if (v === null || v === undefined || v === '') return blank;
    return typeof v === 'number' ? (col.format ? col.format(v) : NUMBER.format(v)) : v;
  };

  const cell = (col: TableColumn<T>, item: T) => {
    if (col.render) return col.render(item);
    if (col.status) {
      const s = col.status(item);
      return s == null || s === '' ? blank : <ViewStatusPill status={s} />;
    }
    return write(col, col.value?.(item));
  };

  const cellClass = (col: TableColumn<T>, base: string) => cx(
    base,
    col.numeric && 'tenon-table-view__cell--numeric',
    col.nowrap && 'tenon-table-view__cell--nowrap',
    col.className,
  );

  /* The foot: a row per group, then the overall one. The first column holds
     the row's label, so its own summary is not drawn. */
  const footRows: { key: string; label: ReactNode; items: T[]; overall: boolean }[] = [];
  if (summaryGroups) {
    const byGroup = new Map<string, T[]>((summaryGroups.order ?? []).map((k) => [k, []]));
    for (const item of items) {
      const k = summaryGroups.by(item);
      if (!byGroup.has(k)) byGroup.set(k, []);
      byGroup.get(k)!.push(item);
    }
    byGroup.forEach((list, k) => {
      if (list.length) footRows.push({ key: `g:${k}`, label: summaryGroups.label ? summaryGroups.label(k) : k, items: list, overall: false });
    });
  }
  if (summary) footRows.push({ key: 'all', label: summary === true ? 'All' : summary, items, overall: true });

  const boxStyle: CSSProperties | undefined = maxHeight ? { maxHeight, ...style } : style;

  return (
    <div
      className={cx('tenon-table-view', maxHeight && 'tenon-table-view--capped', className)}
      style={boxStyle}
      {...rest}
    >
      <table className="tenon-table-view__table">
        {caption && <caption className="tenon-table-view__caption">{caption}</caption>}
        <thead>
          <tr>
            {columns.map((col) => {
              const on = sort?.key === col.key ? sort.dir : undefined;
              return (
                <th key={col.key} scope="col" aria-sort={on} className={cellClass(col, 'tenon-table-view__head')}>
                  {canSort(col) ? (
                    <button
                      type="button"
                      className={cx('tenon-table-view__sort', on && 'tenon-table-view__sort--on')}
                      onClick={() => choose(col)}
                    >
                      {col.label}
                      <span className="tenon-table-view__arrow" aria-hidden="true">
                        {on === 'ascending' ? '▲' : on === 'descending' ? '▼' : ''}
                      </span>
                    </button>
                  ) : col.label}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.length ? rows.map((item) => (
            <tr key={getKey(item)} data-key={getKey(item)}>
              {columns.map((col) => <td key={col.key} className={cellClass(col, 'tenon-table-view__cell')}>{cell(col, item)}</td>)}
            </tr>
          )) : (
            <tr>
              <td colSpan={columns.length} className="tenon-table-view__empty">{empty ?? 'Nothing here'}</td>
            </tr>
          )}
        </tbody>
        {footRows.length > 0 && rows.length > 0 && (
          <tfoot>
            {footRows.map((r) => (
              <tr key={r.key} className={cx('tenon-table-view__summary', r.overall && 'tenon-table-view__summary--all')}>
                {columns.map((col, i) => i === 0
                  ? <th key={col.key} scope="row" className={cellClass(col, 'tenon-table-view__cell')}>{r.label}</th>
                  : <td key={col.key} className={cellClass(col, 'tenon-table-view__cell')}>{col.summary === 'count' ? NUMBER.format(r.items.length) : col.summary ? write(col, summarize(col, r.items)) : null}</td>)}
              </tr>
            ))}
          </tfoot>
        )}
      </table>
    </div>
  );
}

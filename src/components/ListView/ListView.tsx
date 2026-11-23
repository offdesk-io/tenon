import { useId } from 'react';
import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils';
import { ViewStatusPill } from '../ViewStatus/ViewStatus';
import type { ViewStatus } from '../ViewStatus/ViewStatus';
import './ListView.css';

/* A divided list for an app screen: rows with a rule between them, gathered
   under headings with a count. Binder drew it three times by hand (activity,
   search hits, the timeline) and noted that Tenon had no list for app
   screens; the posts dashboard drew its list as a table, and Binder's pipeline
   as table row groups under stage headings. All of them are this: items, a
   key to group them by, an order, and a row.

   It draws no panel. A list inside a Column, a Drawer or straight on the page
   is the same list, and the frame is whatever it sits in. */

export interface ListGroupConfig {
  key: string;
  label: ReactNode;
  /** A quieter line under the heading. */
  description?: ReactNode;
}

export interface ListRowContext {
  /** The group the row is in, or '' for an ungrouped list. */
  group: string;
  /** Its position in the group, counting from 0. */
  index: number;
}

export interface ListViewProps<T> extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  items: T[];
  getKey: (item: T) => string;
  /** The group an item belongs to. Unset draws one list with no headings. */
  groupBy?: (item: T) => string;
  /** The groups in the order they are drawn, with their labels. A group the
   *  items name and this does not is drawn after them, labelled by its key. */
  groups?: ListGroupConfig[];
  /** Orders the groups `groups` does not name, by key. Unset keeps the order
   *  they are first met in. */
  sortGroups?: (a: string, b: string) => number;
  /** Orders the rows inside each group. Unset keeps the order of `items`. */
  sort?: (a: T, b: T) => number;
  /** Draws a row's content. Without it: title, meta under it, status at the end. */
  renderRow?: (item: T, ctx: ListRowContext) => ReactNode;
  getTitle?: (item: T) => ReactNode;
  getMeta?: (item: T) => ReactNode;
  getStatus?: (item: T) => ViewStatus | null | undefined;
  /** Makes the default row's title a button. */
  onOpen?: (item: T) => void;
  /** Draws the groups named in `groups` that have nothing in them, with a 0. */
  showEmptyGroups?: boolean;
  /** Under a group with nothing in it, when `showEmptyGroups` draws one. */
  emptyGroup?: ReactNode;
  /** What the list says when there is nothing in it at all. */
  empty?: ReactNode;
  /** The group headings' element. */
  groupTitleAs?: ElementType;
}

type Group<T> = { key: string; label: ReactNode; description?: ReactNode; rows: T[] };

/** The items gathered into groups, in drawing order. */
export function groupItems<T>(
  items: T[], groupBy: ((item: T) => string) | undefined, groups: ListGroupConfig[] = [],
  { sort, sortGroups, showEmpty = false }: { sort?: (a: T, b: T) => number; sortGroups?: (a: string, b: string) => number; showEmpty?: boolean } = {},
): Group<T>[] {
  if (!groupBy) return [{ key: '', label: null, rows: sort ? [...items].sort(sort) : items }];
  const named = new Map(groups.map((g) => [g.key, g]));
  const rows = new Map<string, T[]>(groups.map((g) => [g.key, []]));
  for (const item of items) {
    const k = groupBy(item);
    if (!rows.has(k)) rows.set(k, []);
    rows.get(k)!.push(item);
  }
  const extra = [...rows.keys()].filter((k) => !named.has(k));
  if (sortGroups) extra.sort(sortGroups);
  return [...groups.map((g) => g.key), ...extra]
    .map((k) => {
      const list = rows.get(k)!;
      const g = named.get(k);
      return { key: k, label: g ? g.label : k, description: g?.description, rows: sort ? [...list].sort(sort) : list };
    })
    .filter((g) => g.rows.length > 0 || (showEmpty && named.has(g.key)));
}

export function ListView<T>({
  items, getKey, groupBy, groups, sortGroups, sort, renderRow, getTitle, getMeta, getStatus, onOpen,
  showEmptyGroups = false, emptyGroup, empty, groupTitleAs: Title = 'h2', className, ...rest
}: ListViewProps<T>) {
  const base = useId();
  const drawn = groupItems(items, groupBy, groups, { sort, sortGroups, showEmpty: showEmptyGroups });

  const row = (item: T, ctx: ListRowContext) => {
    if (renderRow) return renderRow(item, ctx);
    const title = getTitle ? getTitle(item) : getKey(item);
    const meta = getMeta?.(item);
    return (
      <div className="tenon-list-view__line">
        <div className="tenon-list-view__main">
          {onOpen
            ? <button type="button" className="tenon-list-view__title tenon-list-view__title--button" onClick={() => onOpen(item)}>{title}</button>
            : <span className="tenon-list-view__title">{title}</span>}
          {meta != null && meta !== '' && <span className="tenon-list-view__meta">{meta}</span>}
        </div>
        {getStatus && <span className="tenon-list-view__end"><ViewStatusPill status={getStatus(item)} /></span>}
      </div>
    );
  };

  const rows = (g: Group<T>) => (
    <ul className="tenon-list-view__rows">
      {g.rows.map((item, index) => (
        <li key={getKey(item)} className="tenon-list-view__row">{row(item, { group: g.key, index })}</li>
      ))}
    </ul>
  );

  const total = drawn.reduce((n, g) => n + g.rows.length, 0);
  if (total === 0 && !(groupBy && showEmptyGroups && drawn.length)) {
    return (
      <div className={cx('tenon-list-view', className)} {...rest}>
        <p className="tenon-list-view__empty">{empty ?? 'Nothing here'}</p>
      </div>
    );
  }

  return (
    <div className={cx('tenon-list-view', className)} {...rest}>
      {!groupBy ? rows(drawn[0]) : drawn.map((g, i) => {
        const id = `${base}-${i}`;
        return (
          <section key={g.key} className="tenon-list-view__group" aria-labelledby={id} data-group={g.key}>
            <div className="tenon-list-view__head">
              <Title id={id} className="tenon-list-view__heading">
                {g.label}
                <span className="tenon-list-view__count">{g.rows.length}</span>
              </Title>
              {g.description && <p className="tenon-list-view__desc">{g.description}</p>}
            </div>
            {g.rows.length ? rows(g) : <p className="tenon-list-view__empty">{emptyGroup ?? 'Nothing here'}</p>}
          </section>
        );
      })}
    </div>
  );
}

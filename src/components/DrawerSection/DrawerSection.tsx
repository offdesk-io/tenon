import { Children } from 'react';
import type { ElementType, HTMLAttributes, MouseEvent, ReactNode, SyntheticEvent } from 'react';
import { cx } from '../../utils';
import './DrawerSection.css';

export type DrawerSectionLayout = 'list' | 'form';

export interface DrawerSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'onToggle'> {
  title: ReactNode;
  /** The title's element. Default h3, under the drawer's h2. */
  titleAs?: ElementType;
  /** Beside the title, quieter. Drawn whenever given; the task board passes
   *  one only when there is more than one thing in the section. */
  count?: ReactNode;
  /** Buttons at the right of the title row. A click on them does not fold
   *  the section. */
  action?: ReactNode;
  /** Folds as a <details>. Default true; false is a heading that does not
   *  fold, with its title still lined up with the ones that do. */
  collapsible?: boolean;
  /** Read on each render. Open unless explicitly false; between renders the
   *  browser keeps whatever the reader opened or shut. */
  open?: boolean;
  /** Written to data-drawer-collapse, for whatever remembers the state. */
  collapseKey?: string;
  /** Told when the reader opens or shuts it, and not when it is first drawn. */
  onToggle?: (open: boolean) => void;
  /** Inside another section: no rule above it, and a fainter title. */
  sub?: boolean;
  /** 'list' spaces what is inside 8px apart, for rows and cards. 'form'
   *  spaces it 12px, for whole fields. */
  layout?: DrawerSectionLayout;
  /** Drawn in place of the body when there are no children. A subsection
   *  holding only this has nothing to fold, so it is drawn as a heading. */
  empty?: ReactNode;
  children?: ReactNode;
}

/* toArray already drops null, undefined and booleans; an empty string is
   nothing to show either. */
const hasContent = (children: ReactNode) => Children.toArray(children).some((c) => c !== '');

/* The state each section was last seen in, by element, so a toggle event
   that changes nothing is not passed on. Some browsers fire one when a
   <details> is first drawn open; that is the section being drawn, not the
   reader opening it. A WeakMap rather than a ref keeps this free of hooks. */
const seen = new WeakMap<Element, boolean>();

function toggled(drawnOpen: boolean, onToggle: (open: boolean) => void) {
  return (e: SyntheticEvent<HTMLElement>) => {
    const el = e.currentTarget as HTMLDetailsElement;
    const was = seen.has(el) ? seen.get(el) : drawnOpen;
    seen.set(el, el.open);
    if (el.open !== was) onToggle(el.open);
  };
}

/* A click in the title row's action must not also fold the section. A link
   or a form control there keeps its own click, since cancelling it would
   cancel what it does. */
function keepFold(e: MouseEvent<HTMLElement>) {
  const at = e.target as Element | null;
  if (at?.closest?.('.tenon-drawer-section__action') && !at.closest('a[href], input, select, textarea, label')) {
    e.preventDefault();
  }
}

/* One section of a drawer, the task board's: a rule above it, a title that
   folds the section away and a count and buttons beside the title. Title,
   Details, Subtasks, Outputs and History are each one of these there.
   What differs between them is what goes inside.

   It uses no hooks. The fold is a native <details>, so the browser holds it
   open or shut and nothing here keeps state, which keeps it renderable in an
   app that links Tenon by path with its own copy of React. */
export function DrawerSection({
  title, titleAs: Title = 'h3', count, action, collapsible = true, open, collapseKey, onToggle,
  sub, layout = 'list', empty, className, children, ...rest
}: DrawerSectionProps) {
  const filled = hasContent(children);
  const body = filled ? children : empty != null ? <p className="tenon-drawer-section__empty">{empty}</p> : null;
  const folds = collapsible && !(sub && !filled && empty != null);
  const classes = cx(
    'tenon-drawer-section',
    sub && 'tenon-drawer-section--sub',
    layout === 'form' && 'tenon-drawer-section--form',
    !folds && 'tenon-drawer-section--static',
    className,
  );
  const head = (
    <>
      <span className="tenon-drawer-section__caret" aria-hidden="true" />
      <Title className="tenon-drawer-section__title">{title}</Title>
      {count != null && count !== false ? <span className="tenon-drawer-section__count">{count}</span> : null}
      {action ? <span className="tenon-drawer-section__action">{action}</span> : null}
    </>
  );
  const inner = body != null ? <div className="tenon-drawer-section__body">{body}</div> : null;

  if (!folds) {
    return (
      <section className={classes} data-drawer-collapse={collapseKey} {...rest}>
        <div className="tenon-drawer-section__head">{head}</div>
        {inner}
      </section>
    );
  }
  return (
    <details
      className={classes}
      data-drawer-collapse={collapseKey}
      open={open !== false}
      onToggle={onToggle ? toggled(open !== false, onToggle) : undefined}
      {...rest}
    >
      <summary className="tenon-drawer-section__head" onClick={action ? keepFold : undefined}>{head}</summary>
      {inner}
    </details>
  );
}

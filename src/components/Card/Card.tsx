import { useId } from 'react';
import type { CSSProperties, ReactNode, HTMLAttributes, ElementType } from 'react';
import { cx } from '../../utils';
import './Card.css';

/* A row given either as nodes or as markup something else already built.
   The second form is not decoration: a task board runs a card summary
   through its own Markdown and builds its score chips as a string, and
   wrapping either in a span to carry it would put an element in the
   markup that a task board's own string builder does not emit. It goes on
   the row's own div, which is the element both spellings agree on. */
export type CardSlot = ReactNode | { __html: string };

export type CardElevation = 'flat' | 'raised';

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'children'> {
  title?: ReactNode;
  /** Above the title, in the accent colour, so a card's mark and its label agree. */
  eyebrow?: CardSlot;
  /** Pushed to the right-hand end of the eyebrow row. A task board's plan card
   *  puts how far the agent got, and whether it stopped to ask, up here. */
  eyebrowEnd?: ReactNode;
  /** Before the title. A position, an index, a key. */
  lead?: ReactNode;
  /** After the title, pushed right. */
  action?: ReactNode;
  tags?: CardSlot;
  meta?: CardSlot;
  summary?: CardSlot;
  /** Unwrapped, between summary and footer. A progress bar, a chart, a preview. */
  body?: ReactNode;
  footer?: CardSlot;
  /** The 4px stripe on the left edge, and the eyebrow's colour. Undefined
   *  draws no mark at all, which is not the same as drawing a grey one. */
  accent?: string;
  elevation?: CardElevation;
  draggable?: boolean;
  dragging?: boolean;
  /** Adds the hover and pointer. Give it an onClick and a role too. */
  interactive?: boolean;
  /** Outlined in the accent, for a card picked out for an action that is
   *  about to happen to it, such as a bulk move. */
  selected?: boolean;
  /** Dims the card and strikes the title through, for a thing that is done.
   *  The card stays full strength while hovered or focused, so it can still be
   *  read and undone. */
  done?: boolean;
  /** Draws a tick box before the title that shows `done` and calls this when
   *  ticked or unticked. */
  onDoneChange?: (done: boolean) => void;
  /** The tick box's name, read with the card's title. 'Done' unless set. */
  doneLabel?: string;
  /** Draws a quiet button at the end of the head, shown on hover or focus,
   *  that takes the card off the list. What that means is the app's. */
  onDismiss?: () => void;
  /** The dismiss button's words: 'Dismiss' unless set, 'Not this week' say. */
  dismissLabel?: ReactNode;
  /** Draws the card as its title alone, faint and with no tick box, for one
   *  dismissed and left in place. With `onRestore` its button reads Restore
   *  rather than Dismiss. */
  dismissed?: boolean;
  onRestore?: () => void;
  /** The restore button's words: 'Restore' unless set. */
  restoreLabel?: ReactNode;
  /** 'article' unless a caller needs the card to be something else. */
  as?: ElementType;
  /** The title's element. A div by default, because a card in a list of cards
   *  is usually not a section of the document. Pass a heading where it is —
   *  nothing is styled off this, the page outline is what cares. */
  titleAs?: ElementType;
  children?: ReactNode;
}

/* One spelling of "wrap this row in its div", whichever currency it arrived
   in. An empty row draws nothing at all. */
function row(className: string, value: CardSlot) {
  if (!value) return null;
  if (typeof value === 'object' && value !== null && '__html' in value) {
    return <div className={className} dangerouslySetInnerHTML={value as { __html: string }} />;
  }
  return <div className={className}>{value as ReactNode}</div>;
}

export function Card({
  title, eyebrow, eyebrowEnd, lead, action, tags, meta, summary, body, footer,
  accent, elevation = 'flat', draggable, dragging, interactive, selected,
  done, onDoneChange, doneLabel = 'Done', onDismiss, dismissLabel = 'Dismiss',
  dismissed, onRestore, restoreLabel = 'Restore',
  as: Tag = 'article', titleAs: Title = 'div', className, style, children, ...rest
}: CardProps) {
  /* React types `style` as CSSProperties and a custom property is not one,
     hence the cast. The component sets it rather than exposing the variable,
     so a caller never has to know the name. */
  const withAccent = accent
    ? ({ ['--tenon-card-accent' as string]: accent, ...style } as CSSProperties)
    : style;

  /* The two buttons sit inside a card that may be clickable or draggable as a
     whole, so a click on one stops there rather than also opening the card. */
  const quiet = dismissed && onRestore ? (
    <button
      type="button"
      className="tenon-card__restore"
      onClick={(ev) => { ev.stopPropagation(); onRestore(); }}
    >
      {restoreLabel}
    </button>
  ) : !dismissed && onDismiss ? (
    <button
      type="button"
      className="tenon-card__dismiss"
      onClick={(ev) => { ev.stopPropagation(); onDismiss(); }}
    >
      {dismissLabel}
    </button>
  ) : null;

  const head = (titleId?: string) => (
    <>
      {lead ? <span className="tenon-card__lead">{lead}</span> : null}
      {title ? <Title className="tenon-card__title" id={titleId}>{title}</Title> : null}
      {action ? <span className="tenon-card__action">{action}</span> : null}
      {quiet}
    </>
  );

  return (
    <Tag
      className={cx(
        'tenon-card',
        `tenon-card--${elevation}`,
        accent && 'tenon-card--accent',
        draggable && 'tenon-card--draggable',
        dragging && 'tenon-card--dragging',
        interactive && 'tenon-card--interactive',
        selected && 'tenon-card--selected',
        done && 'tenon-card--done',
        dismissed && 'tenon-card--dismissed',
        className,
      )}
      style={withAccent}
      draggable={draggable}
      {...rest}
    >
      {!dismissed && (eyebrow || eyebrowEnd) && (
        <div className="tenon-card__eyebrow">
          {eyebrow && typeof eyebrow === 'object' && '__html' in eyebrow
            ? <span dangerouslySetInnerHTML={eyebrow as { __html: string }} />
            : (eyebrow as ReactNode)}
          {eyebrowEnd ? <span className="tenon-card__eyebrow-end">{eyebrowEnd}</span> : null}
        </div>
      )}
      {onDoneChange && !dismissed ? (
        <TickedHead done={!!done} onDoneChange={onDoneChange} label={doneLabel} hasTitle={!!title}>
          {(titleId) => head(titleId)}
        </TickedHead>
      ) : (lead || title || action || quiet) && (
        <div className="tenon-card__head">{head()}</div>
      )}
      {!dismissed && (
        <>
          {row('tenon-card__summary', summary)}
          {row('tenon-card__tags', tags)}
          {row('tenon-card__meta', meta)}
          {body ? <div className="tenon-card__body">{body}</div> : null}
          {row('tenon-card__footer', footer)}
          {children}
        </>
      )}
    </Tag>
  );
}

/* The head with a tick box at its start. Its own component so the id that
   ties the box to the title is only made for a card that has one: Card itself
   calls no hook, as it did not before, which keeps it renderable by a server
   or a test that has a second copy of React in reach. */
function TickedHead({ done, onDoneChange, label, hasTitle, children }: {
  done: boolean;
  onDoneChange: (done: boolean) => void;
  label: string;
  hasTitle: boolean;
  children: (titleId: string) => ReactNode;
}) {
  const titleId = useId();
  return (
    <div className="tenon-card__head">
      <input
        type="checkbox"
        className="tenon-card__tick"
        checked={done}
        aria-label={label}
        aria-describedby={hasTitle ? titleId : undefined}
        onClick={(ev) => ev.stopPropagation()}
        onChange={(ev) => onDoneChange(ev.target.checked)}
      />
      {children(titleId)}
    </div>
  );
}

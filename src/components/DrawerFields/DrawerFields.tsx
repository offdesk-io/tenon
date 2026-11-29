import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils';
import '../Field/Field.css';
import './DrawerFields.css';

export interface DrawerFieldsProps extends HTMLAttributes<HTMLDivElement> {
  /** The first column: the thing's own fields. */
  children?: ReactNode;
  /** The second column, beside the first when there is room and under it
   *  when there is not. Unset: one column at every width. */
  side?: ReactNode;
}

/* A drawer's body in two columns, the task board's: its own fields on the
   left, and everything that hangs off it (outputs, history) on the right.
   Side by side once the box is 700px wide, stacked under that, in the same
   order either way.

   The box is its own container, so it answers to its own width rather than
   the window's: a drawer dragged wider gets its second column without the
   window changing. It uses no hooks. */
export function DrawerFields({ side, className, children, ...rest }: DrawerFieldsProps) {
  return (
    <div className={cx('tenon-drawer-fields', className)} {...rest}>
      <div className="tenon-drawer-fields__cols">
        <div className="tenon-drawer-fields__col tenon-drawer-fields__col--main">{children}</div>
        {side != null && side !== false ? (
          <div className="tenon-drawer-fields__col tenon-drawer-fields__col--side">{side}</div>
        ) : null}
      </div>
    </div>
  );
}

export interface DrawerFieldProps extends HTMLAttributes<HTMLDivElement> {
  label: ReactNode;
  /** The id of the control inside, which makes the label a <label for>.
   *  Without it the label is plain text over the control. */
  htmlFor?: string;
  /** Sits under the control. With `htmlFor` its id is `${htmlFor}-note`,
   *  for the control's aria-describedby. */
  hint?: ReactNode;
  /** At the right of the label row: an add button. */
  action?: ReactNode;
  children?: ReactNode;
}

/* A label over any control: a Dropdown, a StepSlider, a row of TagChips,
   which Field cannot hold since it draws its own input. It wears Field's
   label and note, so the two read as one family in the same panel. It
   makes no id, which is what keeps it free of hooks; the app passes the
   control's own id as `htmlFor`. */
export function DrawerField({ label, htmlFor, hint, action, className, children, ...rest }: DrawerFieldProps) {
  const name = htmlFor
    ? <label className="tenon-field__label" htmlFor={htmlFor}>{label}</label>
    : <span className="tenon-field__label">{label}</span>;
  return (
    <div className={cx('tenon-field', 'tenon-drawer-field', className)} {...rest}>
      {action ? (
        <div className="tenon-drawer-field__head">
          {name}
          <span className="tenon-drawer-field__action">{action}</span>
        </div>
      ) : name}
      {children}
      {hint ? <span className="tenon-field__note" id={htmlFor ? `${htmlFor}-note` : undefined}>{hint}</span> : null}
    </div>
  );
}

export interface DrawerFieldRowProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

/** Two fields side by side, half each, at every width: Impact and Effort,
 *  Can start and Due. A third wraps to a second row. */
export function DrawerFieldRow({ className, children, ...rest }: DrawerFieldRowProps) {
  return <div className={cx('tenon-drawer-field-row', className)} {...rest}>{children}</div>;
}

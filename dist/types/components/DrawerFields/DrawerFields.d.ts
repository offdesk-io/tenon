import { HTMLAttributes, ReactNode } from 'react';
export interface DrawerFieldsProps extends HTMLAttributes<HTMLDivElement> {
    /** The first column: the thing's own fields. */
    children?: ReactNode;
    /** The second column, beside the first when there is room and under it
     *  when there is not. Unset: one column at every width. */
    side?: ReactNode;
}
export declare function DrawerFields({ side, className, children, ...rest }: DrawerFieldsProps): import("react").JSX.Element;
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
export declare function DrawerField({ label, htmlFor, hint, action, className, children, ...rest }: DrawerFieldProps): import("react").JSX.Element;
export interface DrawerFieldRowProps extends HTMLAttributes<HTMLDivElement> {
    children?: ReactNode;
}
/** Two fields side by side, half each, at every width: Impact and Effort,
 *  Can start and Due. A third wraps to a second row. */
export declare function DrawerFieldRow({ className, children, ...rest }: DrawerFieldRowProps): import("react").JSX.Element;

import * as React from 'react';
declare function FormFieldGroup({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
declare function FormFieldLabel({ as: Tag, className, ...props }: React.HTMLAttributes<HTMLElement> & {
    as?: React.ElementType;
    htmlFor?: string;
}): React.JSX.Element;
/** The line under a control: a hint, or what is wrong with it. */
declare function FormFieldNote({ error, className, ...props }: React.ComponentPropsWithoutRef<'span'> & {
    error?: boolean;
}): React.JSX.Element;
interface Shared {
    label: React.ReactNode;
    /** Sits under the control. Replaced by `error` when there is one. */
    hint?: React.ReactNode;
    /** Present means invalid. The text is announced, not just coloured. */
    error?: React.ReactNode;
    required?: boolean;
    className?: string;
}
type FormFieldProps = Shared & (({
    multiline?: false;
    select?: false;
} & Omit<React.ComponentPropsWithoutRef<'input'>, 'required' | 'className'>) | ({
    multiline: true;
    select?: false;
} & Omit<React.ComponentPropsWithoutRef<'textarea'>, 'required' | 'className'>) | ({
    select: true;
    multiline?: false;
} & Omit<React.ComponentPropsWithoutRef<'select'>, 'required' | 'className' | 'multiple' | 'size'>));
/** The ref, and every prop not named above, go on the control. */
declare const FormField: React.ForwardRefExoticComponent<FormFieldProps & React.RefAttributes<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>>;
export { FormField, FormFieldGroup, FormFieldLabel, FormFieldNote };
export type { FormFieldProps };

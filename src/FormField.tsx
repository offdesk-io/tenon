import * as React from 'react'
import { RiArrowDownSLine } from '@remixicon/react'
import { cn } from './cn.js'
import { Input } from './Input.js'
import { Textarea } from './Textarea.js'

/* A labelled control in the theme's Field look: a label, the control, and a
 * note under it that is the hint, or the error when there is one. Give it
 * `multiline` for a textarea or `select` for a native select.
 * FormFieldGroup, FormFieldLabel and FormFieldNote are the same wrapper,
 * label and note for a control that is not an input, such as a segmented
 * control. */

function FormFieldGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="form-field" className={cn('flex flex-col gap-2 [&[hidden]]:hidden', className)} {...props} />
}

function FormFieldLabel({ as: Tag = 'span', className, ...props }: React.HTMLAttributes<HTMLElement> & { as?: React.ElementType; htmlFor?: string }) {
  return <Tag data-slot="form-field-label" className={cn('flex w-fit items-center gap-1 text-sm leading-snug font-medium select-none', className)} {...props} />
}

/** The line under a control: a hint, or what is wrong with it. */
function FormFieldNote({ error, className, ...props }: React.ComponentPropsWithoutRef<'span'> & { error?: boolean }) {
  return (
    <span
      data-slot="form-field-note"
      className={cn('text-sm leading-normal text-muted-foreground', error && 'text-destructive', className)}
      {...props}
    />
  )
}

interface Shared {
  label: React.ReactNode
  /** Sits under the control. Replaced by `error` when there is one. */
  hint?: React.ReactNode
  /** Present means invalid. The text is announced, not just coloured. */
  error?: React.ReactNode
  required?: boolean
  className?: string
}

type FormFieldProps = Shared &
  (
    | ({ multiline?: false; select?: false } & Omit<React.ComponentPropsWithoutRef<'input'>, 'required' | 'className'>)
    | ({ multiline: true; select?: false } & Omit<React.ComponentPropsWithoutRef<'textarea'>, 'required' | 'className'>)
    | ({ select: true; multiline?: false } & Omit<React.ComponentPropsWithoutRef<'select'>, 'required' | 'className' | 'multiple' | 'size'>)
  )

/** A native select drawn as the theme's Input. */
const selectControl =
  'peer h-8 w-full min-w-0 cursor-pointer appearance-none truncate rounded-2xl border border-transparent bg-input/50 py-1 pr-8 pl-2.5 text-base transition-[color,box-shadow] duration-200 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm'

/** The ref, and every prop not named above, go on the control. */
const FormField = React.forwardRef<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement, FormFieldProps>(function FormField(
  { label, hint, error, required, className, ...rest },
  ref,
) {
  const ownId = React.useId()
  const id = rest.id ?? ownId
  const noteId = `${id}-note`
  const { multiline, select, ...control } = rest as { multiline?: boolean; select?: boolean } & Record<string, unknown>
  const note = error ?? hint
  const shared = {
    ref,
    'data-slot': 'form-field-control',
    'aria-invalid': error ? true : undefined,
    'aria-describedby': note ? noteId : undefined,
    required,
    ...control,
    id,
  }
  return (
    <FormFieldGroup className={className} data-invalid={error ? true : undefined}>
      <FormFieldLabel as="label" htmlFor={id}>
        {label}
        {required && <span aria-hidden="true" className="text-destructive">*</span>}
      </FormFieldLabel>
      {select ? (
        <span className="relative block">
          <select {...(shared as React.ComponentProps<'select'>)} className={selectControl} />
          <RiArrowDownSLine
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground peer-disabled:opacity-50"
          />
        </span>
      ) : multiline ? (
        <Textarea {...(shared as React.ComponentProps<'textarea'>)} className="resize-y" />
      ) : (
        <Input {...(shared as React.ComponentProps<'input'>)} />
      )}
      {note && (
        <FormFieldNote id={noteId} error={!!error}>{note}</FormFieldNote>
      )}
    </FormFieldGroup>
  )
})

export { FormField, FormFieldGroup, FormFieldLabel, FormFieldNote }
export type { FormFieldProps }

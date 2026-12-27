import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { RiArrowDownSLine } from '@remixicon/react';
import { cn } from './cn.js';
import { Input } from './Input.js';
import { Textarea } from './Textarea.js';
/* A labelled control in the theme's Field look: a label, the control, and a
 * note under it that is the hint, or the error when there is one. Give it
 * `multiline` for a textarea or `select` for a native select.
 * FormFieldGroup, FormFieldLabel and FormFieldNote are the same wrapper,
 * label and note for a control that is not an input, such as a segmented
 * control. */
function FormFieldGroup({ className, ...props }) {
    return _jsx("div", { "data-slot": "form-field", className: cn('flex flex-col gap-2 [&[hidden]]:hidden', className), ...props });
}
function FormFieldLabel({ as: Tag = 'span', className, ...props }) {
    return _jsx(Tag, { "data-slot": "form-field-label", className: cn('flex w-fit items-center gap-1 text-sm leading-snug font-medium select-none', className), ...props });
}
/** The line under a control: a hint, or what is wrong with it. */
function FormFieldNote({ error, className, ...props }) {
    return (_jsx("span", { "data-slot": "form-field-note", className: cn('text-sm leading-normal text-muted-foreground', error && 'text-destructive', className), ...props }));
}
/** A native select drawn as the theme's Input. */
const selectControl = 'peer h-8 w-full min-w-0 cursor-pointer appearance-none truncate rounded-2xl border border-transparent bg-input/50 py-1 pr-8 pl-2.5 text-base transition-[color,box-shadow] duration-200 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm';
/** The ref, and every prop not named above, go on the control. */
const FormField = React.forwardRef(function FormField({ label, hint, error, required, className, ...rest }, ref) {
    const ownId = React.useId();
    const id = rest.id ?? ownId;
    const noteId = `${id}-note`;
    const { multiline, select, ...control } = rest;
    const note = error ?? hint;
    const shared = {
        ref,
        'data-slot': 'form-field-control',
        'aria-invalid': error ? true : undefined,
        'aria-describedby': note ? noteId : undefined,
        required,
        ...control,
        id,
    };
    return (_jsxs(FormFieldGroup, { className: className, "data-invalid": error ? true : undefined, children: [_jsxs(FormFieldLabel, { as: "label", htmlFor: id, children: [label, required && _jsx("span", { "aria-hidden": "true", className: "text-destructive", children: "*" })] }), select ? (_jsxs("span", { className: "relative block", children: [_jsx("select", { ...shared, className: selectControl }), _jsx(RiArrowDownSLine, { "aria-hidden": "true", className: "pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground peer-disabled:opacity-50" })] })) : multiline ? (_jsx(Textarea, { ...shared, className: "resize-y" })) : (_jsx(Input, { ...shared })), note && (_jsx(FormFieldNote, { id: noteId, error: !!error, children: note }))] }));
});
export { FormField, FormFieldGroup, FormFieldLabel, FormFieldNote };

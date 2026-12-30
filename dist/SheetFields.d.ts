import * as React from 'react';
declare function SheetFields({ side, className, children, ...props }: React.ComponentProps<'div'> & {
    side?: React.ReactNode;
}): React.JSX.Element;
/** A small muted label over any control or value: a slider, a link, a row of badges. */
declare function SheetField({ label, className, children, ...props }: Omit<React.ComponentProps<'div'>, 'title'> & {
    label: React.ReactNode;
}): React.JSX.Element;
/** Fields two to a row, half each, at every width; a third wraps to the next row. */
declare function SheetFieldRow({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
export { SheetFields, SheetField, SheetFieldRow };

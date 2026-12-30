import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from './cn.js';
/* A sheet's body in two columns: the
 * record's own sections on the left and what hangs off it on the right, side
 * by side once the box is 700px wide and stacked under that, in the same
 * order either way. The box is its own container, so a sheet dragged wider
 * gets its second column without the window changing. */
function SheetFields({ side, className, children, ...props }) {
    return (_jsx("div", { "data-slot": "sheet-fields", className: cn('@container/sheet-fields min-w-0', className), ...props, children: _jsxs("div", { className: "flex flex-col gap-6 @min-[700px]/sheet-fields:flex-row @min-[700px]/sheet-fields:items-start", children: [_jsx("div", { "data-slot": "sheet-fields-main", className: "flex min-w-0 flex-col gap-6 @min-[700px]/sheet-fields:flex-[1.15_1_0]", children: children }), side != null && side !== false ? (_jsx("div", { "data-slot": "sheet-fields-side", className: "flex min-w-0 flex-col gap-6 @min-[700px]/sheet-fields:flex-[1_1_0]", children: side })) : null] }) }));
}
/** A small muted label over any control or value: a slider, a link, a row of badges. */
function SheetField({ label, className, children, ...props }) {
    return (_jsxs("div", { "data-slot": "sheet-field", className: cn('flex min-w-0 flex-col gap-1.5 text-sm', className), ...props, children: [_jsx("span", { "data-slot": "sheet-field-label", className: "text-xs text-muted-foreground", children: label }), children] }));
}
/** Fields two to a row, half each, at every width; a third wraps to the next row. */
function SheetFieldRow({ className, ...props }) {
    return _jsx("div", { "data-slot": "sheet-field-row", className: cn('grid grid-cols-2 gap-x-4 gap-y-3 [&_[data-slot=sheet-field]]:gap-0.5', className), ...props });
}
export { SheetFields, SheetField, SheetFieldRow };

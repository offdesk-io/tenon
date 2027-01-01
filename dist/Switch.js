import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { forwardRef } from "react";
import { cn } from "./cn.js";
/** An on and off setting that takes effect at once. The ref, the class and any other prop go on the switch itself, and
 * `name` sends its value with a form. */
const Switch = forwardRef(function Switch({ className, label, ...props }, ref) {
    const control = (_jsx(SwitchPrimitive.Root, { ref: ref, "data-slot": "switch", className: cn("peer relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border border-transparent bg-input p-0.5 transition-colors duration-150 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none data-checked:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-50", className), ...props, children: _jsx(SwitchPrimitive.Thumb, { "data-slot": "switch-thumb", className: "pointer-events-none block size-4 rounded-full bg-background shadow-sm transition-transform duration-150 motion-reduce:transition-none data-checked:translate-x-3.5" }) }));
    if (!label)
        return control;
    return (_jsxs("label", { "data-slot": "switch-label", className: "inline-flex cursor-pointer items-center gap-2 text-sm has-data-disabled:cursor-not-allowed", children: [control, _jsx("span", { children: label })] }));
});
export { Switch };

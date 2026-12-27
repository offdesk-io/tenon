import { jsx as _jsx } from "react/jsx-runtime";
import { Input as InputPrimitive } from '@base-ui/react/input';
import { forwardRef } from 'react';
import { cn } from './cn.js';
/** How a text field looks. SearchField puts it on a field the page already has. */
export const INPUT = 'h-8 w-full min-w-0 rounded-2xl border border-transparent bg-input/50 px-2.5 py-1 text-base transition-[color,box-shadow] duration-200 outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40';
export const Input = forwardRef(function Input({ className, ...props }, ref) {
    return _jsx(InputPrimitive, { ref: ref, "data-slot": "input", className: cn(INPUT, className), ...props });
});

import { jsx as _jsx } from "react/jsx-runtime";
import { RiLoaderLine } from "@remixicon/react";
import { forwardRef } from "react";
import { cn } from "./cn.js";
/** 12, 16 and 20px. */
const SIZES = { sm: "size-3", md: "size-4", lg: "size-5" };
const Spinner = forwardRef(function Spinner({ className, size = "md", label = "Loading", ...props }, ref) {
    return (_jsx(RiLoaderLine, { ref: ref, "data-slot": "spinner", role: "status", "aria-label": label, className: cn(SIZES[size], "animate-spin", className), ...props }));
});
export { Spinner };

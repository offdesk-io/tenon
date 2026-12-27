import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import type { TextClass } from "./types.js";
export type CheckboxProps = TextClass<CheckboxPrimitive.Root.Props>;
declare const Checkbox: import("react").ForwardRefExoticComponent<Omit<CheckboxProps, "ref"> & import("react").RefAttributes<HTMLElement>>;
export { Checkbox };

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { type ReactNode } from "react";
import type { TextClass } from "./types.js";
export type SwitchProps = TextClass<SwitchPrimitive.Root.Props> & {
    /** Text beside the switch, which names it and toggles it when clicked. Without it, give the switch an `aria-label`. */
    label?: ReactNode;
};
/** An on and off setting that takes effect at once. The ref, the class and any other prop go on the switch itself, and
 * `name` sends its value with a form. */
declare const Switch: import("react").ForwardRefExoticComponent<Omit<SwitchProps, "ref"> & import("react").RefAttributes<HTMLElement>>;
export { Switch };

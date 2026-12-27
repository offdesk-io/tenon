import { type ComponentPropsWithoutRef } from "react";
/** 12, 16 and 20px. */
declare const SIZES: {
    sm: string;
    md: string;
    lg: string;
};
export interface SpinnerProps extends Omit<ComponentPropsWithoutRef<"svg">, "children"> {
    size?: keyof typeof SIZES;
    /** What a screen reader says it is waiting for. */
    label?: string;
}
declare const Spinner: import("react").ForwardRefExoticComponent<SpinnerProps & import("react").RefAttributes<SVGSVGElement>>;
export { Spinner };

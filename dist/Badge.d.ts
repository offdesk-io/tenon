import { useRender } from "@base-ui/react/use-render";
import { type VariantProps } from "class-variance-authority";
import { type ComponentPropsWithoutRef } from "react";
declare const badgeVariants: (props?: ({
    variant?: "default" | "outline" | "secondary" | "ghost" | "destructive" | "link" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export type BadgeProps = ComponentPropsWithoutRef<"span"> & Pick<useRender.ComponentProps<"span">, "render"> & VariantProps<typeof badgeVariants>;
declare const Badge: import("react").ForwardRefExoticComponent<Omit<import("react").DetailedHTMLProps<import("react").HTMLAttributes<HTMLSpanElement>, HTMLSpanElement>, "ref"> & Pick<useRender.ComponentProps<"span", {}, import("@base-ui/react/types").HTMLProps>, "render"> & VariantProps<(props?: ({
    variant?: "default" | "outline" | "secondary" | "ghost" | "destructive" | "link" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string> & import("react").RefAttributes<HTMLSpanElement>>;
export { Badge, badgeVariants };

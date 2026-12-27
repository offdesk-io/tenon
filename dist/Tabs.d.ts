import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { type VariantProps } from "class-variance-authority";
import type { TextClass } from "./types.js";
declare function Tabs({ className, orientation, ...props }: TextClass<TabsPrimitive.Root.Props>): import("react").JSX.Element;
declare const tabsListVariants: (props?: ({
    variant?: "default" | "line" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
declare function TabsList({ className, variant, ...props }: TextClass<TabsPrimitive.List.Props> & VariantProps<typeof tabsListVariants>): import("react").JSX.Element;
declare function TabsTrigger({ className, ...props }: TextClass<TabsPrimitive.Tab.Props>): import("react").JSX.Element;
declare function TabsContent({ className, ...props }: TextClass<TabsPrimitive.Panel.Props>): import("react").JSX.Element;
export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };

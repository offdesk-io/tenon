import * as React from "react";
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";
import type { TextClass } from "./types.js";
declare function Sheet({ ...props }: SheetPrimitive.Root.Props): React.JSX.Element;
declare function SheetTrigger({ ...props }: SheetPrimitive.Trigger.Props): React.JSX.Element;
declare function SheetClose({ ...props }: SheetPrimitive.Close.Props): React.JSX.Element;
export type SheetContentProps = TextClass<SheetPrimitive.Popup.Props> & {
    side?: "top" | "right" | "bottom" | "left";
    showCloseButton?: boolean;
};
declare const SheetContent: React.ForwardRefExoticComponent<Omit<SheetContentProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare function SheetHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SheetFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SheetTitle({ className, ...props }: TextClass<SheetPrimitive.Title.Props>): React.JSX.Element;
declare function SheetDescription({ className, ...props }: TextClass<SheetPrimitive.Description.Props>): React.JSX.Element;
export { Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription, };

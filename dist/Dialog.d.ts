import * as React from "react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import type { TextClass } from "./types.js";
declare function Dialog({ ...props }: DialogPrimitive.Root.Props): React.JSX.Element;
declare function DialogTrigger({ ...props }: DialogPrimitive.Trigger.Props): React.JSX.Element;
declare function DialogPortal({ ...props }: DialogPrimitive.Portal.Props): React.JSX.Element;
declare function DialogClose({ ...props }: DialogPrimitive.Close.Props): React.JSX.Element;
declare function DialogOverlay({ className, ...props }: TextClass<DialogPrimitive.Backdrop.Props>): React.JSX.Element;
export type DialogContentProps = TextClass<DialogPrimitive.Popup.Props> & {
    showCloseButton?: boolean;
};
declare const DialogContent: React.ForwardRefExoticComponent<Omit<DialogContentProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare function DialogHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function DialogFooter({ className, showCloseButton, children, ...props }: React.ComponentProps<"div"> & {
    showCloseButton?: boolean;
}): React.JSX.Element;
declare function DialogTitle({ className, ...props }: TextClass<DialogPrimitive.Title.Props>): React.JSX.Element;
declare function DialogDescription({ className, ...props }: TextClass<DialogPrimitive.Description.Props>): React.JSX.Element;
export { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger, };

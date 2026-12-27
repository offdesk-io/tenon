import { RiLoaderLine } from "@remixicon/react"
import { forwardRef, type ComponentPropsWithoutRef } from "react"
import { cn } from "./cn.js"

/** 12, 16 and 20px. */
const SIZES = { sm: "size-3", md: "size-4", lg: "size-5" }

export interface SpinnerProps extends Omit<ComponentPropsWithoutRef<"svg">, "children"> {
  size?: keyof typeof SIZES
  /** What a screen reader says it is waiting for. */
  label?: string
}

const Spinner = forwardRef<SVGSVGElement, SpinnerProps>(function Spinner({ className, size = "md", label = "Loading", ...props }, ref) {
  return (
    <RiLoaderLine ref={ref} data-slot="spinner" role="status" aria-label={label} className={cn(SIZES[size], "animate-spin", className)} {...props} />
  )
})

export { Spinner }

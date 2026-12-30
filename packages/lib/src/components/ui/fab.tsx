import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "cn"

const fabVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 text-sm font-medium tracking-[0.00714em] whitespace-nowrap shadow-lg outline-ring transition-[background-color,box-shadow] motion-effects-fast select-none state-layer hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 data-disabled:cursor-default data-disabled:bg-foreground/12 data-disabled:text-foreground/38 data-disabled:shadow-none",
  {
    variants: {
      variant: {
        primary: "bg-primary-container text-primary-container-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        tertiary: "bg-tertiary-container text-tertiary-container-foreground",
        surface: "bg-surface-container-high text-primary",
      },
      size: {
        sm: "size-10 rounded-(--corner-medium)",
        default: "size-14 rounded-(--corner-large)",
        lg: "size-24 rounded-(--corner-extra-large)",
        extended: "min-h-14 rounded-(--corner-large) px-4 pe-5",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
)

type FabProps = ButtonPrimitive.Props &
  Omit<VariantProps<typeof fabVariants>, "size"> &
  (
    | {
        /** Icon plus visible text. */
        size: "extended"
      }
    | {
        size?: "sm" | "default" | "lg" | null
        /** Icon-only FABs have no visible text, so they need an accessible name. */
        "aria-label": string
      }
  )

function Fab({ className, variant, size, ...props }: FabProps) {
  return (
    <ButtonPrimitive
      data-slot="fab"
      data-size={size ?? "default"}
      className={cn(fabVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Fab, fabVariants }
export type { FabProps }

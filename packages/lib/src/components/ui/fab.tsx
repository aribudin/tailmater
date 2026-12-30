import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "cn"

const fabVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center font-medium whitespace-nowrap shadow-lg outline-ring transition-[background-color,box-shadow] motion-effects-fast select-none state-layer hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 data-disabled:cursor-default data-disabled:bg-foreground/12 data-disabled:text-foreground/38 data-disabled:shadow-none [&_svg:not([class*='size-'])]:size-(--icon-size)",
  {
    variants: {
      variant: {
        "primary-container":
          "bg-primary-container text-primary-container-foreground",
        // The secondary container color, which shadcn/ui calls `secondary`.
        "secondary-container": "bg-secondary text-secondary-foreground",
        "tertiary-container":
          "bg-tertiary-container text-tertiary-container-foreground",
        primary: "bg-primary text-primary-foreground",
        secondary: "bg-secondary-strong text-secondary-strong-foreground",
        tertiary: "bg-tertiary text-tertiary-foreground",
        surface: "bg-surface-container-high text-primary",
      },
      size: {
        sm: "size-10 rounded-(--corner-medium) [--icon-size:1.5rem]",
        default: "size-14 rounded-(--corner-large) [--icon-size:1.5rem]",
        md: "size-20 rounded-(--corner-large-increased) [--icon-size:1.75rem]",
        lg: "size-24 rounded-(--corner-extra-large) [--icon-size:2.25rem]",
        extended:
          "min-h-14 gap-2 rounded-(--corner-large) px-4 text-base tracking-[0.009375em] [--icon-size:1.5rem]",
        "extended-md":
          "min-h-20 gap-3 rounded-(--corner-large-increased) px-6.5 text-[1.375rem] leading-7 font-normal [--icon-size:1.75rem]",
        "extended-lg":
          "min-h-24 gap-4 rounded-(--corner-extra-large) px-7 text-2xl font-normal [--icon-size:2.25rem]",
      },
    },
    defaultVariants: {
      variant: "primary-container",
      size: "default",
    },
  }
)

type FabProps = ButtonPrimitive.Props &
  Omit<VariantProps<typeof fabVariants>, "size" | "variant"> & {
    /** Material no longer recommends `surface`. It still works. */
    variant?: VariantProps<typeof fabVariants>["variant"]
  } & (
    | {
        /** Icon plus visible text. */
        size: "extended" | "extended-md" | "extended-lg"
      }
    | {
        /** Material's FAB, medium and large. It no longer recommends `sm`, which still works. */
        size?: "sm" | "default" | "md" | "lg" | null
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

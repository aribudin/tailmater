"use client"

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { buttonShapes, buttonSizes } from "@/components/ui/button"

const toggleVariants = cva(
  "group/toggle relative inline-flex cursor-pointer items-center justify-center rounded-(--button-corner) text-sm font-medium tracking-[0.00714em] whitespace-nowrap outline-ring focus-visible:outline-2 focus-visible:outline-offset-2 active:[--button-corner:var(--button-pressed)] transition-[color,background-color,border-color,box-shadow,border-radius] motion-effects-default select-none state-layer aria-invalid:border-destructive aria-pressed:[--icon-fill:1] pointer-coarse:before:absolute pointer-coarse:before:top-1/2 pointer-coarse:before:left-1/2 pointer-coarse:before:size-full pointer-coarse:before:min-h-12 pointer-coarse:before:min-w-12 pointer-coarse:before:-translate-1/2 data-disabled:pointer-events-none data-disabled:text-foreground/38 data-disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-(--icon-size)",
  {
    variants: {
      variant: {
        // Material names: standard, outlined, filled, tonal and elevated. Only the first two
        // are in shadcn/ui.
        default:
          "text-muted-foreground aria-pressed:bg-secondary aria-pressed:text-secondary-foreground data-disabled:aria-pressed:bg-foreground/10 data-disabled:aria-pressed:text-foreground/38",
        outline:
          "border border-border text-muted-foreground aria-pressed:border-inverse-surface aria-pressed:bg-inverse-surface aria-pressed:text-inverse-surface-foreground data-disabled:aria-pressed:border-transparent data-disabled:aria-pressed:bg-foreground/10 data-disabled:aria-pressed:text-foreground/38",
        filled:
          "bg-surface-container text-muted-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground data-disabled:bg-foreground/10 data-disabled:aria-pressed:bg-foreground/10 data-disabled:aria-pressed:text-foreground/38",
        secondary:
          "bg-secondary text-secondary-foreground aria-pressed:bg-secondary-strong aria-pressed:text-secondary-strong-foreground data-disabled:bg-foreground/10 data-disabled:aria-pressed:bg-foreground/10 data-disabled:aria-pressed:text-foreground/38",
        elevated:
          "bg-surface-container-low text-primary shadow hover:shadow-md active:shadow aria-pressed:bg-primary aria-pressed:text-primary-foreground data-disabled:bg-foreground/10 data-disabled:aria-pressed:bg-foreground/10 data-disabled:aria-pressed:text-foreground/38",
      },
      size: buttonSizes,
      shape: buttonShapes,
    },
    compoundVariants: [
      { variant: "outline", size: ["xl", "icon-xl"], className: "border-2" },
      { variant: "outline", size: ["2xl", "icon-2xl"], className: "border-3" },
      {
        // Material shows a selected standard icon by its color and fill alone. Text has no
        // fill, so the other sizes keep a background.
        variant: "default",
        size: ["icon", "icon-xs", "icon-sm", "icon-lg", "icon-xl", "icon-2xl"],
        className:
          "aria-pressed:bg-transparent aria-pressed:text-primary data-disabled:aria-pressed:bg-transparent",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
      shape: "round",
    },
  }
)

function Toggle({
  className,
  variant = "default",
  size = "default",
  shape = "round",
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      data-variant={variant}
      data-size={size}
      className={cn(toggleVariants({ variant, size, shape, className }))}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }

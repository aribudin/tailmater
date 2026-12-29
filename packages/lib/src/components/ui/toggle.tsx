"use client"

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const toggleVariants = cva(
  "group/toggle relative inline-flex cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-medium tracking-[0.00714em] whitespace-nowrap outline-ring focus-visible:outline-2 focus-visible:outline-offset-2 transition-colors motion-effects-fast select-none state-layer aria-invalid:border-destructive aria-pressed:bg-secondary aria-pressed:text-secondary-foreground data-disabled:pointer-events-none data-disabled:text-foreground/38 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-6",
  {
    variants: {
      variant: {
        default: "text-muted-foreground",
        outline: "border border-input text-foreground",
      },
      size: {
        default:
          "min-h-10 min-w-10 px-3 pointer-coarse:before:absolute pointer-coarse:before:inset-x-0 pointer-coarse:before:-inset-y-[5px]",
        sm: "min-h-8 min-w-8 px-2 text-xs pointer-coarse:before:absolute pointer-coarse:before:inset-x-0 pointer-coarse:before:-inset-y-[9px]",
        lg: "min-h-12 min-w-12 px-4 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }

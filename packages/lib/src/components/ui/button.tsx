import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  // On touch screens `before` extends the target of the smaller sizes to Material's 48px,
  // even inside the 1px border of `outline`.
  "group/button relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full text-sm font-medium tracking-[0.00714em] whitespace-nowrap outline-ring focus-visible:outline-2 focus-visible:outline-offset-2 transition-[background-color,box-shadow] motion-effects-fast select-none state-layer data-disabled:pointer-events-none data-disabled:text-foreground/38 data-disabled:shadow-none aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[18px]",
  {
    variants: {
      variant: {
        // Material names: filled, elevated (not in shadcn/ui), outlined, tonal and text.
        default:
          "bg-primary text-primary-foreground hover:shadow-md data-disabled:bg-foreground/12",
        elevated:
          "bg-surface-container-low text-primary shadow hover:shadow-md data-disabled:bg-foreground/12",
        outline:
          "border border-input text-primary data-disabled:border-foreground/12",
        secondary:
          "bg-secondary text-secondary-foreground hover:shadow data-disabled:bg-foreground/12",
        ghost: "text-primary",
        destructive:
          "bg-destructive text-destructive-foreground hover:shadow-md data-disabled:bg-foreground/12",
        link: "text-primary underline-offset-4 after:hidden hover:underline",
      },
      size: {
        default:
          "min-h-10 gap-2 px-6 py-2.5 pointer-coarse:before:absolute pointer-coarse:before:inset-x-0 pointer-coarse:before:-inset-y-[5px]",
        xs: "min-h-7 gap-1 px-3 text-xs pointer-coarse:before:absolute pointer-coarse:before:inset-x-0 pointer-coarse:before:-inset-y-[11px] [&_svg:not([class*='size-'])]:size-4",
        sm: "min-h-8 gap-2 px-4 py-1.5 text-xs pointer-coarse:before:absolute pointer-coarse:before:inset-x-0 pointer-coarse:before:-inset-y-[9px] [&_svg:not([class*='size-'])]:size-4",
        lg: "min-h-12 gap-2 px-8 py-3 text-base",
        icon: "size-12 [&_svg:not([class*='size-'])]:size-6",
        "icon-xs": "size-8",
        "icon-sm": "size-10 [&_svg:not([class*='size-'])]:size-6",
        "icon-lg": "size-14 [&_svg:not([class*='size-'])]:size-6",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }

import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

/**
 * Material's sizes, shared with `Toggle`: `sm` is extra small, `default` small, `lg` medium,
 * `xl` large and `2xl` extra large. `xs` is the same as `sm`, as Material has nothing smaller.
 *
 * The round corners are half the height instead of `rounded-full`, because a radius that large
 * would jump instead of animating. `inner` is for the corners between joined buttons, see
 * `ButtonGroup`.
 *
 * The height is a minimum, for labels that wrap. The vertical padding leaves room for the outline.
 */
const buttonSizes = {
  default:
    "min-h-10 gap-2 px-4 py-2 [--button-inner-pressed:var(--corner-extra-small)] [--button-inner:var(--corner-small)] [--button-pressed:var(--corner-small)] [--button-round:20px] [--button-square:var(--corner-medium)] [--icon-size:20px]",
  xs: "min-h-8 gap-1 px-3 py-1 [--button-inner-pressed:var(--corner-extra-small)] [--button-inner:var(--corner-extra-small)] [--button-pressed:var(--corner-small)] [--button-round:16px] [--button-square:var(--corner-medium)] [--icon-size:20px]",
  sm: "min-h-8 gap-1 px-3 py-1 [--button-inner-pressed:var(--corner-extra-small)] [--button-inner:var(--corner-extra-small)] [--button-pressed:var(--corner-small)] [--button-round:16px] [--button-square:var(--corner-medium)] [--icon-size:20px]",
  lg: "min-h-14 gap-2 px-6 py-3 text-base tracking-[0.009375em] [--button-inner-pressed:var(--corner-extra-small)] [--button-inner:var(--corner-small)] [--button-pressed:var(--corner-medium)] [--button-round:28px] [--button-square:var(--corner-large)] [--icon-size:24px]",
  xl: "min-h-24 gap-3 px-12 py-7 text-2xl font-normal tracking-normal [--button-inner-pressed:var(--corner-medium)] [--button-inner:var(--corner-large)] [--button-pressed:var(--corner-large)] [--button-round:48px] [--button-square:var(--corner-extra-large)] [--icon-size:32px]",
  "2xl":
    "min-h-34 gap-4 px-16 py-11 text-[2rem] leading-10 font-normal tracking-normal [--button-inner-pressed:var(--corner-large)] [--button-inner:var(--corner-large-increased)] [--button-pressed:var(--corner-large)] [--button-round:68px] [--button-square:var(--corner-extra-large)] [--icon-size:40px]",
  icon: "size-10 [--button-inner-pressed:var(--corner-extra-small)] [--button-inner:var(--corner-small)] [--button-pressed:var(--corner-small)] [--button-round:20px] [--button-square:var(--corner-medium)] [--icon-size:24px]",
  "icon-xs":
    "size-8 [--button-inner-pressed:var(--corner-extra-small)] [--button-inner:var(--corner-extra-small)] [--button-pressed:var(--corner-small)] [--button-round:16px] [--button-square:var(--corner-medium)] [--icon-size:20px]",
  "icon-sm":
    "size-8 [--button-inner-pressed:var(--corner-extra-small)] [--button-inner:var(--corner-extra-small)] [--button-pressed:var(--corner-small)] [--button-round:16px] [--button-square:var(--corner-medium)] [--icon-size:20px]",
  "icon-lg":
    "size-14 [--button-inner-pressed:var(--corner-extra-small)] [--button-inner:var(--corner-small)] [--button-pressed:var(--corner-medium)] [--button-round:28px] [--button-square:var(--corner-large)] [--icon-size:24px]",
  "icon-xl":
    "size-24 [--button-inner-pressed:var(--corner-medium)] [--button-inner:var(--corner-large)] [--button-pressed:var(--corner-large)] [--button-round:48px] [--button-square:var(--corner-extra-large)] [--icon-size:32px]",
  "icon-2xl":
    "size-34 [--button-inner-pressed:var(--corner-large)] [--button-inner:var(--corner-large-increased)] [--button-pressed:var(--corner-large)] [--button-round:68px] [--button-square:var(--corner-extra-large)] [--icon-size:40px]",
}

/**
 * The resting shape, shared with `Toggle`. A selected toggle takes the other one. `outer` is for
 * the corners at the ends of a connected `ButtonGroup`.
 */
const buttonShapes = {
  round:
    "[--button-outer:var(--button-round)] [--button-corner:var(--button-round)] aria-pressed:not-active:[--button-corner:var(--button-square)]",
  square:
    "[--button-outer:var(--button-inner)] [--button-corner:var(--button-square)] aria-pressed:[--button-outer:var(--button-round)] aria-pressed:not-active:[--button-corner:var(--button-round)]",
}

const buttonVariants = cva(
  // On touch screens `before` extends the target of the smaller sizes to Material's 48px.
  "group/button relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-(--button-corner) text-sm font-medium tracking-[0.00714em] whitespace-nowrap outline-ring focus-visible:outline-2 focus-visible:outline-offset-2 active:[--button-corner:var(--button-pressed)] transition-[background-color,box-shadow,border-radius] motion-effects-default select-none state-layer pointer-coarse:before:absolute pointer-coarse:before:top-1/2 pointer-coarse:before:left-1/2 pointer-coarse:before:size-full pointer-coarse:before:min-h-12 pointer-coarse:before:min-w-12 pointer-coarse:before:-translate-1/2 data-disabled:pointer-events-none data-disabled:text-foreground/38 data-disabled:shadow-none aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-(--icon-size)",
  {
    variants: {
      variant: {
        // Material names: filled, elevated (not in shadcn/ui), outlined, tonal and text.
        default:
          "bg-primary text-primary-foreground hover:shadow active:shadow-none data-disabled:bg-foreground/10",
        elevated:
          "bg-surface-container-low text-primary shadow hover:shadow-md active:shadow data-disabled:bg-foreground/10",
        outline: "border border-border text-muted-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:shadow active:shadow-none data-disabled:bg-foreground/10",
        ghost: "text-primary",
        destructive:
          "bg-destructive text-destructive-foreground hover:shadow active:shadow-none data-disabled:bg-foreground/10",
        link: "text-primary underline-offset-4 after:hidden hover:underline",
      },
      size: buttonSizes,
      shape: buttonShapes,
    },
    compoundVariants: [
      { variant: "outline", size: ["xl", "icon-xl"], className: "border-2" },
      { variant: "outline", size: ["2xl", "icon-2xl"], className: "border-3" },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
      shape: "round",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  shape = "round",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, shape, className }))}
      {...props}
    />
  )
}

export { Button, buttonShapes, buttonSizes, buttonVariants }

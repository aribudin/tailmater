import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../utils/cn"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-400 disabled:pointer-events-none disabled:bg-neutral-900/[0.12] disabled:text-neutral-900/[0.38] dark:disabled:bg-neutral-10/[0.12] dark:disabled:text-neutral-10/[0.38]",
  {
    variants: {
      variant: {
        filled:
          "bg-primary-600 text-white hover:bg-primary-700 shadow-sm",
        outlined:
          "border border-primary-600 bg-transparent text-primary-600 hover:bg-primary-50 disabled:border-neutral-900/[0.12] dark:disabled:border-neutral-10/[0.12]",
        tonal:
          "bg-secondary-100 text-secondary-900 hover:bg-secondary-200",
        elevated:
          "bg-surface-100 text-primary-600 shadow-md hover:shadow-lg disabled:shadow-none",
        text: 
          "text-primary-600 hover:bg-primary-50 disabled:bg-transparent dark:disabled:bg-transparent",
      },
      size: {
        default: "h-10 px-6 py-2",
        sm: "h-8 px-4 text-xs",
        lg: "h-12 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "filled",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }

import * as React from "react"
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../utils/cn"

const SegmentedButton = React.forwardRef<
  React.ElementRef<typeof ToggleGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root>
>(({ className, ...props }, ref) => (
  <ToggleGroupPrimitive.Root
    ref={ref}
    className={cn("inline-flex items-stretch", className)}
    {...props}
  />
))
SegmentedButton.displayName = ToggleGroupPrimitive.Root.displayName

const segmentedButtonItemVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap px-6 py-2.5 text-sm font-medium transition-all focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 disabled:pointer-events-none disabled:bg-neutral-900/[0.12] disabled:text-neutral-900/[0.38] dark:disabled:bg-neutral-10/[0.12] dark:disabled:text-neutral-10/[0.38] border-y border-l last:border-r border-gray-500 text-primary-600 hover:bg-surface-200 dark:border-gray-400 dark:text-primary-200 dark:hover:bg-surfacedark-200 data-[state=on]:bg-secondary-100 dark:data-[state=on]:bg-secondary-700 data-[state=on]:text-primary-900 dark:data-[state=on]:text-secondary-100 first:rounded-l-full last:rounded-r-full gap-2 disabled:border-neutral-900/[0.12] dark:disabled:border-neutral-10/[0.12]",
  {
    variants: {
      size: {
        default: "h-10",
        sm: "h-8 px-3 text-xs",
        lg: "h-12 px-8 text-base",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

const SegmentedButtonItem = React.forwardRef<
  React.ComponentRef<typeof ToggleGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Item> &
  VariantProps<typeof segmentedButtonItemVariants>
>(({ className, children, size, ...props }, ref) => (
  <ToggleGroupPrimitive.Item
    ref={ref}
    className={cn(segmentedButtonItemVariants({ size, className }))}
    {...props}
  >
    <span className="material-symbols-outlined hidden group-data-[state=on]:inline-flex text-base">check</span>
    {children}
  </ToggleGroupPrimitive.Item>
))
SegmentedButtonItem.displayName = ToggleGroupPrimitive.Item.displayName

export { SegmentedButton, SegmentedButtonItem }

"use client"

import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { cn } from "cn"

function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn("grid w-full gap-2", className)}
      {...props}
    />
  )
}

function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "group/radio-group-item peer relative flex aspect-square size-5 shrink-0 cursor-pointer rounded-full border-2 border-muted-foreground outline-ring focus-visible:outline-2 focus-visible:outline-offset-2 transition-colors motion-effects-fast after:absolute after:-inset-3 after:rounded-full after:bg-foreground after:opacity-0 after:transition-opacity after:motion-effects-fast hover:after:opacity-8 focus-visible:after:opacity-12 data-checked:after:bg-primary aria-invalid:border-destructive data-checked:border-primary data-disabled:cursor-default data-disabled:opacity-38 data-disabled:after:opacity-0",
        className
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="flex size-full items-center justify-center"
      >
        <span className="absolute top-1/2 left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" />
      </RadioPrimitive.Indicator>
    </RadioPrimitive.Root>
  )
}

export { RadioGroup, RadioGroupItem }

"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { cn } from "cn"
import { CheckIcon, MinusIcon } from "@/components/ui/icon"

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "group/checkbox peer relative flex size-[18px] shrink-0 cursor-pointer items-center justify-center rounded-[2px] border-2 border-muted-foreground text-primary-foreground outline-ring focus-visible:outline-2 focus-visible:outline-offset-2 transition-colors motion-effects-fast group-has-disabled/field:opacity-38 after:absolute after:-inset-3 after:rounded-full after:bg-foreground after:opacity-0 after:transition-opacity after:motion-effects-fast hover:after:opacity-8 focus-visible:after:opacity-12 data-checked:after:bg-primary aria-invalid:border-destructive data-checked:border-primary data-checked:bg-primary data-disabled:cursor-default data-disabled:opacity-38 data-disabled:after:opacity-0 data-indeterminate:border-primary data-indeterminate:bg-primary aria-invalid:data-checked:bg-destructive aria-invalid:data-checked:text-destructive-foreground",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none [&>svg]:size-4"
      >
        <CheckIcon className="group-data-indeterminate/checkbox:hidden" />
        <MinusIcon className="hidden group-data-indeterminate/checkbox:block" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }

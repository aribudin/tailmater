import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-14 w-full min-w-0 rounded-(--corner-large) border border-input bg-transparent px-4 text-base outline-ring transition-colors motion-effects-fast placeholder:text-muted-foreground hover:bg-foreground/8 focus-visible:outline-2 focus-visible:-outline-offset-2 disabled:pointer-events-none disabled:opacity-38 aria-invalid:border-destructive aria-invalid:outline-destructive file:me-3 file:h-full file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-primary",
        className
      )}
      {...props}
    />
  )
}

export { Input }

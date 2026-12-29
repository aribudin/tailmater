import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-14 w-full min-w-0 rounded-(--corner-extra-small) border border-input bg-transparent px-4 text-base transition-colors motion-effects-fast outline-none placeholder:text-muted-foreground hover:border-foreground focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-inset disabled:pointer-events-none disabled:opacity-38 aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive file:me-3 file:h-full file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-primary",
        className
      )}
      {...props}
    />
  )
}

export { Input }

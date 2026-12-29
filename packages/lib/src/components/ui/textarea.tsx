import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-24 w-full min-w-0 rounded-(--corner-extra-small) border border-input bg-transparent px-4 text-base transition-colors motion-effects-fast outline-none placeholder:text-muted-foreground hover:border-foreground focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-inset disabled:pointer-events-none disabled:opacity-38 aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive py-4",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }

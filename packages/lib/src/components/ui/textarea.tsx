import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-24 w-full min-w-0 rounded-(--corner-large) border border-input bg-transparent px-4 text-base outline-ring transition-colors motion-effects-fast placeholder:text-muted-foreground hover:bg-foreground/8 focus-visible:outline-2 focus-visible:-outline-offset-2 disabled:pointer-events-none disabled:opacity-38 aria-invalid:border-destructive aria-invalid:outline-destructive py-4",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }

import * as React from "react"

import { cn } from "cn"

/** Bottom navigation for small screens. Fill it with three to five `NavigationItem`s. */
function NavigationBar({
  className,
  ...props
}: React.ComponentProps<"nav"> & { "aria-label": string }) {
  return (
    <nav
      data-slot="navigation-bar"
      className={cn(
        "flex w-full items-center justify-around gap-2 bg-surface-container py-3 *:data-[slot=navigation-item]:flex-1",
        className
      )}
      {...props}
    />
  )
}

export { NavigationBar }

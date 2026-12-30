import * as React from "react"

import { cn } from "cn"

/**
 * Bottom navigation for small and medium screens. Fill it with three to five `NavigationItem`s.
 * From 600px on, their labels are beside the icons.
 */
function NavigationBar({
  className,
  ...props
}: React.ComponentProps<"nav"> & { "aria-label": string }) {
  return (
    <nav
      data-slot="navigation-bar"
      className={cn(
        "@container/navigation-bar flex min-h-16 w-full justify-center bg-surface-container *:data-[slot=navigation-item]:flex-1 @min-[600px]/navigation-bar:*:data-[slot=navigation-item]:max-w-35",
        className
      )}
      {...props}
    />
  )
}

export { NavigationBar }

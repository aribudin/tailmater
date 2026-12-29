import * as React from "react"

import { cn } from "cn"

/** Side navigation for medium and larger screens. Fill it with `NavigationItem`s. */
function NavigationRail({
  className,
  ...props
}: React.ComponentProps<"nav"> & { "aria-label": string }) {
  return (
    <nav
      data-slot="navigation-rail"
      className={cn(
        "flex h-full w-20 flex-col items-center gap-3 overflow-y-auto bg-surface-container-low py-6",
        className
      )}
      {...props}
    />
  )
}

/** Menu button and FAB above the destinations. */
function NavigationRailHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="navigation-rail-header"
      className={cn("mb-6 flex flex-col items-center gap-4", className)}
      {...props}
    />
  )
}

/** Actions pinned to the bottom of the rail. */
function NavigationRailFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="navigation-rail-footer"
      className={cn("mt-auto flex flex-col items-center gap-3", className)}
      {...props}
    />
  )
}

export { NavigationRail, NavigationRailHeader, NavigationRailFooter }

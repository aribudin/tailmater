"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "cn"

interface NavigationItemProps extends useRender.ComponentProps<"a"> {
  icon: React.ReactNode
  /** A `Badge`, shown on the corner of the icon. */
  badge?: React.ReactNode
  /**
   * Marks the current page. Not needed with router links that set `aria-current="page"`
   * themselves, such as those of TanStack Router, React Router and Remix.
   */
  active?: boolean
}

/** Destination in a `NavigationBar` or `NavigationRail`. Pass your router's link as `render`. */
function NavigationItem({
  className,
  render,
  icon,
  badge,
  active,
  children,
  ...props
}: NavigationItemProps) {
  return useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(
      {
        ...(active && { "aria-current": "page" }),
        className: cn(
          "group/navigation-item flex min-h-14 flex-col items-center justify-center gap-1 text-xs tracking-[0.0416em] text-muted-foreground outline-none aria-[current=page]:text-foreground aria-[current=page]:[--icon-fill:1]",
          className
        ),
        children: (
          <>
            <span className="relative flex h-8 w-14 items-center justify-center rounded-full outline-ring transition-colors motion-effects-fast group-hover/navigation-item:bg-secondary/60 group-focus-visible/navigation-item:outline-2 group-focus-visible/navigation-item:outline-offset-2 group-aria-[current=page]/navigation-item:bg-secondary group-aria-[current=page]/navigation-item:text-secondary-foreground">
              {icon}
              {badge && (
                <span className="absolute start-1/2 top-0.5 ms-1 flex min-h-1.5 items-start">
                  {badge}
                </span>
              )}
            </span>
            <span>{children}</span>
          </>
        ),
      },
      props
    ),
    state: { slot: "navigation-item" },
  })
}

export { NavigationItem }
export type { NavigationItemProps }

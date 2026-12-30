"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "cn"

interface NavigationItemProps extends useRender.ComponentProps<"a"> {
  icon: React.ReactNode
  /** A `NotificationBadge`, shown on the corner of the icon. */
  badge?: React.ReactNode
  /**
   * Marks the current page. Not needed with router links that set `aria-current="page"`
   * themselves, such as those of TanStack Router, React Router and Remix.
   */
  active?: boolean
}

/**
 * Destination in a `NavigationBar` or `NavigationRail`. Pass your router's link as `render`.
 * The label is below the icon, or beside it in a wide bar and an expanded rail.
 */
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
          // The whole item is the target, although the indicator only surrounds its content.
          "group/navigation-item flex min-h-16 w-(--navigation-item-width) shrink-0 flex-col items-center justify-center py-1.5 text-xs font-medium tracking-[0.0416em] text-muted-foreground outline-none select-none aria-[current=page]:[--icon-fill:1]",
          "group-data-expanded/navigation-rail:min-h-14 group-data-expanded/navigation-rail:items-start group-data-expanded/navigation-rail:px-5 group-data-expanded/navigation-rail:py-0 group-data-expanded/navigation-rail:text-sm group-data-expanded/navigation-rail:tracking-[0.00714em]",
          className
        ),
        children: (
          <span className="relative isolate flex min-w-14 flex-col items-center gap-1 group-data-expanded/navigation-rail:min-h-14 group-data-expanded/navigation-rail:flex-row group-data-expanded/navigation-rail:gap-2 group-data-expanded/navigation-rail:px-4 @min-[600px]/navigation-bar:min-h-10 @min-[600px]/navigation-bar:flex-row @min-[600px]/navigation-bar:px-4">
            {/* Active indicator, which grows from the center, and the state layer over it. */}
            <span
              data-slot="navigation-item-indicator"
              className={cn(
                "absolute inset-x-0 top-0 mx-auto h-8 w-14 rounded-full outline-ring transition-[width,height] motion-spatial-default group-focus-visible/navigation-item:outline-2 group-focus-visible/navigation-item:outline-offset-2",
                "group-data-expanded/navigation-rail:mx-0 group-data-expanded/navigation-rail:h-full group-data-expanded/navigation-rail:w-full @min-[600px]/navigation-bar:h-full @min-[600px]/navigation-bar:w-full",
                "before:absolute before:inset-0 before:scale-x-50 before:rounded-full before:bg-secondary before:opacity-0 before:transition-[scale,opacity] before:motion-spatial-fast group-aria-[current=page]/navigation-item:before:scale-x-100 group-aria-[current=page]/navigation-item:before:opacity-100",
                "after:absolute after:inset-0 after:rounded-full after:bg-secondary-foreground after:opacity-0 after:transition-opacity after:motion-effects-fast group-hover/navigation-item:after:opacity-8 group-focus-visible/navigation-item:after:opacity-10 group-active/navigation-item:after:opacity-10"
              )}
            />
            <span className="relative z-1 flex h-8 items-center group-aria-[current=page]/navigation-item:text-secondary-foreground">
              {icon}
              {badge && (
                <span className="absolute start-1/2 top-0.5 flex has-data-dot:ms-1.5 has-data-dot:mt-0.5">
                  {badge}
                </span>
              )}
            </span>
            <span className="relative text-center group-aria-[current=page]/navigation-item:text-secondary-strong group-data-expanded/navigation-rail:w-max group-data-expanded/navigation-rail:max-w-64 group-data-expanded/navigation-rail:text-start group-data-expanded/navigation-rail:group-aria-[current=page]/navigation-item:text-secondary-foreground">
              {children}
            </span>
          </span>
        ),
      },
      props
    ),
    state: { slot: "navigation-item" },
  })
}

export { NavigationItem }
export type { NavigationItemProps }

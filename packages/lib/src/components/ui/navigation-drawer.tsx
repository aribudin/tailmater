"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "cn"

/**
 * Place it on the page as a standard drawer, or inside a `SheetContent` as a modal one.
 *
 * @deprecated Material replaced the navigation drawer with the expanded rail. Use
 * `NavigationRail` in a `NavigationRailProvider`.
 */
function NavigationDrawer({
  className,
  ...props
}: React.ComponentProps<"nav"> & { "aria-label": string }) {
  return (
    <nav
      data-slot="navigation-drawer"
      className={cn(
        "flex w-full max-w-[360px] flex-col bg-surface-container-low p-3",
        className
      )}
      {...props}
    />
  )
}

/**
 * Group of destinations with a visible heading.
 *
 * @deprecated Use `NavigationRailSection`, see `NavigationDrawer`.
 */
function NavigationDrawerSection({
  className,
  label,
  children,
  ...props
}: React.ComponentProps<"div"> & { label: string }) {
  const labelId = React.useId()

  return (
    <div
      role="group"
      aria-labelledby={labelId}
      data-slot="navigation-drawer-section"
      className={cn("flex flex-col", className)}
      {...props}
    >
      <div
        id={labelId}
        className="px-4 py-[18px] text-sm font-medium tracking-[0.00714em]"
      >
        {label}
      </div>
      {children}
    </div>
  )
}

interface NavigationDrawerItemProps extends useRender.ComponentProps<"a"> {
  icon?: React.ReactNode
  /** Text at the end of the row, such as an unread count. */
  trailing?: React.ReactNode
  /**
   * Marks the current page. Not needed with router links that set `aria-current="page"`
   * themselves.
   */
  active?: boolean
}

/**
 * Destination in the drawer. Pass your router's link as `render`.
 *
 * @deprecated Use `NavigationItem`, see `NavigationDrawer`.
 */
function NavigationDrawerItem({
  className,
  render,
  icon,
  trailing,
  active,
  children,
  ...props
}: NavigationDrawerItemProps) {
  return useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(
      {
        ...(active && { "aria-current": "page" }),
        className: cn(
          "relative flex min-h-14 items-center gap-3 rounded-full ps-4 pe-6 text-muted-foreground outline-ring state-layer focus-visible:outline-2 aria-[current=page]:bg-secondary aria-[current=page]:text-secondary-foreground aria-[current=page]:[--icon-fill:1]",
          className
        ),
        children: (
          <>
            {icon}
            <span className="grow">{children}</span>
            {trailing && <span className="text-sm">{trailing}</span>}
          </>
        ),
      },
      props
    ),
    state: { slot: "navigation-drawer-item" },
  })
}

export { NavigationDrawer, NavigationDrawerSection, NavigationDrawerItem }
export type { NavigationDrawerItemProps }

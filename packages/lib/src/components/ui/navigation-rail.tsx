"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"

import { cn } from "cn"

import { MenuIcon, MenuOpenIcon } from "@/components/ui/icon"
import { IconButton, type IconButtonProps } from "@/components/ui/icon-button"

interface NavigationRailContextValue {
  expanded: boolean
  setExpanded: (expanded: boolean) => void
  railId: string
}

const NavigationRailContext =
  React.createContext<NavigationRailContextValue | null>(null)

/**
 * Lets a `NavigationRail` expand, and connects it to its `NavigationRailTrigger`s, wherever they
 * are on the page. Not needed for a rail that is always collapsed.
 */
function NavigationRailProvider({
  expanded: expandedProp,
  defaultExpanded = false,
  onExpandedChange,
  children,
}: {
  expanded?: boolean
  defaultExpanded?: boolean
  onExpandedChange?: (expanded: boolean) => void
  children?: React.ReactNode
}) {
  const [expandedState, setExpandedState] = React.useState(defaultExpanded)
  const expanded = expandedProp ?? expandedState
  const railId = React.useId()

  const setExpanded = React.useCallback(
    (next: boolean) => {
      setExpandedState(next)
      onExpandedChange?.(next)
    },
    [onExpandedChange]
  )

  const context = React.useMemo(
    () => ({ expanded, setExpanded, railId }),
    [expanded, setExpanded, railId]
  )

  return (
    <NavigationRailContext value={context}>{children}</NavigationRailContext>
  )
}

/** Menu button that expands and collapses the rail, and tells screen readers which it is. */
function NavigationRailTrigger({
  onClick,
  children,
  ...props
}: IconButtonProps) {
  const context = React.useContext(NavigationRailContext)
  if (!context) {
    throw new Error(
      "NavigationRailTrigger must be used within a NavigationRailProvider."
    )
  }
  const { expanded, setExpanded, railId } = context

  return (
    <IconButton
      data-slot="navigation-rail-trigger"
      aria-expanded={expanded}
      aria-controls={railId}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) setExpanded(!expanded)
      }}
      {...props}
    >
      {children ??
        (expanded ? (
          <MenuOpenIcon className="rtl:-scale-x-100" />
        ) : (
          <MenuIcon />
        ))}
    </IconButton>
  )
}

/*
 * The rail is as wide as its content, between two limits. Moving the limits animates the width,
 * which CSS cannot do for `auto`.
 */
const railWidth =
  "w-max min-w-(--navigation-rail-width) max-w-(--navigation-rail-width) transition-[min-width,max-width] motion-spatial-default [--navigation-rail-width:6rem] [&[data-expanded]:not([data-starting-style])]:max-w-90 [&[data-expanded]:not([data-starting-style])]:min-w-55"

/*
 * Collapsed content has a fixed width, so it stays in place while the rail around it is still
 * moving.
 */
const railLayout =
  "group/navigation-rail flex h-full shrink-0 flex-col gap-1 overflow-x-hidden overflow-y-auto pt-11 pb-6 [--navigation-item-width:var(--navigation-rail-width)] data-expanded:gap-0 data-expanded:[--navigation-item-width:100%]"

interface NavigationRailProps extends React.ComponentProps<"nav"> {
  "aria-label": string
  /** Expands over the page instead of beside it, and closes when a destination is chosen. */
  modal?: boolean
  /** Shows the rail only while it is expanded. It needs a `NavigationRailTrigger` outside it. */
  hideWhenCollapsed?: boolean
}

/** Side navigation for medium and larger screens. Fill it with `NavigationItem`s. */
function NavigationRail({
  modal = false,
  hideWhenCollapsed = false,
  className,
  ...props
}: NavigationRailProps) {
  const context = React.useContext(NavigationRailContext)
  const expanded = context?.expanded ?? false
  const railId = context?.railId
  const hidden = hideWhenCollapsed && !expanded

  // A hidden rail cannot keep the focus, so it goes back to the button that shows the rail.
  // Modal rails are dialogs, which do this themselves.
  React.useLayoutEffect(() => {
    if (!hidden || modal || !railId) return
    const rail = document.getElementById(railId)
    if (!rail?.contains(document.activeElement)) return
    const triggers = document.querySelectorAll<HTMLElement>(
      `[aria-controls="${railId}"]`
    )
    Array.from(triggers)
      .find((trigger) => !rail.contains(trigger))
      ?.focus()
  }, [hidden, modal, railId])

  const rail = (
    <nav
      data-slot="navigation-rail"
      id={railId}
      data-expanded={(expanded && !modal) || hideWhenCollapsed ? "" : undefined}
      inert={hidden}
      className={cn(
        railWidth,
        railLayout,
        "bg-background",
        hidden &&
          "[&[data-expanded]:not([data-starting-style])]:max-w-0 [&[data-expanded]:not([data-starting-style])]:min-w-0",
        className
      )}
      {...props}
    />
  )

  if (!modal || !context) return rail

  return (
    <>
      {!hideWhenCollapsed && rail}
      <DialogPrimitive.Root
        open={expanded}
        onOpenChange={(open) => context.setExpanded(open)}
      >
        <DialogPrimitive.Portal>
          <DialogPrimitive.Backdrop
            data-slot="navigation-rail-overlay"
            className="fixed inset-0 z-50 bg-black/50 transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none"
          />
          <DialogPrimitive.Popup
            data-slot="navigation-rail-popup"
            aria-label={props["aria-label"]}
            data-expanded={expanded || hideWhenCollapsed ? "" : undefined}
            onClick={(event) => {
              const link = (event.target as Element).closest("a")
              const opensElsewhere =
                event.metaKey || event.ctrlKey || event.shiftKey
              if (link && !opensElsewhere) context.setExpanded(false)
            }}
            className={cn(
              "fixed inset-y-0 start-0 z-50 flex overflow-hidden rounded-e-(--corner-large) bg-surface-container text-foreground shadow-md outline-none",
              hideWhenCollapsed
                ? "w-max max-w-90 min-w-55 transition-[translate] duration-300 ease-[cubic-bezier(0,0,0,1)] data-ending-style:-translate-x-full data-starting-style:-translate-x-full motion-reduce:transition-none rtl:data-ending-style:translate-x-full rtl:data-starting-style:translate-x-full"
                : railWidth
            )}
          >
            <nav
              data-slot="navigation-rail"
              data-expanded={expanded || hideWhenCollapsed ? "" : undefined}
              {...props}
              id={hideWhenCollapsed ? railId : undefined}
              className={cn(
                railLayout,
                className,
                // The popup is already in place, whatever positions the rail on the page.
                "static w-full max-w-none min-w-0 bg-transparent"
              )}
            />
          </DialogPrimitive.Popup>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </>
  )
}

/*
 * A 40px icon button gets the 56px space of a FAB, which puts its icon above the others. An
 * extended FAB shows only its icon while the rail is collapsed, and keeps its name.
 */
const railActions =
  "flex w-(--navigation-item-width) shrink-0 flex-col items-center gap-1 group-data-expanded/navigation-rail:items-start group-data-expanded/navigation-rail:px-5 *:data-[size=icon]:m-2 [&_[data-slot=fab]]:shadow-none [&_[data-slot=fab]:hover]:shadow [&_[data-slot=fab][data-size=extended]]:ms-[calc((var(--navigation-rail-width)-3.5rem)/2)] [&_[data-slot=fab][data-size=extended]]:max-w-14 [&_[data-slot=fab][data-size=extended]]:self-start [&_[data-slot=fab][data-size=extended]]:justify-start [&_[data-slot=fab][data-size=extended]]:gap-4 [&_[data-slot=fab][data-size=extended]]:overflow-hidden [&_[data-slot=fab][data-size=extended]]:transition-[max-width,gap,box-shadow] [&_[data-slot=fab][data-size=extended]]:motion-spatial-default group-data-expanded/navigation-rail:[&_[data-slot=fab][data-size=extended]]:ms-0 group-data-expanded/navigation-rail:[&_[data-slot=fab][data-size=extended]]:max-w-80 group-data-expanded/navigation-rail:[&_[data-slot=fab][data-size=extended]]:gap-2"

/** `NavigationRailTrigger` and `Fab` above the destinations. */
function NavigationRailHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="navigation-rail-header"
      className={cn(
        railActions,
        "mb-9 group-data-expanded/navigation-rail:mb-10",
        className
      )}
      {...props}
    />
  )
}

/** More destinations under a heading. Only an expanded rail shows them. */
function NavigationRailSection({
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
      data-slot="navigation-rail-section"
      className={cn(
        "hidden shrink-0 flex-col group-data-expanded/navigation-rail:flex",
        className
      )}
      {...props}
    >
      <div
        id={labelId}
        className="ps-9 pe-5 pt-3 pb-2 text-sm font-medium tracking-[0.00714em] whitespace-nowrap text-muted-foreground"
      >
        {label}
      </div>
      {children}
    </div>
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
      className={cn(railActions, "mt-auto", className)}
      {...props}
    />
  )
}

export {
  NavigationRail,
  NavigationRailFooter,
  NavigationRailHeader,
  NavigationRailProvider,
  NavigationRailSection,
  NavigationRailTrigger,
}
export type { NavigationRailProps }

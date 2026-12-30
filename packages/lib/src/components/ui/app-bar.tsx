"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "cn"

const topAppBarVariants = cva(
  // The leading button has more emphasis than the ones in `TopAppBarActions`.
  "group/top-app-bar flex w-full items-center gap-x-2 bg-background px-2 text-foreground transition-[background-color] motion-effects-default data-scrolled:bg-surface-container *:data-[variant=ghost]:not-data-disabled:text-foreground",
  {
    variants: {
      variant: {
        small: "min-h-16",
        "medium-flexible": "min-h-28 flex-wrap content-end gap-y-3 pt-3 pb-3",
        "large-flexible": "min-h-30 flex-wrap content-end gap-y-3 pt-3 pb-3",
        search: "min-h-16 gap-x-3",
        center: "min-h-16",
        medium: "min-h-28 flex-wrap content-between pt-2 pb-6",
        large: "min-h-38 flex-wrap content-between pt-2 pb-7",
      },
      align: {
        start: "",
        center: "",
      },
    },
    compoundVariants: [
      {
        // Centers the title in the bar, even when there are more buttons on one side.
        variant: ["small", "center"],
        align: "center",
        className:
          "grid grid-cols-[minmax(min-content,1fr)_minmax(0,auto)_minmax(min-content,1fr)] *:row-start-1 *:justify-self-start",
      },
    ],
    defaultVariants: {
      variant: "small",
      align: "start",
    },
  }
)

interface TopAppBarProps extends React.ComponentProps<"header"> {
  /**
   * `medium-flexible` and `large-flexible` have the title in its own row, where it can wrap.
   * `search` has a `TopAppBarSearch` in place of the title.
   *
   * Material no longer recommends `medium` and `large`, and replaced `center` with
   * `align="center"`. They still work.
   */
  variant?: VariantProps<typeof topAppBarVariants>["variant"]
  /** Position of the title, or of the text in the search bar. */
  align?: "start" | "center"
  /** Fills the bar, to set it apart from content scrolled below it. See `useScrolled`. */
  scrolled?: boolean
}

/**
 * Children in order: a leading `IconButton`, `TopAppBarTitle`, then `TopAppBarActions`. To add a
 * subtitle, put `TopAppBarTitle` and `TopAppBarSubtitle` in a `TopAppBarHeading`.
 */
function TopAppBar({
  className,
  variant = "small",
  align = variant === "center" ? "center" : "start",
  scrolled = false,
  ...props
}: TopAppBarProps) {
  return (
    <header
      data-slot="top-app-bar"
      data-variant={variant}
      data-align={align}
      data-scrolled={scrolled ? "" : undefined}
      className={cn(topAppBarVariants({ variant, align, className }))}
      {...props}
    />
  )
}

/** Whether the page is scrolled, or the element in `ref`. For the `scrolled` prop of `TopAppBar`. */
function useScrolled(ref?: React.RefObject<HTMLElement | null>) {
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const element = ref?.current
    const target = element ?? window
    const update = () =>
      setScrolled((element ? element.scrollTop : window.scrollY) > 0)

    update()
    target.addEventListener("scroll", update, { passive: true })
    return () => target.removeEventListener("scroll", update)
  }, [ref])

  return scrolled
}

/** Shared by a title on its own and the heading around a title and subtitle. */
const headingLayout =
  "min-w-0 grow first:ps-2 group-data-[align=center]/top-app-bar:col-start-2 group-data-[align=center]/top-app-bar:justify-self-center group-data-[align=center]/top-app-bar:text-center group-data-[align=center]/top-app-bar:first:pe-2 group-data-[variant$=flexible]/top-app-bar:order-last group-data-[variant$=flexible]/top-app-bar:basis-full group-data-[variant$=flexible]/top-app-bar:px-2 group-data-[variant=large]/top-app-bar:order-last group-data-[variant=large]/top-app-bar:basis-full group-data-[variant=large]/top-app-bar:px-2 group-data-[variant=medium]/top-app-bar:order-last group-data-[variant=medium]/top-app-bar:basis-full group-data-[variant=medium]/top-app-bar:px-2"

/** Holds a `TopAppBarTitle` and a `TopAppBarSubtitle`. A title on its own does not need it. */
function TopAppBarHeading({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="top-app-bar-heading"
      className={cn(
        headingLayout,
        "*:data-[slot=top-app-bar-title]:px-0",
        className
      )}
      {...props}
    />
  )
}

/** Renders an `<h1>`. Pass `render={<h2 />}` when the page already has one. */
function TopAppBarTitle({
  className,
  render,
  ...props
}: useRender.ComponentProps<"h1">) {
  return useRender({
    defaultTagName: "h1",
    render,
    props: mergeProps<"h1">(
      {
        className: cn(
          headingLayout,
          "truncate text-[1.375rem] leading-7",
          "group-data-[variant=medium-flexible]/top-app-bar:text-[1.75rem] group-data-[variant=medium-flexible]/top-app-bar:leading-9",
          "group-data-[variant=large-flexible]/top-app-bar:text-4xl group-data-[variant=large-flexible]/top-app-bar:leading-11",
          "group-data-[variant$=flexible]/top-app-bar:wrap-break-word group-data-[variant$=flexible]/top-app-bar:whitespace-normal",
          "group-data-[variant=medium]/top-app-bar:text-2xl",
          "group-data-[variant=large]/top-app-bar:text-[1.75rem] group-data-[variant=large]/top-app-bar:leading-9",
          className
        ),
      },
      props
    ),
    state: { slot: "top-app-bar-title" },
  })
}

function TopAppBarSubtitle({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="top-app-bar-subtitle"
      className={cn(
        "truncate text-xs font-medium tracking-[0.0416em] text-muted-foreground",
        "group-data-[variant=medium-flexible]/top-app-bar:mt-1 group-data-[variant=medium-flexible]/top-app-bar:text-sm group-data-[variant=medium-flexible]/top-app-bar:tracking-[0.00714em]",
        "group-data-[variant=large-flexible]/top-app-bar:mt-2 group-data-[variant=large-flexible]/top-app-bar:text-base group-data-[variant=large-flexible]/top-app-bar:tracking-[0.009375em]",
        "group-data-[variant$=flexible]/top-app-bar:whitespace-normal",
        className
      )}
      {...props}
    />
  )
}

/**
 * Place for a `SearchBar`, or a `SearchAutocomplete` that opens its results, in a `search` bar.
 * The search bar fills it up to 312px, and half of it on wide screens.
 */
function TopAppBarSearch({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="top-app-bar-search"
      className={cn(
        "flex min-w-0 grow justify-center [&_[data-slot=search-bar]]:mx-0 [&_[data-slot=search-bar]]:w-full [&_[data-slot=search-bar]]:max-w-[max(19.5rem,50%)] [&_[data-slot=search-bar]]:bg-surface-container [&_[data-slot=search-bar]]:transition-[background-color] [&_[data-slot=search-bar]]:motion-effects-default group-data-scrolled/top-app-bar:[&_[data-slot=search-bar]]:bg-surface-container-highest [&_[data-slot=search-input]:first-child]:ps-4 [&_[data-slot=search-input]:last-child]:pe-4 group-data-[align=center]/top-app-bar:[&_[data-slot=search-input]:not(:focus)]:text-center",
        className
      )}
      {...props}
    />
  )
}

function TopAppBarActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="top-app-bar-actions"
      className={cn(
        "ms-auto flex min-h-10 items-center gap-2 group-data-[align=center]/top-app-bar:col-start-3 group-data-[align=center]/top-app-bar:justify-self-end",
        className
      )}
      {...props}
    />
  )
}

/**
 * Actions at the bottom of the screen: `BottomAppBarActions`, then an optional `Fab`.
 *
 * @deprecated Material replaced the bottom app bar with the docked toolbar. Use `Toolbar`.
 */
function BottomAppBar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="bottom-app-bar"
      className={cn(
        "flex min-h-20 w-full items-center justify-between gap-2 bg-surface-container py-3 ps-2 pe-4",
        className
      )}
      {...props}
    />
  )
}

/** @deprecated Use `Toolbar`, see `BottomAppBar`. */
function BottomAppBarActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="bottom-app-bar-actions"
      className={cn("flex items-center gap-2", className)}
      {...props}
    />
  )
}

export {
  TopAppBar,
  TopAppBarActions,
  TopAppBarHeading,
  TopAppBarSearch,
  TopAppBarSubtitle,
  TopAppBarTitle,
  BottomAppBar,
  BottomAppBarActions,
  topAppBarVariants,
  useScrolled,
}
export type { TopAppBarProps }

"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "cn"

const rowClassName =
  "flex min-h-13 w-full items-center gap-3 px-4 py-2.5 text-start"

// One class list per way to be selected, because `:has()` cannot be nested.
const selectedClassName =
  "has-[[data-checked]]:bg-secondary! has-[[data-checked]]:text-secondary-foreground has-[[data-checked]]:[--list-item-corner:var(--corner-large)] has-[[data-checked]]:[--list-item-muted:var(--secondary-foreground)] has-[>[data-slot=list-item-button]:is([aria-pressed=true],[aria-current]:not([aria-current=false]))]:bg-secondary! has-[>[data-slot=list-item-button]:is([aria-pressed=true],[aria-current]:not([aria-current=false]))]:text-secondary-foreground has-[>[data-slot=list-item-button]:is([aria-pressed=true],[aria-current]:not([aria-current=false]))]:[--list-item-corner:var(--corner-large)] has-[>[data-slot=list-item-button]:is([aria-pressed=true],[aria-current]:not([aria-current=false]))]:[--list-item-muted:var(--secondary-foreground)]"

function List({
  className,
  variant = "standard",
  ...props
}: React.ComponentProps<"ul"> & {
  /**
   * `segmented` fills each item and puts a small gap between them. The items have the color of
   * the page, so place the list on a container such as `bg-surface-container`, or give them
   * another color with a class such as `*:bg-surface-container`.
   */
  variant?: "standard" | "segmented"
}) {
  return (
    // Safari drops list semantics from unstyled lists unless the role is explicit.
    <ul
      // oxlint-disable-next-line jsx-a11y/no-redundant-roles
      role="list"
      data-slot="list"
      data-variant={variant}
      className={cn(
        "group/list flex w-full flex-col py-2 data-[variant=segmented]:gap-0.5 data-[variant=segmented]:py-0",
        className
      )}
      {...props}
    />
  )
}

/**
 * One row. When it does something, put its content in a `ListItemButton`. Buttons for other
 * actions go in a `ListItemTrailing` after that one, not inside it.
 *
 * An item is selected when its `ListItemButton` has `aria-current` or `aria-pressed`, or when a
 * checkbox, radio button or switch in it is on.
 */
function ListItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="list-item"
      className={cn(
        rowClassName,
        // A state sets all corners through one variable, which wins over the item's own corners.
        "rounded-t-[var(--list-item-corner,var(--list-item-top,var(--corner-extra-small)))] rounded-b-[var(--list-item-corner,var(--list-item-bottom,var(--corner-extra-small)))] transition-[border-radius,background-color] motion-spatial-fast",
        "group-data-[variant=segmented]/list:bg-background group-data-[variant=segmented]/list:first:[--list-item-top:var(--corner-large)] group-data-[variant=segmented]/list:last:[--list-item-bottom:var(--corner-large)]",
        "has-[>[data-slot=list-item-button]]:gap-0 has-[>[data-slot=list-item-button]]:p-0 [&>[data-slot=list-item-button]~[data-slot=list-item-trailing]]:pe-1.5",
        // `:where` keeps hover weaker than the states below.
        "has-[>:where([data-slot=list-item-button]:hover:not(:disabled))]:[--list-item-corner:var(--corner-medium)] has-[>[data-slot=list-item-button]:is(:active:not(:disabled),:focus-visible)]:[--list-item-corner:var(--corner-large)]",
        selectedClassName,
        className
      )}
      {...props}
    />
  )
}

/** Fills the row. Use `render={<a href="…" />}` for a link, or `<label />` around a checkbox. */
function ListItemButton({
  className,
  render,
  ...props
}: useRender.ComponentProps<"button">) {
  return useRender({
    defaultTagName: "button",
    render,
    props: mergeProps<"button">(
      {
        className: cn(
          rowClassName,
          "relative min-w-0 grow cursor-pointer rounded-[inherit] outline-ring state-layer focus-visible:outline-2 focus-visible:-outline-offset-2 disabled:cursor-default disabled:opacity-38",
          className
        ),
      },
      render ? props : { type: "button", ...props }
    ),
    state: { slot: "list-item-button" },
  })
}

/** Icon, avatar or image at the start of the row. */
function ListItemMedia({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="list-item-media"
      className={cn(
        "flex shrink-0 items-center justify-center text-(color:--list-item-muted,var(--muted-foreground)) [--icon-size:1.25rem] *:[img]:object-cover",
        className
      )}
      {...props}
    />
  )
}

function ListItemContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="list-item-content"
      className={cn("flex min-w-0 grow flex-col", className)}
      {...props}
    />
  )
}

function ListItemTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="list-item-title"
      className={cn("type-body-large", className)}
      {...props}
    />
  )
}

function ListItemDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="list-item-description"
      className={cn(
        "type-body-medium text-(color:--list-item-muted,var(--muted-foreground))",
        className
      )}
      {...props}
    />
  )
}

/** Supporting text or a control at the end of the row. */
function ListItemTrailing({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="list-item-trailing"
      className={cn(
        "flex shrink-0 items-center type-label-small text-(color:--list-item-muted,var(--muted-foreground)) [--icon-size:1.25rem]",
        className
      )}
      {...props}
    />
  )
}

export {
  List,
  ListItem,
  ListItemButton,
  ListItemMedia,
  ListItemContent,
  ListItemTitle,
  ListItemDescription,
  ListItemTrailing,
}

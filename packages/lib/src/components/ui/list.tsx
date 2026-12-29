"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "cn"

const rowClassName =
  "flex min-h-14 w-full items-center gap-4 py-2 ps-4 pe-6 text-start"

function List({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    // Safari drops list semantics from unstyled lists unless the role is explicit.
    <ul
      // oxlint-disable-next-line jsx-a11y/no-redundant-roles
      role="list"
      data-slot="list"
      className={cn("flex w-full flex-col py-2", className)}
      {...props}
    />
  )
}

/** One row. When the whole row is a link or button, put a single `ListItemButton` inside. */
function ListItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="list-item"
      className={cn(
        rowClassName,
        "has-[>[data-slot=list-item-button]]:p-0",
        className
      )}
      {...props}
    />
  )
}

/** Interactive row. Use `render={<a href="…" />}` for a link. */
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
          "relative cursor-pointer outline-ring state-layer focus-visible:outline-2 focus-visible:-outline-offset-2 disabled:cursor-default disabled:opacity-38 aria-[current]:bg-secondary aria-[current]:text-secondary-foreground",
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
        "flex shrink-0 items-center justify-center text-muted-foreground",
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
      className={cn("text-base tracking-[0.03125em]", className)}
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
        "text-sm tracking-[0.25px] text-muted-foreground",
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
        "flex shrink-0 items-center text-[11px] leading-4 font-medium tracking-[0.045em] text-muted-foreground",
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

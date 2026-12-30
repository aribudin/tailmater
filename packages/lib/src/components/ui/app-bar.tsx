"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "cn"

const topAppBarVariants = cva(
  "group/top-app-bar flex w-full flex-wrap items-center gap-x-2 bg-surface-container-low px-2 text-foreground",
  {
    variants: {
      variant: {
        small: "min-h-16",
        center: "min-h-16",
        medium: "min-h-28 content-between pt-2 pb-6",
        large: "min-h-38 content-between pt-2 pb-7",
      },
    },
    defaultVariants: {
      variant: "small",
    },
  }
)

/**
 * Children in order: a leading `IconButton`, `TopAppBarTitle`, then `TopAppBarActions`.
 * Medium and large bars move the title to its own row.
 */
function TopAppBar({
  className,
  variant = "small",
  ...props
}: React.ComponentProps<"header"> & VariantProps<typeof topAppBarVariants>) {
  return (
    <header
      data-slot="top-app-bar"
      data-variant={variant}
      className={cn(topAppBarVariants({ variant, className }))}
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
          "min-w-0 grow truncate px-2 text-[1.375rem] leading-7",
          "group-data-[variant=center]/top-app-bar:text-center",
          "group-data-[variant=medium]/top-app-bar:order-last group-data-[variant=medium]/top-app-bar:basis-full group-data-[variant=medium]/top-app-bar:text-2xl",
          "group-data-[variant=large]/top-app-bar:order-last group-data-[variant=large]/top-app-bar:basis-full group-data-[variant=large]/top-app-bar:text-[1.75rem] group-data-[variant=large]/top-app-bar:leading-9",
          className
        ),
      },
      props
    ),
    state: { slot: "top-app-bar-title" },
  })
}

function TopAppBarActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="top-app-bar-actions"
      className={cn("ms-auto flex items-center gap-2", className)}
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
  TopAppBarTitle,
  TopAppBarActions,
  BottomAppBar,
  BottomAppBarActions,
  topAppBarVariants,
}

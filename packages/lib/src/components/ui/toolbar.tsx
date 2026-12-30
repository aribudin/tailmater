"use client"

import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { Input } from "@/components/ui/input"

/*
 * Text buttons and standard toggles have no background of their own, so they take their colors
 * from the toolbar. Selected toggles stay round, to match the ends of a floating toolbar.
 */
const toolbarVariants = cva(
  "group/toolbar flex items-center gap-3 [&_[aria-pressed=true]]:[--button-square:var(--button-round)]",
  {
    variants: {
      variant: {
        // Evenly spread on phones. From Material's medium window size on, centered with 32px
        // between the 48px targets of the buttons.
        docked:
          "min-h-16 w-full justify-between px-5 py-2 min-[600px]:justify-center min-[600px]:gap-10",
        floating: "w-fit rounded-[2rem] p-3 shadow-lg data-vertical:flex-col",
      },
      color: {
        standard:
          "bg-surface-container text-muted-foreground [&_[data-variant=default][aria-pressed=true]:not([data-disabled])]:bg-secondary [&_[data-variant=default][aria-pressed=true]:not([data-disabled])]:text-secondary-foreground [&_[data-variant=ghost]:not([data-disabled])]:text-muted-foreground",
        vibrant:
          "bg-primary-container text-primary-container-foreground [&_[data-variant=default][aria-pressed=false]:not([data-disabled])]:text-primary-container-foreground [&_[data-variant=default][aria-pressed=true]:not([data-disabled])]:bg-surface-container [&_[data-variant=default][aria-pressed=true]:not([data-disabled])]:text-foreground [&_[data-variant=ghost]:not([data-disabled])]:text-primary-container-foreground",
      },
    },
    defaultVariants: {
      variant: "docked",
      color: "standard",
    },
  }
)

/**
 * Actions for the current page. A `docked` toolbar spans the bottom of the window, and a
 * `floating` one sits above the content, optionally next to a `Fab`. It is one Tab stop, with
 * arrow keys between its items. Name it with `aria-label` when a page has several.
 */
function Toolbar({
  className,
  variant = "docked",
  color = "standard",
  ...props
}: Omit<ToolbarPrimitive.Root.Props, "color"> &
  VariantProps<typeof toolbarVariants>) {
  return (
    <ToolbarPrimitive.Root
      data-slot="toolbar"
      data-variant={variant}
      data-color={color}
      className={cn(toolbarVariants({ variant, color }), className)}
      {...props}
    />
  )
}

/**
 * Adds a button to the arrow key navigation. Pass the button itself to `render`, such as an
 * `IconButton`, `Button`, `Toggle` or `DropdownMenuTrigger`.
 */
function ToolbarButton({ ...props }: ToolbarPrimitive.Button.Props) {
  return <ToolbarPrimitive.Button data-slot="toolbar-button" {...props} />
}

/** For navigation. Style it with `buttonVariants` to look like a button. */
function ToolbarLink({ ...props }: ToolbarPrimitive.Link.Props) {
  return <ToolbarPrimitive.Link data-slot="toolbar-link" {...props} />
}

function ToolbarInput({ className, ...props }: ToolbarPrimitive.Input.Props) {
  return (
    <ToolbarPrimitive.Input
      data-slot="toolbar-input"
      render={<Input />}
      className={cn(
        "h-10 w-auto flex-1 rounded-full text-foreground",
        className
      )}
      {...props}
    />
  )
}

/** Items that belong together. Name it with `aria-label`. */
function ToolbarGroup({ className, ...props }: ToolbarPrimitive.Group.Props) {
  return (
    <ToolbarPrimitive.Group
      data-slot="toolbar-group"
      className={cn(
        "flex items-center gap-3 data-vertical:flex-col",
        className
      )}
      {...props}
    />
  )
}

function ToolbarSeparator({
  className,
  ...props
}: ToolbarPrimitive.Separator.Props) {
  return (
    <ToolbarPrimitive.Separator
      data-slot="toolbar-separator"
      className={cn(
        "shrink-0 bg-border group-data-[color=vibrant]/toolbar:bg-primary-container-foreground/38 data-horizontal:h-px data-horizontal:w-8 data-vertical:h-8 data-vertical:w-px",
        className
      )}
      {...props}
    />
  )
}

export {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
  toolbarVariants,
}

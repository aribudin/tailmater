"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"
import { type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { buttonGroupVariants, reactToPress } from "@/components/ui/button-group"
import { toggleVariants } from "@/components/ui/toggle"

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants> & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
  }
>({
  size: "default",
  variant: "default",
  shape: "round",
  orientation: "horizontal",
})

/**
 * Toggles that share a value. With `spacing={0}` they form a connected `ButtonGroup`, Material's
 * replacement for the segmented button.
 */
function ToggleGroup({
  className,
  variant,
  size,
  shape,
  spacing,
  orientation = "horizontal",
  required = false,
  onValueChange,
  children,
  ...props
}: ToggleGroupPrimitive.Props &
  VariantProps<typeof toggleVariants> & {
    /** The space between the items, on Tailwind's scale. By default it depends on the size. */
    spacing?: number
    orientation?: "horizontal" | "vertical"
    /** Keeps at least one item selected. */
    required?: boolean
  }) {
  const isConnected = spacing === 0
  const isReactive = !isConnected && orientation === "horizontal"

  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      orientation={orientation}
      style={{ "--gap": spacing } as React.CSSProperties}
      className={cn(
        "group/toggle-group",
        buttonGroupVariants({
          variant: isConnected ? "connected" : "standard",
          orientation,
        }),
        spacing && "gap-[--spacing(var(--gap))]",
        className
      )}
      onValueChange={(value, eventDetails) => {
        if (required && value.length === 0) {
          eventDetails.cancel()
          return
        }
        onValueChange?.(value, eventDetails)
      }}
      {...mergeProps<typeof ToggleGroupPrimitive>(
        { onPointerDown: isReactive ? reactToPress : undefined },
        props
      )}
    >
      <ToggleGroupContext.Provider
        value={{ variant, size, shape, spacing, orientation }}
      >
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  )
}

function ToggleGroupItem({
  className,
  children,
  variant = "default",
  size = "default",
  shape = "round",
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  const context = React.useContext(ToggleGroupContext)

  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      data-variant={context.variant || variant}
      data-size={context.size || size}
      data-spacing={context.spacing}
      className={cn(
        "shrink-0 focus:z-10 focus-visible:z-10",
        toggleVariants({
          variant: context.variant || variant,
          size: context.size || size,
          shape: context.shape || shape,
        }),
        className
      )}
      {...props}
    >
      {children}
    </TogglePrimitive>
  )
}

export { ToggleGroup, ToggleGroupItem }

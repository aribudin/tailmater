"use client"

import * as React from "react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ChevronDownIcon } from "@/components/ui/icon"

/**
 * `corners` replaces the inner corners of a connected `ButtonGroup`. `offset` moves the arrow
 * towards the straight side of its button, where it looks centered.
 */
const sizes = {
  xs: {
    icon: "icon-xs",
    corners:
      "[--button-inner-pressed:var(--corner-small)] [--button-inner:var(--corner-extra-small)]",
    action: "pe-2.5",
    trigger: "w-12 [--icon-size:22px] [--offset:1px]",
  },
  sm: {
    icon: "icon-sm",
    corners:
      "[--button-inner-pressed:var(--corner-small)] [--button-inner:var(--corner-extra-small)]",
    action: "pe-2.5",
    trigger: "w-12 [--icon-size:22px] [--offset:1px]",
  },
  default: {
    icon: "icon",
    corners:
      "[--button-inner-pressed:var(--corner-medium)] [--button-inner:var(--corner-extra-small)]",
    action: "pe-3",
    trigger: "w-12 [--icon-size:22px] [--offset:1px]",
  },
  lg: {
    icon: "icon-lg",
    corners:
      "[--button-inner-pressed:var(--corner-medium)] [--button-inner:var(--corner-extra-small)]",
    action: "",
    trigger: "[--icon-size:26px] [--offset:2px]",
  },
  xl: {
    icon: "icon-xl",
    corners:
      "[--button-inner-pressed:var(--corner-large-increased)] [--button-inner:var(--corner-small)]",
    action: "",
    trigger: "[--icon-size:38px] [--offset:3px]",
  },
  "2xl": {
    icon: "icon-2xl",
    corners:
      "[--button-inner-pressed:var(--corner-large-increased)] [--button-inner:var(--corner-medium)]",
    action: "",
    trigger: "[--icon-size:50px] [--offset:6px]",
  },
} as const

const hoverCorners = "hover:[--button-inner:var(--button-inner-pressed)]"

type SplitButtonStyle = {
  variant?: "default" | "elevated" | "secondary" | "outline" | "destructive"
  size?: keyof typeof sizes
}

const SplitButtonContext = React.createContext<Required<SplitButtonStyle>>({
  variant: "default",
  size: "default",
})

/** A main action joined to a button that opens a menu of related actions. */
function SplitButton({
  variant = "default",
  size = "default",
  ...props
}: Omit<React.ComponentProps<typeof ButtonGroup>, "variant" | "orientation"> &
  SplitButtonStyle) {
  return (
    <SplitButtonContext.Provider value={{ variant, size }}>
      <ButtonGroup data-slot="split-button" variant="connected" {...props} />
    </SplitButtonContext.Provider>
  )
}

function SplitButtonAction({
  className,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "variant" | "size" | "shape">) {
  const { variant, size } = React.useContext(SplitButtonContext)

  return (
    <Button
      data-slot="split-button-action"
      variant={variant}
      size={size}
      className={cn(
        sizes[size].corners,
        hoverCorners,
        sizes[size].action,
        className
      )}
      {...props}
    />
  )
}

/** Put it in a `DropdownMenu`, before the `DropdownMenuContent`. */
function SplitButtonTrigger({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof DropdownMenuTrigger>,
  "render" | "children"
> & {
  /** Says what the menu adds to the main action, such as "More ways to send". */
  "aria-label": string
}) {
  const { variant, size } = React.useContext(SplitButtonContext)

  return (
    <DropdownMenuTrigger
      data-slot="split-button-trigger"
      render={<Button variant={variant} size={sizes[size].icon} />}
      className={cn(
        "group/split-button-trigger grow-0! data-popup-open:after:opacity-10 data-popup-open:[--button-inner:var(--button-round)]",
        sizes[size].corners,
        hoverCorners,
        sizes[size].trigger,
        className
      )}
      {...props}
    >
      {/* Material asks for its standard motion here, which does not overshoot. */}
      <ChevronDownIcon className="-translate-x-(--offset) transition-[rotate,translate] duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-data-popup-open/split-button-trigger:translate-x-0 group-data-popup-open/split-button-trigger:rotate-180 motion-reduce:transition-none rtl:translate-x-(--offset)" />
    </DropdownMenuTrigger>
  )
}

export { SplitButton, SplitButtonAction, SplitButtonTrigger }

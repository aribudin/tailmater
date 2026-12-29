import * as React from "react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"

type IconButtonProps = Omit<React.ComponentProps<typeof Button>, "size"> & {
  size?: "xs" | "sm" | "default" | "lg"
  /** The button has no visible text, so it needs an accessible name. */
  "aria-label": string
}

const sizes = {
  xs: "icon-xs",
  sm: "icon-sm",
  default: "icon",
  lg: "icon-lg",
} as const

/** `Button` in an icon size, with Material's neutral icon color and a required name. */
function IconButton({
  className,
  variant = "ghost",
  size = "default",
  ...props
}: IconButtonProps) {
  return (
    <Button
      data-slot="icon-button"
      variant={variant}
      size={sizes[size]}
      className={cn(
        (variant === "ghost" || variant === "outline") &&
          "text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export { IconButton }
export type { IconButtonProps }

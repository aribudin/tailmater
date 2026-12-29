import * as React from "react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"

type IconButtonProps = Omit<React.ComponentProps<typeof Button>, "size"> & {
  size?: keyof typeof sizes
  /** Narrow and wide versions keep the height of their size. */
  width?: "narrow" | "default" | "wide"
  /** The button has no visible text, so it needs an accessible name. */
  "aria-label": string
}

const sizes = {
  xs: { size: "icon-xs", narrow: "w-7", default: "", wide: "w-10" },
  sm: { size: "icon-sm", narrow: "w-7", default: "", wide: "w-10" },
  default: { size: "icon", narrow: "w-8", default: "", wide: "w-13" },
  lg: { size: "icon-lg", narrow: "w-12", default: "", wide: "w-18" },
  xl: { size: "icon-xl", narrow: "w-16", default: "", wide: "w-32" },
  "2xl": { size: "icon-2xl", narrow: "w-26", default: "", wide: "w-46" },
} as const

/** `Button` in an icon size, with Material's neutral icon color and a required name. */
function IconButton({
  className,
  variant = "ghost",
  size = "default",
  width = "default",
  ...props
}: IconButtonProps) {
  return (
    <Button
      data-slot="icon-button"
      variant={variant}
      size={sizes[size].size}
      className={cn(
        variant === "ghost" && "text-muted-foreground",
        sizes[size][width],
        className
      )}
      {...props}
    />
  )
}

export { IconButton }
export type { IconButtonProps }

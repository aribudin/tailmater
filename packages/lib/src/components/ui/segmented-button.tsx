"use client"

import * as React from "react"
import { cn } from "cn"

import { CheckIcon } from "@/components/ui/icon"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

/**
 * Joined `ToggleGroup` in which one option stays selected unless `multiple` is set. Give the
 * group an `aria-label`.
 *
 * @deprecated Material replaced segmented buttons with the connected button group. Use
 * `<ToggleGroup spacing={0} variant="secondary" required>`.
 */
function SegmentedButton({
  className,
  multiple = false,
  ...props
}: Omit<
  React.ComponentProps<typeof ToggleGroup>,
  "variant" | "shape" | "spacing" | "required"
>) {
  return (
    <ToggleGroup
      data-slot="segmented-button"
      variant="outline"
      spacing={0}
      multiple={multiple}
      required={!multiple}
      className={cn("gap-0", className)}
      {...props}
    />
  )
}

/** @deprecated Use `ToggleGroupItem`, see `SegmentedButton`. */
function SegmentedButtonItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupItem>) {
  return (
    <ToggleGroupItem
      className={cn(
        "rounded-none border-input px-6 text-foreground group-data-horizontal/toggle-group:not-first:border-s-0 group-data-horizontal/toggle-group:first:rounded-s-full group-data-horizontal/toggle-group:last:rounded-e-full group-data-vertical/toggle-group:not-first:border-t-0 group-data-vertical/toggle-group:first:rounded-t-(--corner-large) group-data-vertical/toggle-group:last:rounded-b-(--corner-large) aria-pressed:border-input aria-pressed:bg-secondary aria-pressed:text-secondary-foreground",
        className
      )}
      {...props}
    >
      <CheckIcon className="hidden size-[18px] group-aria-pressed/toggle:block" />
      {children}
    </ToggleGroupItem>
  )
}

export { SegmentedButton, SegmentedButtonItem }

"use client"

import * as React from "react"
import { cn } from "cn"

import { CheckIcon } from "@/components/ui/icon"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

/**
 * Joined `ToggleGroup` in which one option stays selected unless `multiple` is set, as
 * Material requires for single-select segmented buttons. Give the group an `aria-label`.
 */
function SegmentedButton({
  multiple = false,
  onValueChange,
  ...props
}: Omit<
  React.ComponentProps<typeof ToggleGroup>,
  "variant" | "shape" | "spacing"
>) {
  return (
    <ToggleGroup
      data-slot="segmented-button"
      variant="outline"
      spacing={0}
      multiple={multiple}
      onValueChange={(value, eventDetails) => {
        if (!multiple && value.length === 0) {
          eventDetails.cancel()
          return
        }
        onValueChange?.(value, eventDetails)
      }}
      {...props}
    />
  )
}

function SegmentedButtonItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupItem>) {
  return (
    <ToggleGroupItem
      className={cn(
        "border-input px-6 text-foreground aria-pressed:border-input aria-pressed:bg-secondary aria-pressed:text-secondary-foreground",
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

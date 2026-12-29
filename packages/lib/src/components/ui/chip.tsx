import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { Toggle } from "@base-ui/react/toggle"

import { CheckIcon, XIcon } from "@/components/ui/icon"
import { cn } from "cn"

const chipClassName =
  "relative inline-flex h-8 shrink-0 items-center gap-2 rounded-lg border border-input px-3 text-sm font-medium tracking-[0.00714em] whitespace-nowrap text-foreground outline-ring select-none"

const interactiveClassName =
  "cursor-pointer transition-colors state-layer focus-visible:outline-2 focus-visible:outline-offset-2 data-disabled:cursor-default data-disabled:border-foreground/12 data-disabled:text-foreground/38"

/** Assist or suggestion chip: a compact button. */
function Chip({ className, ...props }: ButtonPrimitive.Props) {
  return (
    <ButtonPrimitive
      data-slot="chip"
      className={cn(chipClassName, interactiveClassName, className)}
      {...props}
    />
  )
}

/** Chip that turns a filter on or off. */
function FilterChip({ className, children, ...props }: Toggle.Props) {
  return (
    <Toggle
      data-slot="filter-chip"
      className={cn(
        "group/filter-chip",
        chipClassName,
        interactiveClassName,
        "data-pressed:border-transparent data-pressed:bg-secondary data-pressed:text-secondary-foreground",
        className
      )}
      {...props}
    >
      <CheckIcon className="hidden size-[18px] group-data-pressed/filter-chip:block" />
      {children}
    </Toggle>
  )
}

interface InputChipProps extends React.ComponentProps<"span"> {
  onRemove: () => void
  /** Accessible name of the remove button, e.g. "Remove Ada Lovelace". */
  removeLabel: string
  disabled?: boolean
}

/** Chip for something the user entered, with a button to remove it. */
function InputChip({
  className,
  children,
  onRemove,
  removeLabel,
  disabled,
  ...props
}: InputChipProps) {
  return (
    <span
      data-slot="input-chip"
      className={cn(
        chipClassName,
        "pe-1",
        disabled && "text-foreground/38",
        className
      )}
      {...props}
    >
      {children}
      <ButtonPrimitive
        aria-label={removeLabel}
        disabled={disabled}
        onClick={onRemove}
        className="relative inline-flex size-6 cursor-pointer items-center justify-center rounded-full outline-ring state-layer focus-visible:outline-2 data-disabled:cursor-default"
      >
        <XIcon className="size-[18px]" />
      </ButtonPrimitive>
    </span>
  )
}

export { Chip, FilterChip, InputChip }
export type { InputChipProps }

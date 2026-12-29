import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { Toggle } from "@base-ui/react/toggle"

import { CheckIcon, XIcon } from "@/components/ui/icon"
import { cn } from "cn"

const chipClassName =
  "relative inline-flex h-8 shrink-0 items-center gap-2 rounded-(--corner-small) border border-border px-3 text-sm font-medium tracking-[0.00714em] whitespace-nowrap outline-ring select-none"

const interactiveClassName =
  "cursor-pointer transition-colors motion-effects-fast state-layer focus-visible:outline-2 focus-visible:outline-offset-2 data-disabled:cursor-default data-disabled:border-foreground/12 data-disabled:text-foreground/38"

/** Assist or suggestion chip: a compact button. */
function Chip({ className, ...props }: ButtonPrimitive.Props) {
  return (
    <ButtonPrimitive
      data-slot="chip"
      className={cn(
        chipClassName,
        interactiveClassName,
        "text-foreground",
        className
      )}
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
        "text-muted-foreground data-pressed:border-transparent data-pressed:bg-secondary data-pressed:text-secondary-foreground",
        className
      )}
      {...props}
    >
      <CheckIcon className="hidden size-[18px] group-data-pressed/filter-chip:block" />
      {children}
    </Toggle>
  )
}

interface InputChipProps
  extends
    React.ComponentProps<"span">,
    Pick<Toggle.Props, "pressed" | "defaultPressed" | "onPressedChange"> {
  onRemove: () => void
  /** Accessible name of the remove button, e.g. "Remove Ada Lovelace". */
  removeLabel: string
  /** Picture of a person. Makes the chip fully rounded. */
  avatar?: React.ReactNode
  /** Icon at the start of the chip. */
  icon?: React.ReactNode
  disabled?: boolean
}

/**
 * Chip for something the user entered, with a button to remove it. It can also be selected
 * when `pressed`, `defaultPressed` or `onPressedChange` is set.
 */
function InputChip({
  className,
  children,
  onRemove,
  removeLabel,
  avatar,
  icon,
  pressed,
  defaultPressed,
  onPressedChange,
  disabled,
  ...props
}: InputChipProps) {
  const isSelectable =
    pressed !== undefined ||
    defaultPressed !== undefined ||
    onPressedChange !== undefined

  const content = (
    <>
      {avatar ? (
        <span className="flex size-6 shrink-0 overflow-hidden rounded-full *:size-full [&_[data-slot=avatar-fallback]]:text-xs">
          {avatar}
        </span>
      ) : (
        icon && (
          <span className="flex shrink-0 group-has-data-pressed/input-chip:text-primary [&_[data-slot=icon]]:text-lg [&_svg]:size-[18px]">
            {icon}
          </span>
        )
      )}
      {children}
    </>
  )

  return (
    <span
      data-slot="input-chip"
      className={cn(
        "group/input-chip",
        chipClassName,
        "pe-1 text-muted-foreground transition-colors motion-effects-fast has-data-pressed:border-transparent has-data-pressed:bg-secondary has-data-pressed:text-secondary-foreground has-[[data-slot=input-chip-toggle]:focus-visible]:outline-2 has-[[data-slot=input-chip-toggle]:focus-visible]:outline-offset-2",
        icon && "ps-2",
        avatar && "rounded-full ps-1",
        disabled && "border-foreground/12 text-foreground/38",
        className
      )}
      {...props}
    >
      {isSelectable ? (
        // Not positioned, so its state layer and 48px target cover the whole chip.
        <Toggle
          data-slot="input-chip-toggle"
          pressed={pressed}
          defaultPressed={defaultPressed}
          onPressedChange={onPressedChange}
          disabled={disabled}
          className="inline-flex h-full cursor-pointer items-center gap-2 rounded-[inherit] state-layer outline-none before:absolute before:inset-x-0 before:-inset-y-[9px] data-disabled:cursor-default"
        >
          {content}
        </Toggle>
      ) : (
        content
      )}
      <ButtonPrimitive
        aria-label={removeLabel}
        disabled={disabled}
        onClick={onRemove}
        className="relative inline-flex size-6 cursor-pointer items-center justify-center rounded-full outline-ring state-layer before:absolute before:-inset-y-3 before:-start-2 before:-end-4 focus-visible:outline-2 data-disabled:cursor-default"
      >
        <XIcon className="size-[18px]" />
      </ButtonPrimitive>
    </span>
  )
}

export { Chip, FilterChip, InputChip }
export type { InputChipProps }

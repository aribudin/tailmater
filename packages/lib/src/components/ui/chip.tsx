"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { Toggle } from "@base-ui/react/toggle"
import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar"

import { CheckIcon, XIcon } from "@/components/ui/icon"
import { cn } from "cn"

/*
 * The corners change through a variable, as in `Button`. `--chip-round` is half the height
 * instead of `rounded-full`, because a radius that large would jump instead of animating.
 */
const chipClassName =
  "relative inline-flex h-8 shrink-0 items-center gap-1 rounded-(--chip-corner) border border-border text-sm font-medium tracking-[0.00714em] whitespace-nowrap outline-ring transition-[color,background-color,border-color,border-radius] motion-effects-default select-none [--chip-corner:var(--corner-medium)] [--chip-round:16px] [--icon-size:18px] [&_svg:not([class*='size-'])]:size-(--icon-size)"

// On touch screens `before` extends the target to Material's 48px.
const interactiveClassName =
  "cursor-pointer state-layer pointer-coarse:before:absolute pointer-coarse:before:top-1/2 pointer-coarse:before:left-1/2 pointer-coarse:before:size-full pointer-coarse:before:min-h-12 pointer-coarse:before:min-w-12 pointer-coarse:before:-translate-1/2 focus-visible:outline-2 focus-visible:outline-offset-2 data-disabled:cursor-default data-disabled:border-foreground/10 data-disabled:text-foreground/38"

const ChipGroupContext = React.createContext(false)

/**
 * Chips that belong together. The group is one Tab stop, with arrow keys between its chips.
 * Name it with `aria-label` or `aria-labelledby`.
 */
function ChipGroup({
  className,
  ...props
}: Omit<ToolbarPrimitive.Root.Props, "disabled" | "orientation">) {
  return (
    <ChipGroupContext.Provider value={true}>
      <ToolbarPrimitive.Root
        data-slot="chip-group"
        className={cn(
          // On touch screens, rows are further apart so that the 48px targets do not overlap.
          "flex flex-wrap items-center gap-2 pointer-coarse:gap-y-4",
          className
        )}
        {...props}
      />
    </ChipGroupContext.Provider>
  )
}

/** Adds a button of a chip to the arrow keys of the `ChipGroup` around it, if there is one. */
function ChipGroupItem({
  children,
  disabled,
}: {
  children: React.ReactElement
  disabled?: boolean
}) {
  const isInGroup = React.useContext(ChipGroupContext)
  if (!isInGroup) return children
  return (
    <ToolbarPrimitive.Button
      render={children}
      disabled={disabled}
      focusableWhenDisabled={false}
    />
  )
}

/**
 * Assist or suggestion chip: a compact button.
 *
 * @deprecated Material 3 Expressive replaces these chips with extra-small square buttons. Use
 * `<Button size="sm" shape="square" variant="outline">`, or `variant="elevated"` on top of an
 * image.
 */
function Chip({ className, ...props }: ButtonPrimitive.Props) {
  return (
    <ChipGroupItem disabled={props.disabled}>
      <ButtonPrimitive
        data-slot="chip"
        className={cn(
          chipClassName,
          interactiveClassName,
          "gap-2 px-3 text-foreground [--chip-corner:var(--corner-small)]",
          className
        )}
        {...props}
      />
    </ChipGroupItem>
  )
}

interface FilterChipProps extends Toggle.Props {
  /** Icon at the start of the chip. A check takes its place while the chip is selected. */
  icon?: React.ReactNode
}

/** Chip that turns a filter on or off. */
function FilterChip({ className, children, icon, ...props }: FilterChipProps) {
  return (
    <ChipGroupItem disabled={props.disabled}>
      <Toggle
        data-slot="filter-chip"
        className={cn(
          "group/filter-chip",
          chipClassName,
          interactiveClassName,
          "px-4 text-muted-foreground active:[--chip-corner:var(--corner-small)] data-pressed:border-transparent data-pressed:bg-secondary data-pressed:ps-2 data-pressed:text-secondary-foreground data-pressed:not-active:[--chip-corner:var(--chip-round)] data-disabled:data-pressed:border-transparent data-disabled:data-pressed:bg-foreground/12 data-disabled:data-pressed:text-foreground/38",
          icon && "ps-2",
          className
        )}
        {...props}
      >
        <CheckIcon className="hidden size-[18px] group-data-pressed/filter-chip:block" />
        {icon && (
          <span className="flex shrink-0 group-data-pressed/filter-chip:hidden">
            {icon}
          </span>
        )}
        {children}
      </Toggle>
    </ChipGroupItem>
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
 * Keeps the keyboard position when a focused chip goes away, by moving the focus to the next
 * chip, or to the previous one after the last. This waits until the chip is really gone, because
 * `onRemove` may ask for confirmation first.
 */
function useFocusAfterRemoval(
  buttonRef: React.RefObject<HTMLButtonElement | null>
) {
  React.useLayoutEffect(() => {
    const chip = buttonRef.current?.closest('[data-slot="input-chip"]')
    return () => {
      if (!chip?.contains(document.activeElement)) return
      const chips = Array.from(
        chip.parentElement?.querySelectorAll('[data-slot="input-chip"]') ?? []
      ).filter(
        (other) => other === chip || other.querySelector("button:enabled")
      )
      const index = chips.indexOf(chip)
      const neighbor = chips[index + 1] ?? chips[index - 1]
      queueMicrotask(() => {
        // The app may have moved the focus somewhere better.
        if (document.activeElement !== document.body) return
        neighbor?.querySelector<HTMLElement>("button:enabled")?.focus()
      })
    }
  }, [buttonRef])
}

/**
 * Chip for something the user entered, with a button to remove it. Delete and Backspace remove
 * it too. It can also be selected when `pressed`, `defaultPressed` or `onPressedChange` is set.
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
  const removeRef = React.useRef<HTMLButtonElement>(null)
  useFocusAfterRemoval(removeRef)

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key !== "Delete" && event.key !== "Backspace") return
    event.preventDefault()
    onRemove()
  }

  const isSelectable =
    pressed !== undefined ||
    defaultPressed !== undefined ||
    onPressedChange !== undefined

  const content = (
    <>
      {avatar ? (
        <span className="flex size-6 shrink-0 overflow-hidden rounded-full *:size-full *:object-cover [&_[data-slot=avatar-fallback]]:text-xs">
          {avatar}
        </span>
      ) : (
        icon && <span className="flex shrink-0">{icon}</span>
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
        "ps-3 pe-1 text-muted-foreground has-data-pressed:border-transparent has-data-pressed:bg-secondary has-data-pressed:text-secondary-foreground has-data-pressed:[--chip-corner:var(--chip-round)] has-[[data-slot=input-chip-toggle]:active]:[--chip-corner:var(--corner-small)] has-[[data-slot=input-chip-toggle]:focus-visible]:outline-2 has-[[data-slot=input-chip-toggle]:focus-visible]:outline-offset-2",
        // Leaves room for two 48px targets.
        isSelectable && "min-w-22 justify-between",
        icon && "ps-2",
        // Chips for people stay round in every state.
        avatar && "rounded-(--chip-round) ps-1",
        disabled &&
          "border-foreground/10 text-foreground/38 has-data-pressed:bg-foreground/12 has-data-pressed:text-foreground/38",
        className
      )}
      {...props}
    >
      {isSelectable ? (
        // Not positioned, so its state layer and 48px target cover the whole chip.
        <ChipGroupItem disabled={disabled}>
          <Toggle
            data-slot="input-chip-toggle"
            pressed={pressed}
            defaultPressed={defaultPressed}
            onPressedChange={onPressedChange}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            className="inline-flex h-full cursor-pointer items-center gap-1 rounded-[inherit] state-layer outline-none before:absolute before:inset-x-0 before:-inset-y-[9px] data-disabled:cursor-default"
          >
            {content}
          </Toggle>
        </ChipGroupItem>
      ) : (
        content
      )}
      <ChipGroupItem disabled={disabled}>
        <ButtonPrimitive
          ref={removeRef}
          aria-label={removeLabel}
          disabled={disabled}
          onClick={onRemove}
          onKeyDown={handleKeyDown}
          className="relative -ms-[3px] inline-flex size-6 cursor-pointer items-center justify-center rounded-full outline-ring state-layer before:absolute before:-inset-y-3 before:-start-2 before:-end-4 focus-visible:outline-2 data-disabled:cursor-default"
        >
          <XIcon className="size-[18px]" />
        </ButtonPrimitive>
      </ChipGroupItem>
    </span>
  )
}

export { Chip, ChipGroup, FilterChip, InputChip }
export type { FilterChipProps, InputChipProps }

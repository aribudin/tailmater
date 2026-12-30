"use client"

import * as React from "react"
import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox"
import { cn } from "cn"

import { ArrowDropDownIcon, CheckIcon, XIcon } from "@/components/ui/icon"
import { IconButton } from "@/components/ui/icon-button"
import { TextField, type TextFieldProps } from "@/components/ui/text-field"

const Combobox = ComboboxPrimitive.Root

function ComboboxValue({ ...props }: ComboboxPrimitive.Value.Props) {
  return <ComboboxPrimitive.Value data-slot="combobox-value" {...props} />
}

function ComboboxTrigger({
  className,
  children,
  ...props
}: ComboboxPrimitive.Trigger.Props) {
  return (
    <ComboboxPrimitive.Trigger
      data-slot="combobox-trigger"
      className={cn("group/combobox-trigger", className)}
      {...props}
    >
      {children}
      <ArrowDropDownIcon className="pointer-events-none size-6 shrink-0 text-muted-foreground transition-transform motion-spatial-fast group-data-popup-open/combobox-trigger:rotate-180 motion-reduce:transition-none" />
    </ComboboxPrimitive.Trigger>
  )
}

function ComboboxClear({ className, ...props }: ComboboxPrimitive.Clear.Props) {
  return (
    <ComboboxPrimitive.Clear
      data-slot="combobox-clear"
      render={<IconButton aria-label="Clear" />}
      className={cn(className)}
      {...props}
    >
      <XIcon className="pointer-events-none" />
    </ComboboxPrimitive.Clear>
  )
}

/** `TextField` that filters the list. `className` applies to the field's wrapper. */
function ComboboxInput({
  className,
  children,
  disabled = false,
  showTrigger = true,
  showClear = false,
  label,
  variant,
  description,
  error,
  leading,
  ...props
}: Omit<ComboboxPrimitive.Input.Props, "className" | "render"> &
  Pick<
    TextFieldProps,
    "className" | "label" | "variant" | "description" | "error" | "leading"
  > & {
    showTrigger?: boolean
    showClear?: boolean
  }) {
  const hasTrailing = showTrigger || showClear || Boolean(children)

  return (
    <ComboboxPrimitive.Input
      disabled={disabled}
      // The input reads this from a field around it, but this field is inside it.
      aria-invalid={error ? true : undefined}
      render={
        <TextField
          className={className}
          label={label}
          variant={variant}
          description={description}
          error={error}
          leading={leading}
          container={<ComboboxPrimitive.InputGroup />}
          trailing={
            hasTrailing && (
              <span className="-me-2 flex items-center">
                {showTrigger && (
                  <ComboboxTrigger
                    // Base UI would name it after the field, just like the input.
                    aria-labelledby={undefined}
                    render={<IconButton aria-label="Show options" />}
                    className="group-has-data-[slot=combobox-clear]/text-field:hidden"
                    disabled={disabled}
                  />
                )}
                {showClear && <ComboboxClear disabled={disabled} />}
                {children}
              </span>
            )
          }
        />
      }
      {...props}
    />
  )
}

function ComboboxContent({
  className,
  side = "bottom",
  sideOffset = 4,
  align = "start",
  alignOffset = 0,
  anchor,
  ...props
}: ComboboxPrimitive.Popup.Props &
  Pick<
    ComboboxPrimitive.Positioner.Props,
    "side" | "align" | "sideOffset" | "alignOffset" | "anchor"
  >) {
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="isolate z-50 outline-none"
      >
        <ComboboxPrimitive.Popup
          data-slot="combobox-content"
          data-chips={!!anchor}
          className={cn(
            "group/combobox-content relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-28 origin-(--transform-origin) overflow-hidden rounded-(--corner-large) bg-surface-container-low text-popover-foreground shadow-md transition-[scale,opacity] outline-none motion-spatial-fast data-ending-style:scale-80 data-ending-style:opacity-0 data-ending-style:motion-effects-fast data-starting-style:scale-80 data-starting-style:opacity-0 motion-reduce:data-ending-style:scale-100 motion-reduce:data-starting-style:scale-100",
            className
          )}
          {...props}
        />
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  )
}

function ComboboxList({ className, ...props }: ComboboxPrimitive.List.Props) {
  return (
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      className={cn(
        "max-h-[min(--spacing(72),var(--available-height))] scroll-py-1 overflow-y-auto overscroll-contain px-1 outline-none",
        className
      )}
      {...props}
    />
  )
}

function ComboboxItem({
  className,
  children,
  ...props
}: ComboboxPrimitive.Item.Props) {
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      // `data-selected:` from shadcn's styles only matches `data-selected="true"`.
      className={cn(
        "relative my-1 flex min-h-11 cursor-default items-center gap-2 rounded-(--corner-extra-small) py-2 ps-3 pe-10 type-label-large outline-hidden transition-[border-radius,background-color] motion-spatial-fast select-none state-layer [--icon-size:1.25rem] before:absolute before:inset-x-0 before:-inset-y-0.5 first:rounded-t-[var(--combobox-item-top,var(--corner-medium))] last:rounded-b-[var(--combobox-item-bottom,var(--corner-medium))] data-disabled:pointer-events-none data-disabled:opacity-38 data-[selected]:rounded-(--corner-medium)! data-[selected]:bg-tertiary-container data-[selected]:text-tertiary-container-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-(--icon-size)",
        className
      )}
      {...props}
    >
      {children}
      <ComboboxPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute end-3 flex items-center justify-center" />
        }
      >
        <CheckIcon />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  )
}

function ComboboxGroup({ className, ...props }: ComboboxPrimitive.Group.Props) {
  return (
    <ComboboxPrimitive.Group
      data-slot="combobox-group"
      className={cn(
        "not-first:[--combobox-item-top:var(--corner-extra-small)] not-last:[--combobox-item-bottom:var(--corner-extra-small)]",
        className
      )}
      {...props}
    />
  )
}

function ComboboxLabel({
  className,
  ...props
}: ComboboxPrimitive.GroupLabel.Props) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-label"
      className={cn(
        "mt-0.5 -mb-0.5 flex min-h-8 items-center px-3 type-label-large text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function ComboboxCollection({ ...props }: ComboboxPrimitive.Collection.Props) {
  return (
    <ComboboxPrimitive.Collection data-slot="combobox-collection" {...props} />
  )
}

function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props) {
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={cn(
        "hidden min-h-12 w-full items-center px-4 text-sm text-muted-foreground group-data-empty/combobox-content:flex",
        className
      )}
      {...props}
    />
  )
}

function ComboboxSeparator({
  className,
  ...props
}: ComboboxPrimitive.Separator.Props) {
  return (
    <ComboboxPrimitive.Separator
      data-slot="combobox-separator"
      className={cn("mx-2 my-1.5 h-px bg-border", className)}
      {...props}
    />
  )
}

function ComboboxChips({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof ComboboxPrimitive.Chips> &
  ComboboxPrimitive.Chips.Props) {
  return (
    <ComboboxPrimitive.Chips
      data-slot="combobox-chips"
      className={cn(
        "flex min-h-14 flex-wrap items-center gap-2 rounded-(--corner-large) border border-input px-4 py-2 text-base tracking-[0.03125em] outline-ring transition-colors motion-effects-fast focus-within:outline-2 focus-within:-outline-offset-2 hover:bg-foreground/8 has-aria-invalid:border-destructive has-aria-invalid:outline-destructive has-data-[slot=combobox-chip]:ps-3",
        className
      )}
      {...props}
    />
  )
}

function ComboboxChip({
  className,
  children,
  showRemove = true,
  removeLabel = typeof children === "string" ? `Remove ${children}` : "Remove",
  ...props
}: ComboboxPrimitive.Chip.Props & {
  showRemove?: boolean
  /** Accessible name of the remove button. Set it when the chip holds more than text. */
  removeLabel?: string
}) {
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      className={cn(
        "flex h-8 w-fit items-center justify-center gap-1 rounded-(--corner-medium) border border-border px-3 text-sm font-medium tracking-[0.00714em] whitespace-nowrap text-muted-foreground outline-ring focus-visible:outline-2 focus-visible:outline-offset-2 has-disabled:pointer-events-none has-disabled:opacity-38 has-data-[slot=combobox-chip-remove]:pe-1",
        className
      )}
      {...props}
    >
      {children}
      {showRemove && (
        <ComboboxPrimitive.ChipRemove
          aria-label={removeLabel}
          className="relative -ms-[3px] inline-flex size-6 cursor-pointer items-center justify-center rounded-full outline-ring state-layer focus-visible:outline-2"
          data-slot="combobox-chip-remove"
        >
          <XIcon className="pointer-events-none size-[18px]" />
        </ComboboxPrimitive.ChipRemove>
      )}
    </ComboboxPrimitive.Chip>
  )
}

function ComboboxChipsInput({
  className,
  ...props
}: ComboboxPrimitive.Input.Props) {
  return (
    <ComboboxPrimitive.Input
      data-slot="combobox-chip-input"
      className={cn(
        "min-w-16 flex-1 bg-transparent caret-primary outline-none placeholder:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function useComboboxAnchor() {
  return React.useRef<HTMLDivElement | null>(null)
}

export {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxCollection,
  ComboboxEmpty,
  ComboboxSeparator,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
}

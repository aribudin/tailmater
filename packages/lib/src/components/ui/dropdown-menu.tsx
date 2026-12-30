"use client"

import * as React from "react"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import { cn } from "cn"
import { ArrowDropDownIcon, CheckIcon } from "@/components/ui/icon"

/** Colors for the items of a menu. They are variables so that groups and items can share them. */
const menuColors = {
  standard:
    "[--menu-border:var(--border)] [--menu-foreground:var(--popover-foreground)] [--menu-muted:var(--muted-foreground)] [--menu-selected-foreground:var(--tertiary-container-foreground)] [--menu-selected:var(--tertiary-container)] [--menu:var(--surface-container-low)]",
  vibrant:
    "[--menu-border:color-mix(in_oklab,var(--tertiary-container-foreground)_24%,transparent)] [--menu-foreground:var(--tertiary-container-foreground)] [--menu-muted:var(--tertiary-container-foreground)] [--menu-selected-foreground:var(--tertiary-foreground)] [--menu-selected:var(--tertiary)] [--menu:var(--tertiary-container)]",
}

/** Lets groups and submenus follow the menu they are in, also through a portal. */
const MenuContext = React.createContext<{
  color: keyof typeof menuColors
  grouped: boolean
}>({ color: "standard", grouped: false })

/*
 * Items are 44px high and 4px apart. `before:` extends each one over half of the space around
 * it, so the pointer never falls between two items. The outer corners of the first and last item
 * follow those of the menu, unless a group says there is more above or below it.
 */
const itemClassName =
  "relative my-1 flex min-h-11 cursor-default items-center gap-2 rounded-(--corner-extra-small) px-3 py-2 type-label-large outline-ring transition-[border-radius,background-color] motion-spatial-fast select-none state-layer [--icon-size:1.25rem] before:absolute before:inset-x-0 before:-inset-y-0.5 first:rounded-t-[var(--menu-item-top,var(--corner-medium))] last:rounded-b-[var(--menu-item-bottom,var(--corner-medium))] focus-visible:outline-2 data-disabled:pointer-events-none data-disabled:opacity-38 data-inset:ps-10 [&_:is(svg,[data-slot=icon])]:text-(color:--menu-muted) [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-(--icon-size)"

// The first and last item set their corners with a stronger selector, hence the `!`.
const selectedClassName =
  "ps-10 data-checked:rounded-(--corner-medium)! data-checked:bg-(--menu-selected) data-checked:text-(color:--menu-selected-foreground) data-checked:[--menu-muted:var(--menu-selected-foreground)]"

function DropdownMenu({ ...props }: MenuPrimitive.Root.Props) {
  return <MenuPrimitive.Root data-slot="dropdown-menu" {...props} />
}

function DropdownMenuPortal({ ...props }: MenuPrimitive.Portal.Props) {
  return <MenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />
}

function DropdownMenuTrigger({ ...props }: MenuPrimitive.Trigger.Props) {
  return <MenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />
}

function DropdownMenuContent({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  color,
  grouped = false,
  className,
  children,
  ...props
}: Omit<MenuPrimitive.Popup.Props, "color"> &
  Pick<
    MenuPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  > & {
    /** `vibrant` stands out more, so use it sparingly. Submenus follow the menu they are in. */
    color?: "standard" | "vibrant"
    /**
     * Puts a gap between groups. Every item then goes in a `DropdownMenuGroup` or
     * `DropdownMenuRadioGroup`. For menus that scroll, Material asks for separators instead.
     */
    grouped?: boolean
  }) {
  const parent = React.useContext(MenuContext)
  const menuColor = color ?? parent.color
  const context = React.useMemo(
    () => ({ color: menuColor, grouped }),
    [menuColor, grouped]
  )

  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        className="isolate z-50 outline-none"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
      >
        <MenuPrimitive.Popup
          data-slot="dropdown-menu-content"
          className={cn(
            "z-50 max-h-(--available-height) w-max max-w-[min(17.5rem,var(--available-width))] min-w-[max(7rem,var(--anchor-width))] origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-(--menu-corner) text-(color:--menu-foreground) transition-[scale,opacity,border-radius] outline-none motion-spatial-fast data-closed:overflow-hidden data-ending-style:scale-80 data-ending-style:opacity-0 data-ending-style:motion-effects-fast data-starting-style:scale-80 data-starting-style:opacity-0 motion-reduce:data-ending-style:scale-100 motion-reduce:data-starting-style:scale-100",
            // A menu gets smaller corners while one of its submenus is open.
            "[--menu-corner:var(--corner-large)] has-[[data-slot=dropdown-menu-sub-trigger][data-popup-open]]:[--menu-corner:var(--corner-small)]",
            menuColors[menuColor],
            grouped
              ? // The groups have the background. A `box-shadow` on them would be cut off here.
                "flex flex-col gap-0.5 filter-[drop-shadow(0_1px_2px_rgb(0_0_0/0.3))_drop-shadow(0_2px_6px_rgb(0_0_0/0.15))]"
              : "bg-(--menu) px-1 shadow-md",
            className
          )}
          {...props}
        >
          <MenuContext.Provider value={context}>
            {children}
          </MenuContext.Provider>
        </MenuPrimitive.Popup>
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  )
}

/** Classes for a group, and the context for groups inside it. */
function useMenuGroup() {
  const { color, grouped } = React.useContext(MenuContext)
  const context = React.useMemo(() => ({ color, grouped: false }), [color])

  return {
    context,
    className: grouped
      ? "flow-root shrink-0 rounded-(--corner-small) bg-(--menu) px-1 transition-[border-radius] motion-spatial-fast first:rounded-t-(--menu-corner) last:rounded-b-(--menu-corner)"
      : "not-first:[--menu-item-top:var(--corner-extra-small)] not-last:[--menu-item-bottom:var(--corner-extra-small)]",
  }
}

function DropdownMenuGroup({
  className,
  children,
  ...props
}: MenuPrimitive.Group.Props) {
  const group = useMenuGroup()

  return (
    <MenuPrimitive.Group
      data-slot="dropdown-menu-group"
      className={cn(group.className, className)}
      {...props}
    >
      <MenuContext.Provider value={group.context}>
        {children}
      </MenuContext.Provider>
    </MenuPrimitive.Group>
  )
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: MenuPrimitive.GroupLabel.Props & {
  inset?: boolean
}) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(
        "mt-0.5 -mb-0.5 flex min-h-8 items-center px-3 type-label-large text-(color:--menu-muted) data-inset:ps-10",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: MenuPrimitive.Item.Props & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "group/dropdown-menu-item",
        itemClassName,
        "data-[variant=destructive]:text-destructive data-[variant=destructive]:[--menu-muted:var(--destructive)]",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuSub({ ...props }: MenuPrimitive.SubmenuRoot.Props) {
  return <MenuPrimitive.SubmenuRoot data-slot="dropdown-menu-sub" {...props} />
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: MenuPrimitive.SubmenuTrigger.Props & {
  inset?: boolean
}) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        itemClassName,
        "data-popup-open:after:opacity-8",
        className
      )}
      {...props}
    >
      {children}
      <ArrowDropDownIcon className="ms-auto -rotate-90 rtl:rotate-90" />
    </MenuPrimitive.SubmenuTrigger>
  )
}

function DropdownMenuSubContent({
  align = "start",
  alignOffset = 0,
  side = "right",
  sideOffset = 0,
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuContent>) {
  return (
    <DropdownMenuContent
      data-slot="dropdown-menu-sub-content"
      className={cn("min-w-28", className)}
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  )
}

function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}: MenuPrimitive.CheckboxItem.Props & {
  inset?: boolean
}) {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      data-inset={inset}
      className={cn(itemClassName, selectedClassName, className)}
      checked={checked}
      {...props}
    >
      <span
        className="pointer-events-none absolute start-3 flex items-center justify-center"
        data-slot="dropdown-menu-checkbox-item-indicator"
      >
        <MenuPrimitive.CheckboxItemIndicator>
          <CheckIcon />
        </MenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </MenuPrimitive.CheckboxItem>
  )
}

function DropdownMenuRadioGroup({
  className,
  children,
  ...props
}: MenuPrimitive.RadioGroup.Props) {
  const group = useMenuGroup()

  return (
    <MenuPrimitive.RadioGroup
      data-slot="dropdown-menu-radio-group"
      className={cn(group.className, className)}
      {...props}
    >
      <MenuContext.Provider value={group.context}>
        {children}
      </MenuContext.Provider>
    </MenuPrimitive.RadioGroup>
  )
}

function DropdownMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: MenuPrimitive.RadioItem.Props & {
  inset?: boolean
}) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={inset}
      className={cn(itemClassName, selectedClassName, className)}
      {...props}
    >
      <span
        className="pointer-events-none absolute start-3 flex items-center justify-center"
        data-slot="dropdown-menu-radio-item-indicator"
      >
        <MenuPrimitive.RadioItemIndicator>
          <CheckIcon />
        </MenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </MenuPrimitive.RadioItem>
  )
}

function DropdownMenuSeparator({
  className,
  ...props
}: MenuPrimitive.Separator.Props) {
  return (
    <MenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn("mx-2 my-1.5 h-px bg-(--menu-border)", className)}
      {...props}
    />
  )
}

function DropdownMenuShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn(
        "ms-auto ps-2 type-label-large text-(color:--menu-muted)",
        className
      )}
      {...props}
    />
  )
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
}

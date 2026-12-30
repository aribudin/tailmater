"use client"

import * as React from "react"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import { cn } from "cn"

import { Fab, type FabProps } from "@/components/ui/fab"
import { XIcon } from "@/components/ui/icon"

/** Material pairs both FAB colors of a set with the same close button and items. */
const colorSets = {
  primary: {
    close: "data-popup-open:bg-primary data-popup-open:text-primary-foreground",
    item: "bg-primary-container text-primary-container-foreground",
  },
  secondary: {
    close:
      "data-popup-open:bg-secondary-strong data-popup-open:text-secondary-strong-foreground",
    item: "bg-secondary text-secondary-foreground",
  },
  tertiary: {
    close:
      "data-popup-open:bg-tertiary data-popup-open:text-tertiary-foreground",
    item: "bg-tertiary-container text-tertiary-container-foreground",
  },
}

type FabMenuVariant =
  | keyof typeof colorSets
  | `${keyof typeof colorSets}-container`

const FabMenuContext = React.createContext<FabMenuVariant>("primary-container")

function useFabMenu() {
  const variant = React.useContext(FabMenuContext)
  const colorSet = variant.replace("-container", "") as keyof typeof colorSets

  return { variant, colors: colorSets[colorSet] }
}

/** Two to six related actions that open from a FAB. */
function FabMenu({
  variant = "primary-container",
  ...props
}: MenuPrimitive.Root.Props & {
  /** The color of the FAB. The close button and the items get the colors that go with it. */
  variant?: FabMenuVariant
}) {
  return (
    <FabMenuContext.Provider value={variant}>
      <MenuPrimitive.Root data-slot="fab-menu" {...props} />
    </FabMenuContext.Provider>
  )
}

/*
 * The close button is always 56px and takes the top trailing corner of the FAB. The margins make
 * up for the difference in size, so nothing around the FAB moves.
 */
const closeButtonMargins = {
  sm: "data-popup-open:ms-[-1rem] data-popup-open:mb-[-1rem]",
  default: "",
  md: "data-popup-open:ms-6 data-popup-open:mb-6",
  lg: "data-popup-open:ms-10 data-popup-open:mb-10",
}

type FabMenuTriggerProps = Omit<
  MenuPrimitive.Trigger.Props,
  "aria-label" | "render"
> &
  // Material does not open this menu from an extended FAB.
  Pick<Extract<FabProps, { "aria-label": string }>, "aria-label" | "size">

/** The FAB, which turns into the close button. Name it after the menu, e.g. "Create". */
function FabMenuTrigger({
  className,
  size,
  children,
  "aria-label": ariaLabel,
  ...props
}: FabMenuTriggerProps) {
  const { variant, colors } = useFabMenu()

  return (
    <MenuPrimitive.Trigger
      data-slot="fab-menu-trigger"
      className={cn(
        // Not `rounded-full`, because a radius that large would jump instead of animating.
        "group/fab-menu-trigger transition-[width,height,margin,border-radius,background-color,color,box-shadow] motion-spatial-fast! data-popup-open:size-14 data-popup-open:rounded-(--corner-extra-large)",
        closeButtonMargins[size ?? "default"],
        colors.close,
        className
      )}
      render={<Fab variant={variant} size={size} aria-label={ariaLabel} />}
      {...props}
    >
      <span className="grid place-items-center *:[grid-area:1/1]">
        <span className="flex transition-opacity motion-effects-fast group-data-popup-open/fab-menu-trigger:opacity-0">
          {children}
        </span>
        <XIcon className="size-5 opacity-0 transition-opacity motion-effects-fast group-data-popup-open/fab-menu-trigger:opacity-100" />
      </span>
    </MenuPrimitive.Trigger>
  )
}

function FabMenuContent({ className, ...props }: MenuPrimitive.Popup.Props) {
  return (
    <MenuPrimitive.Portal>
      {/* The popup has 8px of padding, so that it does not cut off the focus outline of an item
          when it scrolls. It is also the 8px between the items and the close button. */}
      <MenuPrimitive.Positioner
        className="pointer-events-none isolate z-50 outline-none"
        side="top"
        align="end"
        alignOffset={-8}
        collisionPadding={0}
      >
        <MenuPrimitive.Popup
          data-slot="fab-menu-content"
          className={cn(
            // Only the items take the pointer, also in the positioner: a click next to a short one closes the menu.
            "group/fab-menu-content pointer-events-none flex max-h-(--available-height) max-w-(--available-width) flex-col items-end gap-1 overflow-y-auto p-2 transition-opacity outline-none motion-effects-default data-ending-style:opacity-0 data-starting-style:opacity-0",
            className
          )}
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  )
}

function FabMenuItem({ className, ...props }: MenuPrimitive.Item.Props) {
  const { colors } = useFabMenu()

  return (
    <MenuPrimitive.Item
      data-slot="fab-menu-item"
      className={cn(
        "pointer-events-auto relative flex min-h-14 shrink-0 cursor-pointer items-center gap-2 rounded-(--corner-extra-large) px-6 py-2 type-title-medium outline-ring select-none state-layer [--icon-size:1.5rem] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 data-disabled:cursor-default data-disabled:opacity-38 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-(--icon-size)",
        // Items grow from the trailing edge, the one next to the FAB first. When open, the clip is
        // 8px outside of the item to leave the focus outline visible.
        "transition-[clip-path] motion-spatial-fast [clip-path:inset(-8px_round_36px)] group-data-starting-style/fab-menu-content:[clip-path:inset(0_0_0_100%_round_28px)] group-data-ending-style/fab-menu-content:[clip-path:inset(0_0_0_100%_round_28px)] rtl:group-data-starting-style/fab-menu-content:[clip-path:inset(0_100%_0_0_round_28px)] rtl:group-data-ending-style/fab-menu-content:[clip-path:inset(0_100%_0_0_round_28px)]",
        "nth-last-2:delay-35 nth-last-3:delay-70 nth-last-4:delay-105 nth-last-5:delay-140 nth-last-6:delay-175 group-data-ending-style/fab-menu-content:delay-0! motion-reduce:delay-0!",
        colors.item,
        className
      )}
      {...props}
    />
  )
}

export { FabMenu, FabMenuContent, FabMenuItem, FabMenuTrigger }
export type { FabMenuVariant }

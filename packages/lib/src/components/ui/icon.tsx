import * as React from "react"

import { cn } from "cn"

interface IconProps extends Omit<React.ComponentProps<"span">, "children"> {
  /** Material Symbols ligature, e.g. `"add"`. */
  children: string
  /** Use the filled style. */
  filled?: boolean
}

/**
 * Material Symbols icon. Needs the "Material Symbols Outlined" variable font on the page.
 * Always hidden from assistive technology: name the control that contains it instead.
 */
function Icon({ className, children, filled, style, ...props }: IconProps) {
  return (
    <span
      data-slot="icon"
      translate="no"
      className={cn(
        "inline-block size-[1em] shrink-0 overflow-hidden text-[length:var(--icon-size,1.5rem)] font-normal tracking-normal whitespace-nowrap normal-case select-none [direction:ltr] [font-feature-settings:'liga']",
        className
      )}
      style={{
        // Not a class: overriding the size with `text-*` would reset the line height too.
        lineHeight: 1,
        fontFamily: '"Material Symbols Outlined"',
        fontVariationSettings: `"FILL" ${filled ? 1 : "var(--icon-fill, 0)"}, "wght" 400, "GRAD" 0, "opsz" 24`,
        ...style,
      }}
      {...props}
      aria-hidden
    >
      {children}
    </span>
  )
}

/*
 * Icons the components draw themselves. They carry the names that shadcn/ui imports from
 * lucide-react, so its files work here by changing only the import. They are inline SVG, so
 * a checkbox or close button never depends on the icon font having loaded.
 */
function createIcon(path: string) {
  return function SvgIcon(props: React.ComponentProps<"svg">) {
    return (
      <svg
        width={24}
        height={24}
        viewBox="0 0 24 24"
        fill="currentColor"
        {...props}
        aria-hidden
      >
        <path d={path} />
      </svg>
    )
  }
}

const ArrowLeftIcon = createIcon(
  "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z"
)
const CheckIcon = createIcon(
  "M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
)
const MenuIcon = createIcon("M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z")
const MenuOpenIcon = createIcon(
  "M3 18h13v-2H3v2zm0-5h10v-2H3v2zm0-7v2h13V6H3zm18 9.59L17.42 12 21 8.41 19.59 7l-5 5 5 5L21 15.59z"
)
const MinusIcon = createIcon("M19 13H5v-2h14z")
const XIcon = createIcon(
  "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
)
const ChevronDownIcon = createIcon(
  "M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"
)
// Lucide has no filled arrow, so this one keeps its Material name.
const ArrowDropDownIcon = createIcon("m7 10 5 5 5-5z")
const ChevronUpIcon = createIcon(
  "m12 8-6 6 1.41 1.41L12 10.83l4.59 4.58L18 14z"
)
const ChevronRightIcon = createIcon(
  "M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"
)
const CircleCheckIcon = createIcon(
  "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
)
const InfoIcon = createIcon(
  "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"
)
const TriangleAlertIcon = createIcon(
  "M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"
)
const OctagonXIcon = createIcon(
  "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"
)
const Loader2Icon = createIcon(
  "M12 4V2C6.48 2 2 6.48 2 12h2c0-4.42 3.58-8 8-8z"
)

export {
  Icon,
  ArrowDropDownIcon,
  ArrowLeftIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  MenuIcon,
  MenuOpenIcon,
  MinusIcon,
  OctagonXIcon,
  TriangleAlertIcon,
  XIcon,
}
export type { IconProps }

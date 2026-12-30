import * as React from "react"
import { cn } from "cn"

/** Material badge for an icon corner: shows its children, or a small dot when it has none. */
function NotificationBadge({
  className,
  children,
  label,
  ...props
}: React.ComponentProps<"span"> & {
  /**
   * What the badge means, e.g. "3 unread messages". Screen readers get this instead of the
   * bare count, and it is the only way they learn about a dot.
   */
  label: string
}) {
  const isDot = children === undefined || children === null

  return (
    <span
      data-slot="notification-badge"
      data-dot={isDot ? "" : undefined}
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-destructive text-destructive-foreground",
        isDot
          ? "size-1.5"
          : "h-4 min-w-4 px-1 text-[11px] leading-none font-medium tracking-[0.045em]",
        className
      )}
      {...props}
    >
      <span aria-hidden>{children}</span>
      <span className="sr-only">{label}</span>
    </span>
  )
}

export { NotificationBadge }

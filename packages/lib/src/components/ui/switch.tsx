"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cn } from "cn"

import { CheckIcon, XIcon } from "@/components/ui/icon"

function Switch({
  className,
  size = "default",
  showIcons = true,
  ...props
}: SwitchPrimitive.Root.Props & {
  size?: "sm" | "default"
  /** Show a check or cross inside the handle. */
  showIcons?: boolean
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 cursor-pointer items-center rounded-full border-2 border-input bg-surface-container-highest outline-ring focus-visible:outline-2 focus-visible:outline-offset-2 transition-colors motion-effects-fast aria-invalid:border-destructive data-[size=default]:h-8 data-[size=default]:w-13 data-[size=sm]:h-6 data-[size=sm]:w-10 data-checked:border-primary data-checked:bg-primary data-disabled:cursor-default data-disabled:opacity-38",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        data-icons={showIcons}
        className="pointer-events-none relative flex size-(--thumb) translate-x-(--thumb-x) items-center justify-center rounded-full bg-input text-surface-container-highest transition-all motion-spatial-fast group-data-[size=default]/switch:[--thumb-x:2px] group-data-[size=default]/switch:[--thumb:24px] group-data-[size=sm]/switch:[--thumb-x:2px] group-data-[size=sm]/switch:[--thumb:16px] group-data-[size=default]/switch:data-[icons=false]:data-unchecked:[--thumb-x:6px] group-data-[size=default]/switch:data-[icons=false]:data-unchecked:[--thumb:16px] group-data-[size=sm]/switch:data-[icons=false]:data-unchecked:[--thumb-x:4px] group-data-[size=sm]/switch:data-[icons=false]:data-unchecked:[--thumb:12px] after:absolute after:-inset-2 after:rounded-full after:bg-foreground after:opacity-0 after:transition-opacity group-hover/switch:after:opacity-8 group-focus-visible/switch:after:opacity-12 group-data-checked/switch:after:bg-primary group-data-disabled/switch:after:opacity-0 data-checked:bg-primary-foreground data-checked:text-primary group-data-[size=default]/switch:data-checked:[--thumb-x:22px] group-data-[size=sm]/switch:data-checked:[--thumb-x:18px] rtl:-translate-x-(--thumb-x) [&>svg]:size-2/3"
      >
        {showIcons && (
          <>
            <XIcon className="group-data-checked/switch:hidden" />
            <CheckIcon className="hidden group-data-checked/switch:block" />
          </>
        )}
      </SwitchPrimitive.Thumb>
    </SwitchPrimitive.Root>
  )
}

export { Switch }

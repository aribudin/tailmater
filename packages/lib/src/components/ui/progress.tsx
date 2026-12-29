"use client"

import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cn } from "cn"

function Progress({
  className,
  children,
  value,
  min = 0,
  ...props
}: ProgressPrimitive.Root.Props) {
  return (
    <ProgressPrimitive.Root
      value={value}
      min={min}
      data-slot="progress"
      className={cn("flex flex-wrap gap-3", className)}
      {...props}
    >
      {children}
      <ProgressTrack>
        {/* The smallest progress shows as a dot, but no progress shows nothing. */}
        <ProgressIndicator
          className={cn(value !== null && value <= min && "min-w-0")}
        />
      </ProgressTrack>
    </ProgressPrimitive.Root>
  )
}

function ProgressTrack({ className, ...props }: ProgressPrimitive.Track.Props) {
  return (
    <ProgressPrimitive.Track
      className={cn(
        "relative flex h-1 w-full items-center overflow-hidden rounded-full data-indeterminate:bg-secondary",
        // Marks the end of the track, which has little contrast with the page.
        "not-data-indeterminate:after:absolute not-data-indeterminate:after:end-0 not-data-indeterminate:after:size-1 not-data-indeterminate:after:rounded-full not-data-indeterminate:after:bg-primary",
        className
      )}
      data-slot="progress-track"
      {...props}
    />
  )
}

function ProgressIndicator({
  className,
  ...props
}: ProgressPrimitive.Indicator.Props) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn(
        "relative h-full min-w-1 rounded-full bg-primary transition-all data-indeterminate:w-full data-indeterminate:bg-transparent",
        // The rest of the track, 4px away from the indicator. `ProgressTrack` cuts it off.
        "not-data-indeterminate:after:absolute not-data-indeterminate:after:inset-y-0 not-data-indeterminate:after:start-[calc(100%+min(100%,4px))] not-data-indeterminate:after:w-[9999px] not-data-indeterminate:after:rounded-full not-data-indeterminate:after:bg-secondary",
        "data-indeterminate:before:absolute data-indeterminate:before:inset-y-0 data-indeterminate:before:animate-progress-linear-primary data-indeterminate:before:rounded-full data-indeterminate:before:bg-primary",
        "data-indeterminate:after:absolute data-indeterminate:after:inset-y-0 data-indeterminate:after:animate-progress-linear-secondary data-indeterminate:after:rounded-full data-indeterminate:after:bg-primary",
        className
      )}
      {...props}
    />
  )
}

function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props) {
  return (
    <ProgressPrimitive.Label
      className={cn("text-sm font-medium", className)}
      data-slot="progress-label"
      {...props}
    />
  )
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      className={cn(
        "ml-auto text-sm text-muted-foreground tabular-nums",
        className
      )}
      data-slot="progress-value"
      {...props}
    />
  )
}

export {
  Progress,
  ProgressTrack,
  ProgressIndicator,
  ProgressLabel,
  ProgressValue,
}

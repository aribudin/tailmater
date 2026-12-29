import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cn } from "cn"

type CircularProgressProps = Omit<
  ProgressPrimitive.Root.Props,
  "value" | "children"
> & {
  /** Omit (or pass `null`) while the amount of progress is unknown. */
  value?: number | null
  /** What is in progress, e.g. "Uploading photo". */
  "aria-label": string
}

/**
 * Space between the ends of the indicator and the track, as a percentage of the circle.
 * It covers two round line ends of 2px and the visible gap.
 */
const GAP = 6.37

function CircularProgress({
  className,
  value = null,
  min = 0,
  max = 100,
  ...props
}: CircularProgressProps) {
  const isIndeterminate = value === null
  // pathLength normalizes the circumference to 100, so percentages map directly to dashes.
  const percent = isIndeterminate ? 0 : ((value - min) / (max - min)) * 100
  const gap = Math.min(percent, GAP)
  const trackLength = 100 - percent - 2 * gap

  return (
    <ProgressPrimitive.Root
      data-slot="circular-progress"
      value={value}
      min={min}
      max={max}
      className={cn("inline-block size-10", className)}
      {...props}
    >
      <svg
        viewBox="0 0 40 40"
        fill="none"
        strokeWidth="4"
        strokeLinecap="round"
        aria-hidden
        className={cn(
          "size-full",
          isIndeterminate ? "animate-[spin_2s_linear_infinite]" : "-rotate-90"
        )}
      >
        <g
          className={cn(
            "origin-center",
            isIndeterminate && "animate-progress-circular-rotate"
          )}
        >
          {(isIndeterminate || trackLength > 0) && (
            <circle
              cx="20"
              cy="20"
              r="18"
              pathLength="100"
              strokeDasharray={
                isIndeterminate ? undefined : `${trackLength} 100`
              }
              strokeDashoffset={isIndeterminate ? undefined : -(percent + gap)}
              className={cn(
                "stroke-secondary",
                isIndeterminate
                  ? "animate-progress-circular-track"
                  : "transition-[stroke-dasharray,stroke-dashoffset] duration-300"
              )}
            />
          )}
          {(isIndeterminate || percent > 0) && (
            <circle
              cx="20"
              cy="20"
              r="18"
              pathLength="100"
              strokeDasharray={isIndeterminate ? undefined : `${percent} 100`}
              className={cn(
                "stroke-primary",
                isIndeterminate
                  ? "animate-progress-circular"
                  : "transition-[stroke-dasharray] duration-300"
              )}
            />
          )}
        </g>
      </svg>
    </ProgressPrimitive.Root>
  )
}

export { CircularProgress }

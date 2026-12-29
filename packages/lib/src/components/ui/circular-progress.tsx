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

function CircularProgress({
  className,
  value = null,
  min = 0,
  max = 100,
  ...props
}: CircularProgressProps) {
  // pathLength normalizes the circumference to 100, so percentages map directly to dashes.
  const percent = value === null ? 0 : ((value - min) / (max - min)) * 100

  return (
    <ProgressPrimitive.Root
      data-slot="circular-progress"
      value={value}
      min={min}
      max={max}
      className={cn("inline-block size-12", className)}
      {...props}
    >
      <svg
        viewBox="0 0 48 48"
        fill="none"
        strokeWidth="4"
        strokeLinecap="round"
        aria-hidden
        className={cn(
          "size-full",
          value === null ? "animate-spin" : "-rotate-90"
        )}
      >
        {value !== null && (
          <circle cx="24" cy="24" r="20" className="stroke-secondary" />
        )}
        {(value === null || percent > 0) && (
          <circle
            cx="24"
            cy="24"
            r="20"
            pathLength="100"
            strokeDasharray={value === null ? undefined : `${percent} 100`}
            className={cn(
              "stroke-primary",
              value === null
                ? "animate-progress-circular"
                : "transition-[stroke-dasharray] duration-300"
            )}
          />
        )}
      </svg>
    </ProgressPrimitive.Root>
  )
}

export { CircularProgress }

import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cn } from "cn"

import { ProgressWave } from "@/components/ui/progress-wave"

type CircularProgressProps = Omit<
  ProgressPrimitive.Root.Props,
  "value" | "children"
> & {
  /** Omit (or pass `null`) while the amount of progress is unknown. */
  value?: number | null
  /** What is in progress, e.g. "Uploading photo". */
  "aria-label": string
  /** `wavy` makes a long wait feel less static. Use `flat` in small sizes, such as in a button. */
  shape?: "flat" | "wavy"
  /** Width of the line in pixels, at the default size. It scales with the indicator. */
  thickness?: number
}

const WAVES = 9
const AMPLITUDE = 1.6
/** From the center to the middle of the line. */
const RADIUS = { flat: 18, wavy: 20.4 }

/**
 * A circle with waves, as curves of a quarter wave each. It starts one wave early, to have room
 * for the movement of the waves.
 */
function circlePath(amplitude: number) {
  const step = (2 * Math.PI) / WAVES / 4
  const points = Array.from({ length: (WAVES + 1) * 4 + 1 }, (_, i) => {
    const angle = (i - 4) * step
    const [sin, cos] = [Math.sin(angle), Math.cos(angle)]
    const radius = RADIUS.wavy - amplitude * Math.sin(WAVES * angle)
    const slope = -amplitude * WAVES * Math.cos(WAVES * angle)
    return {
      x: radius * cos,
      y: radius * sin,
      // The direction of the curve, as far as the control points are from the point.
      dx: ((slope * cos - radius * sin) * step) / 3,
      dy: ((slope * sin + radius * cos) * step) / 3,
    }
  })
  const format = (...numbers: number[]) =>
    numbers.map((number) => number.toFixed(2)).join(" ")

  return points
    .map((point, i) => {
      const last = points[i - 1]
      return last
        ? `C${format(last.x + last.dx, last.y + last.dy, point.x - point.dx, point.y - point.dy, point.x, point.y)}`
        : `M${format(point.x, point.y)}`
    })
    .join("")
}

const flatPath = circlePath(0)
const wavyPath = circlePath(AMPLITUDE)

function CircularProgress({
  className,
  style,
  value = null,
  min = 0,
  max = 100,
  shape = "flat",
  thickness = 4,
  ...props
}: CircularProgressProps) {
  const isIndeterminate = value === null
  const isWavy = shape === "wavy"
  const radius = RADIUS[shape]
  const size = 2 * radius + thickness + (isWavy ? 2 * AMPLITUDE : 0)

  // pathLength normalizes the circumference to 100, so percentages map directly to dashes.
  const percent = isIndeterminate ? 0 : ((value - min) / (max - min)) * 100
  // Between the ends of the indicator and the track are half a round line end each and 4px.
  const fullGap = ((thickness + 4) / (2 * Math.PI * radius)) * 100
  const gap = Math.min(percent, fullGap)
  const trackLength = 100 - percent - 2 * gap

  const indicatorProps = {
    strokeDasharray: isIndeterminate ? undefined : `${percent} 100`,
    className: cn(
      "stroke-primary",
      isIndeterminate
        ? "animate-progress-circular"
        : "transition-[stroke-dasharray] duration-300"
    ),
  }

  return (
    <ProgressPrimitive.Root
      data-slot="circular-progress"
      data-shape={shape}
      value={value}
      min={min}
      max={max}
      className={cn("inline-block size-(--circular-progress-size)", className)}
      style={(state) =>
        ({
          "--circular-progress-size": `${size}px`,
          "--circular-progress-gap": `${fullGap}px`,
          ...(typeof style === "function" ? style(state) : style),
        }) as React.CSSProperties
      }
      {...props}
    >
      <svg
        viewBox={[-size / 2, -size / 2, size, size].join(" ")}
        fill="none"
        strokeWidth={thickness}
        strokeLinecap="round"
        aria-hidden
        className={cn(
          "size-full",
          isIndeterminate ? "animate-[spin_2s_linear_infinite]" : "-rotate-90"
        )}
      >
        <g
          className={cn(isIndeterminate && "animate-progress-circular-rotate")}
        >
          {(isIndeterminate || trackLength > 0) && (
            <circle
              r={radius}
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
          {(isIndeterminate || percent > 0) &&
            (isWavy ? (
              <g className="animate-progress-wave motion-reduce:animate-none">
                <ProgressWave
                  flatPath={flatPath}
                  wavyPath={wavyPath}
                  // Material flattens the wave at both ends.
                  wavy={isIndeterminate || (percent > 10 && percent < 95)}
                  pathLength={(100 * (WAVES + 1)) / WAVES}
                  style={{
                    // The waves turn, and the start of the dash moves back to stay in place.
                    rotate: `calc(${360 / WAVES}deg * var(--progress-wave-phase))`,
                    strokeDashoffset: `calc(${-100 / WAVES}px * (1 - var(--progress-wave-phase)))`,
                  }}
                  {...indicatorProps}
                />
              </g>
            ) : (
              <circle r={radius} pathLength="100" {...indicatorProps} />
            ))}
        </g>
      </svg>
    </ProgressPrimitive.Root>
  )
}

export { CircularProgress }

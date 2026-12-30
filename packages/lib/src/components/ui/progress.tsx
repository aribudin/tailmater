"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cn } from "cn"

import { ProgressWave } from "@/components/ui/progress-wave"

function Progress({
  className,
  style,
  children,
  value,
  min = 0,
  max = 100,
  shape = "flat",
  thickness = 4,
  ...props
}: ProgressPrimitive.Root.Props & {
  /** `wavy` makes a long wait feel less static. */
  shape?: "flat" | "wavy"
  /** Height of the line in pixels. */
  thickness?: number
}) {
  const isWavy = shape === "wavy"
  const progress = value === null ? null : (value - min) / (max - min)

  return (
    <ProgressPrimitive.Root
      value={value}
      min={min}
      max={max}
      data-slot="progress"
      data-shape={shape}
      className={cn("flex flex-wrap gap-3", className)}
      style={(state) => ({
        "--progress-thickness": `${thickness}px`,
        ...(typeof style === "function" ? style(state) : style),
      })}
      {...props}
    >
      {children}
      <ProgressTrack
        className={cn(isWavy && "h-[calc(var(--progress-thickness)+6px)]")}
      >
        <ProgressIndicator
          className={cn(
            // The smallest progress shows as a dot, but no progress shows nothing.
            progress !== null && progress <= 0 && "min-w-0",
            isWavy &&
              "bg-transparent not-data-indeterminate:after:inset-y-[3px]"
          )}
        >
          {progress === null ? (
            <IndeterminateLines isWavy={isWavy} />
          ) : (
            isWavy && (
              <LineContainer>
                <Wave
                  wavelength={40}
                  // Material flattens the wave at both ends.
                  wavy={progress > 0.1 && progress < 0.95}
                  style={lineBetween("0px", "100cqw", 40)}
                />
              </LineContainer>
            )
          )}
        </ProgressIndicator>
      </ProgressTrack>
    </ProgressPrimitive.Root>
  )
}

/** Fills the indicator. In the lines, `100cqw` is its width, also while that is animated. */
function LineContainer({ children }: { children: React.ReactNode }) {
  return (
    <span className="@container absolute inset-0 rtl:-scale-x-100">
      <svg
        fill="none"
        strokeLinecap="round"
        aria-hidden
        className="absolute inset-0 size-full animate-progress-wave motion-reduce:animate-none"
      >
        {children}
      </svg>
    </span>
  )
}

/**
 * Shows the part of a horizontal path between two lengths, including its round ends. The path
 * starts one `wavelength` before the container. While the wave moves, the start of the dash moves
 * back on it, so the visible part stays in place.
 */
function lineBetween(from: string, to: string, wavelength = 0) {
  return {
    "--from": from,
    "--to": to,
    // A line that is shorter than it is thick becomes a smaller dot.
    "--width":
      "clamp(0px, var(--to) - var(--from), var(--progress-thickness, 4px))",
    strokeWidth: "var(--width)",
    // Not 0, because not every browser draws the round ends of an empty dash.
    strokeDasharray:
      "max(0.01px, var(--to) - var(--from) - var(--width)) 99999px",
    strokeDashoffset: `calc(-1 * (var(--from) + var(--width) / 2 + ${wavelength}px * (1 - var(--progress-wave-phase))))`,
    translate: `calc(${wavelength}px * var(--progress-wave-phase)) 50%`,
  } as React.CSSProperties
}

/** Enough for a window as wide as a 4K screen. */
const PATH_WIDTH = 4000

/**
 * Parabolas made of short lines. Firefox and Safari are not precise enough with the length of
 * curves: in a wide indicator the end of the wave would be several pixels off.
 */
function wavePath(wavelength: number, amplitude: number, step: number) {
  const half = wavelength / 2
  const heightAt = (x: number) => (4 * amplitude * x * (half - x)) / half ** 2
  const rises = Array.from({ length: half / step }, (_, i) =>
    Number((heightAt((i + 1) * step) - heightAt(i * step)).toFixed(4))
  )
  const wave = [...rises, ...rises.map((rise) => -rise)]
    .map((rise) => `l${step} ${rise}`)
    .join("")
  return `M${-wavelength} 0${wave.repeat(PATH_WIDTH / wavelength)}`
}

const wavePaths = {
  20: { flatPath: wavePath(20, 0, 2), wavyPath: wavePath(20, 3, 2) },
  40: { flatPath: wavePath(40, 0, 2.5), wavyPath: wavePath(40, 3, 2.5) },
}

function Wave({
  wavelength,
  ...props
}: {
  wavelength: keyof typeof wavePaths
  wavy: boolean
  style: React.CSSProperties
}) {
  return (
    <ProgressWave
      {...wavePaths[wavelength]}
      pathLength={PATH_WIDTH}
      className="stroke-primary"
      {...props}
    />
  )
}

function StraightLine({
  className,
  from,
  to,
}: {
  className: string
  from: string
  to: string
}) {
  return (
    <path
      d={`M0 0H${PATH_WIDTH}`}
      className={className}
      style={lineBetween(from, to)}
    />
  )
}

/** Two lines that run along the track, which leaves a gap around them. */
function IndeterminateLines({ isWavy }: { isWavy: boolean }) {
  const positions = {
    "--start-1": "clamp(0, var(--progress-start-1), 1) * 100cqw",
    "--end-1": "clamp(0, var(--progress-end-1), 1) * 100cqw",
    "--start-2": "clamp(0, var(--progress-start-2), 1) * 100cqw",
    "--end-2": "clamp(0, var(--progress-end-2), 1) * 100cqw",
    // The gap opens while a line enters the track and closes when it has left.
    "--gap-1": "min(4px, var(--end-1) - var(--start-1))",
    "--gap-2": "min(4px, var(--end-2) - var(--start-2))",
  } as React.CSSProperties
  const track = [
    ["0px", "var(--start-2) - var(--gap-2)"],
    ["var(--end-2) + var(--gap-2)", "var(--start-1) - var(--gap-1)"],
    ["var(--end-1) + var(--gap-1)", "100cqw"],
  ] as const

  return (
    <LineContainer>
      <g className="animate-progress-linear" style={positions}>
        {track.map(([from, to]) => (
          <StraightLine
            key={from}
            className="stroke-secondary"
            from={`(${from})`}
            to={`(${to})`}
          />
        ))}
        {[1, 2].map((line) => {
          const from = `(var(--start-${line}))`
          const to = `(var(--end-${line}))`
          return isWavy ? (
            <Wave
              key={line}
              wavelength={20}
              wavy
              style={lineBetween(from, to, 20)}
            />
          ) : (
            <StraightLine
              key={line}
              className="stroke-primary"
              from={from}
              to={to}
            />
          )
        })}
      </g>
    </LineContainer>
  )
}

function ProgressTrack({ className, ...props }: ProgressPrimitive.Track.Props) {
  return (
    <ProgressPrimitive.Track
      className={cn(
        "@container relative flex h-[var(--progress-thickness,4px)] w-full items-center",
        // Marks the end of the track, which has little contrast with the page.
        "not-data-indeterminate:after:absolute not-data-indeterminate:after:end-[calc((var(--progress-thickness,4px)-4px)/2)] not-data-indeterminate:after:size-1 not-data-indeterminate:after:rounded-full not-data-indeterminate:after:bg-primary",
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
        "relative h-full min-w-[var(--progress-thickness,4px)] rounded-full bg-primary transition-all data-indeterminate:w-full data-indeterminate:bg-transparent",
        // The rest of the track, 4px away from the indicator.
        "not-data-indeterminate:after:absolute not-data-indeterminate:after:inset-y-0 not-data-indeterminate:after:start-[calc(100%+min(100%,4px))] not-data-indeterminate:after:w-[calc(100cqw-100%-min(100%,4px))] not-data-indeterminate:after:rounded-full not-data-indeterminate:after:bg-secondary",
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

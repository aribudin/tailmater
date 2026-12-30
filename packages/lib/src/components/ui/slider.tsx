"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { cn } from "cn"

/** Half of the 4px handle plus the 6px Material leaves between handle and track. */
const GAP = "8px"

/** Half of the gap in the middle of a centered slider. */
const CENTER_GAP = "2px"

const sliderSizes = {
  xs: "[--slider-corner:8px] [--slider-handle:44px] [--slider-track:16px]",
  sm: "[--slider-corner:8px] [--slider-handle:44px] [--slider-track:24px]",
  md: "[--icon-size:24px] [--slider-corner:12px] [--slider-handle:52px] [--slider-track:40px]",
  lg: "[--icon-size:24px] [--slider-corner:16px] [--slider-handle:68px] [--slider-track:56px]",
  xl: "[--icon-size:32px] [--slider-corner:28px] [--slider-handle:108px] [--slider-track:96px]",
}

/** Center of a 4px handle that stays inside the track, as a length from the track's start. */
function handlePosition(value: number, min: number, max: number) {
  const fraction = max > min ? (value - min) / (max - min) : 0
  return `calc(2px + (100% - 4px) * ${fraction})`
}

/** Where the parts of the track end and start, as distances from the track's start. */
function trackParts(
  values: readonly number[],
  min: number,
  max: number,
  isCentered: boolean
) {
  const from = handlePosition(Math.min(...values), min, max)
  const to = handlePosition(Math.max(...values), min, max)

  if (isCentered) {
    // The active part lies between the handle and the middle, on either side. Taking the
    // nearest and farthest edge also covers a handle that is close to the middle.
    const edges = (operator: "-" | "+") =>
      `calc(${to} ${operator} ${GAP}), 50% ${operator} ${CENTER_GAP}`
    return {
      "--slider-before-end": `min(${edges("-")})`,
      "--slider-active-start": `min(${edges("+")})`,
      "--slider-active-end": `max(${edges("-")})`,
      "--slider-after-start": `max(${edges("+")})`,
    }
  }

  return {
    "--slider-before-end": `calc(${from} - ${GAP})`,
    "--slider-active-start":
      values.length > 1 ? `calc(${from} + ${GAP})` : "0px",
    "--slider-active-end": `calc(${to} - ${GAP})`,
    "--slider-after-start": `calc(${to} + ${GAP})`,
    "--slider-handle-position": to,
  }
}

/** Part of the track. `start` and `end` are distances from the start of the whole track. */
function SliderSegment({
  isVertical,
  start,
  end,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  isVertical: boolean
  start: string
  end: string
}) {
  return (
    <div
      className={cn(
        "absolute overflow-hidden rounded-[2px]",
        isVertical ? "inset-x-0" : "inset-y-0",
        className
      )}
      style={
        isVertical
          ? { bottom: start, top: `calc(100% - ${end})` }
          : { insetInline: `${start} calc(100% - ${end})` }
      }
      {...props}
    />
  )
}

/** Marks the end of the track, which has little contrast with the page. */
function SliderStop({ className }: { className: string }) {
  return (
    <span
      data-slot="slider-stop"
      className={cn(
        "absolute size-1 rounded-full bg-secondary-foreground group-data-disabled/slider:bg-foreground/38",
        className
      )}
    />
  )
}

/**
 * Icon at the start of the track, or right after the handle when the active part is too short
 * for it. It is drawn once for each place, and a container query on the active part picks one:
 * 60px fits the largest icon (32px), 10px on both sides of it, and the gap before the handle.
 */
function SliderIcon({
  isVertical,
  children,
}: {
  isVertical: boolean
  children: React.ReactNode
}) {
  const icon =
    "absolute flex size-(--icon-size) items-center justify-center [&_svg]:size-(--icon-size)"

  return (
    <div
      aria-hidden
      data-slot="slider-icon"
      className={cn(
        "pointer-events-none absolute [container-type:size]",
        isVertical
          ? "inset-x-0 bottom-0 h-(--slider-handle-position)"
          : "inset-y-0 start-0 w-(--slider-handle-position)"
      )}
    >
      <span
        className={cn(
          icon,
          "hidden text-primary-foreground group-data-disabled/slider:text-inverse-surface-foreground",
          isVertical
            ? "inset-x-0 bottom-2.5 mx-auto [@container(min-height:60px)]:flex"
            : "inset-y-0 start-2.5 my-auto [@container(min-width:60px)]:flex"
        )}
      >
        {children}
      </span>
      <span
        className={cn(
          icon,
          "text-secondary-foreground group-data-disabled/slider:text-foreground/38",
          isVertical
            ? "inset-x-0 bottom-[calc(100%+18px)] mx-auto [@container(min-height:60px)]:hidden"
            : "inset-y-0 start-[calc(100%+18px)] my-auto [@container(min-width:60px)]:hidden"
        )}
      >
        {children}
      </span>
    </div>
  )
}

function Slider({
  className,
  children,
  "aria-label": ariaLabel,
  defaultValue,
  value,
  min = 0,
  max = 100,
  orientation = "horizontal",
  size = "xs",
  centered = false,
  icon,
  ...props
}: Omit<SliderPrimitive.Root.Props, "aria-label"> & {
  /** Names the thumb. Pass one name per thumb for a range. */
  "aria-label"?: string | string[]
  /** Thickness of the track: 16, 24, 40, 56 or 96px. */
  size?: keyof typeof sliderSizes
  /** Fill the track from the middle, for a range like -50 to 50. Not for two thumbs. */
  centered?: boolean
  /**
   * Icon inside the track that shows what the slider controls. Only for the sizes `md`, `lg`
   * and `xl`, and not for `centered` sliders or two thumbs, where it hides which end is the start.
   */
  icon?: React.ReactNode
}) {
  const current = value ?? defaultValue ?? min
  const _values = Array.isArray(current) ? current : [current]
  const isRange = _values.length > 1
  const isCentered = centered && !isRange
  const isVertical = orientation === "vertical"
  const hasIcon =
    icon != null && !isRange && !isCentered && size !== "xs" && size !== "sm"
  const names = Array.isArray(ariaLabel) ? ariaLabel : [ariaLabel]

  return (
    <SliderPrimitive.Root
      className={cn(
        "group/slider grid grid-cols-[1fr_auto] text-sm data-horizontal:w-full data-vertical:h-full",
        sliderSizes[size],
        className
      )}
      data-slot="slider"
      data-size={size}
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      orientation={orientation}
      thumbAlignment="edge"
      {...props}
    >
      {children}
      <SliderPrimitive.Control className="relative col-span-full flex h-[max(3rem,var(--slider-handle))] w-full cursor-pointer touch-none items-center select-none data-disabled:cursor-default data-vertical:h-full data-vertical:min-h-40 data-vertical:w-[max(3rem,var(--slider-handle))] data-vertical:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative grow overflow-hidden rounded-(--slider-corner) select-none data-horizontal:h-(--slider-track) data-horizontal:w-full data-vertical:h-full data-vertical:w-(--slider-track)"
          style={({ values, min, max }) =>
            trackParts(values, min, max, isCentered) as React.CSSProperties
          }
        >
          {(isRange || isCentered) && (
            <SliderSegment
              isVertical={isVertical}
              start="0px"
              end="var(--slider-before-end)"
              className="bg-secondary group-data-disabled/slider:bg-foreground/12"
            >
              <SliderStop
                className={
                  isVertical
                    ? "inset-x-0 bottom-1 mx-auto"
                    : "inset-y-0 start-1 my-auto"
                }
              />
            </SliderSegment>
          )}
          {/*
           * `Slider.Indicator` always ends at the center of the handle, so it can't leave the
           * gap around it.
           */}
          <SliderSegment
            data-slot="slider-range"
            isVertical={isVertical}
            start="var(--slider-active-start)"
            end="var(--slider-active-end)"
            className="bg-primary group-data-disabled/slider:bg-foreground/38"
          />
          <SliderSegment
            isVertical={isVertical}
            start="var(--slider-after-start)"
            end="100%"
            className="bg-secondary group-data-disabled/slider:bg-foreground/12"
          >
            <SliderStop
              className={
                isVertical
                  ? "inset-x-0 top-1 mx-auto"
                  : "inset-y-0 end-1 my-auto"
              }
            />
          </SliderSegment>
          {hasIcon && <SliderIcon isVertical={isVertical}>{icon}</SliderIcon>}
        </SliderPrimitive.Track>
        {Array.from({ length: _values.length }, (_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            index={index}
            aria-label={names[index]}
            className={({ dragging, activeThumbIndex }) =>
              cn(
                // `after` is the visible bar. It gets narrower without moving the thumb.
                "relative block shrink-0 rounded-full outline-ring select-none after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:bg-primary after:transition-[inset] after:motion-spatial-fast has-focus-visible:outline-2 has-focus-visible:outline-offset-2 data-disabled:after:bg-foreground/38",
                isVertical
                  ? "h-1 w-(--slider-handle) has-focus-visible:after:inset-y-px"
                  : "h-(--slider-handle) w-1 has-focus-visible:after:inset-x-px",
                dragging &&
                  activeThumbIndex === index &&
                  (isVertical ? "after:inset-y-px" : "after:inset-x-px")
              )
            }
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

function SliderLabel({ className, ...props }: SliderPrimitive.Label.Props) {
  return (
    <SliderPrimitive.Label
      data-slot="slider-label"
      className={cn("font-medium", className)}
      {...props}
    />
  )
}

function SliderValue({ className, ...props }: SliderPrimitive.Value.Props) {
  return (
    <SliderPrimitive.Value
      data-slot="slider-value"
      className={cn("text-muted-foreground tabular-nums", className)}
      {...props}
    />
  )
}

export { Slider, SliderLabel, SliderValue }

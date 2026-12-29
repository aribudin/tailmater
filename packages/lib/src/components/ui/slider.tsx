"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { cn } from "cn"

/** Half of the 4px handle plus the 6px Material leaves between handle and track. */
const GAP = "8px"

/** Center of a 4px handle that stays inside the track, as a length from the track's start. */
function handlePosition(value: number, min: number, max: number) {
  const fraction = max > min ? (value - min) / (max - min) : 0
  return `calc(2px + (100% - 4px) * ${fraction})`
}

/** Part of the track. `start` and `end` are the distances to the ends of the whole track. */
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
          ? { insetBlock: `${end} ${start}` }
          : { insetInline: `${start} ${end}` }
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

function Slider({
  className,
  children,
  "aria-label": ariaLabel,
  defaultValue,
  value,
  min = 0,
  max = 100,
  orientation = "horizontal",
  ...props
}: Omit<SliderPrimitive.Root.Props, "aria-label"> & {
  /** Names the thumb. Pass one name per thumb for a range. */
  "aria-label"?: string | string[]
}) {
  const current = value ?? defaultValue ?? min
  const _values = Array.isArray(current) ? current : [current]
  const isRange = _values.length > 1
  const isVertical = orientation === "vertical"
  const names = Array.isArray(ariaLabel) ? ariaLabel : [ariaLabel]

  return (
    <SliderPrimitive.Root
      className={cn(
        "group/slider grid grid-cols-[1fr_auto] text-sm data-horizontal:w-full data-vertical:h-full",
        className
      )}
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      orientation={orientation}
      thumbAlignment="edge"
      {...props}
    >
      {children}
      <SliderPrimitive.Control className="relative col-span-full flex h-12 w-full cursor-pointer touch-none items-center select-none data-disabled:cursor-default data-vertical:h-full data-vertical:min-h-40 data-vertical:w-12 data-vertical:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative grow overflow-hidden rounded-[8px] select-none data-horizontal:h-4 data-horizontal:w-full data-vertical:h-full data-vertical:w-4"
          style={({ values, min, max }) =>
            ({
              "--slider-from": handlePosition(Math.min(...values), min, max),
              "--slider-to": handlePosition(Math.max(...values), min, max),
            }) as React.CSSProperties
          }
        >
          {isRange && (
            <SliderSegment
              isVertical={isVertical}
              start="0px"
              end={`calc(100% - var(--slider-from) + ${GAP})`}
              className="bg-secondary group-data-disabled/slider:bg-foreground/12"
            >
              <SliderStop
                className={
                  isVertical
                    ? "inset-x-0 bottom-1.5 mx-auto"
                    : "inset-y-0 start-1.5 my-auto"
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
            start={isRange ? `calc(var(--slider-from) + ${GAP})` : "0px"}
            end={`calc(100% - var(--slider-to) + ${GAP})`}
            className="bg-primary group-data-disabled/slider:bg-foreground/38"
          />
          <SliderSegment
            isVertical={isVertical}
            start={`calc(var(--slider-to) + ${GAP})`}
            end="0px"
            className="bg-secondary group-data-disabled/slider:bg-foreground/12"
          >
            <SliderStop
              className={
                isVertical
                  ? "inset-x-0 top-1.5 mx-auto"
                  : "inset-y-0 end-1.5 my-auto"
              }
            />
          </SliderSegment>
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
                  ? "h-1 w-11 has-focus-visible:after:inset-y-px"
                  : "h-11 w-1 has-focus-visible:after:inset-x-px",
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

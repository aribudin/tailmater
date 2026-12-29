import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { cn } from "cn"

function Slider({
  className,
  children,
  "aria-label": ariaLabel,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}: Omit<SliderPrimitive.Root.Props, "aria-label"> & {
  /** Names the thumb. Pass one name per thumb for a range. */
  "aria-label"?: string | string[]
}) {
  const current = value ?? defaultValue ?? min
  const _values = Array.isArray(current) ? current : [current]
  const names = Array.isArray(ariaLabel) ? ariaLabel : [ariaLabel]

  return (
    <SliderPrimitive.Root
      className={cn(
        "grid grid-cols-[1fr_auto] text-sm data-horizontal:w-full data-vertical:h-full",
        className
      )}
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      {...props}
    >
      {children}
      <SliderPrimitive.Control className="relative col-span-full flex h-12 w-full cursor-pointer touch-none items-center select-none data-disabled:cursor-default data-disabled:opacity-38 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-12 data-vertical:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative grow overflow-hidden rounded-full bg-surface-container-highest select-none data-horizontal:h-1 data-horizontal:w-full data-vertical:h-full data-vertical:w-1"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="bg-primary select-none data-horizontal:h-full data-vertical:w-full"
          />
        </SliderPrimitive.Track>
        {Array.from({ length: _values.length }, (_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            index={index}
            aria-label={names[index]}
            className="relative block size-5 shrink-0 rounded-full bg-primary shadow outline-ring select-none after:absolute after:-inset-2.5 after:rounded-full after:bg-primary after:opacity-0 after:transition-opacity hover:after:opacity-8 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 data-disabled:after:opacity-0 data-dragging:after:opacity-12"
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

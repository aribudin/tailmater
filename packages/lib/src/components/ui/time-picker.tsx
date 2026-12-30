"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog"
import {
  ClockIcon,
  KeyboardIcon,
  SwipeVerticalIcon,
} from "@/components/ui/icon"
import { IconButton } from "@/components/ui/icon-button"
import { ScrollField } from "@/components/ui/scroll-field"

const defaultLabels = {
  hour: "Hour",
  minute: "Minute",
  period: "AM or PM",
  am: "AM",
  pm: "PM",
  toInput: "Type the time",
  toScroll: "Scroll to the time",
  toDial: "Use the clock",
  cancel: "Cancel",
  ok: "OK",
}

type TimePickerLabels = typeof defaultLabels
type TimePickerMode = "pick" | "input"
type Unit = "hour" | "minute"

interface Time {
  /** From 0 to 23, whatever the hour cycle. */
  hour: number
  minute: number
}

interface TimePickerOptions {
  /** A time like "19:30", also when it is shown with AM and PM. */
  value?: string
  /** @default "12:00" */
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** @default 12 */
  hourCycle?: 12 | 24
  /** Start by picking the time or by typing it. A built-in button switches between them. */
  defaultMode?: TimePickerMode
  /** Texts for other languages. */
  labels?: Partial<TimePickerLabels>
}

const twoDigits = (value: number) => String(value).padStart(2, "0")

function parseTime(value: string): Time {
  const [hour, minute] = value.split(":").map(Number)
  const isValid = hour >= 0 && hour < 24 && minute >= 0 && minute < 60
  return isValid ? { hour, minute } : { hour: 12, minute: 0 }
}

const formatTime = ({ hour, minute }: Time) =>
  `${twoDigits(hour)}:${twoDigits(minute)}`

function useMediaQuery(query: string) {
  return React.useSyncExternalStore(
    React.useCallback(
      (onChange) => {
        // Tests of other projects may run this in jsdom, which has no `matchMedia`.
        const list = window.matchMedia?.(query)
        list?.addEventListener("change", onChange)
        return () => list?.removeEventListener("change", onChange)
      },
      [query]
    ),
    () => window.matchMedia?.(query).matches ?? false,
    () => false
  )
}

interface PartProps {
  time: Time
  onTimeChange: (time: Time) => void
  hourCycle: 12 | 24
  labels: TimePickerLabels
  disabled?: boolean
}

/** AM and PM, below or beside each other. */
function TimePickerPeriod({
  time,
  onTimeChange,
  labels,
  disabled,
  className,
  itemClassName,
}: PartProps & { className: string; itemClassName: string }) {
  return (
    <RadioGroupPrimitive
      data-slot="time-picker-period"
      aria-label={labels.period}
      value={time.hour < 12 ? "am" : "pm"}
      onValueChange={(period) =>
        onTimeChange({
          ...time,
          hour: (time.hour % 12) + (period === "pm" ? 12 : 0),
        })
      }
      disabled={disabled}
      className={cn("flex", className)}
    >
      {(["am", "pm"] as const).map((period) => (
        <RadioPrimitive.Root
          key={period}
          value={period}
          className={cn(
            // `before` makes the touch target 48px or larger.
            "state-layer relative flex cursor-pointer items-center justify-center bg-surface-container-lowest type-label-large text-muted-foreground outline-ring transition-[background-color,border-radius,color] select-none motion-spatial-fast before:absolute before:-inset-1 focus-visible:outline-2 focus-visible:outline-offset-2 active:rounded-(--corner-medium) data-checked:rounded-(--corner-medium) data-checked:bg-primary-container data-checked:text-primary-container-foreground data-disabled:cursor-default data-disabled:opacity-38",
            itemClassName
          )}
        >
          {labels[period]}
        </RadioPrimitive.Root>
      ))}
    </RadioGroupPrimitive>
  )
}

/** Hour and minute. On a dial they are buttons that choose what the dial sets. */
function TimePickerFields({
  time,
  onTimeChange,
  hourCycle,
  labels,
  disabled,
  mode,
  unit,
  onUnitChange,
  fieldClassName,
}: PartProps & {
  mode: "scroll" | "input" | "dial"
  unit?: Unit
  onUnitChange?: (unit: Unit) => void
  fieldClassName: string
}) {
  const fieldsRef = React.useRef<HTMLDivElement>(null)
  const isTwelve = hourCycle === 12
  const shown = {
    hour: isTwelve ? time.hour % 12 || 12 : time.hour,
    minute: time.minute,
  }

  function handleHourInput(event: React.FormEvent<HTMLDivElement>) {
    const { value } = event.target as HTMLInputElement
    const hour = Number(value)
    const isValid = isTwelve ? hour >= 1 && hour <= 12 : hour >= 0 && hour < 24
    if (/^\d\d$/.test(value) && isValid) {
      fieldsRef.current
        ?.querySelector<HTMLInputElement>("[data-unit=minute] input")
        ?.focus()
    }
  }

  const fields = (["hour", "minute"] as const).map((fieldUnit) => {
    if (mode === "dial") {
      return (
        <button
          key={fieldUnit}
          type="button"
          aria-label={`${labels[fieldUnit]} ${twoDigits(shown[fieldUnit])}`}
          aria-pressed={unit === fieldUnit}
          onClick={() => onUnitChange?.(fieldUnit)}
          className={cn(
            "state-layer relative min-w-25 flex-1 cursor-pointer rounded-(--corner-large) bg-surface-container-lowest type-display-large type-emphasized outline-ring focus-visible:outline-2 focus-visible:outline-offset-2 aria-pressed:text-primary aria-pressed:inset-ring-2 aria-pressed:inset-ring-primary",
            fieldClassName
          )}
        >
          {twoDigits(shown[fieldUnit])}
        </button>
      )
    }

    const isHour = fieldUnit === "hour"
    return (
      <ScrollField
        key={fieldUnit}
        data-unit={fieldUnit}
        aria-label={labels[fieldUnit]}
        mode={mode}
        loop
        min={isHour && isTwelve ? 1 : 0}
        max={isHour ? (isTwelve ? 12 : 23) : 59}
        format={twoDigits}
        disabled={disabled}
        value={shown[fieldUnit]}
        onValueChange={(value) => {
          const hour = isTwelve
            ? (value % 12) + (time.hour < 12 ? 0 : 12)
            : value
          onTimeChange(isHour ? { ...time, hour } : { ...time, minute: value })
        }}
        onInput={isHour ? handleHourInput : undefined}
        className={cn("w-auto flex-1", fieldClassName)}
      />
    )
  })

  return (
    // Times are written from left to right in every language.
    <div
      ref={fieldsRef}
      dir="ltr"
      data-slot="time-picker-fields"
      className="flex flex-1"
    >
      {fields[0]}
      <div
        aria-hidden
        className={cn(
          "flex w-4 shrink-0 flex-col items-center justify-center gap-4 self-center text-foreground *:size-2 *:rounded-full *:bg-current",
          disabled && "opacity-38"
        )}
      >
        <span />
        <span />
      </div>
      {fields[1]}
    </div>
  )
}

function TimePickerModeButton({
  mode,
  onModeChange,
  variant,
  labels,
  disabled,
  className,
}: {
  mode: TimePickerMode
  onModeChange: (mode: TimePickerMode) => void
  variant: "scroll" | "dial"
  labels: TimePickerLabels
  disabled?: boolean
  className?: string
}) {
  const isInput = mode === "input"
  const back =
    variant === "dial"
      ? { label: labels.toDial, icon: <ClockIcon /> }
      : { label: labels.toScroll, icon: <SwipeVerticalIcon /> }

  return (
    <IconButton
      data-slot="time-picker-mode"
      aria-label={isInput ? back.label : labels.toInput}
      disabled={disabled}
      onClick={() => onModeChange(isInput ? "pick" : "input")}
      className={className}
    >
      {isInput ? back.icon : <KeyboardIcon />}
    </IconButton>
  )
}

/**
 * Time picker for use in the page: scroll fields for the hour and minute, with a button that
 * switches to typing them.
 */
function TimePicker({
  className,
  value,
  defaultValue = "12:00",
  onValueChange,
  hourCycle = 12,
  defaultMode = "pick",
  labels,
  disabled,
  name,
  ...props
}: Omit<
  React.ComponentProps<"div">,
  "aria-label" | "aria-labelledby" | "children" | "defaultValue" | "onChange"
> &
  TimePickerOptions & {
    disabled?: boolean
    /** Name of the field in a form, which gets a value like "19:30". */
    name?: string
  } & (
    | { "aria-label": string; "aria-labelledby"?: string }
    | { "aria-label"?: string; "aria-labelledby": string }
  )) {
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const [mode, setMode] = React.useState(defaultMode)
  const time = parseTime(value ?? internalValue)
  const part: PartProps = {
    time,
    onTimeChange: (next) => {
      setInternalValue(formatTime(next))
      onValueChange?.(formatTime(next))
    },
    hourCycle,
    labels: { ...defaultLabels, ...labels },
    disabled,
  }

  return (
    <div
      role="group"
      data-slot="time-picker"
      className={cn("flex w-fit gap-2", className)}
      {...props}
    >
      <TimePickerFields
        {...part}
        mode={mode === "input" ? "input" : "scroll"}
        // Taller than in a dialog, with more space between the values.
        fieldClassName="h-34 [--scroll-field-row:3.75rem]"
      />
      <div className="flex flex-col justify-between">
        {hourCycle === 12 && (
          <TimePickerPeriod
            {...part}
            className="flex-col gap-2"
            itemClassName="size-10 rounded-[20px]"
          />
        )}
        <TimePickerModeButton
          mode={mode}
          onModeChange={setMode}
          variant="scroll"
          labels={part.labels}
          disabled={disabled}
          className="mt-auto"
        />
      </div>
      {name && (
        <input
          type="hidden"
          name={name}
          value={formatTime(time)}
          disabled={disabled}
        />
      )}
    </div>
  )
}

/** Distance of the numbers from the middle, as a part of the dial's 256px. */
const OUTER_RADIUS = 101 / 256
const INNER_RADIUS = 73 / 256

/** How far a finger may move during a tap, in pixels. */
const TAP_DISTANCE = 6

const degrees = (radians: number) => (radians * 180) / Math.PI

/** The clock. It is a list for screen readers and the keyboard, like the scroll fields. */
function TimePickerDial({
  time,
  onTimeChange,
  hourCycle,
  labels,
  unit,
  onDone,
  className,
}: PartProps & { unit: Unit; onDone: () => void; className: string }) {
  const id = React.useId()
  const startRef = React.useRef<{ x: number; y: number } | null>(null)
  const [isDragging, setIsDragging] = React.useState(false)

  const isHour = unit === "hour"
  const isTwelve = hourCycle === 12
  const count = isHour ? hourCycle : 60
  const selected = isHour ? time.hour % count : time.minute
  const stepsAround = isHour ? 12 : 60
  const isInner = isHour && selected >= 12

  // Keep counting past a full turn, so that the hand always takes the short way.
  const target = (selected % stepsAround) * (360 / stepsAround)
  const [angle, setAngle] = React.useState(target)
  const difference = ((((target - angle) % 360) + 540) % 360) - 180
  if (difference !== 0) setAngle(angle + difference)

  function select(value: number) {
    const next = ((value % count) + count) % count
    if (next === selected) return
    if (!isHour) onTimeChange({ ...time, minute: next })
    else if (!isTwelve) onTimeChange({ ...time, hour: next })
    else onTimeChange({ ...time, hour: next + (time.hour < 12 ? 0 : 12) })
  }

  function selectAt(event: React.PointerEvent<HTMLDivElement>, isTap: boolean) {
    const box = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - box.x - box.width / 2
    const y = event.clientY - box.y - box.height / 2
    const turn = (degrees(Math.atan2(x, -y)) + 360) / 360
    if (isHour) {
      const isOnInnerRing =
        !isTwelve &&
        Math.hypot(x, y) < (box.width * (OUTER_RADIUS + INNER_RADIUS)) / 2
      select((Math.round(turn * 12) % 12) + (isOnInnerRing ? 12 : 0))
    } else {
      // A finger covers several minutes, so a tap goes to the nearest number on the dial.
      select(isTap ? Math.round(turn * 12) * 5 : Math.round(turn * 60))
    }
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const steps: Record<string, number> = {
      ArrowRight: 1,
      ArrowDown: 1,
      ArrowLeft: -1,
      ArrowUp: -1,
      PageDown: 5,
      PageUp: -5,
      Home: -selected,
      End: count - 1 - selected,
    }
    if (event.key in steps) {
      event.preventDefault()
      select(selected + steps[event.key])
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      onDone()
    }
  }

  const numbers = Array.from({ length: count }, (_, value) => {
    const radius = isHour && value >= 12 ? INNER_RADIUS : OUTER_RADIUS
    const direction = ((value % stepsAround) / stepsAround) * 2 * Math.PI
    const isMidnight = isHour && value === 0
    return {
      value,
      text: isHour
        ? isMidnight
          ? isTwelve
            ? "12"
            : "00"
          : String(value)
        : twoDigits(value),
      isShown: isHour || value % 5 === 0,
      style: {
        left: `${(50 + Math.sin(direction) * radius * 100).toFixed(3)}%`,
        top: `${(50 - Math.cos(direction) * radius * 100).toFixed(3)}%`,
      },
    }
  })
  const numberClassName =
    "absolute flex -translate-1/2 items-center justify-center rounded-full type-body-large"
  const handleX =
    "50% + sin(var(--time-picker-angle)) * var(--time-picker-radius)"
  const handleY =
    "50% - cos(var(--time-picker-angle)) * var(--time-picker-radius)"

  return (
    <div
      role="listbox"
      tabIndex={0}
      aria-label={labels[unit]}
      aria-activedescendant={`${id}-${selected}`}
      data-slot="time-picker-dial"
      className={cn(
        "group/time-picker-dial relative aspect-square shrink-0 cursor-pointer touch-none rounded-full bg-surface-container-lowest text-foreground outline-none select-none",
        !isDragging &&
          "transition-[--time-picker-angle,--time-picker-radius] motion-spatial-fast",
        className
      )}
      style={
        {
          "--time-picker-angle": `${angle}deg`,
          "--time-picker-radius": `${(isInner ? INNER_RADIUS : OUTER_RADIUS) * 100}%`,
        } as React.CSSProperties
      }
      onKeyDown={handleKeyDown}
      onPointerDown={(event) => {
        if (event.button !== 0) return
        event.currentTarget.setPointerCapture?.(event.pointerId)
        startRef.current = { x: event.clientX, y: event.clientY }
        selectAt(event, true)
      }}
      onPointerMove={(event) => {
        const start = startRef.current
        if (!start) return
        const distance = Math.hypot(
          event.clientX - start.x,
          event.clientY - start.y
        )
        if (!isDragging && distance < TAP_DISTANCE) return
        setIsDragging(true)
        selectAt(event, false)
      }}
      onPointerUp={() => {
        if (startRef.current) onDone()
        startRef.current = null
        setIsDragging(false)
      }}
      onPointerCancel={() => {
        startRef.current = null
        setIsDragging(false)
      }}
    >
      {numbers.map(({ value, text, isShown, style }) => (
        <span
          key={`${unit}-${value}`}
          id={`${id}-${value}`}
          role="option"
          aria-selected={value === selected}
          className={cn(
            isShown ? numberClassName : "sr-only",
            isShown && "hover:bg-primary/8",
            isTwelve || !isHour ? "size-12" : "size-7"
          )}
          style={isShown ? style : undefined}
        >
          {text}
        </span>
      ))}
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-1/2 left-1/2 -ms-px h-(--time-picker-radius) w-0.5 origin-bottom rotate-(--time-picker-angle) bg-primary"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 m-auto size-2 rounded-full bg-primary"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute size-12 -translate-1/2 rounded-full bg-primary outline-offset-2 outline-ring group-focus-visible/time-picker-dial:outline-2"
        style={{ left: `calc(${handleX})`, top: `calc(${handleY})` }}
      />
      {/* The same numbers in the color for on the handle, cut out where the handle is. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 text-primary-foreground"
        style={{
          clipPath: `circle(1.5rem at calc(${handleX}) calc(${handleY}))`,
        }}
      >
        {numbers
          .filter(({ isShown }) => isShown)
          .map(({ value, text, style }) => (
            <span
              key={value}
              // Drawn by CSS, so that the text is in the page only once.
              data-text={text}
              className={cn(
                numberClassName,
                "before:content-[attr(data-text)]"
              )}
              style={style}
            />
          ))}
      </span>
    </div>
  )
}

interface TimePickerDialogContentProps
  extends
    TimePickerOptions,
    Omit<
      React.ComponentProps<typeof DialogContent>,
      "children" | "defaultValue" | "showCloseButton" | "variant"
    > {
  /** Names the dialog for screen readers. */
  title: string
  variant?: "dial" | "scroll"
  /**
   * `horizontal` puts the dial beside the time where the window is wide enough. Windows that are
   * not high enough for the vertical layout get it anyway.
   */
  orientation?: "vertical" | "horizontal"
}

/**
 * Starts over when the dialog opens. Unmounting is not enough for that, because a dialog that
 * opens again during its closing animation was never unmounted.
 */
function TimePickerDialogPopup({
  isOpen,
  children,
  ...props
}: React.ComponentProps<"div"> & { isOpen: boolean }) {
  const [wasOpen, setWasOpen] = React.useState(isOpen)
  const [openings, setOpenings] = React.useState(0)
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen)
    if (isOpen) setOpenings(openings + 1)
  }

  return (
    <div {...props}>
      <React.Fragment key={openings}>{children}</React.Fragment>
    </div>
  )
}

function TimePickerDialogBody({
  initialValue,
  onConfirm,
  hourCycle,
  mode,
  onModeChange,
  labels,
  variant,
  isHorizontal,
  isSmall,
}: {
  initialValue: string
  onConfirm: (value: string) => void
  hourCycle: 12 | 24
  mode: TimePickerMode
  onModeChange: (mode: TimePickerMode) => void
  labels: TimePickerLabels
  variant: "dial" | "scroll"
  isHorizontal: boolean
  isSmall: boolean
}) {
  const [time, setTime] = React.useState(() => parseTime(initialValue))
  const [unit, setUnit] = React.useState<Unit>("hour")
  const isDial = variant === "dial" && mode === "pick"
  const part = { time, onTimeChange: setTime, hourCycle, labels }

  return (
    <>
      <div
        className={cn(
          "flex",
          !isHorizontal && "flex-col items-center gap-3",
          isHorizontal && "items-center gap-13"
        )}
      >
        <div
          className={cn(
            "flex",
            isHorizontal ? "w-54 flex-col gap-4" : "gap-2",
            isDial && !isHorizontal && "w-70"
          )}
        >
          <TimePickerFields
            {...part}
            mode={mode === "input" ? "input" : variant}
            unit={unit}
            onUnitChange={setUnit}
            fieldClassName="h-30"
          />
          {hourCycle === 12 && (
            <TimePickerPeriod
              {...part}
              className={isHorizontal ? "gap-4" : "flex-col gap-2"}
              itemClassName={
                isHorizontal
                  ? "h-10 flex-1 rounded-[20px]"
                  : "size-14 rounded-[28px] data-checked:rounded-(--corner-large)"
              }
            />
          )}
        </div>
        {isDial && (
          <TimePickerDial
            {...part}
            unit={unit}
            onDone={() => setUnit("minute")}
            className={isSmall ? "w-50" : "w-64"}
          />
        )}
      </div>
      <div
        data-slot="time-picker-actions"
        className={cn(
          "flex items-center gap-2",
          isDial ? "mt-3" : "mt-2",
          isHorizontal && !isSmall && "mt-6"
        )}
      >
        <TimePickerModeButton
          mode={mode}
          onModeChange={onModeChange}
          variant={variant}
          labels={labels}
          className="m-1 me-auto"
        />
        <DialogClose render={<Button variant="ghost" />}>
          {labels.cancel}
        </DialogClose>
        <DialogClose
          render={<Button variant="ghost" />}
          onClick={() => onConfirm(formatTime(time))}
        >
          {labels.ok}
        </DialogClose>
      </div>
    </>
  )
}

/**
 * Time picker in a `Dialog`, with a dial or scroll fields. The value changes when people select
 * OK.
 */
function TimePickerDialogContent({
  className,
  title,
  value,
  defaultValue = "12:00",
  onValueChange,
  hourCycle = 12,
  defaultMode = "pick",
  labels,
  variant = "dial",
  orientation = "vertical",
  ...props
}: TimePickerDialogContentProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const [mode, setMode] = React.useState(defaultMode)
  // Material has no scrolling dials. The vertical layout is 472px high and the horizontal one
  // 572px wide, and both can have a smaller dial. Where neither fits, scroll fields do.
  const isWide = useMediaQuery("(min-width: 620px)")
  const isLow = useMediaQuery("(max-height: 519px)")
  const isVeryLow = useMediaQuery("(max-height: 439px)")
  const fittingVariant = isVeryLow && !isWide ? "scroll" : variant
  const isHorizontal =
    fittingVariant === "dial" &&
    mode === "pick" &&
    isWide &&
    (isLow || orientation === "horizontal")
  const isSmall = isHorizontal ? isVeryLow : isLow

  return (
    <DialogContent
      data-slot="time-picker-dialog-content"
      showCloseButton={false}
      className={cn(
        "max-h-[calc(100dvh-1.5rem)] w-fit max-w-[calc(100%-1rem)] gap-0 p-3 sm:max-w-none",
        isHorizontal && !isSmall && "p-6",
        className
      )}
      render={(popupProps, { open }) => (
        <TimePickerDialogPopup {...popupProps} isOpen={open} />
      )}
      {...props}
    >
      <DialogTitle className="sr-only">{title}</DialogTitle>
      <TimePickerDialogBody
        initialValue={value ?? internalValue}
        onConfirm={(next) => {
          setInternalValue(next)
          onValueChange?.(next)
        }}
        hourCycle={hourCycle}
        mode={mode}
        onModeChange={setMode}
        labels={{ ...defaultLabels, ...labels }}
        variant={fittingVariant}
        isHorizontal={isHorizontal}
        isSmall={isSmall}
      />
    </DialogContent>
  )
}

export { TimePicker, TimePickerDialogContent }
export type { TimePickerDialogContentProps, TimePickerLabels }

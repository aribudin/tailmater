"use client"

import * as React from "react"
import { useDirection } from "@base-ui/react/direction-provider"
import { cn } from "cn"
import {
  DayPicker,
  getDefaultClassNames,
  useDayPicker,
  type DayButton,
  type Locale,
} from "react-day-picker"

import { Button, buttonVariants } from "@/components/ui/button"
import {
  ArrowDropDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/ui/icon"

/*
 * Outside of `Calendar`, unlike in shadcn/ui: new components in every render would make React
 * build the whole calendar again, which loses the scroll position and is slow with many months.
 */
const calendarComponents: React.ComponentProps<typeof DayPicker>["components"] =
  {
    Root: ({ className, rootRef, ...props }) => (
      <div
        data-slot="calendar"
        ref={rootRef}
        className={cn(className)}
        {...props}
      />
    ),
    Chevron: ({
      className,
      orientation,
      size: _size,
      disabled: _disabled,
      ...props
    }) => {
      if (orientation === "left") {
        return (
          <ChevronLeftIcon
            className={cn("rtl:rotate-180", className)}
            {...props}
          />
        )
      }
      if (orientation === "right") {
        return (
          <ChevronRightIcon
            className={cn("rtl:rotate-180", className)}
            {...props}
          />
        )
      }
      return <ArrowDropDownIcon className={cn(className)} {...props} />
    },
    DayButton: CalendarDayButton,
    WeekNumber: ({ children, week: _week, ...props }) => (
      <td {...props}>
        <div className="flex size-(--cell-size) items-center justify-center text-center">
          {children}
        </div>
      </td>
    ),
  }

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  locale,
  formatters,
  components,
  dir,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"]
}) {
  const defaultClassNames = getDefaultClassNames()
  const direction = useDirection()
  const allComponents = React.useMemo(
    () => ({ ...calendarComponents, ...components }),
    [components]
  )

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      // The arrow keys follow this. Left to right may just mean that there is no provider.
      dir={dir ?? (direction === "rtl" ? direction : undefined)}
      className={cn(
        "group/calendar bg-surface-container-high p-3 text-foreground [--cell-size:--spacing(12)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent",
        className
      )}
      captionLayout={captionLayout}
      locale={locale}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString(locale?.code, { month: "short" }),
        formatWeekdayName: (date) =>
          date.toLocaleString(locale?.code, { weekday: "narrow" }),
        ...formatters,
      }}
      classNames={{
        root: cn("w-fit max-w-full", defaultClassNames.root),
        months: cn(
          "relative flex flex-col gap-4 md:flex-row",
          defaultClassNames.months
        ),
        month: cn("flex w-full min-w-0 flex-col", defaultClassNames.month),
        nav: cn(
          "absolute end-0 top-0 flex h-(--cell-size) items-center gap-2 pe-1",
          defaultClassNames.nav
        ),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant, size: "icon" }),
          "z-10 aria-disabled:opacity-38",
          buttonVariant === "ghost" && "text-muted-foreground",
          defaultClassNames.button_previous
        ),
        button_next: cn(
          buttonVariants({ variant: buttonVariant, size: "icon" }),
          "z-10 aria-disabled:opacity-38",
          buttonVariant === "ghost" && "text-muted-foreground",
          defaultClassNames.button_next
        ),
        month_caption: cn(
          "flex h-(--cell-size) w-full items-center px-3 type-label-large text-muted-foreground",
          defaultClassNames.month_caption
        ),
        dropdowns: cn(
          "-mx-2 flex h-10 items-center gap-1",
          defaultClassNames.dropdowns
        ),
        dropdown_root: cn(
          "state-layer relative flex h-10 items-center rounded-full px-2 outline-ring has-focus-visible:outline-2",
          defaultClassNames.dropdown_root
        ),
        dropdown: cn(
          "absolute inset-0 z-10 cursor-pointer bg-popover text-popover-foreground opacity-0",
          defaultClassNames.dropdown
        ),
        caption_label: cn(
          "select-none",
          captionLayout !== "label" &&
            "flex items-center gap-1 [&>svg]:size-4.5",
          defaultClassNames.caption_label
        ),
        month_grid: cn(
          "w-full table-fixed border-collapse",
          defaultClassNames.month_grid
        ),
        weekdays: cn("flex", defaultClassNames.weekdays),
        weekday: cn(
          "flex h-(--cell-size) w-(--cell-size) min-w-0 grow items-center justify-center type-body-large select-none",
          defaultClassNames.weekday
        ),
        week: cn("flex w-full", defaultClassNames.week),
        week_number_header: cn(
          "w-(--cell-size) select-none",
          defaultClassNames.week_number_header
        ),
        week_number: cn(
          "type-label-medium text-muted-foreground select-none",
          defaultClassNames.week_number
        ),
        // `before` is the band behind the days of a range.
        day: cn(
          "group/day relative isolate flex h-(--cell-size) w-(--cell-size) min-w-0 grow items-center justify-center p-0 text-center select-none before:absolute before:inset-x-0 before:inset-y-1 before:-z-10",
          defaultClassNames.day
        ),
        range_start: cn(
          "before:start-1/2 before:bg-secondary",
          defaultClassNames.range_start
        ),
        range_middle: cn("before:bg-secondary", defaultClassNames.range_middle),
        range_end: cn(
          "before:end-1/2 before:bg-secondary",
          defaultClassNames.range_end
        ),
        today: cn(defaultClassNames.today),
        outside: cn(defaultClassNames.outside),
        disabled: cn(defaultClassNames.disabled),
        hidden: cn("invisible", defaultClassNames.hidden),
        ...classNames,
      }}
      components={allComponents}
      {...props}
    />
  )
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  locale,
  ...props
}: React.ComponentProps<typeof DayButton> & { locale?: Partial<Locale> }) {
  const { dayPickerProps } = useDayPicker()
  const defaultClassNames = getDefaultClassNames()

  const ref = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      data-day={day.date.toLocaleDateString(
        (locale ?? dayPickerProps.locale)?.code
      )}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      aria-current={modifiers.today ? "date" : undefined}
      className={cn(
        // Days stay round while they are pressed, unlike other buttons.
        "h-[calc(var(--cell-size)-0.5rem)] w-[calc(var(--cell-size)-0.5rem)] shrink text-base font-normal tracking-[0.03125em] text-foreground [--button-pressed:50%] [--button-round:50%] aria-disabled:text-foreground/38",
        modifiers.outside && "text-muted-foreground",
        modifiers.today &&
          "text-primary inset-ring inset-ring-primary data-[range-middle=true]:text-primary",
        "data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-middle=true]:text-secondary-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground",
        defaultClassNames.day,
        className
      )}
      {...props}
    />
  )
}

export { Calendar, CalendarDayButton }

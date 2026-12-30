"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { useDirection } from "@base-ui/react/direction-provider"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Calendar, CalendarDayButton } from "@/components/ui/calendar"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  ArrowDropDownIcon,
  CalendarIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PencilIcon,
  XIcon,
} from "@/components/ui/icon"
import { IconButton } from "@/components/ui/icon-button"
import { TextField, type TextFieldProps } from "@/components/ui/text-field"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const defaultLabels = {
  selectDate: "Select date",
  selectDates: "Select dates",
  /** In place of the date while there is none. */
  selectedDate: "Selected date",
  enterDate: "Enter date",
  enterDates: "Enter dates",
  date: "Date",
  startDate: "Start date",
  endDate: "End date",
  /** Letters for the format, as in MM/DD/YYYY. */
  formatDay: "DD",
  formatMonth: "MM",
  formatYear: "YYYY",
  /** `{format}` becomes the format. */
  invalidDate: "Use the format {format}",
  unavailableDate: "This date is not available",
  endBeforeStart: "The end is before the start",
  openCalendar: "Choose a date",
  toInput: "Type the date",
  toCalendar: "Use the calendar",
  month: "Month",
  year: "Year",
  previousMonth: "Previous month",
  nextMonth: "Next month",
  previousYear: "Previous year",
  nextYear: "Next year",
  /** Names of keys, for the shortcuts in tooltips. */
  shiftKey: "Shift",
  pageUpKey: "Page up",
  pageDownKey: "Page down",
  today: "Today",
  selected: "Selected",
  clear: "Clear",
  close: "Close",
  cancel: "Cancel",
  ok: "OK",
  save: "Save",
}

type DatePickerLabels = typeof defaultLabels
type DatePickerMode = "pick" | "input"

interface DateRangeValue {
  /** A date like "2025-08-17", or an empty text. */
  start: string
  end: string
}

interface DateOptions {
  /** The first date people can choose, like "2025-08-17". */
  min?: string
  /** The last date people can choose. */
  max?: string
  /** Makes single dates unavailable, for example weekends. */
  isDateDisabled?: (date: string) => boolean
  /**
   * Language of the dates and order of the day, month and year, like "de-DE".
   *
   * @default "en-US"
   */
  locale?: string
  /** 0 is Sunday. By default it follows the locale, in browsers that know it. */
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6
  /** Texts for other languages. */
  labels?: Partial<DatePickerLabels>
}

type DatePart = "day" | "month" | "year"

/**
 * Values are texts instead of `Date` objects, which hold a moment and can become the day before
 * in another time zone.
 */
function toValue(date: Date) {
  const [year, month, day] = [
    date.getFullYear(),
    date.getMonth() + 1,
    date.getDate(),
  ]
  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`
}

function toDate(value: string | undefined) {
  const [, year, month, day] = value?.match(/^(\d{4})-(\d\d)-(\d\d)$/) ?? []
  if (!year) return undefined
  const date = new Date(2000, 0, 1)
  // The constructor would take the years 0 to 99 for 1900 to 1999.
  date.setFullYear(Number(year), Number(month) - 1, Number(day))
  // February 30 turns into a day in March.
  return toValue(date) === value ? date : undefined
}

const addMonths = (month: Date, count: number) =>
  new Date(month.getFullYear(), month.getMonth() + count, 1)

const monthsBetween = (start: Date, end: Date) =>
  (end.getFullYear() - start.getFullYear()) * 12 +
  end.getMonth() -
  start.getMonth()

function getFirstWeekday(locale: string) {
  // Not in every browser yet, and a method in some and a property in others.
  const info = new Intl.Locale(locale) as unknown as {
    getWeekInfo?: () => { firstDay: number }
    weekInfo?: { firstDay: number }
  }
  const firstDay = (info.getWeekInfo?.() ?? info.weekInfo)?.firstDay ?? 7
  return (firstDay % 7) as NonNullable<DateOptions["weekStartsOn"]>
}

/** Everything about dates that depends on the locale and on which ones are available. */
function useDateSettings({
  min,
  max,
  isDateDisabled,
  locale = "en-US",
  weekStartsOn,
  labels: customLabels,
}: DateOptions) {
  const localized = React.useMemo(() => {
    const formatter = (options: Intl.DateTimeFormatOptions) => {
      // The calendar shows Gregorian months and people type these digits.
      const format = new Intl.DateTimeFormat(locale, {
        calendar: "gregory",
        numberingSystem: "latn",
        ...options,
      })
      return (date: Date) => format.format(date)
    }
    const parts = new Intl.DateTimeFormat(locale, {
      calendar: "gregory",
      numberingSystem: "latn",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(new Date(2000, 0, 1))

    return {
      firstWeekday: getFirstWeekday(locale),
      parts,
      order: parts
        .map(({ type }) => type)
        .filter((type): type is DatePart =>
          ["day", "month", "year"].includes(type)
        ),
      field: formatter({ year: "numeric", month: "2-digit", day: "2-digit" }),
      full: formatter({ dateStyle: "full" }),
      headline: formatter({ weekday: "short", month: "short", day: "numeric" }),
      short: formatter({ month: "short", day: "numeric" }),
      shortWithYear: formatter({ dateStyle: "medium" }),
      monthAndYear: formatter({ month: "long", year: "numeric" }),
      month: formatter({ month: "long" }),
      shortMonth: formatter({ month: "short" }),
      year: formatter({ year: "numeric" }),
      weekday: formatter({ weekday: "long" }),
      narrowWeekday: formatter({ weekday: "narrow" }),
    }
  }, [locale])

  const labels = { ...defaultLabels, ...customLabels }
  const letters: Record<string, string> = {
    day: labels.formatDay,
    month: labels.formatMonth,
    year: labels.formatYear,
  }
  const hint = localized.parts
    .map(({ type, value }) => letters[type] ?? value)
    .join("")
  const firstMonth = addMonths(toDate(min) ?? new Date(1900, 0, 1), 0)
  const lastMonth = addMonths(toDate(max) ?? new Date(2100, 11, 1), 0)

  const isUnavailable = (value: string) =>
    Boolean(
      (min && value < min) || (max && value > max) || isDateDisabled?.(value)
    )

  /** Reads what people type, with any separators or none. */
  function parse(text: string): { value: string; error?: string } {
    if (!text.trim()) return { value: "" }
    let { order } = localized
    let groups: string[] = text.match(/\d+/g) ?? []
    if (groups.length === 1 && groups[0].length === 8) {
      let rest = groups[0]
      groups = order.map((part) => {
        const length = part === "year" ? 4 : 2
        const group = rest.slice(0, length)
        rest = rest.slice(length)
        return group
      })
    } else if (groups[0]?.length === 4) {
      order = ["year", "month", "day"]
    }
    const read = (part: DatePart) => groups[order.indexOf(part)] ?? ""
    const value = `${read("year")}-${read("month").padStart(2, "0")}-${read("day").padStart(2, "0")}`

    if (groups.length !== 3 || !toDate(value)) {
      return { value: "", error: labels.invalidDate.replace("{format}", hint) }
    }
    return isUnavailable(value)
      ? { value: "", error: labels.unavailableDate }
      : { value }
  }

  return {
    ...localized,
    locale,
    labels,
    hint,
    parse,
    isUnavailable,
    weekStartsOn: weekStartsOn ?? localized.firstWeekday,
    firstMonth,
    lastMonth,
    clampMonth(month: Date) {
      if (month < firstMonth) return firstMonth
      return month > lastMonth ? lastMonth : addMonths(month, 0)
    },
  }
}

type DateSettings = ReturnType<typeof useDateSettings>

/** Props for `Calendar` that every picker needs. The pickers have their own navigation. */
function getCalendarProps(settings: DateSettings) {
  const { labels } = settings
  return {
    lang: settings.locale,
    weekStartsOn: settings.weekStartsOn,
    startMonth: settings.firstMonth,
    endMonth: settings.lastMonth,
    disabled: (date: Date) => settings.isUnavailable(toValue(date)),
    hideNavigation: true,
    components: calendarComponents,
    formatters: {
      formatCaption: settings.monthAndYear,
      formatWeekdayName: settings.narrowWeekday,
    },
    labels: {
      labelGrid: settings.monthAndYear,
      labelWeekday: settings.weekday,
      labelDayButton: (
        date: Date,
        modifiers: Record<string, boolean | undefined>
      ) =>
        [
          modifiers.today && labels.today,
          settings.full(date),
          modifiers.range_start
            ? labels.startDate
            : modifiers.range_end
              ? labels.endDate
              : modifiers.selected && labels.selected,
        ]
          .filter(Boolean)
          .join(", "),
    },
  }
}

const calendarComponents: React.ComponentProps<typeof Calendar>["components"] =
  {
    // A single letter does not say which day it is, so hovering tells.
    Weekday: (props) => <th {...props} title={props["aria-label"]} />,
  }

/** Material's Home and End go to the ends of the month instead of the week. */
function handleMonthEdgeKeys(event: React.KeyboardEvent<HTMLElement>) {
  if (event.key !== "Home" && event.key !== "End") return
  const days = [
    ...((event.target as HTMLElement)
      .closest("[role=grid]")
      ?.querySelectorAll<HTMLElement>(
        "td:not([data-outside]) button:not(:disabled)"
      ) ?? []),
  ]
  if (!days.length) return
  event.preventDefault()
  event.stopPropagation()
  days.at(event.key === "Home" ? 0 : -1)?.focus()
}

/** Where the focus goes when a picker opens. */
const getInitialFocus = (popup: HTMLElement | null) =>
  popup?.querySelector<HTMLElement>(
    "[data-slot=text-field-control], [data-slot=calendar] button[tabindex='0']"
  ) ?? true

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

/** Material's compact windows, and those that are too low for the docked picker. */
const useCompactWindow = () =>
  useMediaQuery("(max-width: 599.98px), (max-height: 479.98px)")

type DateFieldProps = Omit<
  TextFieldProps,
  | "container"
  | "defaultValue"
  | "max"
  | "min"
  | "multiline"
  | "onValueChange"
  | "type"
  | "validate"
  | "value"
>

/** Text field for a date. While people type, the value is empty until the date is complete. */
function DateField({
  settings,
  value,
  onValueChange,
  onEnter,
  description,
  error,
  onBlur,
  onKeyDown,
  ...props
}: DateFieldProps & {
  settings: DateSettings
  value: string
  onValueChange: (value: string) => void
  onEnter?: (value: string) => void
}) {
  // What people typed, for as long as the value is still the one it stands for.
  const [draft, setDraft] = React.useState<{
    text: string
    value: string
    isDone: boolean
  } | null>(null)
  const isDraft = draft?.value === value
  const date = toDate(value)
  const text = isDraft ? draft.text : date ? settings.field(date) : ""
  const problem = settings.parse(text).error

  function finish() {
    if (isDraft) setDraft(problem ? { ...draft, isDone: true } : null)
  }

  return (
    <TextField
      autoComplete="off"
      inputMode="numeric"
      description={description ?? settings.hint}
      error={error ?? (isDraft && draft.isDone ? problem : undefined)}
      // For a Base UI `Form`, which does not know that the text is not a date.
      validate={() => problem ?? null}
      value={text}
      onValueChange={(next) => {
        const parsed = settings.parse(next)
        setDraft({ text: next, value: parsed.value, isDone: false })
        if (parsed.value !== value) onValueChange(parsed.value)
      }}
      onBlur={(event) => {
        finish()
        onBlur?.(event)
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.key !== "Enter" || event.defaultPrevented) return
        finish()
        if (value) onEnter?.(value)
      }}
      {...props}
    />
  )
}

/** List of months or years. One option has the focus, and the arrow keys move it. */
function DatePickerOptions({
  label,
  options,
  selected,
  columns = 1,
  onSelect,
  onCancel,
  className,
  optionClassName,
}: {
  label: string
  options: { value: number; text: string; isDisabled?: boolean }[]
  selected: number
  columns?: number
  onSelect: (value: number) => void
  onCancel: () => void
  className?: string
  optionClassName: string
}) {
  const listRef = React.useRef<HTMLDivElement>(null)
  const direction = useDirection()

  React.useLayoutEffect(() => {
    const list = listRef.current
    const option = list?.querySelector<HTMLElement>("[aria-selected=true]")
    if (!list || !option) return
    list.scrollTop =
      option.offsetTop - (list.clientHeight - option.offsetHeight) / 2
    option.focus({ preventScroll: true })
  }, [])

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      // Goes back to the days instead of closing the whole picker.
      event.preventDefault()
      event.stopPropagation()
      event.nativeEvent.stopImmediatePropagation()
      onCancel()
      return
    }
    const items = [
      ...event.currentTarget.querySelectorAll<HTMLElement>(
        "[role=option]:not(:disabled)"
      ),
    ]
    const index = items.indexOf(event.target as HTMLElement)
    const forward = direction === "rtl" ? -1 : 1
    const steps: Record<string, number> = {
      ArrowDown: columns,
      ArrowUp: -columns,
      ArrowRight: columns > 1 ? forward : 0,
      ArrowLeft: columns > 1 ? -forward : 0,
      PageDown: columns * 5,
      PageUp: columns * -5,
      Home: -index,
      End: items.length - 1 - index,
    }
    if (!(event.key in steps)) return
    event.preventDefault()
    const next = index + steps[event.key]
    // Up and down stay in the column, except for the long steps.
    const isLongStep = event.key.startsWith("Page")
    items[
      isLongStep ? Math.min(Math.max(next, 0), items.length - 1) : next
    ]?.focus()
  }

  return (
    <div
      ref={listRef}
      role="listbox"
      aria-label={label}
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      className={cn("relative overflow-y-auto overscroll-contain", className)}
    >
      {options.map(({ value, text, isDisabled }) => (
        <button
          key={value}
          type="button"
          role="option"
          aria-selected={value === selected}
          tabIndex={value === selected ? 0 : -1}
          disabled={isDisabled}
          onClick={() => onSelect(value)}
          className={cn(
            "state-layer relative cursor-pointer type-body-large outline-ring select-none focus-visible:outline-2 disabled:cursor-default disabled:text-foreground/38",
            optionClassName
          )}
        >
          {columns === 1 && value === selected && (
            <CheckIcon className="absolute start-4 top-3" />
          )}
          {text}
        </button>
      ))}
    </div>
  )
}

function getYearOptions({ firstMonth, lastMonth, year }: DateSettings) {
  const first = firstMonth.getFullYear()
  return Array.from(
    { length: lastMonth.getFullYear() - first + 1 },
    (_, index) => ({
      value: first + index,
      text: year(new Date(first + index, 0, 1)),
    })
  )
}

/** Previous or next month or year. */
function DatePickerStep({
  step,
  settings,
  month,
  onMonthChange,
  className,
}: {
  step: -12 | -1 | 1 | 12
  settings: DateSettings
  month: Date
  onMonthChange: (month: Date) => void
  className?: string
}) {
  const { labels, firstMonth, lastMonth } = settings
  const isBack = step < 0
  const isYear = Math.abs(step) === 12
  const label = isYear
    ? isBack
      ? labels.previousYear
      : labels.nextYear
    : isBack
      ? labels.previousMonth
      : labels.nextMonth
  const key = isBack ? labels.pageUpKey : labels.pageDownKey
  const isDisabled = isBack ? month <= firstMonth : month >= lastMonth

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <IconButton
            aria-label={label}
            aria-keyshortcuts={`${isYear ? "Shift+" : ""}${isBack ? "PageUp" : "PageDown"}`}
            disabled={isDisabled}
            // The button would lose the focus when it reaches the last month.
            focusableWhenDisabled
            onClick={() => onMonthChange(addMonths(month, step))}
            className={className}
          />
        }
      >
        {isBack ? (
          <ChevronLeftIcon className="rtl:rotate-180" />
        ) : (
          <ChevronRightIcon className="rtl:rotate-180" />
        )}
      </TooltipTrigger>
      <TooltipContent>
        {`${label} (${isYear ? `${labels.shiftKey}+` : ""}${key})`}
      </TooltipContent>
    </Tooltip>
  )
}

/** Opens the list of months or years. */
function DatePickerMenuButton({
  label,
  shortcut,
  isOpen,
  settings,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "children"> & {
  label: string
  shortcut: string
  isOpen: boolean
  settings: DateSettings
  children: string
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            aria-label={`${children}, ${label}`}
            aria-haspopup="listbox"
            aria-expanded={isOpen}
            aria-keyshortcuts={`Shift+${shortcut}`}
            className={cn(
              "gap-1 px-2 text-muted-foreground [--icon-size:1.125rem]",
              className
            )}
            {...props}
          />
        }
      >
        {children}
        {!props.disabled && (
          <ArrowDropDownIcon className={cn(isOpen && "rotate-180")} />
        )}
      </TooltipTrigger>
      <TooltipContent>
        {`${label} (${settings.labels.shiftKey}+${shortcut})`}
      </TooltipContent>
    </Tooltip>
  )
}

/** How far a finger has to move to change the month, in pixels. */
const SWIPE_DISTANCE = 48

/** One month to choose a date from. */
function DatePickerMonth({
  settings,
  month,
  onMonthChange,
  value,
  onValueChange,
  onEnter,
  isDayFocused,
  ...props
}: {
  settings: DateSettings
  month: Date
  onMonthChange: (month: Date) => void
  value: string
  onValueChange: (value: string) => void
  onEnter: (value: string) => void
  isDayFocused: boolean
  fixedWeeks?: boolean
  showOutsideDays: boolean
  className?: string
}) {
  const direction = useDirection()
  const startRef = React.useRef<{ x: number; y: number } | null>(null)

  return (
    // The handlers add gestures and shortcuts to the days, which are buttons.
    <div
      role="presentation"
      className="touch-pan-y"
      onKeyDownCapture={handleMonthEdgeKeys}
      onPointerDown={(event) => {
        startRef.current =
          event.pointerType === "touch"
            ? { x: event.clientX, y: event.clientY }
            : null
      }}
      onPointerUp={(event) => {
        const start = startRef.current
        startRef.current = null
        if (!start) return
        const x = event.clientX - start.x
        const y = event.clientY - start.y
        if (Math.abs(x) < SWIPE_DISTANCE || Math.abs(x) < Math.abs(y)) return
        const isForward = direction === "rtl" ? x > 0 : x < 0
        onMonthChange(addMonths(month, isForward ? 1 : -1))
      }}
      onPointerCancel={() => {
        startRef.current = null
      }}
    >
      <Calendar
        {...getCalendarProps(settings)}
        mode="single"
        required
        // oxlint-disable-next-line jsx-a11y/no-autofocus -- only after choosing from a list
        autoFocus={isDayFocused}
        month={month}
        onMonthChange={onMonthChange}
        selected={toDate(value)}
        onSelect={(_, date) => {
          onValueChange(toValue(date))
          onMonthChange(date)
        }}
        onDayKeyDown={(date, modifiers, event) => {
          if (event.key !== "Enter" || modifiers.disabled) return
          event.preventDefault()
          onEnter(toValue(date))
        }}
        classNames={{ month_caption: "sr-only" }}
        {...props}
      />
    </div>
  )
}

/** Month and list that a picker shows, and the keys that change them. */
function useDatePickerView<View extends string>(
  settings: DateSettings,
  value: string,
  shortcuts: Record<string, View>
) {
  const [month, setMonth] = React.useState(() =>
    settings.clampMonth(toDate(value) ?? new Date())
  )
  const [view, setView] = React.useState<View | "days">("days")
  const [isDayFocused, setIsDayFocused] = React.useState(false)
  const changeMonth = (next: Date) => setMonth(settings.clampMonth(next))

  return {
    month,
    setMonth: changeMonth,
    view,
    setView,
    /** The focus goes to a day after choosing from a list, whose option is then gone. */
    isDayFocused,
    toggleView(next: View) {
      setIsDayFocused(false)
      setView(view === next ? "days" : next)
    },
    closeList(nextMonth?: Date) {
      if (nextMonth) changeMonth(nextMonth)
      setIsDayFocused(true)
      setView("days")
    },
    handleKeyDown: (event: React.KeyboardEvent<HTMLElement>) => {
      if (event.target instanceof HTMLInputElement) return
      const next = event.shiftKey && shortcuts[event.key.toLowerCase()]
      if (next) {
        event.preventDefault()
        if (view !== next) setView(next)
      } else if (
        view === "days" &&
        (event.key === "PageUp" || event.key === "PageDown")
      ) {
        // The days handle these keys themselves, because the focus moves with the month.
        event.preventDefault()
        const step = event.shiftKey ? 12 : 1
        changeMonth(addMonths(month, event.key === "PageUp" ? -step : step))
      }
    },
  }
}

/** Cancel and OK, with an optional button that removes the date. */
function DatePickerActions({
  Close,
  cancelRef,
  labels,
  isComplete,
  onConfirm,
  onClear,
  className,
}: {
  Close: typeof DialogClose | typeof PopoverPrimitive.Close
  cancelRef?: React.Ref<HTMLButtonElement>
  labels: DatePickerLabels
  isComplete: boolean
  onConfirm: () => void
  onClear?: () => void
  className?: string
}) {
  return (
    <div
      data-slot="date-picker-actions"
      className={cn(
        // Stays in sight when the window is too low for all of the picker.
        "sticky bottom-0 z-10 flex shrink-0 items-center justify-end gap-2 bg-surface-container-high px-3 pt-2 pb-3",
        className
      )}
    >
      {onClear && (
        <Button variant="ghost" onClick={onClear} className="me-auto">
          {labels.clear}
        </Button>
      )}
      <Close ref={cancelRef} render={<Button variant="ghost" />}>
        {labels.cancel}
      </Close>
      <Close
        render={<Button variant="ghost" />}
        disabled={!isComplete}
        onClick={onConfirm}
      >
        {labels.ok}
      </Close>
    </div>
  )
}

/** The picker below a field, with buttons and lists for the month and the year. */
function DockedDatePicker({
  settings,
  initialValue,
  onConfirm,
}: {
  settings: DateSettings
  initialValue: string
  onConfirm: (value: string) => void
}) {
  const { labels } = settings
  const cancelRef = React.useRef<HTMLButtonElement>(null)
  const [value, setValue] = React.useState(initialValue)
  const picker = useDatePickerView(settings, initialValue, {
    m: "months",
    y: "years",
  })
  const { month, view } = picker
  const year = month.getFullYear()
  const stepProps = {
    settings,
    month,
    onMonthChange: picker.setMonth,
    className: cn(view !== "days" && "invisible"),
  }

  const months = Array.from({ length: 12 }, (_, index) => {
    const date = new Date(year, index, 1)
    return {
      value: index,
      text: settings.month(date),
      isDisabled: date < settings.firstMonth || date > settings.lastMonth,
    }
  })

  return (
    <div
      role="presentation"
      className="flex h-114 flex-col"
      onKeyDown={picker.handleKeyDown}
    >
      <div
        className={cn(
          "flex h-16 shrink-0 items-center justify-between border-b px-1",
          view === "days" ? "border-transparent" : "border-border"
        )}
      >
        <div className="flex items-center">
          <DatePickerStep step={-1} {...stepProps} />
          <DatePickerMenuButton
            label={labels.month}
            shortcut="M"
            isOpen={view === "months"}
            disabled={view === "years"}
            onClick={() => picker.toggleView("months")}
            settings={settings}
          >
            {settings.shortMonth(month)}
          </DatePickerMenuButton>
          <DatePickerStep step={1} {...stepProps} />
        </div>
        <div className="flex items-center">
          <DatePickerStep step={-12} {...stepProps} />
          <DatePickerMenuButton
            label={labels.year}
            shortcut="Y"
            isOpen={view === "years"}
            disabled={view === "months"}
            onClick={() => picker.toggleView("years")}
            settings={settings}
          >
            {settings.year(month)}
          </DatePickerMenuButton>
          <DatePickerStep step={12} {...stepProps} />
        </div>
      </div>
      {view === "days" ? (
        <>
          <DatePickerMonth
            settings={settings}
            month={month}
            onMonthChange={picker.setMonth}
            value={value}
            onValueChange={setValue}
            onEnter={(next) => {
              onConfirm(next)
              cancelRef.current?.click()
            }}
            isDayFocused={picker.isDayFocused}
            fixedWeeks
            showOutsideDays
            className="py-0"
          />
          <DatePickerActions
            Close={PopoverPrimitive.Close}
            cancelRef={cancelRef}
            labels={labels}
            isComplete={Boolean(value)}
            onConfirm={() => onConfirm(value)}
            className="pt-1"
          />
        </>
      ) : (
        <DatePickerOptions
          key={view}
          label={view === "months" ? labels.month : labels.year}
          options={view === "months" ? months : getYearOptions(settings)}
          selected={view === "months" ? month.getMonth() : year}
          onSelect={(next) =>
            picker.closeList(
              view === "months"
                ? new Date(year, next, 1)
                : new Date(next, month.getMonth(), 1)
            )
          }
          onCancel={() => picker.closeList()}
          className="min-h-0 flex-1 pb-5"
          optionClassName="block h-12 w-full ps-14 pe-4 text-start -outline-offset-2 aria-selected:bg-muted"
        />
      )}
    </div>
  )
}

/** Title, chosen dates and the button that switches between the calendar and typing. */
function DatePickerHeader({
  title,
  headline,
  isRange,
  isFullscreen,
  mode,
  onModeChange,
  labels,
  children,
}: {
  title: string
  headline: string
  isRange?: boolean
  isFullscreen?: boolean
  mode: DatePickerMode
  onModeChange: (mode: DatePickerMode) => void
  labels: DatePickerLabels
  children?: React.ReactNode
}) {
  const isInput = mode === "input"
  const modeLabel = isInput ? labels.toCalendar : labels.toInput
  return (
    <div
      data-slot="date-picker-header"
      className="shrink-0 border-b border-border"
    >
      {children}
      <div
        className={cn(
          "flex items-end gap-1 pe-3 pb-3",
          isFullscreen ? "ps-16" : "ps-6 pt-4"
        )}
      >
        <div className="flex min-w-0 flex-1 flex-col">
          <DialogTitle className="text-sm leading-5 font-medium tracking-[0.00714em] text-muted-foreground">
            {title}
          </DialogTitle>
          <div
            aria-live="polite"
            className={cn(
              isRange && !isInput ? "type-title-large" : "type-headline-large",
              isFullscreen ? "mt-2" : isRange && !isInput ? "mt-13" : "mt-8"
            )}
          >
            {headline}
          </div>
        </div>
        <Tooltip>
          <TooltipTrigger
            render={
              <IconButton
                aria-label={modeLabel}
                onClick={() => onModeChange(isInput ? "pick" : "input")}
                className={cn(isRange && !isInput ? "-my-1.5 mx-1" : "mx-1")}
              />
            }
          >
            {isInput ? <CalendarIcon /> : <PencilIcon />}
          </TooltipTrigger>
          <TooltipContent>{modeLabel}</TooltipContent>
        </Tooltip>
      </div>
    </div>
  )
}

interface DialogBodyProps<Value> {
  settings: DateSettings
  title: string
  initialValue: Value
  onConfirm: (value: Value) => void
  mode: DatePickerMode
  onModeChange: (mode: DatePickerMode) => void
  clearable: boolean
}

function DatePickerDialogBody({
  settings,
  title,
  initialValue,
  onConfirm,
  mode,
  onModeChange,
  clearable,
}: DialogBodyProps<string>) {
  const { labels } = settings
  const cancelRef = React.useRef<HTMLButtonElement>(null)
  const [value, setValue] = React.useState(initialValue)
  const picker = useDatePickerView(settings, initialValue, { y: "years" })
  const { month, view } = picker
  const date = toDate(value)

  function confirmAndClose(next: string) {
    onConfirm(next)
    cancelRef.current?.click()
  }

  return (
    <>
      <DatePickerHeader
        title={title}
        headline={
          date
            ? settings.headline(date)
            : mode === "input"
              ? labels.enterDate
              : labels.selectedDate
        }
        mode={mode}
        onModeChange={(next) => {
          if (date) picker.setMonth(date)
          onModeChange(next)
        }}
        labels={labels}
      />
      {mode === "input" ? (
        <DateField
          settings={settings}
          variant="outlined"
          label={labels.date}
          value={value}
          onValueChange={setValue}
          onEnter={confirmAndClose}
          className="px-6 pt-2.5 pb-2"
        />
      ) : (
        <div role="presentation" onKeyDown={picker.handleKeyDown}>
          <div className="sticky top-0 z-10 flex h-14 items-center justify-between bg-surface-container-high ps-4 pe-3">
            <DatePickerMenuButton
              label={labels.year}
              shortcut="Y"
              isOpen={view === "years"}
              onClick={() => picker.toggleView("years")}
              settings={settings}
            >
              {settings.monthAndYear(month)}
            </DatePickerMenuButton>
            {view === "days" && (
              <div className="flex gap-2 px-1">
                <DatePickerStep
                  step={-1}
                  settings={settings}
                  month={month}
                  onMonthChange={picker.setMonth}
                />
                <DatePickerStep
                  step={1}
                  settings={settings}
                  month={month}
                  onMonthChange={picker.setMonth}
                />
              </div>
            )}
          </div>
          {view === "days" ? (
            <DatePickerMonth
              settings={settings}
              month={month}
              onMonthChange={picker.setMonth}
              value={value}
              onValueChange={setValue}
              onEnter={confirmAndClose}
              isDayFocused={picker.isDayFocused}
              showOutsideDays={false}
              // Room for six weeks, so that the buttons stay where they are.
              className="min-h-84 py-0"
            />
          ) : (
            <DatePickerOptions
              label={labels.year}
              options={getYearOptions(settings)}
              selected={month.getFullYear()}
              columns={3}
              onSelect={(year) =>
                picker.closeList(new Date(year, month.getMonth(), 1))
              }
              onCancel={() => picker.closeList()}
              className="grid h-84 grid-cols-3 justify-items-center px-3"
              // `before` fills the space around it, for fingers.
              optionClassName="my-2 h-9 w-18 rounded-full text-muted-foreground outline-offset-2 before:absolute before:-inset-x-2 before:-inset-y-2 aria-selected:bg-primary aria-selected:text-primary-foreground"
            />
          )}
        </div>
      )}
      <DatePickerActions
        Close={DialogClose}
        cancelRef={cancelRef}
        labels={labels}
        isComplete={Boolean(value) || clearable}
        onConfirm={() => onConfirm(value)}
        onClear={clearable ? () => setValue("") : undefined}
      />
    </>
  )
}

const rangeComponents: React.ComponentProps<typeof Calendar>["components"] = {
  // Not a live region as in a calendar with one month: these names never change.
  CaptionLabel: ({ role: _role, "aria-live": _live, ...props }) => (
    <span {...props} />
  ),
  // All months together are one Tab stop.
  DayButton: (props) => (
    <CalendarDayButton {...props} tabIndex={props.modifiers.tabStop ? 0 : -1} />
  ),
}

/** One month of the list. It only renders again when something in it changes. */
const DateRangeMonth = React.memo(function DateRangeMonth({
  settings,
  month,
  start,
  end,
  tabStop,
  onSelect,
  onFocus,
}: {
  settings: DateSettings
  month: Date
  start: string
  end: string
  tabStop?: string
  onSelect: (date: string) => void
  onFocus: (date: string) => void
}) {
  return (
    <Calendar
      {...getCalendarProps(settings)}
      mode="range"
      month={month}
      hideWeekdays
      showOutsideDays={false}
      disableNavigation
      components={rangeComponents}
      modifiers={{ tabStop: toDate(tabStop) ?? false }}
      selected={{
        from: toDate(start),
        // One day needs no band beside it.
        to: end === start ? undefined : toDate(end),
      }}
      onSelect={(_, date) => onSelect(toValue(date))}
      onDayFocus={(date) => onFocus(toValue(date))}
      className="w-full"
      classNames={{
        month_caption:
          "flex h-(--cell-size) items-center px-3 type-title-small text-muted-foreground",
        // The band goes on to the edge when the range does.
        range_start: "before:start-1/2 before:bg-secondary last:before:-end-3",
        range_middle:
          "before:bg-secondary first:before:-start-3 last:before:-end-3",
        range_end: "before:end-1/2 before:bg-secondary first:before:-start-3",
      }}
    />
  )
})

/** A row for the name and one for each week. */
function countRows(month: Date, weekStartsOn: number) {
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const offset = (month.getDay() - weekStartsOn + 7) % 7
  return 1 + Math.ceil((offset + days) / 7)
}

/** The index of the last month that starts above `y`. */
function findMonthAt(months: HTMLCollection, y: number) {
  let [low, high] = [0, months.length - 1]
  while (low < high) {
    const middle = Math.ceil((low + high) / 2)
    if ((months[middle] as HTMLElement).offsetTop <= y) low = middle
    else high = middle - 1
  }
  return low
}

/**
 * A list of all months, to choose the first and the last date from. Only the ones near the
 * visible part have days, because thousands of buttons are too slow for phones.
 */
function DateRangeMonths({
  settings,
  value: { start, end },
  onValueChange,
}: {
  settings: DateSettings
  value: DateRangeValue
  onValueChange: React.Dispatch<React.SetStateAction<DateRangeValue>>
}) {
  const direction = useDirection()
  const listRef = React.useRef<HTMLDivElement>(null)
  const { firstMonth, lastMonth, weekStartsOn } = settings
  const months = React.useMemo(
    () =>
      Array.from(
        { length: monthsBetween(firstMonth, lastMonth) + 1 },
        (_, index) => {
          const month = addMonths(firstMonth, index)
          return { month, rows: countRows(month, weekStartsOn) }
        }
      ),
    [firstMonth, lastMonth, weekStartsOn]
  )

  /** The date itself or the next one in a direction that people can choose. */
  function findAvailable(value: string, step: 1 | -1) {
    const date = toDate(value)
    for (let attempt = 0; date && attempt < 366; attempt++) {
      const next = toValue(date)
      const index = monthsBetween(firstMonth, date)
      if (index < 0 || index >= months.length) return undefined
      if (!settings.isUnavailable(next)) return next
      date.setDate(date.getDate() + step)
    }
    return undefined
  }

  // The day that has the focus, or gets it from the Tab key.
  const [tabStop, setTabStop] = React.useState(() => {
    const today = toValue(new Date())
    const wanted = start || today
    const month = settings.clampMonth(toDate(wanted) ?? new Date())
    const isInList = monthsBetween(month, toDate(wanted) ?? month) === 0
    return (
      findAvailable(isInList ? wanted : toValue(month), 1) ??
      findAvailable(toValue(month), 1) ??
      toValue(month)
    )
  })
  const tabStopIndex = monthsBetween(firstMonth, toDate(tabStop) ?? firstMonth)
  const [shownIndex] = React.useState(tabStopIndex)
  const [nearby, setNearby] = React.useState({
    first: shownIndex - 1,
    last: shownIndex + 2,
  })

  React.useLayoutEffect(() => {
    const list = listRef.current
    const month = list?.children[shownIndex] as HTMLElement | undefined
    if (list && month) list.scrollTop = month.offsetTop
  }, [shownIndex])

  // A key can move the focus to a month that has no days until the next render.
  const focusTarget = React.useRef<string | null>(null)
  React.useLayoutEffect(() => {
    if (!focusTarget.current) return
    listRef.current
      ?.querySelector<HTMLElement>(
        `td[data-day="${focusTarget.current}"]:not([data-outside]) button`
      )
      ?.focus()
    focusTarget.current = null
  }, [tabStop])

  function handleScroll(event: React.UIEvent<HTMLDivElement>) {
    const { children, scrollTop, clientHeight } = event.currentTarget
    const first = findMonthAt(children, scrollTop) - 2
    const last = findMonthAt(children, scrollTop + clientHeight) + 2
    setNearby((nearby) =>
      nearby.first === first && nearby.last === last ? nearby : { first, last }
    )
  }

  /** The keys of a calendar, but across the months. */
  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const cell = (event.target as HTMLElement).closest("td")
    const date = toDate(cell?.dataset.day)
    if (!date) return
    const [year, month, day] = [
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
    ]
    const addDays = (count: number) => new Date(year, month, day + count)
    const goToMonth = (count: number) => {
      const lastDay = new Date(year, month + count + 1, 0)
      return new Date(year, month + count, Math.min(day, lastDay.getDate()))
    }
    const forward = direction === "rtl" ? -1 : 1
    const monthStep = event.shiftKey ? 12 : 1
    const targets: Record<string, () => Date> = {
      ArrowRight: () => addDays(forward),
      ArrowLeft: () => addDays(-forward),
      ArrowDown: () => addDays(7),
      ArrowUp: () => addDays(-7),
      PageDown: () => goToMonth(monthStep),
      PageUp: () => goToMonth(-monthStep),
      Home: () => new Date(year, month, 1),
      End: () => new Date(year, month + 1, 0),
    }
    if (!(event.key in targets)) return
    event.preventDefault()
    event.stopPropagation()
    const target = targets[event.key]()
    const isBack =
      event.key === "End" || (event.key !== "Home" && target < date)
    const next = findAvailable(toValue(target), isBack ? -1 : 1)
    if (!next || next === tabStop) return
    focusTarget.current = next
    setTabStop(next)
  }

  const selectDate = React.useCallback(
    (date: string) =>
      onValueChange(({ start, end }) =>
        start && !end && date >= start
          ? { start, end: date }
          : { start: date, end: "" }
      ),
    [onValueChange]
  )

  const weekdays = Array.from({ length: 7 }, (_, index) => {
    // January 1, 2023 was a Sunday.
    const date = new Date(2023, 0, 1 + weekStartsOn + index)
    return {
      name: settings.weekday(date),
      letter: settings.narrowWeekday(date),
    }
  })

  return (
    <>
      <div
        aria-hidden
        className="flex h-12 shrink-0 items-center px-3 type-body-large"
      >
        {weekdays.map(({ name, letter }) => (
          <span key={name} title={name} className="flex-1 text-center">
            {letter}
          </span>
        ))}
      </div>
      <div
        ref={listRef}
        role="presentation"
        onScroll={handleScroll}
        onKeyDownCapture={handleKeyDown}
        className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain [--cell-size:--spacing(12)]"
      >
        {months.map(({ month, rows }, index) => {
          const isTabStopMonth = index === tabStopIndex
          const isShown =
            isTabStopMonth || (index >= nearby.first && index <= nearby.last)
          const key = toValue(month)
          const nextKey = toValue(addMonths(month, 1))
          const isInRange = start < nextKey && (end || start) >= key
          return (
            <div
              key={key}
              style={{ blockSize: `calc(var(--cell-size) * ${rows})` }}
            >
              {isShown && (
                <DateRangeMonth
                  settings={settings}
                  month={month}
                  start={isInRange ? start : ""}
                  end={isInRange ? end : ""}
                  tabStop={isTabStopMonth ? tabStop : undefined}
                  onSelect={selectDate}
                  onFocus={setTabStop}
                />
              )}
            </div>
          )
        })}
      </div>
    </>
  )
}

function DateRangePickerDialogBody({
  settings,
  title,
  initialValue,
  onConfirm,
  mode,
  onModeChange,
  clearable,
  isFullscreen,
}: DialogBodyProps<DateRangeValue> & { isFullscreen: boolean }) {
  const { labels } = settings
  const cancelRef = React.useRef<HTMLButtonElement>(null)
  const [value, setValue] = React.useState(initialValue)
  const [start, end] = [toDate(value.start), toDate(value.end)]
  const isInput = mode === "input"
  const isReversed = Boolean(start && end && start > end)
  const isEmpty = !start && !end
  const isComplete =
    Boolean(start && end && !isReversed) || (clearable && isEmpty)
  const format =
    start && end && start.getFullYear() !== end.getFullYear()
      ? settings.shortWithYear
      : settings.short

  function changeMode(next: DatePickerMode) {
    // The calendar goes on from the first date, so it cannot show these.
    if (isReversed || !start) setValue({ ...value, end: "" })
    onModeChange(next)
  }

  function handleEnter(next: DateRangeValue) {
    if (!next.start || !next.end || next.end < next.start) return
    onConfirm(next)
    cancelRef.current?.click()
  }

  return (
    <>
      <DatePickerHeader
        title={title}
        headline={
          isInput && isEmpty
            ? labels.enterDates
            : `${start ? format(start) : labels.startDate} – ${end ? format(end) : labels.endDate}`
        }
        isRange={!(isInput && isEmpty)}
        isFullscreen={isFullscreen}
        mode={mode}
        onModeChange={changeMode}
        labels={labels}
      >
        {isFullscreen && (
          <div className="flex items-center justify-between ps-1 pe-3 pt-3">
            <DialogClose
              render={<IconButton aria-label={labels.close} className="my-1" />}
            >
              <XIcon />
            </DialogClose>
            <div className="flex gap-2">
              {clearable && (
                <Button
                  variant="ghost"
                  onClick={() => setValue({ start: "", end: "" })}
                >
                  {labels.clear}
                </Button>
              )}
              <DialogClose
                render={<Button variant="ghost" />}
                disabled={!isComplete}
                onClick={() => onConfirm(value)}
              >
                {labels.save}
              </DialogClose>
            </div>
          </div>
        )}
      </DatePickerHeader>
      {isInput ? (
        <div className="flex gap-2 px-6 pt-2.5 pb-2">
          <DateField
            settings={settings}
            variant="outlined"
            label={labels.startDate}
            value={value.start}
            onValueChange={(next) => setValue({ ...value, start: next })}
            onEnter={(next) => handleEnter({ ...value, start: next })}
          />
          <DateField
            settings={settings}
            variant="outlined"
            label={labels.endDate}
            error={isReversed ? labels.endBeforeStart : undefined}
            value={value.end}
            onValueChange={(next) => setValue({ ...value, end: next })}
            onEnter={(next) => handleEnter({ ...value, end: next })}
          />
        </div>
      ) : (
        <DateRangeMonths
          settings={settings}
          value={value}
          onValueChange={setValue}
        />
      )}
      {!isFullscreen && (
        <DatePickerActions
          Close={DialogClose}
          cancelRef={cancelRef}
          labels={labels}
          isComplete={isComplete}
          onConfirm={() => onConfirm(value)}
          onClear={
            clearable ? () => setValue({ start: "", end: "" }) : undefined
          }
          className={cn(!isInput && "border-t border-border")}
        />
      )}
    </>
  )
}

/**
 * Starts over when the dialog opens. Unmounting is not enough for that, because a dialog that
 * opens again during its closing animation was never unmounted.
 */
function DatePickerDialogPopup({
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

function DatePickerDialogFrame({
  className,
  ...props
}: React.ComponentProps<typeof DialogContent>) {
  const popupRef = React.useRef<HTMLDivElement>(null)
  return (
    <DialogContent
      ref={popupRef}
      showCloseButton={false}
      initialFocus={() => getInitialFocus(popupRef.current)}
      className={cn("gap-0 p-0", className)}
      render={(popupProps, { open }) => (
        <DatePickerDialogPopup {...popupProps} isOpen={open} />
      )}
      {...props}
    />
  )
}

interface DialogOptions
  extends
    DateOptions,
    Omit<
      React.ComponentProps<typeof DialogContent>,
      "children" | "defaultValue" | "ref" | "showCloseButton" | "variant"
    > {
  /** Shown above the date, for example "Departure". It names the dialog. */
  title?: string
  /** Start with the calendar or by typing. A built-in button switches between them. */
  defaultMode?: DatePickerMode
  /** Adds a button that removes the date. */
  clearable?: boolean
}

const dialogClassName =
  "max-h-[calc(100dvh-1.5rem)] max-w-[calc(100%-1rem)] sm:max-w-none"

interface DatePickerDialogContentProps extends DialogOptions {
  /** A date like "2025-08-17", or an empty text. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}

/** Modal date picker, for use in a `Dialog`. The value changes when people select OK. */
function DatePickerDialogContent({
  className,
  title,
  value,
  defaultValue = "",
  onValueChange,
  defaultMode = "pick",
  clearable = false,
  min,
  max,
  isDateDisabled,
  locale,
  weekStartsOn,
  labels,
  ...props
}: DatePickerDialogContentProps) {
  const settings = useDateSettings({
    min,
    max,
    isDateDisabled,
    locale,
    weekStartsOn,
    labels,
  })
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const [mode, setMode] = React.useState(defaultMode)

  return (
    <DatePickerDialogFrame
      data-slot="date-picker-dialog-content"
      className={cn(
        dialogClassName,
        mode === "input" ? "w-82" : "w-90",
        className
      )}
      {...props}
    >
      <DatePickerDialogBody
        settings={settings}
        title={title ?? settings.labels.selectDate}
        initialValue={value ?? internalValue}
        onConfirm={(next) => {
          setInternalValue(next)
          onValueChange?.(next)
        }}
        mode={mode}
        onModeChange={setMode}
        clearable={clearable}
      />
    </DatePickerDialogFrame>
  )
}

interface DateRangePickerDialogContentProps extends DialogOptions {
  value?: DateRangeValue
  defaultValue?: DateRangeValue
  onValueChange?: (value: DateRangeValue) => void
}

const emptyRange: DateRangeValue = { start: "", end: "" }

/**
 * Modal picker for a first and a last date, for use in a `Dialog`. It fills the screen in small
 * windows. The value changes when people select OK or Save.
 */
function DateRangePickerDialogContent({
  className,
  title,
  value,
  defaultValue = emptyRange,
  onValueChange,
  defaultMode = "pick",
  clearable = false,
  min,
  max,
  isDateDisabled,
  locale,
  weekStartsOn,
  labels,
  ...props
}: DateRangePickerDialogContentProps) {
  const settings = useDateSettings({
    min,
    max,
    isDateDisabled,
    locale,
    weekStartsOn,
    labels,
  })
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const [mode, setMode] = React.useState(defaultMode)
  const isCompact = useCompactWindow()
  const isFullscreen = isCompact && mode === "pick"

  return (
    <DatePickerDialogFrame
      data-slot="date-range-picker-dialog-content"
      variant={isFullscreen ? "fullscreen" : "default"}
      className={cn(
        !isFullscreen && dialogClassName,
        !isFullscreen && (mode === "input" ? "w-82" : "h-142 w-90"),
        mode === "pick" && "overflow-hidden",
        className
      )}
      {...props}
    >
      <DateRangePickerDialogBody
        settings={settings}
        title={title ?? settings.labels.selectDates}
        initialValue={value ?? internalValue}
        onConfirm={(next) => {
          setInternalValue(next)
          onValueChange?.(next)
        }}
        mode={mode}
        onModeChange={setMode}
        clearable={clearable}
        isFullscreen={isFullscreen}
      />
    </DatePickerDialogFrame>
  )
}

interface DatePickerProps
  extends Omit<DateFieldProps, "trailing">, DateOptions {
  /** A date like "2025-08-17", or an empty text. */
  value?: string
  defaultValue?: string
  /** Gets an empty text while the date is incomplete, not available or removed. */
  onValueChange?: (value: string) => void
  /** Name of the field in a form, which gets a value like "2025-08-17". */
  name?: string
}

/**
 * Text field for a date, with a button that opens a calendar: below the field, or as a dialog in
 * small windows.
 */
function DatePicker({
  className,
  label,
  value: controlledValue,
  defaultValue = "",
  onValueChange,
  name,
  disabled,
  readOnly,
  min,
  max,
  isDateDisabled,
  locale,
  weekStartsOn,
  labels,
  ...props
}: DatePickerProps) {
  const settings = useDateSettings({
    min,
    max,
    isDateDisabled,
    locale,
    weekStartsOn,
    labels,
  })
  const fieldRef = React.useRef<HTMLDivElement>(null)
  const popupRef = React.useRef<HTMLDivElement>(null)
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const [isOpen, setIsOpen] = React.useState(false)
  const [openings, setOpenings] = React.useState(0)
  const isCompact = useCompactWindow()
  const value = controlledValue ?? internalValue

  function changeValue(next: string) {
    setInternalValue(next)
    onValueChange?.(next)
  }

  function changeOpen(next: boolean) {
    setIsOpen(next)
    // The picker starts over each time, also when its closing animation still runs.
    if (next) setOpenings(openings + 1)
  }

  const Trigger = isCompact ? DialogTrigger : PopoverPrimitive.Trigger

  return (
    <PopoverPrimitive.Root
      open={isOpen && !isCompact}
      onOpenChange={changeOpen}
      modal="trap-focus"
    >
      <Dialog open={isOpen && isCompact} onOpenChange={changeOpen}>
        <div
          ref={fieldRef}
          data-slot="date-picker"
          className={cn("w-full", className)}
        >
          <DateField
            settings={settings}
            label={label}
            value={value}
            onValueChange={changeValue}
            disabled={disabled}
            readOnly={readOnly}
            trailing={
              <Trigger
                disabled={disabled || readOnly}
                render={
                  <IconButton aria-label={settings.labels.openCalendar} />
                }
              >
                <CalendarIcon />
              </Trigger>
            }
            {...props}
          />
          {name && (
            <input
              type="hidden"
              name={name}
              value={value}
              disabled={disabled}
            />
          )}
        </div>
        {isCompact && (
          <DatePickerDialogContent
            title={label}
            value={value}
            onValueChange={changeValue}
            min={min}
            max={max}
            isDateDisabled={isDateDisabled}
            locale={locale}
            weekStartsOn={weekStartsOn}
            labels={labels}
          />
        )}
      </Dialog>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner
          anchor={fieldRef}
          align="start"
          side="bottom"
          sideOffset={4}
          className="isolate z-50"
        >
          <PopoverPrimitive.Popup
            ref={popupRef}
            data-slot="date-picker-content"
            aria-label={label}
            initialFocus={() => getInitialFocus(popupRef.current)}
            className="max-h-(--available-height) w-90 max-w-(--available-width) origin-(--transform-origin) overflow-y-auto rounded-(--corner-large) bg-surface-container-high text-foreground shadow-lg outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 motion-reduce:duration-0"
          >
            <DockedDatePicker
              key={openings}
              settings={settings}
              initialValue={value}
              onConfirm={changeValue}
            />
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { DatePicker, DatePickerDialogContent, DateRangePickerDialogContent }
export type {
  DatePickerDialogContentProps,
  DatePickerLabels,
  DatePickerProps,
  DateRangePickerDialogContentProps,
  DateRangeValue,
}

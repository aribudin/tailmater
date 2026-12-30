"use client"

import * as React from "react"
import { cn } from "cn"

/** A looping field repeats its values until there are this many on both sides. */
const LOOP_REACH = 100

/** How long scrolling must have stopped, and typing must have paused, in milliseconds. */
const SCROLL_PAUSE = 150
const TYPING_PAUSE = 1000

interface ScrollFieldProps extends Omit<
  React.ComponentProps<"div">,
  "children" | "defaultValue" | "onChange" | "role" | "tabIndex"
> {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  min?: number
  max?: number
  step?: number
  /** Text of a value, for example to write 7 as "07" or to show names. */
  format?: (value: number) => string
  /** Continue with the first value after the last one, and the other way around. */
  loop?: boolean
  /**
   * `input` replaces the list with a text input. Material asks for a way to type the value, so
   * put a button that switches the mode near the field, or a separate text field.
   */
  mode?: "scroll" | "input"
  disabled?: boolean
  /** Name of the field in a form. */
  name?: string
}

function rangeOf(min: number, max: number, step: number) {
  const count = Math.max(1, Math.floor((max - min) / step + 1e-9) + 1)
  // Rounding keeps steps like 0.1 from ending up as 0.30000000000000004.
  return Array.from({ length: count }, (_, index) =>
    Number((min + index * step).toPrecision(12))
  )
}

function nearestIndex(values: number[], value: number) {
  return values.reduce(
    (nearest, candidate, index) =>
      Math.abs(candidate - value) < Math.abs(values[nearest] - value)
        ? index
        : nearest,
    0
  )
}

/** Finds a value by its text or number, or otherwise the first one that starts with the text. */
function findTyped(labels: string[], values: number[], typed: string) {
  const text = typed.trim().toLowerCase()
  if (text === "") return { exact: -1, partial: -1 }
  const texts = labels.map((label) => label.toLowerCase())
  const sameText = texts.indexOf(text)
  return {
    exact: sameText >= 0 ? sameText : values.indexOf(Number(text)),
    partial: texts.findIndex((label) => label.startsWith(text)),
  }
}

/** Minimum width and padding for up to 2, 3, and 4 or more characters. */
function sizeFor(labels: string[]) {
  const length = Math.max(...labels.map((label) => label.length))
  if (length <= 2) return "min-w-25 [--scroll-field-padding:16px]"
  if (length === 3) return "min-w-36 [--scroll-field-padding:16px]"
  return "min-w-46.5 [--scroll-field-padding:24px]"
}

const ScrollFieldItem = React.memo(function ScrollFieldItem({
  isActive,
  isExposed,
  className,
  ...props
}: React.ComponentProps<"div"> & { isActive: boolean; isExposed: boolean }) {
  return (
    <div
      role={isExposed ? "option" : undefined}
      aria-selected={isExposed ? isActive : undefined}
      aria-hidden={isExposed ? undefined : true}
      data-slot="scroll-field-item"
      data-active={isActive || undefined}
      className={cn(
        "flex h-(--scroll-field-row) cursor-pointer snap-center items-center justify-center whitespace-nowrap transition-[color,font-size] motion-spatial-fast group-data-disabled/scroll-field:cursor-default group-data-disabled/scroll-field:text-foreground/38 in-data-jumping:transition-none!",
        isActive
          ? "cursor-default type-display-large type-emphasized text-foreground"
          : "type-display-medium text-input",
        className
      )}
      {...props}
    />
  )
})

interface ScrollFieldPartProps {
  id?: string
  "aria-label"?: string
  "aria-labelledby"?: string
  "aria-describedby"?: string
  labels: string[]
  values: number[]
  index: number
  disabled: boolean
  onIndexChange: (index: number) => void
}

/** Not from `offsetHeight`, whose rounding adds up over many rows. */
function rowHeight(list: HTMLElement) {
  const row = list.firstElementChild
  return (row && parseFloat(getComputedStyle(row).height)) || 52
}

function scrollToRow(list: HTMLElement, row: number) {
  const isReduced = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)"
  ).matches
  list.scrollTo?.({
    top: row * rowHeight(list),
    behavior: isReduced ? "instant" : "smooth",
  })
}

function ScrollFieldList({
  labels,
  values,
  index,
  disabled,
  loop,
  onIndexChange,
  ...props
}: ScrollFieldPartProps & { loop: boolean }) {
  const count = values.length
  const copies = loop ? 1 + 2 * Math.ceil(LOOP_REACH / count) : 1
  const middleCopy = (copies - 1) / 2
  const [copyState, setCopy] = React.useState(middleCopy)
  const copy = Math.min(copyState, copies - 1)
  const row = copy * count + index

  const itemId = React.useId()
  const listRef = React.useRef<HTMLDivElement>(null)
  // The row an animation is on its way to. The rows it passes are not selected.
  const targetRef = React.useRef<number | null>(null)
  const isTouchedRef = React.useRef(false)
  const isJumpingRef = React.useRef(false)
  const pauseRef = React.useRef<number>(undefined)
  const typedRef = React.useRef({ text: "", time: 0 })
  // False in server-rendered HTML and until React has taken it over.
  const isReady = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )

  function selectRow(next: number) {
    const last = copies * count - 1
    const nextRow = Math.max(0, Math.min(last, next))
    setCopy(Math.floor(nextRow / count))
    if (nextRow % count !== index) onIndexChange(nextRow % count)
  }

  // Align before the first paint, and again when the field is shown after being hidden, which
  // resets its scroll position, or when the text size changes.
  const alignRef = React.useRef(() => {})
  React.useLayoutEffect(() => {
    alignRef.current = () => {
      const list = listRef.current
      targetRef.current = null
      if (list) list.scrollTop = row * rowHeight(list)
    }
  })
  React.useLayoutEffect(() => {
    const list = listRef.current
    if (!isReady || !list) return
    alignRef.current()
    if (typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(() => alignRef.current())
    observer.observe(list)
    if (list.firstElementChild) observer.observe(list.firstElementChild)
    return () => observer.disconnect()
  }, [isReady])

  // Follow the value when it changes by anything other than scrolling, and keep it in the middle
  // when the same value of another copy takes over.
  React.useLayoutEffect(() => {
    const list = listRef.current
    if (!isReady || !list) return
    const height = rowHeight(list)
    if (isJumpingRef.current) {
      isJumpingRef.current = false
      list.scrollTop = row * height
      // Reading the layout applies the new styles while transitions are still off.
      list.getBoundingClientRect()
      list.removeAttribute("data-jumping")
      return
    }
    const isThere = Math.round(list.scrollTop / height) === row
    if (targetRef.current === row || (targetRef.current === null && isThere)) {
      return
    }
    targetRef.current = row
    scrollToRow(list, row)
  }, [row, isReady])

  React.useEffect(() => () => window.clearTimeout(pauseRef.current), [])

  // The timer below needs the state of the last render, not of the scroll event that set it.
  const settleRef = React.useRef(() => {})
  React.useLayoutEffect(() => {
    settleRef.current = () => {
      const list = listRef.current
      if (!list || isTouchedRef.current) return
      targetRef.current = null
      if (Math.abs(list.scrollTop - row * rowHeight(list)) > 0.5) {
        // Chrome stops snapping when the text size changes meanwhile, and the owner of a
        // controlled value may not have accepted the new one.
        targetRef.current = row
        scrollToRow(list, row)
      } else if (copy !== middleCopy) {
        // Back to the middle, so that a looping field never reaches an end. The rows there look
        // the same, so nothing may animate.
        isJumpingRef.current = true
        list.setAttribute("data-jumping", "")
        setCopy(middleCopy)
      }
    }
  })

  function handleScroll(event: React.UIEvent<HTMLDivElement>) {
    const list = event.currentTarget
    window.clearTimeout(pauseRef.current)
    pauseRef.current = window.setTimeout(
      () => settleRef.current(),
      SCROLL_PAUSE
    )
    // Hiding the field resets its position without anyone scrolling.
    if (list.clientHeight === 0) return
    if (targetRef.current !== null) {
      const distance = list.scrollTop - targetRef.current * rowHeight(list)
      if (Math.abs(distance) <= 1) targetRef.current = null
      return
    }
    const next = Math.round(list.scrollTop / rowHeight(list))
    if (next !== row) selectRow(next)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (disabled || event.ctrlKey || event.metaKey || event.altKey) return
    const steps: Record<string, number> = {
      ArrowDown: 1,
      ArrowUp: -1,
      PageDown: 5,
      PageUp: -5,
      Home: -index,
      End: count - 1 - index,
    }
    if (event.key in steps) {
      event.preventDefault()
      selectRow(row + steps[event.key])
    } else if (event.key.length === 1 && event.key !== " ") {
      const typed = typedRef.current
      const isNew = event.timeStamp - typed.time > TYPING_PAUSE
      typed.text = (isNew ? "" : typed.text) + event.key
      typed.time = event.timeStamp
      const { exact, partial } = findTyped(labels, values, typed.text)
      const found = exact >= 0 ? exact : partial
      if (found >= 0) selectRow(row - index + found)
    } else if (event.key === " ") {
      // Would scroll the list by its height.
      event.preventDefault()
    }
  }

  function handleClick(event: React.MouseEvent<HTMLDivElement>) {
    const item = (event.target as Element).closest(
      "[data-slot=scroll-field-item]"
    )
    if (disabled || !item) return
    selectRow(Array.from(event.currentTarget.children).indexOf(item))
  }

  const takeOver = () => {
    targetRef.current = null
  }

  const list = (
    <div
      ref={listRef}
      role="listbox"
      tabIndex={disabled ? -1 : 0}
      aria-activedescendant={`${itemId}-${row}`}
      aria-disabled={disabled || undefined}
      className={cn(
        "size-full px-(--scroll-field-padding) select-none snap-y snap-mandatory [scrollbar-width:none] overflow-x-hidden overscroll-contain rounded-[inherit] outline-none",
        // Room to bring the first and last value to the middle.
        "before:block before:h-[calc(50%-var(--scroll-field-row)/2)] after:block after:h-[calc(50%-var(--scroll-field-row)/2)]",
        disabled ? "overflow-y-hidden" : "overflow-y-auto"
      )}
      onScroll={handleScroll}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onWheel={takeOver}
      onTouchStart={() => {
        isTouchedRef.current = true
        takeOver()
      }}
      onTouchEnd={() => {
        isTouchedRef.current = false
      }}
      onTouchCancel={() => {
        isTouchedRef.current = false
      }}
      {...props}
    >
      {Array.from({ length: copies * count }, (_, itemRow) => (
        <ScrollFieldItem
          key={itemRow}
          id={`${itemId}-${itemRow}`}
          isActive={itemRow === row}
          // Screen readers get every value once.
          isExposed={Math.floor(itemRow / count) === copy}
          // Server-rendered HTML can't be scrolled, so move the value to the middle until then.
          style={
            isReady || itemRow > 0
              ? undefined
              : { marginTop: `calc(var(--scroll-field-row) * ${-row})` }
          }
        >
          {labels[itemRow % count]}
        </ScrollFieldItem>
      ))}
    </div>
  )

  return (
    <>
      {list}
      {/* The values above and below are cut off, so their touch targets go on outside. */}
      {!disabled &&
        [-1, 1].map((direction) => (
          <div
            key={direction}
            aria-hidden
            className={cn(
              "absolute inset-x-0 hidden h-3.5 pointer-coarse:block",
              direction < 0 ? "bottom-full" : "top-full"
            )}
            onClick={() => selectRow(row + direction)}
          />
        ))}
    </>
  )
}

function ScrollFieldInput({
  labels,
  values,
  index,
  onIndexChange,
  ...props
}: ScrollFieldPartProps) {
  const [typed, setTyped] = React.useState<string | null>(null)
  const isFreshRef = React.useRef(false)
  const { exact, partial } = findTyped(labels, values, typed ?? "")
  const isNumeric = labels.every((label) => /^\d+$/.test(label))

  // Only when typing is done, because "42" starts with the valid value "4".
  function complete(text: string) {
    const match = findTyped(labels, values, text)
    const found = match.exact >= 0 ? match.exact : match.partial
    if (found >= 0 && found !== index) onIndexChange(found)
    setTyped(null)
  }

  return (
    <input
      type="text"
      inputMode={isNumeric ? "numeric" : undefined}
      autoComplete="off"
      value={typed ?? labels[index]}
      aria-invalid={(!!typed && exact < 0 && partial < 0) || undefined}
      // `w-0` keeps the width that browsers give inputs from stretching the field.
      className="h-full w-0 min-w-full rounded-[inherit] bg-transparent px-(--scroll-field-padding) text-center type-display-large type-emphasized caret-primary outline-none focus:text-primary disabled:text-foreground/38 aria-invalid:text-destructive aria-invalid:caret-destructive"
      onMouseDown={() => {
        isFreshRef.current = false
      }}
      onFocus={(event) => {
        isFreshRef.current = true
        event.currentTarget.select()
      }}
      // Safari would place the cursor when the click that gave focus ends.
      onMouseUp={(event) => {
        if (isFreshRef.current) event.preventDefault()
      }}
      onChange={(event) => setTyped(event.target.value)}
      onKeyDown={(event) => {
        if (event.key === "Enter") complete(event.currentTarget.value)
      }}
      onBlur={(event) => complete(event.currentTarget.value)}
      {...props}
    />
  )
}

/**
 * Material scroll field: a list of values, mostly numbers, with the selected one in the middle.
 * Name it with `aria-label` or `aria-labelledby`.
 */
function ScrollField({
  className,
  id,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  "aria-describedby": ariaDescribedby,
  value,
  defaultValue,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  format = String,
  loop = false,
  mode = "scroll",
  disabled = false,
  name,
  ...props
}: ScrollFieldProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue ?? min)
  const values = React.useMemo(() => rangeOf(min, max, step), [min, max, step])
  const labels = values.map(format)
  const index = nearestIndex(values, value ?? internalValue)

  const part = {
    id,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledby,
    "aria-describedby": ariaDescribedby,
    labels,
    values,
    index,
    disabled,
    onIndexChange: (next: number) => {
      setInternalValue(values[next])
      onValueChange?.(values[next])
    },
  }

  return (
    <div
      data-slot="scroll-field"
      data-mode={mode}
      data-disabled={disabled ? "" : undefined}
      className={cn(
        "group/scroll-field state-layer relative h-30 w-fit rounded-(--corner-large) bg-surface-container-lowest outline-ring [--scroll-field-row:3.25rem] has-aria-invalid:bg-destructive-container data-disabled:bg-surface-container-lowest/38",
        mode === "input"
          ? "outline-offset-[-2px] focus-within:outline-2 has-aria-invalid:outline-2 has-aria-invalid:outline-destructive"
          : "outline-offset-2 has-focus-visible:outline-2",
        sizeFor(labels),
        className
      )}
      {...props}
    >
      {mode === "input" ? (
        <ScrollFieldInput {...part} />
      ) : (
        <ScrollFieldList {...part} loop={loop} />
      )}
      {name && (
        <input
          type="hidden"
          name={name}
          value={values[index]}
          disabled={disabled}
        />
      )}
    </div>
  )
}

export { ScrollField }
export type { ScrollFieldProps }

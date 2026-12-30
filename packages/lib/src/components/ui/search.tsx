"use client"

import * as React from "react"
import { Autocomplete } from "@base-ui/react/autocomplete"

import { cn } from "cn"
import { ArrowLeftIcon } from "@/components/ui/icon"
import { IconButton } from "@/components/ui/icon-button"

/**
 * The pill around a search input. Leading and trailing icons and icon buttons go next to the
 * input. It leaves 12px free on both sides and fills them on focus, so with 12px around it on
 * phones it has Material's margins. Use `w-full` to turn that off.
 */
function SearchBar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="search"
      data-slot="search-bar"
      className={cn(
        "mx-auto flex h-14 w-[calc(100%-1.5rem)] max-w-180 items-center gap-2 rounded-full bg-surface-container-high px-2 text-foreground outline-ring transition-[width] motion-spatial-fast focus-within:w-full focus-within:outline-2 [&>:is(svg,[data-slot=icon])]:mx-2 [&>:is(svg,[data-slot=icon])]:shrink-0 [&>:is(svg,[data-slot=icon])]:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

const inputClassName =
  "h-full min-w-0 grow bg-transparent type-body-large outline-none first:ps-2 last:pe-2 placeholder:text-muted-foreground"

/** Plain search field. It has no visible label, so it needs an `aria-label`. */
function SearchInput({
  className,
  ...props
}: React.ComponentProps<"input"> & { "aria-label": string }) {
  return (
    <input
      type="search"
      data-slot="search-input"
      className={cn(inputClassName, className)}
      {...props}
    />
  )
}

/** Lets the back button close the results. */
const SearchActionsContext =
  React.createContext<React.RefObject<Autocomplete.Root.Actions | null> | null>(
    null
  )

/**
 * Search with suggestions. Pass them as `items`, or as groups: `{ value, items }`. In windows
 * narrower than 600px the bar and the results fill the screen while they are open.
 */
const SearchAutocomplete = function SearchAutocomplete({
  actionsRef,
  onOpenChange,
  ...props
}: Autocomplete.Root.Props<unknown>) {
  const ownActionsRef = React.useRef<Autocomplete.Root.Actions | null>(null)
  const actions = actionsRef ?? ownActionsRef

  return (
    <SearchActionsContext.Provider value={actions}>
      {/* Material opens the suggestions before anything is typed, and dims the page. */}
      <Autocomplete.Root
        openOnInputClick
        modal
        {...props}
        actionsRef={actions}
        onOpenChange={(open, details) => {
          // Base UI closes the results when the focus leaves the input, but in the full-screen
          // layout the other buttons in the bar have to stay within reach of the keyboard.
          const { relatedTarget } = details.event as FocusEvent
          if (
            details.reason === "focus-out" &&
            relatedTarget instanceof Element &&
            relatedTarget.closest("[data-slot=search-bar][data-full-screen]")
          ) {
            details.cancel()
            return
          }
          onOpenChange?.(open, details)
        }}
      />
    </SearchActionsContext.Provider>
  )
  // The type of the original also accepts groups of items.
} as typeof Autocomplete.Root

const mediumWindow = "(min-width: 600px)"

function subscribeToWindowSize(onChange: () => void) {
  const query = window.matchMedia?.(mediumWindow)
  query?.addEventListener("change", onChange)
  return () => query?.removeEventListener("change", onChange)
}

/** If the window has Material's compact size, for which it has the full-screen layout. */
function useCompactWindow() {
  return React.useSyncExternalStore(
    subscribeToWindowSize,
    // Tests of other projects may run this in jsdom, which has no `matchMedia`.
    () => window.matchMedia?.(mediumWindow).matches === false,
    () => false
  )
}

/**
 * Moves the bar from its place on the page to the top of the screen. The spatial easing would
 * overshoot on this distance and take the bar off the screen.
 */
function animateFrom(place: HTMLElement, bar: HTMLElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return
  }
  const { top, left, width } = place.getBoundingClientRect()
  const styles = getComputedStyle(bar)
  const duration = styles.getPropertyValue("--motion-effects-slow-duration")
  bar.animate(
    [{ top: `${top}px`, left: `${left}px`, width: `${width}px` }, {}],
    {
      duration:
        parseFloat(duration) * (duration.endsWith("ms") ? 1 : 1000) || 0,
      easing: styles.getPropertyValue("--motion-effects-slow-easing") || "ease",
    }
  )
}

/**
 * Base UI hides everything but the input and the results from assistive technology while the
 * results are open. In the full-screen layout the buttons in the bar belong to them.
 */
function keepExposed(bar: HTMLElement) {
  const observer = new MutationObserver((mutations) => {
    for (const { target, oldValue } of mutations) {
      // Icons that were hidden before stay hidden.
      if (target instanceof Element && oldValue === null) {
        target.removeAttribute("aria-hidden")
      }
    }
  })
  observer.observe(bar, {
    attributeFilter: ["aria-hidden"],
    attributeOldValue: true,
    subtree: true,
  })
  return () => observer.disconnect()
}

interface SearchAutocompleteBarProps extends Autocomplete.InputGroup.Props {
  /** Names the button that closes the full-screen results. */
  backLabel?: string
}

/**
 * Use inside `SearchAutocomplete` in place of `SearchBar`, so the results line up with the bar.
 * While the results fill the screen, a back button replaces what is before the input.
 */
function SearchAutocompleteBar({
  className,
  children,
  backLabel = "Back",
  ref,
  ...props
}: SearchAutocompleteBarProps) {
  const barRef = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => barRef.current!, [])

  return (
    <Autocomplete.InputGroup
      ref={barRef}
      role="search"
      render={(groupProps, { open }) => (
        <ExpandingSearchBar
          {...groupProps}
          className={cn(className)}
          barRef={barRef}
          open={open}
          backLabel={backLabel}
        >
          {children}
        </ExpandingSearchBar>
      )}
      {...props}
    />
  )
}

function ExpandingSearchBar({
  barRef,
  open,
  backLabel,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  barRef: React.RefObject<HTMLDivElement | null>
  open: boolean
  backLabel: string
}) {
  const actions = React.useContext(SearchActionsContext)
  const placeRef = React.useRef<HTMLDivElement>(null)
  const fullScreen = useCompactWindow() && open

  React.useLayoutEffect(() => {
    if (fullScreen && barRef.current) {
      return keepExposed(barRef.current)
    }
  }, [fullScreen, barRef])

  /*
   * The results cover the page, and the bar has to be above them wherever it is on the page. The
   * top layer does that without moving the input in the DOM, which would take away its focus and
   * close the keyboard of the phone.
   */
  React.useLayoutEffect(() => {
    const bar = barRef.current
    if (!fullScreen || !bar || !("showPopover" in bar)) {
      return
    }
    bar.popover = "manual"
    bar.showPopover()
    if (placeRef.current) {
      animateFrom(placeRef.current, bar)
    }
    return () => bar.removeAttribute("popover")
  }, [fullScreen, barRef])

  return (
    <>
      {/* Keeps the place of the bar, so the page does not move. */}
      {fullScreen && (
        <SearchBar
          ref={placeRef}
          role="none"
          className={cn(className, "invisible w-full")}
        />
      )}
      <SearchBar
        data-full-screen={fullScreen || undefined}
        className={cn(
          className,
          fullScreen &&
            // The `!` is for a bar in a `TopAppBarSearch`, which has a size and color of its own.
            "fixed top-[calc(0.5rem+env(safe-area-inset-top,0px))] right-auto bottom-auto left-3 z-[60] m-0! w-[calc(100%-1.5rem)]! max-w-none! overflow-visible bg-surface-container-high! transition-none! [&>:not([data-slot=search-back]):has(~[data-slot=search-input])]:hidden"
        )}
        {...props}
      >
        {fullScreen && (
          <IconButton
            data-slot="search-back"
            aria-label={backLabel}
            onClick={(event) => {
              // Without this, Chrome keeps `focus-within` on the bar after the button is gone.
              event.currentTarget.blur()
              actions?.current?.close()
            }}
          >
            <ArrowLeftIcon className="rtl:-scale-x-100" />
          </IconButton>
        )}
        {children}
      </SearchBar>
    </>
  )
}

/** Use inside `SearchAutocomplete` in place of `SearchInput`. */
function SearchAutocompleteInput({
  className,
  ...props
}: Autocomplete.Input.Props & { "aria-label": string }) {
  return (
    <Autocomplete.Input
      data-slot="search-input"
      className={cn(inputClassName, className)}
      {...props}
    />
  )
}

interface SearchResultsProps<ItemValue> extends Omit<
  Autocomplete.Popup.Props,
  "children"
> {
  /** Shown when nothing matches. */
  emptyMessage?: React.ReactNode
  /** Renders an item as a `SearchResult`, or a group as a `SearchResultGroup`. */
  children: (item: ItemValue, index: number) => React.ReactNode
}

/**
 * The results, in a list under the bar with the page dimmed behind it. In windows narrower than
 * 600px they fill the screen.
 */
function SearchResults<ItemValue>({
  className,
  emptyMessage = "No results",
  children,
  ...props
}: SearchResultsProps<ItemValue>) {
  const fullScreen = useCompactWindow()

  return (
    <Autocomplete.Portal>
      <Autocomplete.Positioner
        className={cn(
          "isolate z-50 outline-none",
          // Base UI sets the position for docked results in the `style`.
          fullScreen && "fixed! inset-0! size-auto! transform-none!"
        )}
        sideOffset={2}
      >
        <Autocomplete.Popup
          data-slot="search-results"
          data-full-screen={fullScreen || undefined}
          className={cn(
            "group/search-results peer/search-results flex flex-col overflow-y-auto text-popover-foreground transition-opacity motion-effects-fast data-ending-style:opacity-0 data-starting-style:opacity-0",
            fullScreen
              ? "size-full bg-surface-container-low pt-[calc(4.5rem+env(safe-area-inset-top,0px))]"
              : // The list or its groups have the background. A `box-shadow` on them would be cut off.
                "max-h-[min(var(--available-height),66dvh)] min-h-[min(15rem,var(--available-height),66dvh)] max-w-[min(45rem,var(--available-width))] min-w-(--anchor-width) rounded-(--corner-medium) filter-[drop-shadow(0_1px_2px_rgb(0_0_0/0.3))_drop-shadow(0_2px_6px_rgb(0_0_0/0.15))]",
            className
          )}
          {...props}
        >
          <Autocomplete.Empty className="flex flex-col not-empty:grow">
            <div className="grow rounded-(--corner-medium) bg-surface-container-high p-4 text-sm text-muted-foreground group-data-full-screen/search-results:bg-transparent">
              {/* Without a query there are no suggestions yet, which is not a result. */}
              <Autocomplete.Value>
                {(query) => (query.trim() ? emptyMessage : null)}
              </Autocomplete.Value>
            </div>
          </Autocomplete.Empty>
          <Autocomplete.List className="flex flex-col gap-0.5 rounded-(--corner-medium) outline-none group-data-full-screen/search-results:min-h-0 group-data-full-screen/search-results:overflow-y-auto group-data-full-screen/search-results:bg-transparent! not-data-empty:grow not-has-data-[slot=search-result-group]:gap-0 not-has-data-[slot=search-result-group]:bg-surface-container-high">
            {children}
          </Autocomplete.List>
        </Autocomplete.Popup>
        {/* Dims the page with a shadow around the bar, which has no other way to stay bright. */}
        {!fullScreen && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-[calc(100%+2px)] -z-10 h-(--anchor-height) rounded-full shadow-[0_0_0_200vmax_rgb(0_0_0/0.5)] transition-opacity motion-effects-fast peer-data-ending-style/search-results:opacity-0 peer-data-starting-style/search-results:opacity-0 in-data-[side=top]:top-[calc(100%+2px)] in-data-[side=top]:bottom-auto"
          />
        )}
      </Autocomplete.Positioner>
    </Autocomplete.Portal>
  )
}

/** Results that belong together, with a gap between them and the next group. */
function SearchResultGroup({ className, ...props }: Autocomplete.Group.Props) {
  return (
    <Autocomplete.Group
      data-slot="search-result-group"
      className={cn(
        "rounded-(--corner-small) bg-surface-container-high group-data-full-screen/search-results:bg-transparent first:rounded-t-(--corner-medium) last:grow last:rounded-b-(--corner-medium)",
        className
      )}
      {...props}
    />
  )
}

/** Names a `SearchResultGroup`, such as "Recent". */
function SearchResultLabel({
  className,
  ...props
}: Autocomplete.GroupLabel.Props) {
  return (
    <Autocomplete.GroupLabel
      data-slot="search-result-label"
      className={cn(
        "flex min-h-8 items-center px-4 pt-1 type-label-medium text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

/** Renders the items of a `SearchResultGroup` that match the search. */
function SearchResultCollection({ ...props }: Autocomplete.Collection.Props) {
  return <Autocomplete.Collection {...props} />
}

function SearchResult({ className, ...props }: Autocomplete.Item.Props) {
  return (
    <Autocomplete.Item
      data-slot="search-result"
      className={cn(
        "relative flex min-h-13 cursor-default items-center gap-3 rounded-(--corner-medium) px-4 py-2.5 type-body-large outline-none select-none state-layer [--icon-size:1.25rem] data-disabled:opacity-38 [&>:is(svg,[data-slot=icon])]:shrink-0 [&>:is(svg,[data-slot=icon])]:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  SearchBar,
  SearchInput,
  SearchAutocomplete,
  SearchAutocompleteBar,
  SearchAutocompleteInput,
  SearchResults,
  SearchResult,
  SearchResultGroup,
  SearchResultLabel,
  SearchResultCollection,
}

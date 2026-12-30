import * as React from "react"
import { Autocomplete } from "@base-ui/react/autocomplete"

import { cn } from "cn"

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

/** Search with suggestions. Pass them as `items`, or as groups: `{ value, items }`. */
const SearchAutocomplete = Autocomplete.Root

/** Use inside `SearchAutocomplete` in place of `SearchBar`, so the results line up with the bar. */
function SearchAutocompleteBar({ ...props }: Autocomplete.InputGroup.Props) {
  return (
    <Autocomplete.InputGroup render={<SearchBar />} role="search" {...props} />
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

/** The list under the bar, in the same color as the bar. */
function SearchResults<ItemValue>({
  className,
  emptyMessage = "No results",
  children,
  ...props
}: SearchResultsProps<ItemValue>) {
  return (
    <Autocomplete.Portal>
      <Autocomplete.Positioner
        className="isolate z-50 outline-none"
        sideOffset={2}
      >
        <Autocomplete.Popup
          data-slot="search-results"
          className={cn(
            // The list or its groups have the background. A `box-shadow` on them would be cut off.
            "max-h-[min(var(--available-height),66dvh)] max-w-[min(45rem,var(--available-width))] min-w-(--anchor-width) overflow-y-auto rounded-(--corner-medium) text-popover-foreground filter-[drop-shadow(0_1px_2px_rgb(0_0_0/0.3))_drop-shadow(0_2px_6px_rgb(0_0_0/0.15))] transition-opacity motion-effects-fast data-ending-style:opacity-0 data-starting-style:opacity-0",
            className
          )}
          {...props}
        >
          <Autocomplete.Empty>
            <div className="rounded-(--corner-medium) bg-surface-container-high p-4 text-sm text-muted-foreground">
              {emptyMessage}
            </div>
          </Autocomplete.Empty>
          <Autocomplete.List className="flex flex-col gap-0.5 rounded-(--corner-medium) outline-none not-has-data-[slot=search-result-group]:gap-0 not-has-data-[slot=search-result-group]:bg-surface-container-high">
            {children}
          </Autocomplete.List>
        </Autocomplete.Popup>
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
        "rounded-(--corner-small) bg-surface-container-high first:rounded-t-(--corner-medium) last:rounded-b-(--corner-medium)",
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

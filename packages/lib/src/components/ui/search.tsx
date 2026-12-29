import * as React from "react"
import { Autocomplete } from "@base-ui/react/autocomplete"

import { cn } from "cn"

/** The pill around a search input. Leading and trailing icon buttons go next to the input. */
function SearchBar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="search"
      data-slot="search-bar"
      className={cn(
        "flex h-14 w-full items-center gap-1 rounded-full border border-border bg-surface-container-high px-1 text-foreground outline-ring focus-within:outline-2",
        className
      )}
      {...props}
    />
  )
}

/** Plain search field. It has no visible label, so it needs an `aria-label`. */
function SearchInput({
  className,
  ...props
}: React.ComponentProps<"input"> & { "aria-label": string }) {
  return (
    <input
      type="search"
      data-slot="search-input"
      className={cn(
        "h-full min-w-0 grow bg-transparent px-3 outline-none placeholder:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

/** Search with suggestions. Pass the suggestions as `items`. */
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
      className={cn(
        "h-full min-w-0 grow bg-transparent px-3 outline-none placeholder:text-muted-foreground",
        className
      )}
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
  children: (item: ItemValue, index: number) => React.ReactNode
}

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
        sideOffset={8}
      >
        <Autocomplete.Popup
          data-slot="search-results"
          className={cn(
            "max-h-[min(var(--available-height),24rem)] min-w-(--anchor-width) overflow-y-auto rounded-[28px] bg-popover text-popover-foreground shadow-md transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0",
            className
          )}
          {...props}
        >
          <Autocomplete.Empty>
            <div className="p-4 text-sm text-muted-foreground">
              {emptyMessage}
            </div>
          </Autocomplete.Empty>
          <Autocomplete.List className="outline-none not-empty:py-2">
            {children}
          </Autocomplete.List>
        </Autocomplete.Popup>
      </Autocomplete.Positioner>
    </Autocomplete.Portal>
  )
}

function SearchResult({ className, ...props }: Autocomplete.Item.Props) {
  return (
    <Autocomplete.Item
      data-slot="search-result"
      className={cn(
        "relative flex min-h-14 cursor-default items-center gap-4 px-4 py-2 outline-none select-none state-layer data-disabled:opacity-38",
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
}

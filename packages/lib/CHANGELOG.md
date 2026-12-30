# @tailmater/react

## 0.3.0

### Minor Changes

- be806d4: `ChipGroup` makes chips one Tab stop with arrow keys between them, as Material asks.

## 0.2.2

### Patch Changes

- 43dd0ea: Pictures in `ListItemMedia` and `Chip` are cropped to fit instead of squashed.
- d2bc9cc: Delete and Backspace remove a focused `InputChip`, and removing one moves the focus to the chip next to it.

## 0.2.1

### Patch Changes

- af2ff82: The README explains how to load a much smaller icon font, 465 KB instead of 4 MB or a few KB with only the icons you use, and how to set up right-to-left pages.

## 0.2.0

### Minor Changes

- 059fe55: Replace the Radix components with the shadcn/ui Base UI set in Material styling, add the remaining Material components, and publish them all as a shadcn registry. Names and props now follow shadcn/ui; see "Migrating from the Radix version" in the README.

  Compared with the Radix version, sizes and colors now follow the Material 3 specification: buttons and segmented buttons are 40px high on every screen, the FAB has a level 3 shadow, the search bar has no border, and chips have a lighter outline. The slider and progress indicators have the look of the December 2023 refresh, and `CircularProgress` is 40px instead of 48px. New are `Drawer` (bottom sheet), `Combobox` (text field with a dropdown menu), and avatars, icons and selection for `InputChip`.

  The theme has the foundations of Material 3 Expressive: corner sizes (`--corner-*`), motion (`motion-spatial-*` and `motion-effects-*`) and the type scale with emphasized styles (`type-*`). Components use these corners, so they now have the same shape in shadcn projects as in the package.

  Buttons, icon buttons and toggles have the five Expressive sizes, a `round` or `square` shape, and corners that change when they are pressed or selected. `IconButton` also has `narrow` and `wide` widths. The default icon button is 40px instead of 48px, `lg` buttons are 56px, side padding on default buttons is 16px, and outlined buttons have a lighter outline and neutral text. `Icon` follows the icon size of the button around it.

  `FilterChip` and `InputChip` have Expressive corners: 12px, and fully rounded when selected. `FilterChip` takes an `icon`. `Chip` is deprecated, because Material replaced assist and suggestion chips with extra-small square buttons.

  Text fields have the Expressive look: 16px corners, no line under filled fields, and the label inside outlined ones. A focused field has an outline, and an invalid one gets a red background or outline and an error icon. `TextFieldGroup` connects related fields. `TextField` now shows the message of a failed browser or `validate` check, which was blank before. `Input`, `Textarea` and `ComboboxChips` have the same corners, focus and hover states.

  `ButtonGroup` keeps related buttons together, and the ones beside a pressed button make room for it. `ToggleGroup` does the same, spaces its items by their size, and forms a connected button group with `spacing={0}`. Its new `required` prop keeps one item selected. `SegmentedButton` is deprecated, because Material replaced it with the connected button group.

  `SplitButton` joins a main action to a button that opens a menu of related actions.

  `Toolbar` holds the actions of a page. It is `docked` at the bottom of the window or `floating`, horizontal or vertical, in `standard` or `vibrant` colors. `BottomAppBar` is deprecated, because Material replaced it with the docked toolbar.

  `NavigationRail` can expand, inside a `NavigationRailProvider` with a `NavigationRailTrigger`: beside the page, over it with `modal`, or only on demand with `hideWhenCollapsed`. `NavigationRailSection` holds destinations that only show when expanded. The rail is 96px wide, was 80px, and has the color of the page. `NavigationBar` is 64px high, was 80px, and puts labels beside the icons from 600px on. `NavigationDrawer` is deprecated, because Material replaced it with the expanded rail.

  `TopAppBar` has the variants `medium-flexible`, `large-flexible` and `search`, centered text with `align`, and a subtitle. It has the color of the page, and `scrolled` fills it. `center`, `medium` and `large` are deprecated, because Material replaced them.

  `Fab` has the sizes `md`, `extended-md` and `extended-lg`. Its variants have Material's new names: `primary`, `secondary` and `tertiary` are now `primary-container` (the default), `secondary-container` and `tertiary-container`, and the old names have the new solid colors. The label of an extended FAB is larger. `sm` and `surface` are deprecated, because Material no longer recommends them. The theme has a new `tertiary` color.

  `List` has a `segmented` variant, with filled items and a small gap between them. An item gets a color and rounder corners when it is selected, by `aria-current` or `aria-pressed` on its `ListItemButton` or by a checkbox, radio button or switch in it. Buttons for other actions can go in a `ListItemTrailing` after the `ListItemButton`. Items are 52px high, were 56px, with less space at the end and 20px icons.

  `DropdownMenu` has the Expressive look: rounder corners, 20px icons, a colored background for checked items, and submenus that take over the focus from their menu. `DropdownMenuContent` has `grouped`, for a gap between groups, and the `color` `vibrant`. The check mark is now before the text. Menus are as wide as their content, up to 280px, instead of at least 200px. `ComboboxContent` has the same look.

  `SearchBar` grows by 12px on both sides on focus. `SearchResults` has the color of the bar and sits right below it, and `SearchResultGroup`, `SearchResultLabel` and `SearchResultCollection` divide the results into groups with a gap between them. `SearchAutocomplete` opens its results on a click, before anything is typed. They fill the screen in windows narrower than 600px, and in larger ones they are at least 240px high and the page behind them is dimmed.

  `Spinner` is the Material loading indicator: a shape that turns and morphs while something loads, for waits of up to about 5 seconds. `contained` puts a circle behind it.

  `FabMenu` opens two to six related actions from a `Fab`, which turns into the button that closes it.

  `Progress` and `CircularProgress` can be wavy, with `shape="wavy"`, and have a `thickness`. While the progress is unknown, `Progress` leaves a gap between the moving lines and the track.

  `Slider` has five sizes, an `icon` inside the track that moves past the handle at low values, and a `centered` variant that fills the track from the middle.

  `ScrollField` selects a value, mostly a number, by swiping, scrolling or with the keyboard. It can loop, and `mode="input"` turns it into a text input. The theme has a new `surface-container-lowest` color.

  `TimePicker` sets a time in the page with scroll fields or by typing, and `TimePickerDialogContent` does so in a dialog, with a dial or scroll fields. Both have 12-hour and 24-hour time.

  `Shape` crops an image or a background to one of the 35 shapes of Material, and morphs when its `shape` changes. `getShapePath` gives a shape as a value for `clip-path`.

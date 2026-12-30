# tailmater-react

![Build Status](https://img.shields.io/github/actions/workflow/status/jhigger/tailmater-react/ci.yml?branch=main)
![NPM Version](https://img.shields.io/npm/v/@tailmater/react)
![License](https://img.shields.io/npm/l/@tailmater/react)

Tailmater React is a Material Design 3 component library for React 19. It is the [shadcn/ui](https://ui.shadcn.com/) Base UI component set with Material styling, plus the Material components shadcn/ui does not have. [Base UI](https://base-ui.com/) provides behavior and accessibility and [Tailwind CSS v4](https://tailwindcss.com/) the styling. You can copy the components into your project with the shadcn CLI or install them as a package. See them all in the [docs](https://jhigger.github.io/tailmater-react/).

Components that also exist in shadcn/ui keep its names, props and structure, so its [documentation](https://ui.shadcn.com/docs/components) applies here too.

## Install with the shadcn CLI

The docs serve the registry. Add it to your project's `components.json`:

```json
{
  "registries": {
    "@tailmater": "https://jhigger.github.io/tailmater-react/r/{name}.json"
  }
}
```

Then add the components you need. The theme and other dependencies come along automatically:

```bash
npx shadcn@latest add @tailmater/button @tailmater/dialog
```

The theme sets the standard shadcn color variables (`--primary`, `--secondary`, `--border` and so on), so other shadcn components in your project pick up the Material colors too. Components with the same name, such as `button`, are replaced.

## Install as a package

```bash
npm install @tailmater/react
```

```css
@import "tailwindcss";
@import "@tailmater/react/theme.css";
```

```tsx
import { Button, Icon } from "@tailmater/react";

export default function App() {
  return (
    <Button variant="secondary">
      <Icon>add</Icon>
      New note
    </Button>
  );
}
```

## Fonts

The theme uses Roboto, and `Icon` needs the Material Symbols variable font. Icons that components draw themselves, such as the check in a checkbox, do not.

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap" />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:FILL@0..1&display=block" />
```

The icon font has thousands of icons and is almost 500 KB. In production, list the ones you use in `icon_names`, which brings it down to a few KB:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:FILL@0..1&icon_names=add,delete,favorite&display=block" />
```

An icon that is not in the list shows up as cut-off text, so add new ones there too.

Dark mode applies inside any element with the `dark` class.

## Right-to-left

Set `dir="rtl"` on the `<html>` element and wrap your app in Base UI's `DirectionProvider`. The first one flips the layout. The second one makes the arrow keys, sliders and popups follow it.

```tsx
import { DirectionProvider } from "@base-ui/react/direction-provider";

<DirectionProvider direction="rtl">
  <App />
</DirectionProvider>
```

If you installed Tailmater as a package, also run `npm install @base-ui/react`.

## Shape, motion and type

The look is Material 3 Expressive. Besides colors, the theme has these for your own components:

| | Use | Values |
|--|-----|--------|
| Corners | `rounded-(--corner-medium)` | `extra-small` 4px, `small` 8px, `medium` 12px, `large` 16px, `large-increased` 20px, `extra-large` 28px, `extra-large-increased` 32px, `extra-extra-large` 48px |
| Movement, size and corners | `transition-transform motion-spatial-fast` | `fast` for components, `default` for part of the screen, `slow` for full screen |
| Color and opacity | `transition-colors motion-effects-fast` | The same three speeds |
| Type | `type-body-medium` | `display`, `headline`, `title`, `body` and `label`, each `large`, `medium` or `small` |
| Emphasized type | `type-body-medium type-emphasized` | A heavier weight for any type style |

Corners are not part of Tailwind's `rounded-*` scale because shadcn projects derive that one from `--radius`. To change a corner everywhere, override its variable, such as `--corner-medium`. The `motion-spatial-*` classes turn themselves off when someone prefers reduced motion.

For spacing, use Tailwind's own classes. Its scale covers every Material step.

## Components

| Source | Components |
|--------|------------|
| shadcn/ui, restyled | Accordion, Avatar, Badge, Button, Button Group, Calendar, Card, Checkbox, Combobox, Dialog, Drawer, Dropdown Menu, Field, Input, Label, Progress, Radio Group, Separator, Sheet, Slider, Spinner, Switch, Table, Tabs, Textarea, Toast, Toggle, Toggle Group, Tooltip |
| Material only | App Bar (the bottom one is deprecated), Chip, Circular Progress, Date Picker, FAB, FAB Menu, Icon, Icon Button, List, Navigation Bar, Navigation Drawer (deprecated), Navigation Item, Navigation Rail, Notification Badge, Scroll Field, Search, Segmented Button (deprecated), Shape, Split Button, Text Field, Time Picker, Toolbar |

Chart is planned.

### Material names

| Material | Here |
|----------|------|
| Filled, tonal, outlined and text button | `Button` with `variant` `default`, `secondary`, `outline` and `ghost` |
| Assist and suggestion chip | `<Button size="sm" shape="square" variant="outline">`. `Chip` still works but is deprecated, following Material |
| Input chip | `InputChip` with `onRemove` and a `removeLabel`. Delete and Backspace remove a focused chip too, and the focus moves to the chip next to it. When the last chip is gone, move the focus yourself, for example to the field above it |
| Chip set | `ChipGroup` around chips, with an `aria-label`. It is one Tab stop, with arrow keys between the chips. Put other buttons in it with `<ToolbarButton render={<Button … />}>` |
| Elevated button | `<Button variant="elevated">` |
| Standard button group | `ButtonGroup`, or `ToggleGroup` when it holds a value |
| Connected button group | `<ToggleGroup spacing={0}>`, with `multiple` for several values and `required` to keep one selected. `className="w-full"` stretches the buttons |
| Scroll field | `ScrollField` with `min`, `max` and `step`. `format` writes the values another way, for example with names, and `loop` makes them go round. Next to it, put a button that sets `mode="input"`, so that people can type the value. Place it on a container such as `bg-surface-container-high`, and leave 28px between fields above each other, because on touch screens they respond to taps up to 14px outside |
| Scroll and input time picker | `TimePicker`, on a container such as `bg-surface-container-high`. Values are texts like "19:30". `hourCycle={24}` removes AM and PM, and `defaultMode="input"` starts with typing |
| Dial time picker | `TimePickerDialogContent` in a `Dialog`, in place of `DialogContent`. `onValueChange` runs on OK. It picks a layout that fits the window, and `orientation="horizontal"` prefers the dial beside the time. `variant="scroll"` shows scroll fields instead |
| Docked date picker | `DatePicker`, a text field for a date with a button that opens a calendar below it, or the modal picker in small windows. Values are texts like "2025-08-17", so they do not change with the time zone. `min`, `max` and `isDateDisabled` limit the dates, and `locale` sets the language and the order of the day, month and year. People can type dates with any separators or none |
| Modal date picker | `DatePickerDialogContent` in a `Dialog`, in place of `DialogContent`. `onValueChange` runs on OK. `title` replaces "Select date", and `clearable` adds a button that removes the date |
| Date range picker | `DateRangePickerDialogContent` in a `Dialog`, with a value like `{ start: "2025-08-17", end: "2025-08-23" }`. It fills small windows |
| Modal date input | `defaultMode="input"` on both dialogs starts with typing |
| Calendar in the page | `Calendar`, with the props of [React DayPicker](https://daypicker.dev) as in shadcn/ui |
| Docked toolbar | `Toolbar`, with `<ToolbarButton render={<IconButton aria-label="…" />}>` for each button. Place it with classes such as `fixed inset-x-0 bottom-0` |
| Floating toolbar | `<Toolbar variant="floating">`, 16px from the edge of the window, or 24px with `orientation="vertical"`. A `Fab` goes next to it, 8px away |
| App bar | `TopAppBar` with an `IconButton`, a `TopAppBarTitle` and `TopAppBarActions`. `variant` is `small`, `medium-flexible` or `large-flexible`, and `align="center"` centers the title. `TopAppBarHeading` holds a title and a `TopAppBarSubtitle` |
| App bar on scroll | `<TopAppBar scrolled={useScrolled()}>`. Pass `useScrolled` a ref when an element scrolls instead of the page |
| Search app bar | `<TopAppBar variant="search">`, with a `SearchBar` or `SearchAutocomplete` in a `TopAppBarSearch` |
| Center-aligned, medium and large app bar | `align="center"`, `medium-flexible` and `large-flexible`. The old variants still work but are deprecated, following Material |
| FAB | `Fab`, with `size` `md` and `lg` for the medium and large one |
| Extended FAB | `<Fab size="extended">`, `extended-md` or `extended-lg` |
| FAB menu | `FabMenu` with a `FabMenuTrigger` and, in a `FabMenuContent`, two to six `FabMenuItem`s with an icon and a label. `variant` on the `FabMenu` colors all of it. Place the trigger with classes such as `fixed end-4 bottom-4`, or `end-6 bottom-6` in large windows |
| FAB menu on desktop | Material prefers a `DropdownMenu` there, with `<DropdownMenuTrigger render={<Fab … />}>` |
| Small and surface FAB | `size="sm"` and `variant="surface"` still work but are deprecated, following Material |
| Bottom app bar | A docked toolbar. `BottomAppBar` still works but is deprecated, following Material |
| Collapsed navigation rail | `NavigationRail` with a `NavigationItem` for each page |
| Expanded navigation rail | The same rail in a `NavigationRailProvider`, with a `NavigationRailTrigger` in its `NavigationRailHeader`. `modal` opens it over the page, and `hideWhenCollapsed` hides it until a `NavigationRailTrigger` elsewhere opens it. `NavigationRailSection` adds pages that only show when expanded. An extended `Fab` shrinks to its icon with the rail |
| Navigation drawer | An expanded navigation rail. `NavigationDrawer` still works but is deprecated, following Material |
| Split button | `SplitButton` with a `SplitButtonAction` and, in a `DropdownMenu`, a `SplitButtonTrigger`. It takes the `variant` and `size` of `Button` |
| Segmented button | A connected button group. `SegmentedButton` still works but is deprecated, following Material |
| Bottom sheet | `Drawer`, with `modal={false}` and `disablePointerDismissal` for a standard one. `showSwipeHandle` adds the drag handle |
| Side sheet | `Sheet` |
| Connected text fields | `TextFieldGroup` around up to three `TextField`s |
| Standard and segmented list | `List` with `variant` `standard` and `segmented`. Place a segmented one on a container such as `bg-surface-container`, or color its items with a class such as `*:bg-surface-container` |
| Selection list | A `ListItemButton` with `render={<label />}` around a `Checkbox`, `RadioGroupItem` or `Switch`. The whole row is selected when it is on. For the current page, use `aria-current` on the `ListItemButton` |
| List item with several actions | A `ListItemButton` for the main one, then a `ListItemTrailing` with an `IconButton` |
| Vertical menu | `DropdownMenu`. `<DropdownMenuContent grouped>` puts a gap between its groups, and `color="vibrant"` makes it stand out |
| Search bar | `SearchBar` with a `SearchInput`, or a `SearchAutocomplete` when it has suggestions. It is 24px narrower than its container and fills it on focus, so leave 12px around it on phones |
| Docked and full-screen search results | `SearchResults`. They open when the `SearchAutocomplete` is clicked, before anything is typed; `openOnInputClick={false}` waits for the first letter. In windows narrower than 600px the bar and the results fill the screen, with a back button that `backLabel` on the `SearchAutocompleteBar` names. In larger ones the results are docked to the bar and the page behind them is dimmed. For groups with a gap between them, pass `items` as `{ value, items }` and render each as a `SearchResultGroup` with a `SearchResultLabel` and a `SearchResultCollection` |
| Text field with a dropdown menu | `Combobox` with `ComboboxInput` |
| Loading indicator | `Spinner`, with `contained` over other content. It is for waits of up to about 5 seconds and replaces most uses of a `CircularProgress` without a `value`. It is 48px, or the size of the icons in a button. For another size, add a class such as `size-24`, from 24px to 240px |
| Progress indicators | `Progress` and `CircularProgress`, for waits of more than about 5 seconds. `shape="wavy"` gives them a moving wave, which flattens near the start and the end. `thickness` is 4 by default, and 8 is Material's example of a thick one. Leave out the `value` of a `CircularProgress`, or pass `null` to both, while the progress is unknown |
| Shape library | `Shape` with a `shape` such as `cookie-9` or `heart`, for images and decoration. See [Shapes](#shapes) |
| Snackbar | `Toaster` and `toast.add()` |
| Primary and secondary tabs | `TabsList` with `variant` `default` and `line` |

### Button sizes

`Button`, `IconButton` and `Toggle` keep the shadcn/ui names. For `Button` and `Toggle`, add `icon-` for the icon version, such as `icon-lg`, and use `icon` for the default.

| Material | Size | Height |
|----------|------|--------|
| Extra small | `sm`, or `xs` | 32px |
| Small | `default` | 40px |
| Medium | `lg` | 56px |
| Large | `xl` | 96px |
| Extra large | `2xl` | 136px |

On touch screens, buttons smaller than 48px still respond to taps in a 48px area. Leave 8px between 40px buttons and 16px between 32px ones, so these areas do not overlap. `ButtonGroup` and `ToggleGroup` do this for you.

`IconButton` also has a `width` of `narrow`, `default` or `wide`.

### Shapes

`Shape` crops an image or a background to one of Material's 35 shapes. When `shape` changes, it morphs. `shapeNames` lists them all.

```tsx
<Shape shape="cookie-9" className="size-40" render={<img src="photo.jpg" alt="…" />} />

<Shape shape={isDone ? "heart" : "circle"} className="size-14">
  <Icon>check</Icon>
</Shape>
```

It fills its box, so an element that is not square stretches the shape. To morph on hover, give CSS the other shape with `getShapePath`:

```tsx
<Shape
  shape="circle"
  className="size-14 hover:[clip-path:var(--hover-shape)]!"
  style={{ "--hover-shape": getShapePath("flower") } as React.CSSProperties}
/>
```

Material advises to use shapes sparingly, and not for containers with a lot of text. The crop also hides focus rings and shadows, so put a `Shape` inside a button instead of making it one.

### Additions to the shadcn/ui components

- `Button`: `variant="elevated"`, sizes `xl` and `2xl`, and `shape` `round` or `square`
- `ButtonGroup`: `variant` `standard` or `connected`. The buttons of a `standard` group have space between them, and the ones beside a pressed button make room for it
- `Card`: `variant` `elevated`, `filled` or `outlined`
- `Checkbox`: an icon for the indeterminate state
- `ComboboxChip`: `removeLabel`, by default "Remove" and the chip's text
- `ComboboxInput`: a `TextField`, so it takes `label`, `variant`, `description`, `error` and `leading`
- `DialogContent`: `variant="fullscreen"`
- `Drawer`: the handle can be selected as well as dragged. It goes to the next of the `snapPoints`, then closes the drawer
- `DropdownMenuContent`: `grouped`, for a gap between groups instead of separators, and `color` `standard` or `vibrant`. Submenus take the color of the menu they are in
- `Progress`: an animation while `value` is `null`, `shape` `flat` or `wavy`, and `thickness` in pixels
- `Slider`: a gap around the handle and a dot at the end of the track, `SliderLabel`, `SliderValue`, and an `aria-label` per thumb. `size` from `xs` (the default) to `xl`, an `icon` inside the track from `md` on, and `centered` for a range with a middle, like -50 to 50
- `Spinner`: the Material loading indicator, `contained`, and `role="progressbar"`
- `Switch`: `showIcons`
- `Tabs` and `ToggleGroup`: arrow keys follow `orientation`
- `ToggleGroup`: `required`, and spacing that follows the size of the items
- `Toggle`: `variant` `filled`, `secondary` and `elevated`, `shape`, and the sizes of `Button`. Use an `icon` size for a toggle with only an icon. `ToggleGroup` takes the same
- `Toast`: a toast with only a description is still named for screen readers

## Accessibility

Base UI provides roles, keyboard support and focus management. Tests run axe on the components. A few things are up to you:

- Icon-only controls need an `aria-label`. TypeScript enforces this for `IconButton`, `SplitButtonTrigger`, `NavigationRailTrigger`, `Fab`, `FabMenuTrigger`, `CircularProgress`, navigation landmarks and search inputs.
- Name `Checkbox`, `Switch` and `RadioGroupItem` with a `<label>` or an `aria-label`, `Progress` with a `ProgressLabel` or an `aria-label`, and `ScrollField` and `TimePicker` with an `aria-label` or `aria-labelledby`. The time and date pickers take translations of their texts in `labels`.
- Give every `Dialog`, `Drawer` and `Sheet` a title.
- For links that look like buttons, use `<a className={buttonVariants()}>`, which keeps link semantics.

## Migrating from the Radix version

| Before | Now |
|--------|-----|
| `<DialogTrigger asChild><Button>Open</Button></DialogTrigger>` | `<DialogTrigger render={<Button />}>Open</DialogTrigger>` |
| `<Button asChild><a href="…">` | `<a className={buttonVariants()} href="…">` |
| `<Button variant="filled">`, `tonal`, `outlined`, `text` | `default`, `secondary`, `outline`, `ghost` |
| `<Button variant="fab" size="fabIcon">` | `<Fab aria-label="…">` |
| `<Button variant="text" size="icon">` | `<IconButton aria-label="…">` |
| `<Accordion type="single" collapsible defaultValue="a">` | `<Accordion defaultValue={["a"]}>`, plus `multiple` for several |
| `<SegmentedButton type="single" defaultValue="a">` with `SegmentedButtonItem` | `<ToggleGroup spacing={0} variant="secondary" required defaultValue={["a"]}>` with `ToggleGroupItem`. For several values, use `multiple` instead of `required` |
| `<Snackbar open>` with `SnackbarViewport` | One `<Toaster />` in the app, then `toast.add({ description })` |
| `<TabsTrigger variant="secondary">` | `<TabsList variant="line">` |
| Dialogs without a close button | `<DialogContent showCloseButton={false}>` |
| `DropdownMenuItem onSelect` | `DropdownMenuItem onClick` |
| `DropdownMenuLabel` anywhere | `DropdownMenuLabel` inside `DropdownMenuGroup` |
| `data-[state=checked]:`, `data-[state=open]:` | `data-checked:`, `data-open:` |
| `tailmaterPlugin` in `tailwind.config.js` | `@import "@tailmater/react/theme.css"` |

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for information on how to run this project locally and contribute.

## License

MIT

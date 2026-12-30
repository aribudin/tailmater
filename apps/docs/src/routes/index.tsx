import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Button,
  ButtonGroup,
  Calendar,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  ChipGroup,
  CircularProgress,
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  DatePicker,
  DatePickerDialogContent,
  DateRangePickerDialogContent,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  Fab,
  FabMenu,
  FabMenuContent,
  FabMenuItem,
  FabMenuTrigger,
  Field,
  FieldDescription,
  FieldLabel,
  FilterChip,
  Icon,
  IconButton,
  Input,
  InputChip,
  List,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemDescription,
  ListItemMedia,
  ListItemTitle,
  ListItemTrailing,
  NavigationBar,
  NavigationItem,
  NavigationRail,
  NavigationRailHeader,
  NavigationRailProvider,
  NavigationRailSection,
  NavigationRailTrigger,
  NotificationBadge,
  Progress,
  ProgressLabel,
  ProgressValue,
  RadioGroup,
  RadioGroupItem,
  ScrollField,
  SearchAutocomplete,
  SearchAutocompleteBar,
  SearchAutocompleteInput,
  SearchBar,
  SearchInput,
  SearchResult,
  SearchResultCollection,
  SearchResultGroup,
  SearchResultLabel,
  SearchResults,
  Separator,
  Shape,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Slider,
  SliderLabel,
  SliderValue,
  Spinner,
  SplitButton,
  SplitButtonAction,
  SplitButtonTrigger,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  TextField,
  TextFieldGroup,
  toast,
  TimePicker,
  TimePickerDialogContent,
  Toaster,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TopAppBar,
  TopAppBarActions,
  TopAppBarHeading,
  TopAppBarSearch,
  TopAppBarSubtitle,
  TopAppBarTitle,
  useScrolled,
  getShapePath,
} from "@tailmater/react";
import { createFileRoute } from "@tanstack/react-router";

import { Demo, Section } from "../components/Showcase";

const images = `${import.meta.env.BASE_URL}src/img`;

export const Route = createFileRoute("/")({
  component: Home,
  staticData: {
    title: "Components",
  },
});

function Home() {
  return (
    <>
      <div className="flex flex-col gap-12 md:gap-4">
        <Actions />
        <Communication />
        <Containment />
        <Navigation />
        <Selection />
        <TextInputs />
      </div>
      <Toaster />
    </>
  );
}

const buttons = [
  ["elevated", "Elevated"],
  ["default", "Filled"],
  ["secondary", "Tonal"],
  ["outline", "Outlined"],
  ["ghost", "Text"],
  ["destructive", "Destructive"],
] as const;

const buttonSizes = [
  ["sm", "Extra small"],
  ["default", "Small"],
  ["lg", "Medium"],
  ["xl", "Large"],
  ["2xl", "Extra large"],
] as const;

const splitButtons = [
  ["elevated", "sm"],
  ["default", "default"],
  ["secondary", "default"],
  ["outline", "lg"],
] as const;

const toggles = [
  ["filled", "Filled"],
  ["secondary", "Tonal"],
  ["outline", "Outlined"],
  ["elevated", "Elevated"],
] as const;

function Actions() {
  return (
    <Section id="actions" title="Actions" className="gap-12">
      <Demo title="Buttons" className="flex flex-col gap-8">
        {buttons.map(([variant, name]) => (
          <div key={variant} className="flex flex-wrap items-center gap-2">
            <Button variant={variant}>{name}</Button>
            <Button variant={variant}>
              <Icon>add</Icon>
              Icon
            </Button>
            <Button variant={variant} disabled>
              <Icon>add</Icon>
              Disabled
            </Button>
          </div>
        ))}
      </Demo>

      <Demo title="Button sizes and shapes" className="flex flex-col gap-8">
        {(["round", "square"] as const).map((shape) => (
          <div key={shape} className="flex flex-wrap items-center gap-4">
            {buttonSizes.map(([size, name]) => (
              <Button key={size} size={size} shape={shape}>
                <Icon>edit</Icon>
                {name}
              </Button>
            ))}
          </div>
        ))}
      </Demo>

      <div className="flex flex-col gap-8">
        <Demo title="Floating action buttons (FABs)" className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-4">
            {(["default", "md", "lg"] as const).map((size) => (
              <Fab key={size} size={size} aria-label="Edit">
                <Icon>edit</Icon>
              </Fab>
            ))}
            {(["extended", "extended-md", "extended-lg"] as const).map((size) => (
              <Fab key={size} size={size}>
                <Icon>edit</Icon>
                Compose
              </Fab>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {(
              [
                "primary-container",
                "secondary-container",
                "tertiary-container",
                "primary",
                "secondary",
                "tertiary",
              ] as const
            ).map((variant) => (
              <Fab key={variant} variant={variant} aria-label={`Edit, ${variant}`}>
                <Icon>edit</Icon>
              </Fab>
            ))}
          </div>
        </Demo>

        <Demo title="FAB menus" className="flex min-h-24 flex-wrap items-center gap-4">
          {(
            [
              { variant: "primary-container", size: "default" },
              { variant: "secondary-container", size: "md" },
              { variant: "tertiary-container", size: "lg" },
            ] as const
          ).map((fab) => (
            <FabMenu key={fab.variant} variant={fab.variant}>
              <FabMenuTrigger size={fab.size} aria-label="Reply or forward">
                <Icon>reply</Icon>
              </FabMenuTrigger>
              <FabMenuContent>
                <FabMenuItem>
                  <Icon>reply</Icon>
                  Reply
                </FabMenuItem>
                <FabMenuItem>
                  <Icon>reply_all</Icon>
                  Reply all
                </FabMenuItem>
                <FabMenuItem>
                  <Icon>forward</Icon>
                  Forward
                </FabMenuItem>
              </FabMenuContent>
            </FabMenu>
          ))}
          <DropdownMenu>
            <DropdownMenuTrigger render={<Fab size="extended" />}>
              <Icon>reply</Icon>
              With a menu, for desktop
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>
                <Icon>reply</Icon>
                Reply
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Icon>reply_all</Icon>
                Reply all
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Icon>forward</Icon>
                Forward
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </Demo>

        <Demo title="Icon buttons" className="flex flex-wrap items-center gap-2">
          {(["ghost", "default", "secondary", "outline"] as const).map((variant) => (
            <Tooltip key={variant}>
              <TooltipTrigger render={<IconButton variant={variant} aria-label="Settings" />}>
                <Icon>settings</Icon>
              </TooltipTrigger>
              <TooltipContent>Settings</TooltipContent>
            </Tooltip>
          ))}
        </Demo>

        <Demo title="Icon button sizes and widths" className="flex flex-col gap-4">
          {(["narrow", "default", "wide"] as const).map((width) => (
            <div key={width} className="flex flex-wrap items-center gap-4">
              {(["sm", "default", "lg", "xl"] as const).map((size) => (
                <IconButton
                  key={size}
                  variant="secondary"
                  size={size}
                  width={width}
                  aria-label={`Play, ${width} ${size}`}
                >
                  <Icon filled>play_arrow</Icon>
                </IconButton>
              ))}
            </div>
          ))}
        </Demo>

        <Demo title="Button groups" className="flex flex-col items-start gap-6">
          <ButtonGroup aria-label="Playback">
            <IconButton variant="secondary" aria-label="Previous">
              <Icon filled>skip_previous</Icon>
            </IconButton>
            <Button>
              <Icon filled>play_arrow</Icon>
              Play
            </Button>
            <IconButton variant="secondary" aria-label="Next">
              <Icon filled>skip_next</Icon>
            </IconButton>
          </ButtonGroup>
          <ToggleGroup aria-label="Meals" variant="filled" multiple defaultValue={["lunch"]}>
            <ToggleGroupItem value="breakfast">Breakfast</ToggleGroupItem>
            <ToggleGroupItem value="lunch">Lunch</ToggleGroupItem>
            <ToggleGroupItem value="dinner">Dinner</ToggleGroupItem>
          </ToggleGroup>
        </Demo>

        <Demo title="Connected button groups" className="flex flex-col items-start gap-6">
          <ToggleGroup
            aria-label="Size"
            spacing={0}
            variant="secondary"
            required
            defaultValue={["medium"]}
            className="w-full max-w-md"
          >
            <ToggleGroupItem value="small">Small</ToggleGroupItem>
            <ToggleGroupItem value="medium">Medium</ToggleGroupItem>
            <ToggleGroupItem value="big">Big</ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup
            aria-label="Colors"
            spacing={0}
            variant="outline"
            shape="square"
            multiple
            defaultValue={["red", "yellow"]}
          >
            <ToggleGroupItem value="red">Red</ToggleGroupItem>
            <ToggleGroupItem value="green">Green</ToggleGroupItem>
            <ToggleGroupItem value="yellow">Yellow</ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup
            aria-label="View"
            spacing={0}
            variant="filled"
            size="icon-lg"
            required
            defaultValue={["list"]}
          >
            <ToggleGroupItem value="list" aria-label="List">
              <Icon>view_list</Icon>
            </ToggleGroupItem>
            <ToggleGroupItem value="grid" aria-label="Grid">
              <Icon>grid_view</Icon>
            </ToggleGroupItem>
            <ToggleGroupItem value="map" aria-label="Map">
              <Icon>map</Icon>
            </ToggleGroupItem>
          </ToggleGroup>
        </Demo>

        <Demo title="Split buttons" className="flex flex-wrap items-center gap-4">
          {splitButtons.map(([variant, size]) => (
            <SplitButton key={variant} variant={variant} size={size}>
              <SplitButtonAction>
                <Icon>send</Icon>
                Send
              </SplitButtonAction>
              <DropdownMenu>
                <SplitButtonTrigger aria-label="More ways to send" />
                <DropdownMenuContent>
                  <DropdownMenuItem>
                    <Icon>schedule_send</Icon>
                    Schedule
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Icon>drafts</Icon>
                    Save as draft
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SplitButton>
          ))}
        </Demo>

        <Demo title="Toggles" className="flex flex-wrap items-center gap-6">
          <div className="flex flex-wrap items-center gap-2">
            {toggles.map(([variant, name]) => (
              <Toggle key={variant} variant={variant} defaultPressed={variant === "secondary"}>
                <Icon>bookmark</Icon>
                {name}
              </Toggle>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Toggle size="icon" aria-label="Favorite" defaultPressed>
              <Icon>favorite</Icon>
            </Toggle>
            <Toggle size="icon" variant="filled" aria-label="Star" defaultPressed>
              <Icon>star</Icon>
            </Toggle>
            <Toggle size="icon" variant="outline" shape="square" aria-label="Bookmark">
              <Icon>bookmark</Icon>
            </Toggle>
          </div>
          <ToggleGroup
            aria-label="Text style"
            size="icon"
            variant="secondary"
            multiple
            defaultValue={["bold"]}
          >
            <ToggleGroupItem value="bold" aria-label="Bold">
              <Icon>format_bold</Icon>
            </ToggleGroupItem>
            <ToggleGroupItem value="italic" aria-label="Italic">
              <Icon>format_italic</Icon>
            </ToggleGroupItem>
          </ToggleGroup>
        </Demo>
      </div>
    </Section>
  );
}

function ToastButtons() {
  return (
    <>
      <Button
        variant="secondary"
        onClick={() =>
          toast.add({
            description: "Conversation archived",
            actionProps: {
              children: "Undo",
              onClick: () => toast.add({ description: "Conversation restored" }),
            },
          })
        }
      >
        Show toast
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.add({
            type: "error",
            priority: "high",
            title: "Message not sent",
            description: "Check your connection and try again.",
          })
        }
      >
        Show error
      </Button>
    </>
  );
}

function Communication() {
  return (
    <Section id="communication" title="Communication">
      <Demo title="Progress indicators" framed className="flex w-72 flex-col gap-6 p-10">
        <Progress aria-label="Loading messages" value={null} />
        <Progress value={60}>
          <ProgressLabel>Uploading photo</ProgressLabel>
          <ProgressValue />
        </Progress>
        <Progress shape="wavy" aria-label="Loading albums" value={null} />
        <Progress shape="wavy" aria-label="Uploading album" value={60} />
        <Progress shape="wavy" thickness={8} aria-label="Uploading video" value={60} />
        <Progress thickness={8} aria-label="Storage used" value={60} />
        <div className="grid grid-cols-3 place-items-center gap-6">
          <CircularProgress aria-label="Loading contacts" />
          <CircularProgress aria-label="Downloading update" value={60} />
          <CircularProgress thickness={8} aria-label="Installing update" value={60} />
          <CircularProgress shape="wavy" aria-label="Loading playlists" />
          <CircularProgress shape="wavy" aria-label="Downloading album" value={60} />
          <CircularProgress shape="wavy" thickness={8} aria-label="Exporting video" value={60} />
        </div>
      </Demo>

      <Demo
        title="Loading indicators"
        framed
        className="flex w-72 flex-col items-center gap-6 p-10"
      >
        <div className="flex gap-6">
          <Spinner aria-label="Loading messages" />
          <Spinner contained aria-label="Refreshing messages" />
        </div>
        <Button disabled>
          <Spinner aria-hidden />
          Checking for updates
        </Button>
      </Demo>
      <Demo title="Toast (snackbar)" framed className="flex flex-col gap-4 p-10">
        <ToastButtons />
      </Demo>

      <Demo title="Badges" className="flex flex-col items-start gap-2">
        {(["default", "secondary", "destructive", "outline"] as const).map((variant) => (
          <Badge key={variant} variant={variant} className="capitalize">
            {variant}
          </Badge>
        ))}
      </Demo>

      <Demo title="Notification badges" framed className="flex gap-8 p-10">
        <NavigationItem
          href="#communication"
          icon={<Icon>mail</Icon>}
          badge={<NotificationBadge label="More than 999 unread emails">999+</NotificationBadge>}
        >
          Mail
        </NavigationItem>
        <NavigationItem
          href="#communication"
          icon={<Icon>chat_bubble</Icon>}
          badge={<NotificationBadge label="1 unread message">1</NotificationBadge>}
        >
          Chat
        </NavigationItem>
        <NavigationItem
          href="#communication"
          icon={<Icon>groups</Icon>}
          badge={<NotificationBadge label="New activity" />}
        >
          Rooms
        </NavigationItem>
      </Demo>
    </Section>
  );
}

const photoShapes = ["cookie-9", "heart", "clover-4", "arch", "soft-burst"] as const;

function ShapeDemo() {
  const [index, setIndex] = React.useState(0);

  return (
    <Demo title="Shapes" className="flex flex-wrap items-center gap-6">
      <div className="flex flex-col items-center gap-4">
        <Shape
          shape={photoShapes[index]!}
          className="size-40"
          render={<img src={`${images}/media.png`} alt="" />}
        />
        <Button variant="secondary" onClick={() => setIndex((index + 1) % photoShapes.length)}>
          Change the shape
        </Button>
      </div>
      <div className="flex flex-col items-center gap-4">
        <Shape
          shape="circle"
          className="size-40 hover:[clip-path:var(--hover-shape)]!"
          style={{ "--hover-shape": getShapePath("flower") } as React.CSSProperties}
        >
          <Icon className="[--icon-size:3rem]">palette</Icon>
        </Shape>
        <p className="flex h-10 items-center type-body-medium">Morphs on hover</p>
      </div>
    </Demo>
  );
}

function Containment() {
  return (
    <Section id="containment" title="Containment">
      <Demo title="Cards" className="flex flex-wrap gap-6">
        {(["outlined", "elevated", "filled"] as const).map((variant) => (
          <Card key={variant} variant={variant} className="w-56">
            <CardHeader>
              <CardTitle className="capitalize">{variant}</CardTitle>
              <CardDescription>Card variant</CardDescription>
            </CardHeader>
            <CardContent className="text-sm">Content and actions about one subject.</CardContent>
            <CardFooter>
              <Button variant="ghost" size="sm">
                Open
              </Button>
            </CardFooter>
          </Card>
        ))}
      </Demo>

      <ShapeDemo />

      <Demo title="Divider" framed className="flex w-[280px] flex-col gap-6 p-10">
        <Separator />
        <div className="flex items-center gap-2">
          <Separator className="shrink" />
          Center
          <Separator className="shrink" />
        </div>
        <div className="flex items-center gap-4">
          <Icon>format_align_left</Icon>
          <Icon>format_align_center</Icon>
          <Separator orientation="vertical" />
          <Icon>format_bold</Icon>
          <Icon>format_italic</Icon>
        </div>
      </Demo>

      <Demo title="Lists" framed className="w-[360px] max-w-full">
        <List>
          {["media2.png", "media.png"].map((image) => (
            <ListItem key={image}>
              <ListItemMedia>
                <img
                  src={`${images}/${image}`}
                  alt=""
                  className="size-14 rounded-(--corner-small)"
                />
              </ListItemMedia>
              <ListItemContent>
                <ListItemTitle>List item</ListItemTitle>
                <ListItemDescription>Supporting line text</ListItemDescription>
              </ListItemContent>
              <ListItemTrailing>100+</ListItemTrailing>
            </ListItem>
          ))}
          <ListItem>
            <ListItemButton aria-current>
              <ListItemMedia>
                <Icon filled>folder</Icon>
              </ListItemMedia>
              <ListItemContent>
                <ListItemTitle>Current item</ListItemTitle>
              </ListItemContent>
              <ListItemTrailing>
                <Icon>chevron_right</Icon>
              </ListItemTrailing>
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton>
              <ListItemMedia>
                <Avatar>
                  <AvatarImage src={`${images}/avatar.png`} alt="" />
                  <AvatarFallback>A</AvatarFallback>
                </Avatar>
              </ListItemMedia>
              <ListItemContent>
                <ListItemTitle>Item with two actions</ListItemTitle>
              </ListItemContent>
            </ListItemButton>
            <ListItemTrailing>
              <IconButton aria-label="Add a bookmark">
                <Icon>bookmark</Icon>
              </IconButton>
            </ListItemTrailing>
          </ListItem>
        </List>
      </Demo>

      <Demo
        title="Segmented list"
        framed
        className="w-[360px] max-w-full bg-surface-container-high p-4"
      >
        <List variant="segmented">
          {["Photos", "Videos", "Documents", "Music"].map((name) => (
            <ListItem key={name}>
              <ListItemButton render={<label />}>
                <ListItemMedia>
                  <Checkbox defaultChecked={name === "Videos"} />
                </ListItemMedia>
                <ListItemContent>
                  <ListItemTitle>{name}</ListItemTitle>
                </ListItemContent>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Demo>

      <div className="flex flex-col gap-8">
        <Demo title="Accordion" className="w-[360px] max-w-full">
          <Accordion defaultValue={["shipping"]}>
            <AccordionItem value="shipping">
              <AccordionTrigger>When will my order ship?</AccordionTrigger>
              <AccordionContent>Orders ship within two working days.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="returns">
              <AccordionTrigger>Can I return it?</AccordionTrigger>
              <AccordionContent>Yes, for 30 days after delivery.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </Demo>

        <Demo title="Sheets" className="flex flex-wrap gap-4">
          <Sheet>
            <SheetTrigger render={<Button variant="secondary" />}>Show side sheet</SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Side sheet</SheetTitle>
                <SheetDescription>Supplementary content next to the page.</SheetDescription>
              </SheetHeader>
            </SheetContent>
          </Sheet>
          <Drawer showSwipeHandle>
            <DrawerTrigger render={<Button variant="secondary" />}>
              Show modal bottom sheet
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Share album</DrawerTitle>
                <DrawerDescription>
                  Drag the sheet down, or select its handle or the scrim, to close it.
                </DrawerDescription>
              </DrawerHeader>
              <DrawerFooter>
                <DrawerClose render={<Button />}>Copy link</DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
          <Drawer modal={false} disablePointerDismissal showSwipeHandle>
            <DrawerTrigger render={<Button variant="secondary" />}>
              Show standard bottom sheet
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Now playing</DrawerTitle>
                <DrawerDescription>The page behind this sheet stays usable.</DrawerDescription>
              </DrawerHeader>
            </DrawerContent>
          </Drawer>
        </Demo>

        <Demo title="Dialog" className="flex flex-wrap gap-4">
          <Dialog>
            <DialogTrigger render={<Button variant="secondary" />}>Show dialog</DialogTrigger>
            <DialogContent showCloseButton={false}>
              <DialogHeader>
                <DialogTitle>Discard draft?</DialogTitle>
                <DialogDescription>Your changes have not been saved.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
                <DialogClose render={<Button variant="ghost" />}>Discard</DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Dialog>
            <DialogTrigger render={<Button variant="secondary" />}>
              Show full-screen dialog
            </DialogTrigger>
            <DialogContent variant="fullscreen" showCloseButton={false}>
              <div className="flex items-center gap-2">
                <DialogClose render={<IconButton aria-label="Close" />}>
                  <Icon>close</Icon>
                </DialogClose>
                <DialogTitle className="text-[1.375rem] leading-7">New event</DialogTitle>
              </div>
              <DialogDescription>Full-screen dialogs suit longer tasks.</DialogDescription>
              <TextField label="Event name" className="max-w-md" />
            </DialogContent>
          </Dialog>
        </Demo>
      </div>

      <Demo title="Table" framed className="w-[480px] max-w-full">
        <Table aria-label="Invoices">
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-end">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[
              ["INV-001", "Paid", "$250.00"],
              ["INV-002", "Pending", "$150.00"],
              ["INV-003", "Unpaid", "$350.00"],
            ].map(([invoice, status, amount]) => (
              <TableRow key={invoice}>
                <TableCell>{invoice}</TableCell>
                <TableCell>{status}</TableCell>
                <TableCell className="text-end tabular-nums">{amount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Demo>
    </Section>
  );
}

const fruits = ["Apple", "Apricot", "Banana", "Blueberry", "Cherry", "Mango", "Orange"];

const foods = [
  { value: "Recent", icon: "history", items: ["Apple pie", "Maple syrup"] },
  { value: "Fruit", icon: "nutrition", items: fruits },
];

function AppBarActions() {
  return (
    <TopAppBarActions>
      <IconButton aria-label="Search">
        <Icon>search</Icon>
      </IconButton>
      <IconButton aria-label="Calendar">
        <Icon>calendar_month</Icon>
      </IconButton>
    </TopAppBarActions>
  );
}

/** The bar fills when the list below it is scrolled. */
function ScrollingSearchAppBar() {
  const listRef = React.useRef<HTMLDivElement>(null);
  const scrolled = useScrolled(listRef);

  return (
    <>
      <TopAppBar variant="search" align="center" scrolled={scrolled}>
        <IconButton aria-label="Menu">
          <Icon>menu</Icon>
        </IconButton>
        <TopAppBarSearch>
          <SearchAutocomplete items={fruits}>
            <SearchAutocompleteBar aria-label="Fruit list">
              <SearchAutocompleteInput aria-label="Search fruit list" placeholder="Search fruit" />
            </SearchAutocompleteBar>
            <SearchResults emptyMessage="No fruit found">
              {(fruit: string) => (
                <SearchResult key={fruit} value={fruit}>
                  {fruit}
                </SearchResult>
              )}
            </SearchResults>
          </SearchAutocomplete>
        </TopAppBarSearch>
        <TopAppBarActions>
          <IconButton aria-label="Your account">
            <Avatar size="sm">
              <AvatarImage src={`${images}/avatar.png`} alt="" />
            </Avatar>
          </IconButton>
        </TopAppBarActions>
      </TopAppBar>
      <div ref={listRef} className="h-60 overflow-y-auto">
        <List>
          {fruits.map((fruit) => (
            <ListItem key={fruit}>
              <ListItemButton>
                <ListItemContent>
                  <ListItemTitle>{fruit}</ListItemTitle>
                </ListItemContent>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </div>
    </>
  );
}

function Navigation() {
  return (
    <Section id="navigation" title="Navigation">
      <Demo title="Docked toolbars" className="flex w-[412px] max-w-full flex-col gap-6">
        {(["standard", "vibrant"] as const).map((color) => (
          <Toolbar key={color} color={color} aria-label={`Email, ${color}`}>
            <ToolbarButton render={<IconButton aria-label="Archive" />}>
              <Icon>archive</Icon>
            </ToolbarButton>
            <ToolbarButton render={<IconButton aria-label="Delete" />}>
              <Icon>delete</Icon>
            </ToolbarButton>
            <ToolbarButton
              render={<IconButton variant="default" shape="square" aria-label="Compose" />}
            >
              <Icon>edit</Icon>
            </ToolbarButton>
            <ToolbarButton render={<IconButton aria-label="Snooze" />}>
              <Icon>snooze</Icon>
            </ToolbarButton>
            <DropdownMenu>
              <ToolbarButton
                render={<DropdownMenuTrigger render={<IconButton aria-label="More" />} />}
              >
                <Icon>more_vert</Icon>
              </ToolbarButton>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Mark as unread</DropdownMenuItem>
                <DropdownMenuItem>Print</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </Toolbar>
        ))}
      </Demo>

      <Demo title="Floating toolbars" className="flex flex-wrap items-center gap-6">
        <Toolbar variant="floating" aria-label="Text style">
          <ToggleGroup aria-label="Text style" size="icon" multiple defaultValue={["bold"]}>
            <ToolbarButton render={<ToggleGroupItem value="bold" aria-label="Bold" />}>
              <Icon>format_bold</Icon>
            </ToolbarButton>
            <ToolbarButton render={<ToggleGroupItem value="italic" aria-label="Italic" />}>
              <Icon>format_italic</Icon>
            </ToolbarButton>
            <ToolbarButton render={<ToggleGroupItem value="underline" aria-label="Underline" />}>
              <Icon>format_underlined</Icon>
            </ToolbarButton>
          </ToggleGroup>
          <ToolbarSeparator />
          <ToolbarButton render={<IconButton aria-label="Add link" />}>
            <Icon>link</Icon>
          </ToolbarButton>
        </Toolbar>
        <div className="flex items-center gap-2">
          <Toolbar variant="floating" color="vibrant" aria-label="Call">
            <ToolbarButton render={<Toggle size="icon" aria-label="Mute" />}>
              <Icon>mic_off</Icon>
            </ToolbarButton>
            <ToolbarButton render={<Toggle size="icon" defaultPressed aria-label="Raise hand" />}>
              <Icon>back_hand</Icon>
            </ToolbarButton>
            <ToolbarButton render={<IconButton aria-label="More" />}>
              <Icon>more_vert</Icon>
            </ToolbarButton>
          </Toolbar>
          <Fab variant="tertiary-container" aria-label="End call">
            <Icon>call_end</Icon>
          </Fab>
        </div>
        <Toolbar variant="floating" orientation="vertical" aria-label="Drawing">
          <ToolbarButton render={<IconButton aria-label="Draw" />}>
            <Icon>draw</Icon>
          </ToolbarButton>
          <ToolbarButton render={<IconButton aria-label="Erase" />}>
            <Icon>ink_eraser</Icon>
          </ToolbarButton>
          <ToolbarButton render={<IconButton aria-label="Undo" />}>
            <Icon>undo</Icon>
          </ToolbarButton>
        </Toolbar>
      </Demo>

      <Demo title="Navigation bar" className="flex w-[640px] max-w-full flex-col gap-6">
        {["w-[412px] max-w-full", "w-full"].map((width) => (
          <NavigationBar
            key={width}
            aria-label={width === "w-full" ? "Wide navigation bar" : "Navigation bar"}
            className={width}
          >
            <NavigationItem
              href="#navigation"
              active
              icon={<Icon>mail</Icon>}
              badge={<NotificationBadge label="12 unread emails">12</NotificationBadge>}
            >
              Mail
            </NavigationItem>
            <NavigationItem href="#navigation" icon={<Icon>chat_bubble</Icon>}>
              Chat
            </NavigationItem>
            <NavigationItem href="#navigation" icon={<Icon>groups</Icon>}>
              Rooms
            </NavigationItem>
            <NavigationItem href="#navigation" icon={<Icon>star</Icon>}>
              For you
            </NavigationItem>
          </NavigationBar>
        ))}
      </Demo>

      <Demo title="Navigation rail" framed className="flex h-[600px] w-[340px] max-w-full">
        <NavigationRailProvider>
          <NavigationRail aria-label="Navigation rail">
            <NavigationRailHeader>
              <NavigationRailTrigger aria-label="Menu" />
              <Fab size="extended">
                <Icon>edit</Icon> Compose
              </Fab>
            </NavigationRailHeader>
            <NavigationItem href="#navigation" active icon={<Icon>inbox</Icon>}>
              Inbox
            </NavigationItem>
            <NavigationItem
              href="#navigation"
              icon={<Icon>chat_bubble</Icon>}
              badge={<NotificationBadge label="3 unread messages">3</NotificationBadge>}
            >
              Chat
            </NavigationItem>
            <NavigationItem
              href="#navigation"
              icon={<Icon>groups</Icon>}
              badge={<NotificationBadge label="New activity" />}
            >
              Rooms
            </NavigationItem>
            <NavigationRailSection label="Labels">
              <NavigationItem href="#navigation" icon={<Icon>work</Icon>}>
                Work
              </NavigationItem>
              <NavigationItem href="#navigation" icon={<Icon>diversity_2</Icon>}>
                Family
              </NavigationItem>
            </NavigationRailSection>
          </NavigationRail>
        </NavigationRailProvider>
      </Demo>

      <Demo title="Modal navigation rail" framed className="flex h-[600px] w-[340px] max-w-full">
        <NavigationRailProvider>
          <NavigationRail modal aria-label="Modal navigation rail">
            <NavigationRailHeader>
              <NavigationRailTrigger aria-label="Menu" />
              <Fab size="extended">
                <Icon>edit</Icon> Compose
              </Fab>
            </NavigationRailHeader>
            <NavigationItem href="#navigation" active icon={<Icon>inbox</Icon>}>
              Inbox
            </NavigationItem>
            <NavigationItem
              href="#navigation"
              icon={<Icon>chat_bubble</Icon>}
              badge={<NotificationBadge label="3 unread messages">3</NotificationBadge>}
            >
              Chat
            </NavigationItem>
            <NavigationItem
              href="#navigation"
              icon={<Icon>groups</Icon>}
              badge={<NotificationBadge label="New activity" />}
            >
              Rooms
            </NavigationItem>
            <NavigationRailSection label="Labels">
              <NavigationItem href="#navigation" icon={<Icon>work</Icon>}>
                Work
              </NavigationItem>
              <NavigationItem href="#navigation" icon={<Icon>diversity_2</Icon>}>
                Family
              </NavigationItem>
            </NavigationRailSection>
          </NavigationRail>
        </NavigationRailProvider>
        <NavigationRailProvider>
          <NavigationRailTrigger aria-label="Menu of a hidden rail" className="m-4" />
          <NavigationRail modal hideWhenCollapsed aria-label="Hidden navigation rail">
            <NavigationRailHeader>
              <NavigationRailTrigger aria-label="Menu" />
            </NavigationRailHeader>
            <NavigationItem href="#navigation" active icon={<Icon>inbox</Icon>}>
              Inbox
            </NavigationItem>
            <NavigationItem
              href="#navigation"
              icon={<Icon>chat_bubble</Icon>}
              badge={<NotificationBadge label="3 unread messages">3</NotificationBadge>}
            >
              Chat
            </NavigationItem>
            <NavigationItem
              href="#navigation"
              icon={<Icon>groups</Icon>}
              badge={<NotificationBadge label="New activity" />}
            >
              Rooms
            </NavigationItem>
          </NavigationRail>
        </NavigationRailProvider>
      </Demo>

      <Demo title="Search" className="flex w-[360px] max-w-full flex-col gap-4">
        <SearchBar aria-label="Mail">
          <IconButton aria-label="Menu">
            <Icon>menu</Icon>
          </IconButton>
          <SearchInput aria-label="Search mail" placeholder="Search mail" />
          <Avatar className="mx-[5px] size-7.5">
            <AvatarImage src={`${images}/avatar.png`} alt="Your account" />
          </Avatar>
        </SearchBar>
        <SearchAutocomplete items={foods}>
          <SearchAutocompleteBar aria-label="Food">
            <Icon>search</Icon>
            <SearchAutocompleteInput
              aria-label="Search food"
              placeholder="With suggestions: try “ap”"
            />
          </SearchAutocompleteBar>
          <SearchResults emptyMessage="No food found">
            {(group: (typeof foods)[number]) => (
              <SearchResultGroup key={group.value} items={group.items}>
                <SearchResultLabel>{group.value}</SearchResultLabel>
                <SearchResultCollection>
                  {(food: string) => (
                    <SearchResult key={food} value={food}>
                      <Icon>{group.icon}</Icon>
                      {food}
                    </SearchResult>
                  )}
                </SearchResultCollection>
              </SearchResultGroup>
            )}
          </SearchResults>
        </SearchAutocomplete>
      </Demo>

      <Demo
        title="App bars"
        framed
        className="flex w-[412px] max-w-full flex-col divide-y divide-border"
      >
        <TopAppBar>
          <IconButton aria-label="Menu">
            <Icon>menu</Icon>
          </IconButton>
          <TopAppBarHeading>
            <TopAppBarTitle render={<div />}>Small</TopAppBarTitle>
            <TopAppBarSubtitle>With a subtitle</TopAppBarSubtitle>
          </TopAppBarHeading>
          <AppBarActions />
        </TopAppBar>
        <TopAppBar align="center">
          <IconButton aria-label="Back">
            <Icon>arrow_back</Icon>
          </IconButton>
          <TopAppBarTitle render={<div />}>Centered</TopAppBarTitle>
          <AppBarActions />
        </TopAppBar>
        <TopAppBar variant="medium-flexible">
          <IconButton aria-label="Back">
            <Icon>arrow_back</Icon>
          </IconButton>
          <TopAppBarTitle render={<div />}>Medium flexible, with a title that wraps</TopAppBarTitle>
          <AppBarActions />
        </TopAppBar>
        <TopAppBar variant="large-flexible">
          <IconButton aria-label="Back">
            <Icon>arrow_back</Icon>
          </IconButton>
          <TopAppBarHeading>
            <TopAppBarTitle render={<div />}>Large flexible</TopAppBarTitle>
            <TopAppBarSubtitle>With a subtitle</TopAppBarSubtitle>
          </TopAppBarHeading>
          <AppBarActions />
        </TopAppBar>
      </Demo>

      <Demo title="Search app bar" framed className="w-[412px] max-w-full">
        <ScrollingSearchAppBar />
      </Demo>

      <Demo title="Tabs" className="flex w-[360px] max-w-full flex-col gap-4">
        <Tabs defaultValue="music">
          <TabsList aria-label="Media">
            <TabsTrigger value="music">
              <Icon>music_note</Icon>
              Music
            </TabsTrigger>
            <TabsTrigger value="photos">
              <Icon>image</Icon>
              Photos
            </TabsTrigger>
            <TabsTrigger value="video">
              <Icon>videocam</Icon>
              Video
            </TabsTrigger>
          </TabsList>
          <TabsContent value="music">Music content</TabsContent>
          <TabsContent value="photos">Photos content</TabsContent>
          <TabsContent value="video">Video content</TabsContent>
        </Tabs>
        <Tabs defaultValue="overview">
          <TabsList variant="line" aria-label="Product">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="specs">Specs</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">Overview content</TabsContent>
          <TabsContent value="specs">Specs content</TabsContent>
        </Tabs>
      </Demo>

      <Demo title="Menus" className="flex flex-wrap gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button />}>
            Show menu
            <Icon>expand_more</Icon>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel>Account</DropdownMenuLabel>
              <DropdownMenuItem>
                <Icon>person</Icon>
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Icon>settings</Icon>
                Settings
                <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem defaultChecked>Notifications</DropdownMenuCheckboxItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>Email</DropdownMenuItem>
                <DropdownMenuItem>Copy link</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        {(["standard", "vibrant"] as const).map((color) => (
          <DropdownMenu key={color}>
            <DropdownMenuTrigger render={<Button variant="secondary" />}>
              {color === "vibrant" ? "Vibrant groups" : "Groups"}
              <Icon>expand_more</Icon>
            </DropdownMenuTrigger>
            <DropdownMenuContent grouped color={color}>
              <DropdownMenuRadioGroup defaultValue="date">
                <DropdownMenuRadioItem value="name">Sort by name</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="date">Sort by date</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="size">Sort by size</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
              <DropdownMenuGroup>
                <DropdownMenuLabel>Folder</DropdownMenuLabel>
                <DropdownMenuItem>
                  <Icon>edit</Icon>
                  Rename
                </DropdownMenuItem>
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>
                    <Icon>drive_file_move</Icon>
                    Move to
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent>
                    <DropdownMenuItem>Archive</DropdownMenuItem>
                    <DropdownMenuItem>Shared</DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        ))}
      </Demo>
    </Section>
  );
}

function ControlLabel(props: React.ComponentProps<"label">) {
  return <label className="flex min-h-12 cursor-pointer items-center gap-3 px-1" {...props} />;
}

const shutterSpeeds = ["1/30", "1/60", "1/125", "1/250", "1/500"];

function TimeDialog({
  label,
  ...props
}: { label: string } & Omit<React.ComponentProps<typeof TimePickerDialogContent>, "title">) {
  const [time, setTime] = React.useState("07:00");

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        {label}, {time}
      </DialogTrigger>
      <TimePickerDialogContent
        title="Select a time"
        value={time}
        onValueChange={setTime}
        {...props}
      />
    </Dialog>
  );
}

function DateDialog({
  label,
  ...props
}: { label: string } & React.ComponentProps<typeof DatePickerDialogContent>) {
  const [date, setDate] = React.useState("2025-08-17");

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        {label}, {date || "no date"}
      </DialogTrigger>
      <DatePickerDialogContent value={date} onValueChange={setDate} {...props} />
    </Dialog>
  );
}

function RangeDialog({
  label,
  ...props
}: { label: string } & React.ComponentProps<typeof DateRangePickerDialogContent>) {
  const [range, setRange] = React.useState({ start: "2025-08-17", end: "2025-08-23" });

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        {label}, {range.start} to {range.end}
      </DialogTrigger>
      <DateRangePickerDialogContent
        title="Depart - Return dates"
        value={range}
        onValueChange={setRange}
        {...props}
      />
    </Dialog>
  );
}

function WeightField() {
  const [mode, setMode] = React.useState<"scroll" | "input">("scroll");
  const isInput = mode === "input";

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span id="weight-label" className="font-medium">
          Weight in kg
        </span>
        <IconButton
          variant="ghost"
          aria-label={isInput ? "Scroll to the weight" : "Type the weight"}
          onClick={() => setMode(isInput ? "scroll" : "input")}
        >
          <Icon>{isInput ? "swipe_vertical" : "keyboard"}</Icon>
        </IconButton>
      </div>
      <ScrollField
        aria-labelledby="weight-label"
        min={30}
        max={150}
        defaultValue={72}
        mode={mode}
        className="w-full"
      />
    </div>
  );
}

function Selection() {
  const [people, setPeople] = React.useState(["Ada", "Grace"]);
  const [hasPlace, setHasPlace] = React.useState(true);

  return (
    <Section id="selection" title="Selection" className="gap-12">
      <Demo title="Checkbox">
        <ControlLabel>
          <Checkbox defaultChecked />
          Checked
        </ControlLabel>
        <ControlLabel>
          <Checkbox />
          Unchecked
        </ControlLabel>
        <ControlLabel>
          <Checkbox indeterminate />
          Indeterminate
        </ControlLabel>
        <ControlLabel>
          <Checkbox disabled defaultChecked />
          Disabled
        </ControlLabel>
      </Demo>

      <Demo title="Radio">
        <RadioGroup defaultValue="standard" aria-label="Delivery" className="gap-0">
          <ControlLabel>
            <RadioGroupItem value="standard" />
            Standard
          </ControlLabel>
          <ControlLabel>
            <RadioGroupItem value="express" />
            Express
          </ControlLabel>
          <ControlLabel>
            <RadioGroupItem value="drone" disabled />
            Disabled
          </ControlLabel>
        </RadioGroup>
      </Demo>

      <Demo title="Switch">
        <ControlLabel>
          <Switch defaultChecked />
          Wi-Fi
        </ControlLabel>
        <ControlLabel>
          <Switch showIcons={false} />
          Bluetooth
        </ControlLabel>
        <ControlLabel>
          <Switch disabled defaultChecked />
          Disabled
        </ControlLabel>
      </Demo>

      <Demo title="Chips" className="flex max-w-sm flex-col gap-4">
        <ChipGroup aria-label="Diet">
          <FilterChip defaultPressed>Vegetarian</FilterChip>
          <FilterChip>Vegan</FilterChip>
          <FilterChip icon={<Icon>local_fire_department</Icon>}>Spicy</FilterChip>
          <FilterChip disabled>Sold out</FilterChip>
        </ChipGroup>
        <ChipGroup aria-label="Trip">
          {hasPlace && (
            <InputChip
              icon={<Icon>location_on</Icon>}
              defaultPressed
              removeLabel="Remove Manila"
              onRemove={() => setHasPlace(false)}
            >
              Manila
            </InputChip>
          )}
          {people.map((person) => (
            <InputChip
              key={person}
              avatar={
                <Avatar>
                  <AvatarFallback>{person[0]}</AvatarFallback>
                </Avatar>
              }
              removeLabel={`Remove ${person}`}
              onRemove={() => setPeople(people.filter((other) => other !== person))}
            >
              {person}
            </InputChip>
          ))}
        </ChipGroup>
      </Demo>

      <Demo
        title="Assist and suggestion chips, now buttons"
        className="flex flex-wrap items-center gap-2"
      >
        <Button size="sm" shape="square" variant="outline">
          <Icon>event</Icon>
          Add to calendar
        </Button>
        <Button size="sm" shape="square" variant="elevated">
          Sounds good
        </Button>
      </Demo>

      <Demo title="Sliders" className="flex w-72 max-w-full flex-col gap-4">
        <Slider defaultValue={40}>
          <SliderLabel>Volume</SliderLabel>
          <SliderValue />
        </Slider>
        <Slider defaultValue={[20, 70]} aria-label={["Minimum price", "Maximum price"]} />
        <Slider defaultValue={30} disabled aria-label="Disabled" />
        <Slider defaultValue={60} orientation="vertical" aria-label="Brightness" className="h-40" />
      </Demo>

      <Demo title="Slider sizes and inset icon" className="flex w-72 max-w-full flex-col gap-4">
        <Slider defaultValue={50} size="xs" aria-label="Extra small" />
        <Slider defaultValue={50} size="sm" aria-label="Small" />
        <Slider defaultValue={50} size="md" icon={<Icon>volume_up</Icon>} aria-label="Volume" />
        <Slider defaultValue={0} size="md" icon={<Icon>volume_off</Icon>} aria-label="Muted" />
        <Slider defaultValue={50} size="lg" icon={<Icon>brightness_6</Icon>} aria-label="Light" />
        <Slider defaultValue={50} size="xl" icon={<Icon>thermostat</Icon>} aria-label="Heating" />
        <Slider
          defaultValue={60}
          size="md"
          orientation="vertical"
          icon={<Icon>volume_up</Icon>}
          aria-label="Vertical volume"
          className="h-40"
        />
      </Demo>

      <Demo title="Centered sliders" className="flex w-72 max-w-full flex-col gap-4">
        <Slider centered min={-50} max={50} defaultValue={-20} aria-label="Balance" />
        <Slider centered min={-50} max={50} defaultValue={0} aria-label="Tint" />
        <Slider centered min={-50} max={50} defaultValue={30} size="md" aria-label="Contrast" />
        <Slider
          centered
          min={-50}
          max={50}
          defaultValue={-20}
          orientation="vertical"
          aria-label="Exposure"
          className="h-40"
        />
      </Demo>

      <Demo
        title="Scroll fields"
        className="flex w-[360px] max-w-full flex-col gap-7 rounded-3xl bg-surface-container-high p-4"
      >
        <WeightField />
        <div className="flex flex-wrap gap-x-4 gap-y-7">
          <ScrollField
            aria-label="Rounds"
            min={1}
            max={12}
            defaultValue={3}
            loop
            className="flex-1"
          />
          <ScrollField
            aria-label="Shutter speed"
            min={0}
            max={shutterSpeeds.length - 1}
            defaultValue={2}
            format={(index) => shutterSpeeds[index]}
            className="flex-1"
          />
        </div>
        <ScrollField aria-label="Disabled" defaultValue={7} max={9} disabled />
      </Demo>

      <Demo
        title="Time pickers"
        className="flex max-w-full flex-col items-start gap-7 rounded-3xl bg-surface-container-high p-4"
      >
        <TimePicker aria-label="Alarm" defaultValue="07:00" />
        <TimePicker aria-label="Departure" defaultValue="19:07" hourCycle={24} />
        <TimePicker aria-label="Disabled" defaultValue="07:00" disabled />
      </Demo>

      <Demo title="Time picker dialogs" className="flex flex-wrap gap-4">
        <TimeDialog label="Dial" />
        <TimeDialog label="24-hour dial" hourCycle={24} />
        <TimeDialog label="Horizontal dial" orientation="horizontal" />
        <TimeDialog label="Scroll" variant="scroll" />
      </Demo>

      <Demo title="Date pickers" className="flex w-72 max-w-full flex-col gap-4">
        <DatePicker label="Departure" defaultValue="2025-08-17" />
        <DatePicker
          variant="outlined"
          label="Weekday in 2025"
          min="2025-01-01"
          max="2025-12-31"
          isDateDisabled={(date) => [0, 6].includes(new Date(`${date}T00:00`).getDay())}
        />
        <DatePicker
          label="German"
          locale="de-DE"
          labels={{ formatDay: "TT", formatYear: "JJJJ" }}
        />
        <DatePicker label="Disabled" defaultValue="2025-08-17" disabled />
      </Demo>

      <Demo title="Date picker dialogs" className="flex flex-wrap gap-4">
        <DateDialog label="Date" />
        <DateDialog label="Typed" defaultMode="input" clearable />
        <RangeDialog label="Dates" />
        <RangeDialog label="Typed" defaultMode="input" />
      </Demo>

      <Demo title="Calendar" className="flex flex-wrap items-start gap-4">
        <Calendar
          mode="single"
          defaultMonth={new Date(2025, 7, 1)}
          className="rounded-(--corner-large)"
        />
      </Demo>
    </Section>
  );
}

const cities = [
  "Baguio",
  "Cebu City",
  "Davao City",
  "Iloilo City",
  "Makati",
  "Manila",
  "Quezon City",
];

function TextInputs() {
  return (
    <Section id="text-inputs" title="Text inputs">
      {(["filled", "outlined"] as const).map((variant) => (
        <Demo
          key={variant}
          title={variant === "filled" ? "Filled" : "Outlined"}
          className="flex w-[360px] max-w-full flex-col gap-6 pt-2"
        >
          <TextField variant={variant} label="Name" description="As shown on your passport" />
          <TextField
            variant={variant}
            label="Search"
            placeholder="City or airport"
            leading={<Icon>search</Icon>}
          />
          <TextField
            variant={variant}
            label="Email"
            type="email"
            defaultValue="ada@"
            error="Enter a complete email address"
          />
          <TextField variant={variant} label="Comments" multiline />
          <TextField variant={variant} label="Disabled" disabled defaultValue="Read only" />
          <Combobox items={cities}>
            <ComboboxInput
              variant={variant}
              label="City"
              description="Type to filter the list"
              showClear
            />
            <ComboboxContent>
              <ComboboxEmpty>No cities found</ComboboxEmpty>
              <ComboboxList>
                {(city: string) => (
                  <ComboboxItem key={city} value={city}>
                    {city}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </Demo>
      ))}
      <Demo title="Connected fields" className="w-[360px] max-w-full pt-2">
        <TextFieldGroup aria-label="Address">
          <TextField label="Street" autoComplete="address-line1" />
          <TextField label="City" autoComplete="address-level2" />
          <TextField label="Postal code" autoComplete="postal-code" />
        </TextFieldGroup>
      </Demo>
      <Demo title="Field" className="flex w-[360px] max-w-full flex-col gap-6 pt-2">
        <Field>
          <FieldLabel htmlFor="field-city">City</FieldLabel>
          <Input id="field-city" placeholder="Manila" aria-describedby="field-city-help" />
          <FieldDescription id="field-city-help">Where should we deliver?</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="field-notes">Notes</FieldLabel>
          <Textarea id="field-notes" placeholder="Anything the courier should know" />
        </Field>
      </Demo>
    </Section>
  );
}

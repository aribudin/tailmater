"use client"

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      orientation={orientation}
      className={cn(
        "group/tabs flex w-full data-horizontal:flex-col",
        className
      )}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "group/tabs-list relative flex items-stretch border-border group-data-horizontal/tabs:min-h-12 group-data-horizontal/tabs:w-full group-data-horizontal/tabs:overflow-x-auto group-data-horizontal/tabs:border-b group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col group-data-vertical/tabs:border-e",
  {
    variants: {
      variant: {
        // Material primary tabs: icon above the label, short indicator.
        default: "",
        // Material secondary tabs: icon beside the label, full-width indicator.
        line: "",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function TabsList({
  className,
  variant = "default",
  children,
  ...props
}: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    >
      {children}
      <TabsPrimitive.Indicator
        data-slot="tabs-indicator"
        // The spring would go past the last tab, which makes the list scroll for a moment.
        className="absolute bg-primary transition-[left,top,width,height] motion-spatial-fast group-data-horizontal/tabs:ease-(--motion-effects-default-easing) group-data-horizontal/tabs:bottom-0 group-data-horizontal/tabs:left-(--active-tab-left) group-data-horizontal/tabs:h-0.5 group-data-horizontal/tabs:w-(--active-tab-width) group-data-vertical/tabs:end-0 group-data-vertical/tabs:top-(--active-tab-top) group-data-vertical/tabs:h-(--active-tab-height) group-data-vertical/tabs:w-0.5 group-data-horizontal/tabs:group-data-[variant=default]/tabs-list:left-[calc(var(--active-tab-left)+1rem)] group-data-horizontal/tabs:group-data-[variant=default]/tabs-list:h-[3px] group-data-horizontal/tabs:group-data-[variant=default]/tabs-list:w-[calc(var(--active-tab-width)-2rem)] group-data-horizontal/tabs:group-data-[variant=default]/tabs-list:rounded-t-full motion-reduce:transition-none"
      />
    </TabsPrimitive.List>
  )
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "relative inline-flex min-w-fit flex-1 cursor-pointer items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap text-muted-foreground outline-ring focus-visible:outline-2 focus-visible:-outline-offset-2 transition-colors motion-effects-fast select-none state-layer group-data-vertical/tabs:min-h-12 group-data-vertical/tabs:justify-start data-disabled:pointer-events-none data-disabled:text-foreground/38 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-6",
        "group-data-horizontal/tabs:group-data-[variant=default]/tabs-list:flex-col group-data-horizontal/tabs:group-data-[variant=default]/tabs-list:gap-1 data-active:text-primary group-data-[variant=line]/tabs-list:data-active:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn(
        "flex-1 p-4 text-sm outline-ring focus-visible:outline-2 focus-visible:-outline-offset-2 group-data-horizontal/tabs:px-0",
        className
      )}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }

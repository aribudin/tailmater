import * as React from 'react'
import { createRoot } from 'react-dom/client'
import { 
  Button, 
  Tabs, TabsList, TabsTrigger, TabsContent,
  Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription,
  Accordion, AccordionItem, AccordionTrigger, AccordionContent,
  SegmentedButton, SegmentedButtonItem,
  Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription,
  Snackbar, SnackbarProvider, SnackbarTitle, SnackbarDescription, SnackbarViewport,
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel
} from '@tailmater/react'
import './style.css'

function App() {
  const [snackbarOpen, setSnackbarOpen] = React.useState(false)

  return (
    <div className="p-10 space-y-12 bg-surface-100 dark:bg-surfacedark-100 min-h-screen text-gray-900 dark:text-gray-100">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Tailmater React Components</h1>
        <button 
          onClick={() => document.documentElement.classList.toggle('dark')}
          className="p-2 rounded-full hover:bg-surface-200 dark:hover:bg-surfacedark-200"
        >
          <span className="material-symbols-outlined dark:hidden">dark_mode</span>
          <span className="material-symbols-outlined hidden dark:block">light_mode</span>
        </button>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold border-b pb-2">Buttons</h2>
        <div className="flex flex-wrap gap-4 p-4 bg-white dark:bg-black rounded-xl border border-neutral-100 dark:border-neutral-800">
          <Button variant="filled">Filled</Button>
          <Button variant="outlined">Outlined</Button>
          <Button variant="tonal">Tonal</Button>
          <Button variant="elevated">Elevated</Button>
          <Button variant="text">Text</Button>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold border-b pb-2">Tabs</h2>
        <div className="p-4 bg-white dark:bg-black rounded-xl border border-neutral-100 dark:border-neutral-800">
          <Tabs defaultValue="tab1">
            <TabsList>
              <TabsTrigger value="tab1">Tab 1</TabsTrigger>
              <TabsTrigger value="tab2">Tab 2</TabsTrigger>
              <TabsTrigger value="tab3">Tab 3</TabsTrigger>
            </TabsList>
            <TabsContent value="tab1" className="p-4">Content for Tab 1</TabsContent>
            <TabsContent value="tab2" className="p-4">Content for Tab 2</TabsContent>
            <TabsContent value="tab3" className="p-4">Content for Tab 3</TabsContent>
          </Tabs>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold border-b pb-2">Dialog</h2>
        <div className="p-4 bg-white dark:bg-black rounded-xl border border-neutral-100 dark:border-neutral-800">
          <Dialog>
            <DialogTrigger asChild>
              <Button>Open Dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogTitle>M3 Dialog</DialogTitle>
              <DialogDescription>
                This is a Material Design 3 style dialog powered by Radix UI.
              </DialogDescription>
              <div className="flex justify-end gap-2 mt-4">
                 <Button variant="text">Cancel</Button>
                 <Button>Confirm</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold border-b pb-2">Accordion</h2>
        <div className="p-4 bg-white dark:bg-black rounded-xl border border-neutral-100 dark:border-neutral-800">
          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>Section 1</AccordionTrigger>
              <AccordionContent>
                Content for section 1. This uses the accordion animation.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Section 2</AccordionTrigger>
              <AccordionContent>
                Content for section 2.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold border-b pb-2">Segmented Button</h2>
        <div className="p-4 bg-white dark:bg-black rounded-xl border border-neutral-100 dark:border-neutral-800">
          <SegmentedButton type="single" defaultValue="left">
            <SegmentedButtonItem value="left">Left</SegmentedButtonItem>
            <SegmentedButtonItem value="center">Center</SegmentedButtonItem>
            <SegmentedButtonItem value="right">Right</SegmentedButtonItem>
          </SegmentedButton>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold border-b pb-2">Sheets</h2>
        <div className="flex gap-4 p-4 bg-white dark:bg-black rounded-xl border border-neutral-100 dark:border-neutral-800">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outlined">Right Sheet</Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetTitle>Right Sheet</SheetTitle>
              <SheetDescription>Side sheet content.</SheetDescription>
            </SheetContent>
          </Sheet>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outlined">Bottom Sheet</Button>
            </SheetTrigger>
            <SheetContent side="bottom">
              <SheetTitle>Bottom Sheet</SheetTitle>
              <SheetDescription>Bottom sheet content.</SheetDescription>
            </SheetContent>
          </Sheet>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold border-b pb-2">Dropdown</h2>
        <div className="p-4 bg-white dark:bg-black rounded-xl border border-neutral-100 dark:border-neutral-800">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="tonal">Open Menu</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-error-600 dark:text-error-200">Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold border-b pb-2">Snackbar</h2>
        <div className="p-4 bg-white dark:bg-black rounded-xl border border-neutral-100 dark:border-neutral-800">
          <SnackbarProvider>
            <Button onClick={() => setSnackbarOpen(true)}>Show Snackbar</Button>
            <Snackbar open={snackbarOpen} onOpenChange={setSnackbarOpen}>
              <SnackbarTitle>Notification</SnackbarTitle>
              <SnackbarDescription>This is a snackbar message.</SnackbarDescription>
            </Snackbar>
            <SnackbarViewport />
          </SnackbarProvider>
        </div>
      </section>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

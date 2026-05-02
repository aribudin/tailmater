import * as React from 'react'
import { createFileRoute } from '@tanstack/react-router'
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

export const Route = createFileRoute('/')({
  component: Home,
  staticData: {
    title: 'Components',
  },
})

function Home() {
  const [snackbarOpen, setSnackbarOpen] = React.useState(false)

  return (
    <SnackbarProvider>
      {/* Actions Section */}
      <div className="flex flex-wrap w-full flex-col gap-8 md:p-10 bg-surface-100 dark:bg-surfacedark-100 rounded-2xl">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl leading-tight">Actions</h2>
          <div className="bg-neutral-10 dark:bg-neutral-900 p-6 md:p-8 border border-gray-200 dark:border-gray-700 rounded-2xl">
            <div className="flex flex-wrap gap-4 md:gap-12">
              <div>
                <p className="text-sm tracking-[0.1px] mb-3">Buttons</p>
                <div className="flex flex-col gap-2">
                  <div className="py-4 flex-wrap rounded flex gap-2 items-center">
                    <Button variant="elevated">Elevated</Button>
                    <Button variant="elevated">
                      <span className="material-symbols-outlined">add</span>
                      Icon
                    </Button>
                    <Button disabled>
                       <span className="material-symbols-outlined">add</span>
                       Disabled
                    </Button>
                  </div>
                  <div className="py-4 flex-wrap rounded flex gap-2 items-center">
                    <Button variant="filled">Filled</Button>
                    <Button variant="filled">
                      <span className="material-symbols-outlined">add</span>
                      Icon
                    </Button>
                    <Button disabled>
                      <span className="material-symbols-outlined">add</span>
                      Disabled
                    </Button>
                  </div>
                  <div className="py-4 flex-wrap rounded flex gap-2 items-center">
                    <Button variant="tonal">Tonal</Button>
                    <Button variant="tonal">
                      <span className="material-symbols-outlined">add</span>
                      Icon
                    </Button>
                    <Button disabled>
                      <span className="material-symbols-outlined">add</span>
                      Disabled
                    </Button>
                  </div>
                  <div className="py-4 flex-wrap rounded flex gap-2 items-center">
                    <Button variant="outlined">Outlined</Button>
                    <Button variant="outlined">
                      <span className="material-symbols-outlined">add</span>
                      Icon
                    </Button>
                    <Button variant="outlined" disabled>
                      <span className="material-symbols-outlined">add</span>
                      Disabled
                    </Button>
                  </div>
                  <div className="py-4 flex-wrap rounded flex gap-2 items-center">
                    <Button variant="text">Text</Button>
                    <Button variant="text">
                      <span className="material-symbols-outlined">add</span>
                      Icon
                    </Button>
                    <Button variant="text" disabled>
                      <span className="material-symbols-outlined">add</span>
                      Disabled
                    </Button>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm tracking-[0.1px] mb-3">Icon buttons</p>
                <div className="py-4 flex-wrap rounded flex gap-2 items-center mb-6">
                  <button className="material-symbols-outlined relative !inline-flex !items-center justify-center w-12 h-12 gap-x-2 py-2.5 px-6 rounded-[6.25rem] text-sm tracking-[.00714em] text-center font-medium hover:bg-surface-300 focus:bg-surface-400 dark:text-primary-200 dark:hover:bg-surfacedark-300 dark:focus:bg-surfacedark-400">
                    settings
                  </button>
                  <Button variant="filled" className="w-12 h-12 p-0 rounded-full flex items-center justify-center">
                     <span className="material-symbols-outlined">settings</span>
                  </Button>
                  <Button variant="tonal" className="w-12 h-12 p-0 rounded-full flex items-center justify-center">
                     <span className="material-symbols-outlined">settings</span>
                  </Button>
                  <Button variant="outlined" className="w-12 h-12 p-0 rounded-full flex items-center justify-center">
                     <span className="material-symbols-outlined">settings</span>
                  </Button>
                </div>

                <p className="text-sm tracking-[0.1px] mb-6">Segmented Buttons</p>
                <div className="flex-wrap rounded flex flex-col gap-6">
                  <SegmentedButton type="single" defaultValue="red">
                    <SegmentedButtonItem value="red">Red</SegmentedButtonItem>
                    <SegmentedButtonItem value="green">Green</SegmentedButtonItem>
                    <SegmentedButtonItem value="yellow">Yellow</SegmentedButtonItem>
                  </SegmentedButton>

                  <SegmentedButton type="single" defaultValue="medium">
                    <SegmentedButtonItem value="small">Small</SegmentedButtonItem>
                    <SegmentedButtonItem value="medium">Medium</SegmentedButtonItem>
                    <SegmentedButtonItem value="big">Big</SegmentedButtonItem>
                  </SegmentedButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Communication Section */}
      <div className="flex flex-wrap w-full flex-col gap-8 md:p-10 bg-surface-100 dark:bg-surfacedark-100 rounded-2xl">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl leading-tight">Communication</h2>
          <div className="bg-neutral-10 dark:bg-neutral-900 p-6 md:p-8 border border-gray-200 dark:border-gray-700 rounded-2xl">
            <div className="flex flex-col md:flex-row md:flex-wrap gap-4 md:gap-8">
              <div>
                <p className="text-sm tracking-[0.1px] mb-3">Progress Indicators</p>
                <div className="w-full md:w-72 p-10 bg-neutral-10 dark:bg-neutral-900 rounded-2xl border border-gray-200 dark:border-gray-700">
                  <div className="relative flex flex-col gap-4 text-center mb-6">
                    <div className="relative">
                      <div className="linear-loader relative overflow-hidden w-full h-1 flex bg-gray-100 dark:bg-gray-700">
                        <div className="bar absolute inset-0 w-full bg-primary-600 dark:bg-primary-200"></div>
                      </div>
                    </div>
                  </div>
                  <div className="relative flex flex-col items-center justify-center">
                    <svg className="circular-loader relative w-[100px] h-[100px]">
                      <circle className="path stroke-primary-600 dark:stroke-primary-200" cx="50" cy="50" r="20" fill="none" strokeWidth="5" strokeMiterlimit="10"></circle>
                    </svg>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm tracking-[0.1px] mb-3">Snackbar</p>
                <div className="w-full p-10 bg-neutral-10 dark:bg-neutral-900 rounded-2xl border border-gray-200 dark:border-gray-700">
                  <div className="text-center">
                    <Button variant="tonal" onClick={() => setSnackbarOpen(true)}>Show Snackbar</Button>
                  </div>
                  <Snackbar open={snackbarOpen} onOpenChange={setSnackbarOpen}>
                    <SnackbarTitle>Notification</SnackbarTitle>
                    <SnackbarDescription>Single-line snackbar message.</SnackbarDescription>
                  </Snackbar>
                  <SnackbarViewport />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Containment Section */}
      <div className="flex flex-wrap w-full flex-col gap-8 md:p-10 bg-surface-100 dark:bg-surfacedark-100 rounded-2xl">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl leading-tight">Containment</h2>
          <div className="bg-neutral-10 dark:bg-neutral-900 p-6 md:p-8 border border-gray-200 dark:border-gray-700 rounded-2xl">
            <div className="w-full md:flex flex-col md:flex-row md:flex-wrap gap-4 md:gap-8">
              <div>
                <p className="text-sm tracking-[0.1px] mb-3">Cards</p>
                <div className="flex flex-col md:flex-row gap-6 mb-6">
                  <div className="w-full md:w-36 h-36 rounded-xl bg-neutral-10 dark:bg-neutral-900 border border-gray-200 dark:border-gray-700 flex items-center justify-center">
                    <p>Outlined</p>
                  </div>
                  <div className="w-full md:w-36 h-36 rounded-xl bg-surface-100 dark:bg-surfacedark-100 flex shadow-lg dark:shadow-gray-50/10 items-center justify-center">
                    <p>Elevated</p>
                  </div>
                  <div className="w-full md:w-36 h-36 rounded-xl bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                    <p>Filled</p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm tracking-[0.1px] mb-3">Divider</p>
                <div className="relative w-full md:w-[280px] p-10 bg-neutral-10 dark:bg-neutral-900 rounded-2xl border border-gray-200 dark:border-gray-700">
                  <hr className="w-full border-gray-200 dark:border-gray-700" />
                  <br />
                  <div className="flex justify-between items-center">
                    <hr className="w-full border-gray-200 dark:border-gray-700" />
                    <div className="px-2">Center</div>
                    <hr className="w-full border-gray-200 dark:border-gray-700" />
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm tracking-[0.1px] mb-3 mt-3 md:mt-0">Lists</p>
                <div className="w-full p-4 bg-neutral-10 dark:bg-neutral-900 rounded-2xl border border-gray-200 dark:border-gray-700">
                  <div className="w-full md:w-[360px] flex flex-col py-2 rounded-xl overflow-hidden bg-neutral-10 dark:bg-neutral-900">
                    <div className="min-h-[3.5rem] flex flex-row items-center gap-4 py-2 pl-4 pr-6">
                      <div className="w-14 h-14 flex items-center justify-center title-md font-bold bg-primary-600 text-white dark:bg-primary-200 dark:text-neutral-900">
                        <img src="src/img/media2.png" alt="media 2" className="w-14 h-14" />
                      </div>
                      <div className="flex flex-col flex-grow">
                        <p className="tracking-[.03125em]">List Item</p>
                        <span className="text-sm tracking-[0.25px]">Supporting line text</span>
                      </div>
                      <span className="text-[11px] leading-4 tracking-[.045em] font-medium">100+</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                 <p className="text-sm tracking-[0.1px] mb-3">Accordion</p>
                 <Accordion type="single" collapsible className="w-full md:w-[360px]">
                    <AccordionItem value="item-1">
                      <AccordionTrigger>Section 1</AccordionTrigger>
                      <AccordionContent>
                        Content for section 1. This uses the accordion animation.
                      </AccordionContent>
                    </AccordionItem>
                 </Accordion>

                 <p className="text-sm tracking-[0.1px] mb-3 mt-6">Sheets</p>
                 <div className="flex gap-4">
                    <Sheet>
                      <SheetTrigger asChild>
                        <Button variant="tonal">Show Side Sheet</Button>
                      </SheetTrigger>
                      <SheetContent side="right">
                        <SheetTitle>Side Sheet</SheetTitle>
                        <SheetDescription>This is a side sheet content.</SheetDescription>
                      </SheetContent>
                    </Sheet>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Section */}
      <div className="flex flex-wrap w-full flex-col gap-8 md:p-10 bg-surface-100 dark:bg-surfacedark-100 rounded-2xl">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl leading-tight">Navigation</h2>
          <div className="bg-neutral-10 dark:bg-neutral-900 p-6 md:p-8 border border-gray-200 dark:border-gray-700 rounded-2xl">
             <div className="flex flex-col gap-10">
                <div>
                  <p className="text-sm tracking-[0.1px] mb-3">Tabs</p>
                  <Tabs defaultValue="tab1" className="w-full md:w-[360px]">
                    <TabsList>
                      <TabsTrigger value="tab1">
                        <span className="material-symbols-outlined block">music_note</span>
                        Music
                      </TabsTrigger>
                      <TabsTrigger value="tab2">
                        <span className="material-symbols-outlined block">image</span>
                        Photos
                      </TabsTrigger>
                      <TabsTrigger value="tab3">
                        <span className="material-symbols-outlined block">videocam</span>
                        Video
                      </TabsTrigger>
                    </TabsList>
                    <TabsContent value="tab1" className="p-4">Music Content</TabsContent>
                    <TabsContent value="tab2" className="p-4">Photos Content</TabsContent>
                    <TabsContent value="tab3" className="p-4">Video Content</TabsContent>
                  </Tabs>
                </div>

                <div>
                  <p className="text-sm tracking-[0.1px] mb-3">Menus</p>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="filled">
                        Show Menu
                        <span className="material-symbols-outlined ml-2">expand_more</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                       <DropdownMenuItem>Profile</DropdownMenuItem>
                       <DropdownMenuItem>Settings</DropdownMenuItem>
                       <DropdownMenuSeparator />
                       <DropdownMenuItem className="text-error-600 dark:text-error-200">Logout</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Selection Section */}
      <div className="flex flex-wrap w-full flex-col gap-8 md:p-10 bg-surface-100 dark:bg-surfacedark-100 rounded-2xl">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl leading-tight">Selection</h2>
          <div className="bg-neutral-10 dark:bg-neutral-900 p-6 md:p-8 border border-gray-200 dark:border-gray-700 rounded-2xl">
             <div className="flex flex-col md:flex-row gap-8">
                <div className="flex flex-col">
                  <p className="text-sm tracking-[0.1px] mb-3">Checkbox</p>
                  <label className="flex items-center gap-3 mb-4">
                    <input type="checkbox" className="w-[18px] h-[18px] accent-primary-600 rounded-[2px]" defaultChecked />
                    <span>Checkbox</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="w-[18px] h-[18px] accent-primary-600 rounded-[2px]" />
                    <span>Unchecked</span>
                  </label>
                </div>
                <div className="flex flex-col">
                  <p className="text-sm tracking-[0.1px] mb-3">Radio</p>
                  <label className="flex items-center gap-3 mb-4">
                    <input type="radio" name="radio-demo" className="w-[18px] h-[18px] accent-primary-600" defaultChecked />
                    <span>Option 1</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="radio" name="radio-demo" className="w-[18px] h-[18px] accent-primary-600" />
                    <span>Option 2</span>
                  </label>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Text Inputs Section */}
      <div className="flex flex-wrap w-full flex-col gap-8 md:p-10 bg-surface-100 dark:bg-surfacedark-100 rounded-2xl">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl leading-tight">Text Inputs</h2>
          <div className="bg-neutral-10 dark:bg-neutral-900 p-6 md:p-8 border border-gray-200 dark:border-gray-700 rounded-2xl">
             <div className="flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-[360px] flex flex-col gap-6">
                  <p className="text-sm tracking-[0.1px] mb-3">Filled</p>
                  <div className="relative">
                    <input type="text" id="in1" className="w-full h-14 pt-2 px-4 rounded-t bg-gray-100 dark:bg-gray-700 border-b border-gray-500 focus:border-primary-600 outline-none peer" placeholder=" " />
                    <label htmlFor="in1" className="absolute left-4 top-4 text-gray-500 transition-all peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600 peer-[:not(:placeholder-shown)]:top-1 peer-[:not(:placeholder-shown)]:text-xs">Label</label>
                  </div>
                </div>
                <div className="w-full md:w-[360px] flex flex-col gap-6">
                  <p className="text-sm tracking-[0.1px] mb-3">Outlined</p>
                  <div className="relative">
                    <input type="text" id="in2" className="w-full h-14 px-4 rounded bg-transparent border border-gray-500 focus:border-primary-600 outline-none peer" placeholder=" " />
                    <label htmlFor="in2" className="absolute left-4 top-4 text-gray-500 bg-neutral-10 dark:bg-neutral-900 px-1 transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-primary-600 peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs">Label</label>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </SnackbarProvider>
  )
}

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
                <p className="text-sm tracking-[0.1px] mb-3">Floating Action buttons (Fabs)</p>
                <div className="py-4 flex-wrap rounded flex gap-2 items-center mb-6">
                  <button className="fabs relative flex flex-row items-center justify-center w-24 h-24 gap-x-2 p-2 rounded-[28px] overflow-hidden shadow-xl text-sm tracking-[.00714em] font-medium bg-primary-100 dark:bg-primary-700 dark:text-primary-100">
                    <span className="material-symbols-outlined !text-4xl">edit</span>
                  </button>
                  <button className="fabs relative flex flex-row items-center justify-center h-14 gap-x-3 p-4 pr-8 rounded-2xl overflow-hidden shadow-lg text-sm tracking-[.00714em] font-medium bg-primary-100 dark:bg-primary-700 dark:text-primary-100">
                    <span className="material-symbols-outlined">edit</span>
                    Compose
                  </button>
                  <button className="fabs relative flex flex-row items-center justify-center w-14 h-14 gap-x-2 p-2 rounded-2xl overflow-hidden shadow-lg text-sm tracking-[.00714em] font-medium bg-primary-100 dark:bg-primary-700 dark:text-primary-100">
                    <span className="material-symbols-outlined">edit</span>
                  </button>
                  <button className="fabs relative flex flex-row items-center justify-center w-10 h-10 gap-x-2 p-2 rounded-xl overflow-hidden shadow-lg text-sm tracking-[.00714em] font-medium bg-primary-100 dark:bg-primary-700 dark:text-primary-100">
                    <span className="material-symbols-outlined !text-lg">edit</span>
                  </button>
                </div>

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

              <div>
                <p className="text-sm tracking-[0.1px] mb-3 mt-3 md:mt-0">Badge</p>
                <div className="flex pt-8 w-full overflow-hidden md:max-w-[412px] bg-neutral-10 dark:bg-neutral-900 rounded-2xl border border-gray-200 dark:border-gray-700 mb-6">
                  <div className="w-full md:max-w-[412px] text-sm flex flex-row space-x-2 items-center justify-center">
                    <div className="flex flex-row justify-center gap-2 w-full md:w-[412px] bg-surface-200 dark:bg-surfacedark-200">
                      <a href="#" className="group flex w-1/3 flex-col items-center justify-center px-0 py-4 gap-1">
                        <div className="relative w-16 h-8 hover-icon active group-hover:bg-secondary-100 dark:group-hover:bg-secondary-700 group-hover:bg-opacity-80 flex items-center justify-center rounded-2xl">
                          <span className="material-symbols-outlined">mail</span>
                          <div className="absolute top-0 left-8 min-w-[22px] px-1 h-4 flex items-center justify-center rounded-full text-[11px] leading-none tracking-[.045em] font-medium bg-error-600 dark:bg-error-200 text-white dark:text-error-800">999+</div>
                        </div>
                        <p className="text-xs text-neutral-900 dark:text-neutral-100 leading-tight tracking-[.0416em]">Mail</p>
                      </a>

                      <a href="#" className="group flex w-1/3 flex-col items-center justify-center px-0 pt-3 pb-4 gap-1">
                        <div className="relative w-16 h-8 hover-icon group-hover:bg-secondary-100 dark:group-hover:bg-secondary-700 group-hover:bg-opacity-80 flex items-center justify-center rounded-2xl">
                          <span className="material-symbols-outlined">chat_bubble</span>
                          <div className="absolute top-0 right-3 w-4 h-4 flex items-center justify-center rounded-full text-[11px] leading-none tracking-[.045em] font-medium bg-error-600 dark:bg-error-200 text-white dark:text-error-800">1</div>
                        </div>
                        <p className="text-xs text-neutral-900 dark:text-neutral-100 leading-tight tracking-[.0416em]">Chat</p>
                      </a>
                    </div>
                  </div>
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

                 <p className="text-sm tracking-[0.1px] mb-3 mt-6">Dialog</p>
                 <div className="flex gap-4">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="tonal">Show Dialog</Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogTitle>Dialog Title</DialogTitle>
                        <DialogDescription>
                          A dialog is a type of modal window that appears in front of app content to provide critical information or ask for a decision.
                        </DialogDescription>
                        <div className="flex justify-end gap-2 mt-4">
                          <Button variant="text">Cancel</Button>
                          <Button variant="text">OK</Button>
                        </div>
                      </DialogContent>
                    </Dialog>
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
                <div className="flex flex-col md:flex-row md:flex-wrap gap-8">
                  <div>
                    <p className="text-sm tracking-[0.1px] mb-3">Bottom App Bar</p>
                    <div className="flex flex-wrap flex-row gap-8 pt-10 overflow-hidden bg-neutral-10 dark:bg-neutral-900 rounded-2xl border border-gray-200 dark:border-gray-700">
                      <div className="w-full md:max-w-[412px] text-sm flex flex-row space-x-2 items-center justify-center">
                        <div className="flex flex-row justify-between items-center py-3 pl-1 pr-4 gap-2 w-full md:w-[412px] bg-surface-200 dark:bg-surfacedark-200">
                          <div className="flex flex-row gap-2 items-center">
                            <button className="material-symbols-outlined relative !inline-flex !items-center justify-center w-12 h-12 gap-x-2 py-2.5 px-6 rounded-[6.25rem] text-sm tracking-[.00714em] text-center font-medium hover:bg-surface-300 focus:bg-surface-400 dark:text-primary-200 dark:hover:bg-surfacedark-300 dark:focus:bg-surfacedark-400">archive</button>
                            <button className="material-symbols-outlined relative !inline-flex !items-center justify-center w-12 h-12 gap-x-2 py-2.5 px-6 rounded-[6.25rem] text-sm tracking-[.00714em] text-center font-medium hover:bg-surface-300 focus:bg-surface-400 dark:text-primary-200 dark:hover:bg-surfacedark-300 dark:focus:bg-surfacedark-400">label</button>
                            <button className="material-symbols-outlined relative !inline-flex !items-center justify-center w-12 h-12 gap-x-2 py-2.5 px-6 rounded-[6.25rem] text-sm tracking-[.00714em] text-center font-medium hover:bg-surface-300 focus:bg-surface-400 dark:text-primary-200 dark:hover:bg-surfacedark-300 dark:focus:bg-surfacedark-400">delete</button>
                          </div>
                          <button className="flex justify-center items-center w-14 h-14 rounded-2xl bg-secondary-100 dark:bg-secondary-700 hover:shadow-md">
                            <span className="material-symbols-outlined">add</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm tracking-[0.1px] mb-3">Navigation Bar</p>
                    <div className="w-full flex pt-10 overflow-hidden md:max-w-[412px] bg-neutral-10 dark:bg-neutral-900 rounded-2xl border border-gray-200 dark:border-gray-700">
                      <div className="w-full md:max-w-[412px] text-sm flex flex-row space-x-2 items-center justify-center">
                        <div className="flex flex-row justify-center gap-2 w-full md:w-[412px] bg-surface-200 dark:bg-surfacedark-200">
                          <a href="#" className="group flex w-1/4 flex-col items-center justify-center px-0 py-4 gap-1">
                            <div className="relative w-16 h-8 hover-icon active group-hover:bg-secondary-100 dark:group-hover:bg-secondary-700 group-hover:bg-opacity-80 flex items-center justify-center rounded-2xl">
                              <span className="material-symbols-outlined">mail</span>
                            </div>
                            <p className="text-xs text-neutral-900 dark:text-neutral-100 leading-tight tracking-[.0416em]">Mail</p>
                          </a>
                          <a href="#" className="group flex w-1/4 flex-col items-center justify-center px-0 py-4 gap-1">
                            <div className="relative w-16 h-8 hover-icon group-hover:bg-secondary-100 dark:group-hover:bg-secondary-700 group-hover:bg-opacity-80 flex items-center justify-center rounded-2xl">
                              <span className="material-symbols-outlined">chat_bubble</span>
                            </div>
                            <p className="text-xs text-neutral-900 dark:text-neutral-100 leading-tight tracking-[.0416em]">Chat</p>
                          </a>
                          <a href="#" className="group flex w-1/4 flex-col items-center justify-center px-0 py-4 gap-1">
                            <div className="relative w-16 h-8 hover-icon group-hover:bg-secondary-100 dark:group-hover:bg-secondary-700 group-hover:bg-opacity-80 flex items-center justify-center rounded-2xl">
                              <span className="material-symbols-outlined">groups</span>
                            </div>
                            <p className="text-xs text-neutral-900 dark:text-neutral-100 leading-tight tracking-[.0416em]">Rooms</p>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row md:flex-wrap gap-8">
                  <div>
                    <p className="text-sm tracking-[0.1px] mb-3">Navigation Drawer</p>
                    <div className="w-full md:w-[360px] inline-flex flex-col p-3 rounded-2xl bg-surface-100 dark:bg-surfacedark-100 border border-gray-200 dark:border-gray-700">
                      <div className="py-[18px] px-4 rounded-full">
                        <p className="text-sm tracking-[.00714em] font-medium">Mail</p>
                      </div>
                      <ul className="flex flex-col">
                        <li>
                          <a href="#" className="bg-secondary-100 dark:bg-secondary-700 flex flex-row items-center gap-3 py-4 pl-4 pr-6 rounded-full">
                            <span className="material-symbols-outlined">inbox</span>
                            Inbox
                            <span className="flex flex-grow justify-end text-sm tracking-[.00714em]">12</span>
                          </a>
                        </li>
                        <li>
                          <a href="#" className="flex flex-row items-center gap-3 py-4 pl-4 pr-6 rounded-full hover:bg-surface-200 dark:hover:bg-surfacedark-200">
                            <span className="material-symbols-outlined">outgoing_mail</span>
                            Sent
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm tracking-[0.1px] mb-3">Navigation Rail</p>
                    <div className="w-20 h-[300px] bg-surface-100 dark:bg-surfacedark-100 flex items-center flex-col gap-8 py-10 border border-gray-200 dark:border-gray-700 rounded-2xl">
                      <button className="material-symbols-outlined relative !inline-flex !items-center justify-center w-12 h-12 rounded-[6.25rem] text-sm hover:bg-surface-300 dark:hover:bg-surfacedark-300">menu</button>
                      <div className="flex flex-col items-center gap-3">
                        <a href="#" className="group active min-h-[56px] flex flex-col items-center justify-center gap-1">
                          <div className="relative w-14 h-8 bg-secondary-100 dark:bg-secondary-700 flex items-center justify-center rounded-2xl">
                            <span className="material-symbols-outlined">inbox</span>
                          </div>
                          <p className="text-xs leading-tight">Inbox</p>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-sm tracking-[0.1px] mb-3">Top App Bar</p>
                  <div className="flex flex-col gap-4">
                    <div className="w-full md:w-[360px] h-16 flex flex-row items-center justify-between gap-1.5 bg-surface-100 dark:bg-surfacedark-100 border border-gray-200 dark:border-gray-700 rounded-lg px-2">
                      <button className="material-symbols-outlined w-12 h-12 rounded-full hover:bg-surface-300 dark:hover:bg-surfacedark-300">menu</button>
                      <h2 className="flex flex-grow justify-start text-[1.375rem] leading-7">LOGO</h2>
                      <button className="material-symbols-outlined w-12 h-12 rounded-full hover:bg-surface-300 dark:hover:bg-surfacedark-300">person</button>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-sm tracking-[0.1px] mb-3">Search</p>
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-row items-center justify-between w-full md:w-[360px] h-14 rounded-full bg-surface-100 dark:bg-surfacedark-100 border border-gray-200 dark:border-gray-700 p-2">
                      <div className="flex flex-row items-center flex-grow">
                        <button className="material-symbols-outlined w-10 h-10 rounded-full hover:bg-surface-300 dark:hover:bg-surfacedark-300">menu</button>
                        <input type="search" placeholder="Search..." className="w-full bg-transparent py-2 px-4 focus:outline-none" />
                      </div>
                      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary-600 text-white dark:bg-primary-200 dark:text-neutral-900">A</div>
                    </div>
                  </div>
                </div>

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
             <div className="flex flex-col md:flex-row md:flex-wrap gap-8">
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
                <div className="flex flex-col">
                  <p className="text-sm tracking-[0.1px] mb-3">Switch</p>
                  <label className="inline-flex items-center cursor-pointer">
                    <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                    <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
                  </label>
                </div>
                <div className="flex flex-col">
                  <p className="text-sm tracking-[0.1px] mb-3">Chips</p>
                  <div className="flex flex-wrap items-center gap-4 mb-6">
                    <div className="inline-flex flex-row items-center gap-2 h-8 py-1.5 px-3 hover:bg-surface-200 dark:hover:bg-surfacedark-200 focus:bg-surface-400 dark:focus:bg-surfacedark-400 border border-gray-500 dark:border-gray-200 rounded-lg text-sm tracking-[.00714em]">
                      Enabled
                    </div>
                    <div className="inline-flex flex-row items-center gap-2 h-8 py-1.5 px-3 hover:bg-surface-200 dark:hover:bg-surfacedark-200 focus:bg-surface-400 dark:focus:bg-surfacedark-400 border border-gray-500 dark:border-gray-200 rounded-lg text-sm tracking-[.00714em]">
                      Dismissible
                      <span className="material-symbols-outlined cursor-pointer !text-base">close</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col w-full md:w-72">
                  <p className="text-sm tracking-[0.1px] mb-3">Range Sliders</p>
                  <input type="range" className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-primary-600" />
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

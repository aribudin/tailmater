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
})

function Home() {
  const [snackbarOpen, setSnackbarOpen] = React.useState(false)

  const toggleDark = () => {
    document.documentElement.classList.toggle('dark')
  }

  return (
    <div className="font-sans text-base font-normal text-gray-700 dark:text-gray-200 bg-surface-100 dark:bg-surfacedark-100 min-h-screen">
      <header>
        <div className="w-full h-16 fixed md:relative top-0 left-0 right-0 bg-surface-200 dark:bg-surfacedark-200 md:bg-transparent md:dark:bg-transparent flex flex-row items-center justify-between md:justify-center gap-1.5 z-50">
          {/* logo */}
          <a href="#" className="md:hidden relative px-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" version="1.0" viewBox="0 0 317.000000 319.000000" preserveAspectRatio="xMidYMid meet">
              <g transform="translate(0.000000,319.000000) scale(0.100000,-0.100000)" fill="currentColor" stroke="none">
                <path className="fill-primary-200 dark:fill-primary-600" d="M285 3092 c-70 -34 -112 -72 -151 -139 -26 -43 -28 -57 -29 -143 0 -86 3 -100 28 -144 16 -27 45 -70 66 -95 46 -55 56 -75 64 -121 10 -54 -7 -107 -51 -158 -21 -26 -54 -74 -73 -107 -32 -56 -34 -66 -34 -150 0 -83 2 -94 33 -149 18 -33 50 -79 72 -103 74 -84 73 -187 -4 -278 -23 -27 -55 -72 -72 -100 -26 -45 -29 -58 -29 -140 0 -80 3 -96 29 -144 15 -30 50 -81 76 -114 78 -96 75 -172 -10 -282 -83 -107 -95 -137 -95 -240 0 -86 2 -93 35 -150 40 -68 114 -130 174 -146 125 -34 231 -6 345 93 85 74 179 76 268 5 83 -64 121 -87 172 -103 115 -35 220 -3 351 107 84 70 176 63 273 -21 32 -27 64 -50 70 -50 6 0 18 -6 26 -13 9 -8 35 -19 57 -25 151 -43 307 34 376 186 20 44 26 141 12 198 -10 44 -62 133 -105 182 -66 75 -65 174 1 252 94 113 123 197 108 311 -8 63 -50 143 -103 199 -79 82 -75 190 10 287 25 28 45 56 45 61 0 5 9 20 19 33 24 32 39 129 29 197 -11 73 -88 202 -121 202 -5 0 -21 8 -35 18 -71 49 -215 52 -297 5 -80 -44 -90 -54 -126 -118 -31 -57 -33 -65 -34 -160 0 -113 12 -145 92 -240 48 -58 63 -92 63 -139 0 -63 -13 -97 -55 -144 -23 -26 -55 -71 -71 -101 -26 -49 -29 -63 -29 -150 0 -110 13 -142 96 -245 53 -66 65 -107 54 -187 -6 -44 -14 -57 -70 -112 -71 -72 -120 -92 -195 -82 -36 5 -59 17 -98 51 -29 25 -78 60 -109 77 -53 28 -66 31 -148 32 -84 0 -94 -2 -150 -34 -33 -19 -81 -54 -108 -77 -36 -33 -58 -44 -96 -49 -79 -11 -124 8 -196 80 -54 54 -65 70 -70 110 -13 80 0 118 70 212 73 100 90 150 83 252 -6 80 -41 155 -103 222 -75 81 -74 181 2 275 86 105 98 136 98 249 0 98 -1 101 -38 163 -21 35 -51 78 -66 95 -41 47 -51 71 -51 119 0 67 15 105 64 159 73 82 91 128 91 239 0 86 -3 100 -28 145 -39 67 -61 90 -126 127 -47 26 -69 32 -136 35 -72 4 -86 1 -140 -25z"/>
                <path className="fill-primary-600 dark:fill-primary-200" d="M1098 3105 c-88 -24 -187 -128 -209 -219 -19 -77 -7 -168 30 -227 17 -28 31 -54 31 -58 0 -4 14 -20 31 -37 41 -38 59 -82 59 -143 0 -66 -12 -94 -65 -153 -25 -28 -45 -55 -45 -60 0 -5 -10 -24 -22 -41 -20 -28 -23 -44 -23 -127 0 -85 3 -100 27 -145 15 -27 49 -76 75 -108 43 -54 47 -64 51 -122 5 -72 -15 -124 -68 -180 -15 -16 -41 -52 -57 -80 -25 -45 -28 -60 -28 -140 0 -80 3 -96 29 -145 28 -55 72 -110 88 -110 5 0 21 -8 35 -17 68 -45 159 -55 241 -27 147 48 233 189 210 341 -9 55 -47 142 -73 163 -40 33 -78 106 -83 156 -6 67 9 108 59 169 61 73 87 124 96 185 17 111 -13 202 -103 304 -48 55 -61 103 -50 179 11 75 124 186 204 201 56 10 121 -11 176 -58 28 -23 74 -55 101 -72 46 -27 58 -29 145 -29 108 0 142 13 225 85 65 57 96 70 160 70 75 0 110 -17 172 -82 92 -99 98 -199 15 -293 -47 -53 -97 -147 -106 -197 -9 -51 10 -160 36 -205 12 -21 41 -62 66 -91 52 -62 66 -107 57 -178 -5 -44 -14 -61 -56 -109 -75 -86 -104 -154 -104 -245 0 -90 28 -156 105 -249 42 -49 51 -67 56 -113 8 -65 -14 -123 -68 -184 -86 -97 -114 -201 -83 -307 47 -163 192 -254 357 -225 168 29 271 178 247 356 -9 68 -32 111 -100 194 -87 105 -78 194 32 324 44 53 69 116 72 185 5 101 -26 176 -118 285 -39 45 -40 50 -40 119 0 70 1 73 45 129 25 31 50 65 55 74 6 9 18 28 27 42 17 26 37 125 33 170 -4 46 -24 105 -50 142 -14 20 -25 40 -25 43 0 4 -18 27 -39 51 -65 74 -67 170 -6 247 101 126 131 211 113 323 -15 100 -75 176 -174 225 -40 20 -64 24 -134 24 -95 -1 -129 -15 -245 -104 -32 -24 -76 -48 -97 -53 -74 -16 -110 -2 -245 99 -132 98 -284 80 -437 -53 -81 -70 -182 -71 -260 -3 -24 22 -47 39 -51 39 -3 0 -21 11 -39 25 -65 49 -168 65 -258 40z"/>
              </g>
            </svg>
          </a>
          {/* title */}
          <h2 className="text-[1.375rem] leading-7">Components</h2>
          {/* light dark */}
          <div className="md:hidden relative px-4">
            <button onClick={toggleDark} className="material-symbols-outlined relative !inline-flex !items-center justify-center w-12 h-12 gap-x-2 py-2.5 px-6 rounded-[6.25rem] text-sm tracking-[.00714em] text-center font-medium hover:bg-surface-300 focus:bg-surface-400 dark:text-primary-200 dark:hover:bg-surfacedark-300 dark:focus:bg-surfacedark-400">
              <span className="material-symbols-outlined dark:hidden">light_mode</span>
              <span className="material-symbols-outlined hidden dark:block">dark_mode</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex flex-row gap-4 md:pl-24 px-2 md:pr-0 pt-20 md:pt-0">
        {/* navigation rail */}
        <div className="w-full md:w-24 fixed left-0 md:top-0 bottom-0 right-0 md:h-screen flex items-center flex-row md:flex-col gap-8 py-4 bg-surface-200 dark:bg-surfacedark-200 z-50">
          {/* logo */}
          <a href="#" className="hidden md:flex relative mb-8">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" version="1.0" viewBox="0 0 317.000000 319.000000" preserveAspectRatio="xMidYMid meet">
              <g transform="translate(0.000000,319.000000) scale(0.100000,-0.100000)" fill="currentColor" stroke="none">
                <path className="fill-primary-200 dark:fill-primary-600" d="M285 3092 c-70 -34 -112 -72 -151 -139 -26 -43 -28 -57 -29 -143 0 -86 3 -100 28 -144 16 -27 45 -70 66 -95 46 -55 56 -75 64 -121 10 -54 -7 -107 -51 -158 -21 -26 -54 -74 -73 -107 -32 -56 -34 -66 -34 -150 0 -83 2 -94 33 -149 18 -33 50 -79 72 -103 74 -84 73 -187 -4 -278 -23 -27 -55 -72 -72 -100 -26 -45 -29 -58 -29 -140 0 -80 3 -96 29 -144 15 -30 50 -81 76 -114 78 -96 75 -172 -10 -282 -83 -107 -95 -137 -95 -240 0 -86 2 -93 35 -150 40 -68 114 -130 174 -146 125 -34 231 -6 345 93 85 74 179 76 268 5 83 -64 121 -87 172 -103 115 -35 220 -3 351 107 84 70 176 63 273 -21 32 -27 64 -50 70 -50 6 0 18 -6 26 -13 9 -8 35 -19 57 -25 151 -43 307 34 376 186 20 44 26 141 12 198 -10 44 -62 133 -105 182 -66 75 -65 174 1 252 94 113 123 197 108 311 -8 63 -50 143 -103 199 -79 82 -75 190 10 287 25 28 45 56 45 61 0 5 9 20 19 33 24 32 39 129 29 197 -11 73 -88 202 -121 202 -5 0 -21 8 -35 18 -71 49 -215 52 -297 5 -80 -44 -90 -54 -126 -118 -31 -57 -33 -65 -34 -160 0 -113 12 -145 92 -240 48 -58 63 -92 63 -139 0 -63 -13 -97 -55 -144 -23 -26 -55 -71 -71 -101 -26 -49 -29 -63 -29 -150 0 -110 13 -142 96 -245 53 -66 65 -107 54 -187 -6 -44 -14 -57 -70 -112 -71 -72 -120 -92 -195 -82 -36 5 -59 17 -98 51 -29 25 -78 60 -109 77 -53 28 -66 31 -148 32 -84 0 -94 -2 -150 -34 -33 -19 -81 -54 -108 -77 -36 -33 -58 -44 -96 -49 -79 -11 -124 8 -196 80 -54 54 -65 70 -70 110 -13 80 0 118 70 212 73 100 90 150 83 252 -6 80 -41 155 -103 222 -75 81 -74 181 2 275 86 105 98 136 98 249 0 98 -1 101 -38 163 -21 35 -51 78 -66 95 -41 47 -51 71 -51 119 0 67 15 105 64 159 73 82 91 128 91 239 0 86 -3 100 -28 145 -39 67 -61 90 -126 127 -47 26 -69 32 -136 35 -72 4 -86 1 -140 -25z"/>
                <path className="fill-primary-600 dark:fill-primary-200" d="M1098 3105 c-88 -24 -187 -128 -209 -219 -19 -77 -7 -168 30 -227 17 -28 31 -54 31 -58 0 -4 14 -20 31 -37 41 -38 59 -82 59 -143 0 -66 -12 -94 -65 -153 -25 -28 -45 -55 -45 -60 0 -5 -10 -24 -22 -41 -20 -28 -23 -44 -23 -127 0 -85 3 -100 27 -145 15 -27 49 -76 75 -108 43 -54 47 -64 51 -122 5 -72 -15 -124 -68 -180 -15 -16 -41 -52 -57 -80 -25 -45 -28 -60 -28 -140 0 -80 3 -96 29 -145 28 -55 72 -110 88 -110 5 0 21 -8 35 -17 68 -45 159 -55 241 -27 147 48 233 189 210 341 -9 55 -47 142 -73 163 -40 33 -78 106 -83 156 -6 67 9 108 59 169 61 73 87 124 96 185 17 111 -13 202 -103 304 -48 55 -61 103 -50 179 11 75 124 186 204 201 56 10 121 -11 176 -58 28 -23 74 -55 101 -72 46 -27 58 -29 145 -29 108 0 142 13 225 85 65 57 96 70 160 70 75 0 110 -17 172 -82 92 -99 98 -199 15 -293 -47 -53 -97 -147 -106 -197 -9 -51 10 -160 36 -205 12 -21 41 -62 66 -91 52 -62 66 -107 57 -178 -5 -44 -14 -61 -56 -109 -75 -86 -104 -154 -104 -245 0 -90 28 -156 105 -249 42 -49 51 -67 56 -113 8 -65 -14 -123 -68 -184 -86 -97 -114 -201 -83 -307 47 -163 192 -254 357 -225 168 29 271 178 247 356 -9 68 -32 111 -100 194 -87 105 -78 194 32 324 44 53 69 116 72 185 5 101 -26 176 -118 285 -39 45 -40 50 -40 119 0 70 1 73 45 129 25 31 50 65 55 74 6 9 18 28 27 42 17 26 37 125 33 170 -4 46 -24 105 -50 142 -14 20 -25 40 -25 43 0 4 -18 27 -39 51 -65 74 -67 170 -6 247 101 126 131 211 113 323 -15 100 -75 176 -174 225 -40 20 -64 24 -134 24 -95 -1 -129 -15 -245 -104 -32 -24 -76 -48 -97 -53 -74 -16 -110 -2 -245 99 -132 98 -284 80 -437 -53 -81 -70 -182 -71 -260 -3 -24 22 -47 39 -51 39 -3 0 -21 11 -39 25 -65 49 -168 65 -258 40z"/>
              </g>
            </svg>
          </a>

          {/* list menu */}
          <div className="w-full md:w-auto justify-center flex flex-row md:flex-col items-center md:gap-4">
            <a href="/" className="group active min-h-[56px] w-1/4 md:w-auto flex flex-col items-center justify-center px-0 gap-1">
              <div className="relative w-14 h-8 hover-icon group-hover:bg-secondary-100 dark:group-hover:bg-secondary-700 group-hover:bg-opacity-80 dark:group-hover:bg-opacity-80 flex items-center justify-center rounded-2xl">
                <span className="material-symbols-outlined">widgets</span>
              </div>
              <p className="text-xs text-neutral-900 dark:text-neutral-100 tracking-[.0416em] leading-tight">Components</p>
            </a>

            <a href="#" className="group min-h-[56px] w-1/4 md:w-auto flex flex-col items-center justify-center px-0 gap-1">
              <div className="relative w-14 h-8 hover-icon group-hover:bg-secondary-100 dark:group-hover:bg-secondary-700 group-hover:bg-opacity-80 dark:group-hover:bg-opacity-80 flex items-center justify-center rounded-2xl">
                <span className="material-symbols-outlined">format_paint</span>
              </div>
              <p className="text-xs text-neutral-900 dark:text-neutral-100 tracking-[.0416em] leading-tight">Colors</p>
            </a>

            <a href="#" className="group min-h-[56px] w-1/4 md:w-auto flex flex-col items-center justify-center px-0 gap-1">
              <div className="relative w-14 h-8 hover-icon group-hover:bg-secondary-100 dark:group-hover:bg-secondary-700 group-hover:bg-opacity-80 dark:group-hover:bg-opacity-80 flex items-center justify-center rounded-2xl">
                <span className="material-symbols-outlined">format_size</span>
              </div>
              <p className="text-xs text-neutral-900 dark:text-neutral-100 tracking-[.0416em] leading-tight">Typography</p>
            </a>

            <a href="#" className="group min-h-[56px] w-1/4 md:w-auto flex flex-col items-center justify-center px-0 gap-1">
              <div className="relative w-14 h-8 hover-icon group-hover:bg-secondary-100 dark:group-hover:bg-secondary-700 group-hover:bg-opacity-80 dark:group-hover:bg-opacity-80 flex items-center justify-center rounded-2xl">
                <span className="material-symbols-outlined">invert_colors</span>
              </div>
              <p className="text-xs text-neutral-900 dark:text-neutral-100 tracking-[.0416em] leading-tight">Elevation</p>
            </a>
          </div>
          
          <div className="hidden md:flex flex-col items-center gap-3 mt-auto">
            <a href="https://github.com/aribudin/tailmater" target="_blank" rel="noreferrer" className="material-symbols-outlined relative !inline-flex !items-center justify-center w-12 h-12 gap-x-2 py-2.5 px-6 rounded-[6.25rem] text-sm tracking-[.00714em] text-center font-medium hover:bg-surface-300 focus:bg-surface-400 dark:text-primary-200 dark:hover:bg-surfacedark-300 dark:focus:bg-surfacedark-400">
              <span className="material-symbols-outlined">download</span>
            </a>
            <button onClick={toggleDark} className="material-symbols-outlined relative !inline-flex !items-center justify-center w-12 h-12 gap-x-2 py-2.5 px-6 rounded-[6.25rem] text-sm tracking-[.00714em] text-center font-medium hover:bg-surface-300 focus:bg-surface-400 dark:text-primary-200 dark:hover:bg-surfacedark-300 dark:focus:bg-surfacedark-400">
              <span className="material-symbols-outlined dark:hidden">light_mode</span>
              <span className="material-symbols-outlined hidden dark:block">dark_mode</span>
            </button>
          </div>
        </div>

        {/* content */}
        <div className="flex flex-col w-full gap-12 md:gap-2 overflow-hidden">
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
        </div>
      </main>

      <footer className="p-4 md:py-6 mb-24 md:mb-0 flex flex-col md:flex-row justify-center text-center">
        <p>UI Design by <a className="text-primary-600 dark:text-primary-200 hover:underline md:mr-3" href="https://m3.material.io/" target="_blank" rel="noreferrer">Google Material Design</a></p>
        <p>Development by <a className="text-primary-600 dark:text-primary-200 hover:underline" href="https://twitter.com/ari_budin" target="_blank" rel="noreferrer">Ari budin</a></p>
      </footer>
    </div>
  )
}

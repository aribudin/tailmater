/// <reference types="vite/client" />
import * as React from 'react'
import {
  Outlet,
  createRootRoute,
  HeadContent,
  Scripts,
  useMatches,
} from '@tanstack/react-router'
import appCss from '../style.css?url'
import { Header } from '../components/Header'
import { NavigationRail } from '../components/NavigationRail'
import { Footer } from '../components/Footer'
import { initThemeScript } from '../utils/theme'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Tailmater React Docs',
      },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;600;700&display=swap',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200',
      },
    ],
  }),
  notFoundComponent: () => (
    <div className="p-10 text-center space-y-4">
      <h1 className="text-3xl font-bold">404 - Not Found</h1>
      <p>The page you are looking for does not exist.</p>
    </div>
  ),
  component: RootComponent,
})

function RootComponent() {
  const matches = useMatches()
  // @ts-ignore
  const title = matches.find((m) => m.staticData?.title)?.staticData?.title || 'Components'

  return (
    <RootDocument>
      <Header title={title} />
      <main className="flex flex-row gap-4 md:pl-24 px-2 md:pr-0 pt-20 md:pt-0">
        <NavigationRail />
        <div className="flex flex-col w-full gap-12 md:gap-2 overflow-hidden">
          <Outlet />
        </div>
      </main>
      <Footer />
    </RootDocument>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: initThemeScript }} />
      </head>
      <body className="font-sans text-base font-normal text-gray-700 dark:text-gray-200 bg-surface-100 dark:bg-surfacedark-100">
        {children}
        <Scripts />
      </body>
    </html>
  )
}

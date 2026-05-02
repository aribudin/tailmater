import { createRouter as createTanStackRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

/* 
  SAFELIST for Tailwind v4:
  bg-primary-10 text-primary-10 bg-primary-50 text-primary-50 bg-primary-100 text-primary-100 bg-primary-200 text-primary-200 bg-primary-300 text-primary-300 bg-primary-400 text-primary-400 bg-primary-500 text-primary-500 bg-primary-600 text-primary-600 bg-primary-700 text-primary-700 bg-primary-800 text-primary-800 bg-primary-900 text-primary-900
  bg-secondary-10 text-secondary-10 bg-secondary-50 text-secondary-50 bg-secondary-100 text-secondary-100 bg-secondary-200 text-secondary-200 bg-secondary-300 text-secondary-300 bg-secondary-400 text-secondary-400 bg-secondary-500 text-secondary-500 bg-secondary-600 text-secondary-600 bg-secondary-700 text-secondary-700 bg-secondary-800 text-secondary-800 bg-secondary-900 text-secondary-900
  bg-tertiary-10 text-tertiary-10 bg-tertiary-50 text-tertiary-50 bg-tertiary-100 text-tertiary-100 bg-tertiary-200 text-tertiary-200 bg-tertiary-300 text-tertiary-300 bg-tertiary-400 text-tertiary-400 bg-tertiary-500 text-tertiary-500 bg-tertiary-600 text-tertiary-600 bg-tertiary-700 text-tertiary-700 bg-tertiary-800 text-tertiary-800 bg-tertiary-900 text-tertiary-900
  bg-error-10 text-error-10 bg-error-50 text-error-50 bg-error-100 text-error-100 bg-error-200 text-error-200 bg-error-300 text-error-300 bg-error-400 text-error-400 bg-error-500 text-error-500 bg-error-600 text-error-600 bg-error-700 text-error-700 bg-error-800 text-error-800 bg-error-900 text-error-900
  bg-neutral-10 text-neutral-10 bg-neutral-50 text-neutral-50 bg-neutral-100 text-neutral-100 bg-neutral-200 text-neutral-200 bg-neutral-300 text-neutral-300 bg-neutral-400 text-neutral-400 bg-neutral-500 text-neutral-500 bg-neutral-600 text-neutral-600 bg-neutral-700 text-neutral-700 bg-neutral-800 text-neutral-800 bg-neutral-900 text-neutral-900
  bg-gray-10 text-gray-10 bg-gray-50 text-gray-50 bg-gray-100 text-gray-100 bg-gray-200 text-gray-200 bg-gray-300 text-gray-300 bg-gray-400 text-gray-400 bg-gray-500 text-gray-500 bg-gray-600 text-gray-600 bg-gray-700 text-gray-700 bg-gray-800 text-gray-800 bg-gray-900 text-gray-900
  bg-surface-50 bg-surface-100 bg-surface-200 bg-surface-300 bg-surface-400 bg-surface-500
  bg-surfacedark-50 bg-surfacedark-100 bg-surfacedark-200 bg-surfacedark-300 bg-surfacedark-400 bg-surfacedark-500
  animate-accordion-down animate-accordion-up
*/

export function getRouter() {
  return createTanStackRouter({
    routeTree,
    defaultPreload: 'intent',
  })
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}

declare module '@tanstack/react-start' {
  interface Register {
    ssr: true
    router: ReturnType<typeof getRouter>
  }
}

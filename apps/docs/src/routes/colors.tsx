import * as React from 'react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/colors')({
  component: Colors,
  staticData: {
    title: 'Colors',
  },
})

function Colors() {
  return (
    <div className="flex flex-wrap w-full flex-col gap-8 md:p-10 bg-surface-100 dark:bg-surfacedark-100  rounded-2xl">
      <div className="bg-neutral-10 dark:bg-neutral-900 p-6 md:p-8 border border-gray-200 dark:border-gray-700 rounded-2xl">
        <div className="flex flex-col space-y-16">
          <div className="flex flex-col space-y-4">
            {/* primary */}
            <div>
              <p className="text-lg mb-3">Primary Color</p>
              <div className="flex-wrap flex">
                {[900, 800, 700, 600, 500, 400, 300, 200, 100, 50, 10].map((shade) => (
                  <div key={shade} className={`flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 ${shade > 500 ? 'text-primary-10' : 'text-primary-900'} bg-primary-${shade}`}>
                    <span className="text-xs tracking-[.0416em] font-medium">{shade === 50 ? 95 : shade === 10 ? 99 : shade === 900 ? 10 : shade === 800 ? 20 : shade === 700 ? 30 : shade === 600 ? 40 : shade === 500 ? 50 : shade === 400 ? 60 : shade === 300 ? 70 : shade === 200 ? 80 : 90}</span>
                    <span className="text-xs tracking-[.0416em] font-medium">text-primary-{shade}</span>
                    <span className="text-xs tracking-[.0416em] font-medium">bg-primary-{shade}</span>
                  </div>
                ))}
              </div>
            </div>
          
            <div>
              <p className="text-lg mb-3">Light Theme</p>
              <div className="flex-wrap flex">
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-white bg-primary-600">
                  <span className="text-xs tracking-[.0416em] font-medium">Primary</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-white</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-primary-600</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-primary-600 bg-white">
                  <span className="text-xs tracking-[.0416em] font-medium">On Primary</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-primary-600</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-white</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-primary-900 bg-primary-100">
                  <span className="text-xs tracking-[.0416em] font-medium">Container</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-primary-900</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-primary-100</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-primary-100 bg-primary-900">
                  <span className="text-xs tracking-[.0416em] font-medium">On Container</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-primary-100</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-primary-900</span>
                </div>
              </div>
            </div>

            <div>
              <p className="text-lg mb-3">Dark Theme</p>
              <div className="flex-wrap flex">
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-primary-800 bg-primary-200">
                  <span className="text-xs tracking-[.0416em] font-medium">Primary</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-primary-800</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-primary-200</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-primary-200 bg-primary-800">
                  <span className="text-xs tracking-[.0416em] font-medium">On Primary</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-primary-200</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-primary-800</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-primary-100 bg-primary-700">
                  <span className="text-xs tracking-[.0416em] font-medium">Container</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-primary-100</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-primary-700</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-primary-700 bg-primary-100">
                  <span className="text-xs tracking-[.0416em] font-medium">On Container</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-primary-700</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-primary-100</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col space-y-4">
            {/* secondary */}
            <div>
              <p className="text-lg mb-3">Secondary</p>
              <div className="flex-wrap flex">
                {[900, 800, 700, 600, 500, 400, 300, 200, 100, 50, 10].map((shade) => (
                  <div key={shade} className={`flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 ${shade > 500 ? 'text-secondary-10' : 'text-secondary-900'} bg-secondary-${shade}`}>
                    <span className="text-xs tracking-[.0416em] font-medium">{shade === 50 ? 95 : shade === 10 ? 99 : shade === 900 ? 10 : shade === 800 ? 20 : shade === 700 ? 30 : shade === 600 ? 40 : shade === 500 ? 50 : shade === 400 ? 60 : shade === 300 ? 70 : shade === 200 ? 80 : 90}</span>
                    <span className="text-xs tracking-[.0416em] font-medium">text-secondary-{shade}</span>
                    <span className="text-xs tracking-[.0416em] font-medium">bg-secondary-{shade}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-lg mb-3">Light Theme</p>
              <div className="flex-wrap flex">
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-white bg-secondary-600">
                  <span className="text-xs tracking-[.0416em] font-medium">Secondary</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-white</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-secondary-600</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-secondary-600 bg-white">
                  <span className="text-xs tracking-[.0416em] font-medium">On Secondary</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-secondary-600</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-white</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-secondary-900 bg-secondary-100">
                  <span className="text-xs tracking-[.0416em] font-medium">Container</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-secondary-900</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-secondary-100</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-secondary-100 bg-secondary-900">
                  <span className="text-xs tracking-[.0416em] font-medium">On Container</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-secondary-100</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-secondary-900</span>
                </div>
              </div>
            </div>

            <div>
              <p className="text-lg mb-3">Dark Theme</p>
              <div className="flex-wrap flex">
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-secondary-800 bg-secondary-200">
                  <span className="text-xs tracking-[.0416em] font-medium">Secondary</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-secondary-800</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-secondary-200</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-secondary-200 bg-secondary-800">
                  <span className="text-xs tracking-[.0416em] font-medium">On Secondary</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-secondary-200</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-secondary-800</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-secondary-100 bg-secondary-700">
                  <span className="text-xs tracking-[.0416em] font-medium">Container</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-secondary-100</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-secondary-700</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-secondary-700 bg-secondary-100">
                  <span className="text-xs tracking-[.0416em] font-medium">On Container</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-secondary-700</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-secondary-100</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col space-y-4">
            {/* tertiary */}
            <div>
              <p className="text-lg mb-3">Tertiary</p>
              <div className="flex-wrap flex">
                {[900, 800, 700, 600, 500, 400, 300, 200, 100, 50, 10].map((shade) => (
                  <div key={shade} className={`flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 ${shade > 500 ? 'text-tertiary-10' : 'text-tertiary-900'} bg-tertiary-${shade}`}>
                    <span className="text-xs tracking-[.0416em] font-medium">{shade === 50 ? 95 : shade === 10 ? 99 : shade === 900 ? 10 : shade === 800 ? 20 : shade === 700 ? 30 : shade === 600 ? 40 : shade === 500 ? 50 : shade === 400 ? 60 : shade === 300 ? 70 : shade === 200 ? 80 : 90}</span>
                    <span className="text-xs tracking-[.0416em] font-medium">text-tertiary-{shade}</span>
                    <span className="text-xs tracking-[.0416em] font-medium">bg-tertiary-{shade}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-lg mb-3">Light Theme</p>
              <div className="flex-wrap flex">
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-white bg-tertiary-600">
                  <span className="text-xs tracking-[.0416em] font-medium">Tertiary</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-white</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-tertiary-600</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-tertiary-600 bg-white">
                  <span className="text-xs tracking-[.0416em] font-medium">On Tertiary</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-tertiary-600</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-white</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-tertiary-900 bg-tertiary-100">
                  <span className="text-xs tracking-[.0416em] font-medium">Container</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-tertiary-900</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-tertiary-100</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-tertiary-100 bg-tertiary-900">
                  <span className="text-xs tracking-[.0416em] font-medium">On Container</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-tertiary-100</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-tertiary-900</span>
                </div>
              </div>
            </div>

            <div>
              <p className="text-lg mb-3">Dark Theme</p>
              <div className="flex-wrap flex">
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-tertiary-800 bg-tertiary-200">
                  <span className="text-xs tracking-[.0416em] font-medium">Tertiary</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-tertiary-800</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-tertiary-200</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-tertiary-200 bg-tertiary-800">
                  <span className="text-xs tracking-[.0416em] font-medium">On Tertiary</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-tertiary-200</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-tertiary-800</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-tertiary-100 bg-tertiary-700">
                  <span className="text-xs tracking-[.0416em] font-medium">Container</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-tertiary-100</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-tertiary-700</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-tertiary-700 bg-tertiary-100">
                  <span className="text-xs tracking-[.0416em] font-medium">On Container</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-tertiary-700</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-tertiary-100</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col space-y-4">
            {/* error */}
            <div>
              <p className="text-lg mb-3">Error</p>
              <div className="flex-wrap flex">
                {[900, 800, 700, 600, 500, 400, 300, 200, 100, 50, 10].map((shade) => (
                  <div key={shade} className={`flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 ${shade > 500 ? 'text-error-10' : 'text-error-900'} bg-error-${shade}`}>
                    <span className="text-xs tracking-[.0416em] font-medium">{shade === 50 ? 95 : shade === 10 ? 99 : shade === 900 ? 10 : shade === 800 ? 20 : shade === 700 ? 30 : shade === 600 ? 40 : shade === 500 ? 50 : shade === 400 ? 60 : shade === 300 ? 70 : shade === 200 ? 80 : 90}</span>
                    <span className="text-xs tracking-[.0416em] font-medium">text-error-{shade}</span>
                    <span className="text-xs tracking-[.0416em] font-medium">bg-error-{shade}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-lg mb-3">Light Theme</p>
              <div className="flex-wrap flex">
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-white bg-error-600">
                  <span className="text-xs tracking-[.0416em] font-medium">Error</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-white</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-error-600</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-error-600 bg-white">
                  <span className="text-xs tracking-[.0416em] font-medium">On Error</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-error-600</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-white</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-error-900 bg-error-100">
                  <span className="text-xs tracking-[.0416em] font-medium">Container</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-error-900</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-error-100</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-error-100 bg-error-900">
                  <span className="text-xs tracking-[.0416em] font-medium">On Container</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-error-100</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-error-900</span>
                </div>
              </div>
            </div>

            <div>
              <p className="text-lg mb-3">Dark Theme</p>
              <div className="flex-wrap flex">
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-error-800 bg-error-200">
                  <span className="text-xs tracking-[.0416em] font-medium">Error</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-error-800</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-error-200</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-error-200 bg-error-800">
                  <span className="text-xs tracking-[.0416em] font-medium">On Error</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-error-200</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-error-800</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-error-100 bg-error-700">
                  <span className="text-xs tracking-[.0416em] font-medium">Container</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-error-100</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-error-700</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-error-700 bg-error-100">
                  <span className="text-xs tracking-[.0416em] font-medium">On Container</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-error-700</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-error-100</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col space-y-4">
            {/* Neutral */}
            <div>
              <p className="text-lg mb-3">Neutral</p>
              <div className="flex-wrap flex">
                {[900, 800, 700, 600, 500, 400, 300, 200, 100, 50, 10].map((shade) => (
                  <div key={shade} className={`flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 ${shade > 500 ? 'text-neutral-10' : 'text-neutral-900'} bg-neutral-${shade}`}>
                    <span className="text-xs tracking-[.0416em] font-medium">{shade === 50 ? 95 : shade === 10 ? 99 : shade === 900 ? 10 : shade === 800 ? 20 : shade === 700 ? 30 : shade === 600 ? 40 : shade === 500 ? 50 : shade === 400 ? 60 : shade === 300 ? 70 : shade === 200 ? 80 : 90}</span>
                    <span className="text-xs tracking-[.0416em] font-medium">text-neutral-{shade}</span>
                    <span className="text-xs tracking-[.0416em] font-medium">bg-neutral-{shade}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-lg mb-3">Light Theme</p>
              <div className="flex-wrap flex">
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-black bg-neutral-10">
                  <span className="text-xs tracking-[.0416em] font-medium">Body</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-black</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-neutral-10</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-white bg-neutral-900">
                  <span className="text-xs tracking-[.0416em] font-medium">On Body</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-white</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-neutral-900</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-black bg-neutral-10">
                  <span className="text-xs tracking-[.0416em] font-medium">Surface</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-black</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-neutral-10</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-white bg-neutral-900">
                  <span className="text-xs tracking-[.0416em] font-medium">On Surface</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-white</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-neutral-900</span>
                </div>
              </div>
            </div>

            <div>
              <p className="text-lg mb-3">Dark Theme</p>
              <div className="flex-wrap flex">
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-white bg-neutral-900">
                  <span className="text-xs tracking-[.0416em] font-medium">Body</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-white</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-neutral-900</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-black bg-neutral-100">
                  <span className="text-xs tracking-[.0416em] font-medium">On Body</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-black</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-neutral-100</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-white bg-neutral-900">
                  <span className="text-xs tracking-[.0416em] font-medium">Surface</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-white</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-neutral-900</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-black bg-neutral-100">
                  <span className="text-xs tracking-[.0416em] font-medium">On Surface</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-black</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-neutral-100</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col space-y-4">
            {/* Gray */}
            <div>
              <p className="text-lg mb-3">Gray (Neutral Variant)</p>
              <div className="flex-wrap flex">
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-gray-10 bg-black">
                  <span className="text-xs tracking-[.0416em] font-medium">0</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-black</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-black</span>
                </div>
                {[900, 800, 700, 600, 500, 400, 300, 200, 100, 50, 10].map((shade) => (
                   <div key={shade} className={`flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 ${shade > 500 ? 'text-gray-10' : 'text-gray-900'} bg-gray-${shade}`}>
                    <span className="text-xs tracking-[.0416em] font-medium">{shade === 50 ? 95 : shade === 10 ? 99 : shade === 900 ? 10 : shade === 800 ? 20 : shade === 700 ? 30 : shade === 600 ? 40 : shade === 500 ? 50 : shade === 400 ? 60 : shade === 300 ? 70 : shade === 200 ? 80 : 90}</span>
                    <span className="text-xs tracking-[.0416em] font-medium">text-gray-{shade}</span>
                    <span className="text-xs tracking-[.0416em] font-medium">bg-gray-{shade}</span>
                  </div>
                ))}
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-gray-900 bg-white">
                  <span className="text-xs tracking-[.0416em] font-medium">100</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-white</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-white</span>
                </div>
              </div>
            </div>

            <div>
              <p className="text-lg mb-3">Light Theme</p>
              <div className="flex-wrap flex">
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-black bg-gray-100">
                  <span className="text-xs tracking-[.0416em] font-medium">Surface</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-black</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-gray-100</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-white bg-gray-700">
                  <span className="text-xs tracking-[.0416em] font-medium">On Surface</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-white</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-gray-700</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-white bg-gray-500">
                  <span className="text-xs tracking-[.0416em] font-medium">Outline</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-white</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-gray-500</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-black bg-gray-100">
                  <span className="text-xs tracking-[.0416em] font-medium">On Outline</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-black</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-gray-100</span>
                </div>
              </div>
            </div>

            <div>
              <p className="text-lg mb-3">Dark Theme</p>
              <div className="flex-wrap flex">
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-white bg-gray-800">
                  <span className="text-xs tracking-[.0416em] font-medium">Gray</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-white</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-gray-800</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-black bg-gray-300">
                  <span className="text-xs tracking-[.0416em] font-medium">On gray</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-black</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-gray-300</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-black bg-gray-400">
                  <span className="text-xs tracking-[.0416em] font-medium">Container</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-black</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-gray-400</span>
                </div>
                <div className="flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-white bg-gray-800">
                  <span className="text-xs tracking-[.0416em] font-medium">On Container</span>
                  <span className="text-xs tracking-[.0416em] font-medium">text-white</span>
                  <span className="text-xs tracking-[.0416em] font-medium">bg-gray-800</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col space-y-4">
            {/* Surfaces - Light */}
            <div>
              <p className="text-lg mb-3">Surfaces - Light</p>
              <div className="flex-wrap flex">
                {[50, 100, 200, 300, 400, 500].map((level) => (
                  <div key={level} className={`flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-gray-800 bg-surface-${level}`}>
                    <span className="text-xs tracking-[.0416em] font-medium">Surfaces {level === 50 ? '' : `at +${level / 100}`}</span>
                    <span className="text-xs tracking-[.0416em] font-medium">bg-surface-{level}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Surfaces - Dark */}
            <div>
              <p className="text-lg mb-3">Surfaces - Dark</p>
              <div className="flex-wrap flex">
                {[50, 100, 200, 300, 400, 500].map((level) => (
                  <div key={level} className={`flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-indigo-100 bg-surfacedark-${level}`}>
                    <span className="text-xs tracking-[.0416em] font-medium">Surfaces {level === 50 ? '' : `at +${level / 100}`}</span>
                    <span className="text-xs tracking-[.0416em] font-medium">bg-surfacedark-{level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

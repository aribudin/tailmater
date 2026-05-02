import * as React from 'react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/colors')({
  component: Colors,
  staticData: {
    title: 'Colors',
  },
})

function Colors() {
  const shades = [900, 800, 700, 600, 500, 400, 300, 200, 100, 50, 10]
  
  const getLabel = (shade: number) => {
    if (shade === 10) return 99
    if (shade === 50) return 95
    return (1000 - shade) / 10
  }

  const renderScale = (name: string, title: string) => (
    <div className="flex flex-col space-y-4">
      <div>
        <p className="text-lg mb-3">{title}</p>
        <div className="flex-wrap flex">
          {shades.map((shade) => (
            <div key={shade} className={`flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 ${shade >= 500 ? `text-${name}-10` : `text-${name}-900`} bg-${name}-${shade}`}>
              <span className="text-xs tracking-[.0416em] font-medium">{getLabel(shade)}</span>
              <span className="text-xs tracking-[.0416em] font-medium">text-{name}-{shade}</span>
              <span className="text-xs tracking-[.0416em] font-medium">bg-{name}-{shade}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <p className="text-lg mb-3">Light Theme</p>
        <div className="flex-wrap flex">
          <div className={`flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-white bg-${name}-600`}>
            <span className="text-xs tracking-[.0416em] font-medium capitalize">{name === 'neutral' ? 'Body' : name}</span>
            <span className="text-xs tracking-[.0416em] font-medium">text-white</span>
            <span className="text-xs tracking-[.0416em] font-medium">bg-{name}-600</span>
          </div>
          <div className={`flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-${name}-600 bg-white`}>
            <span className="text-xs tracking-[.0416em] font-medium capitalize">On {name === 'neutral' ? 'Body' : name}</span>
            <span className="text-xs tracking-[.0416em] font-medium">text-{name}-600</span>
            <span className="text-xs tracking-[.0416em] font-medium">bg-white</span>
          </div>
          <div className={`flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-${name}-900 bg-${name}-100`}>
            <span className="text-xs tracking-[.0416em] font-medium capitalize">Container</span>
            <span className="text-xs tracking-[.0416em] font-medium">text-{name}-900</span>
            <span className="text-xs tracking-[.0416em] font-medium">bg-{name}-100</span>
          </div>
          <div className={`flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-${name}-100 bg-${name}-900`}>
            <span className="text-xs tracking-[.0416em] font-medium capitalize">On Container</span>
            <span className="text-xs tracking-[.0416em] font-medium">text-{name}-100</span>
            <span className="text-xs tracking-[.0416em] font-medium">bg-{name}-900</span>
          </div>
        </div>
      </div>

      <div>
        <p className="text-lg mb-3">Dark Theme</p>
        <div className="flex-wrap flex">
          <div className={`flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-${name}-800 bg-${name}-200`}>
            <span className="text-xs tracking-[.0416em] font-medium capitalize">{name === 'neutral' ? 'Body' : name}</span>
            <span className="text-xs tracking-[.0416em] font-medium">text-{name}-800</span>
            <span className="text-xs tracking-[.0416em] font-medium">bg-{name}-200</span>
          </div>
          <div className={`flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-${name}-200 bg-${name}-800`}>
            <span className="text-xs tracking-[.0416em] font-medium capitalize">On {name === 'neutral' ? 'Body' : name}</span>
            <span className="text-xs tracking-[.0416em] font-medium">text-{name}-200</span>
            <span className="text-xs tracking-[.0416em] font-medium">bg-{name}-800</span>
          </div>
          <div className={`flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-${name}-100 bg-${name}-700`}>
            <span className="text-xs tracking-[.0416em] font-medium capitalize">Container</span>
            <span className="text-xs tracking-[.0416em] font-medium">text-{name}-100</span>
            <span className="text-xs tracking-[.0416em] font-medium">bg-{name}-700</span>
          </div>
          <div className={`flex flex-col space-y-2 justify-between w-full sm:w-1/2 md:w-40 p-5 mb-1 text-${name}-700 bg-${name}-100`}>
            <span className="text-xs tracking-[.0416em] font-medium capitalize">On Container</span>
            <span className="text-xs tracking-[.0416em] font-medium">text-{name}-700</span>
            <span className="text-xs tracking-[.0416em] font-medium">bg-{name}-100</span>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex flex-wrap w-full flex-col gap-8 md:p-10 bg-surface-100 dark:bg-surfacedark-100 rounded-2xl">
      <div className="bg-neutral-10 dark:bg-neutral-900 p-6 md:p-8 border border-gray-200 dark:border-gray-700 rounded-2xl">
        <div className="flex flex-col space-y-16">
          {renderScale('primary', 'Primary Color')}
          {renderScale('secondary', 'Secondary')}
          {renderScale('tertiary', 'Tertiary')}
          {renderScale('error', 'Error')}
          {renderScale('neutral', 'Neutral')}
          {renderScale('gray', 'Gray (Neutral Variant)')}
          
          <div className="flex flex-col space-y-4">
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

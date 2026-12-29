import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/elevation")({
  component: Elevation,
  staticData: {
    title: "Elevation",
  },
});

function Elevation() {
  return (
    <div className="flex flex-col w-full gap-12 md:gap-2 overflow-hidden">
      <div className="flex flex-wrap w-full flex-col gap-8 md:p-10 bg-surface-100 dark:bg-surfacedark-100 rounded-2xl">
        <div className="bg-neutral-10 dark:bg-neutral-900 p-6 md:p-8 border border-gray-200 dark:border-gray-700 rounded-2xl">
          <div className="flex flex-wrap flex-row gap-6 mb-12">
            <div className="w-36 h-36 text-sm flex items-center justify-center bg-surface-50 dark:bg-surfacedark-50 rounded-2xl shadow-sm">
              surface
            </div>
            <div className="w-36 h-36 text-sm flex items-center justify-center bg-surface-100 dark:bg-surfacedark-100 rounded-2xl shadow">
              surface 1
            </div>
            <div className="w-36 h-36 text-sm flex items-center justify-center bg-surface-200 dark:bg-surfacedark-200 rounded-2xl shadow-md">
              surface 2
            </div>
            <div className="w-36 h-36 text-sm flex items-center justify-center bg-surface-300 dark:bg-surfacedark-300 rounded-2xl shadow-lg">
              surface 3
            </div>
            <div className="w-36 h-36 text-sm flex items-center justify-center bg-surface-400 dark:bg-surfacedark-400 rounded-2xl shadow-xl">
              surface 4
            </div>
            <div className="w-36 h-36 text-sm flex items-center justify-center bg-surface-500 dark:bg-surfacedark-500 rounded-2xl shadow-2xl">
              surface 5
            </div>
          </div>
          <div className="flex flex-wrap flex-row gap-6 mb-12">
            <div className="w-36 h-36 text-sm flex items-center justify-center rounded-2xl shadow-sm">
              surface
            </div>
            <div className="w-36 h-36 text-sm flex items-center justify-center rounded-2xl shadow">
              surface 1
            </div>
            <div className="w-36 h-36 text-sm flex items-center justify-center rounded-2xl shadow-md">
              surface 2
            </div>
            <div className="w-36 h-36 text-sm flex items-center justify-center rounded-2xl shadow-lg">
              surface 3
            </div>
            <div className="w-36 h-36 text-sm flex items-center justify-center rounded-2xl shadow-xl">
              surface 4
            </div>
            <div className="w-36 h-36 text-sm flex items-center justify-center rounded-2xl shadow-2xl">
              surface 5
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

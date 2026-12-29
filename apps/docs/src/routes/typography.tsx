import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/typography")({
  component: Typography,
  staticData: {
    title: "Typography",
  },
});

function Typography() {
  return (
    <div className="flex flex-col w-full gap-12 md:gap-2 overflow-hidden">
      <div className="flex flex-wrap w-full flex-col gap-8 md:p-10 bg-surface-100 dark:bg-surfacedark-100 rounded-2xl">
        <div className="bg-neutral-10 dark:bg-neutral-900 p-6 md:p-8 border border-gray-200 dark:border-gray-700 rounded-2xl">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h1 className="text-[3.5625rem] leading-[4rem] font-normal">Display Large</h1>
              <h1 className="text-[2.8125rem] leading-[3.25rem] font-normal">Display Medium</h1>
              <h1 className="text-4xl leading-[2.75rem] font-normal">Display Small</h1>
            </div>
            <div className="flex flex-col gap-2">
              <h1 className="text-[2rem] leading-10 font-normal">Headline Large</h1>
              <h1 className="text-[1.75rem] leading-9 font-normal">Headline Medium</h1>
              <h1 className="text-2xl font-normal">Headline Small</h1>
            </div>
            <div className="flex flex-col gap-2">
              <h1 className="text-[1.375rem] leading-7 font-normal">Title Large</h1>
              <h1 className="text-base tracking-[0.15px] font-medium">Title Medium</h1>
              <h1 className="text-sm tracking-[0.1px] font-medium">Title Small</h1>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-sm tracking-[0.1px] font-medium">Label Large</p>
              <p className="text-xs tracking-[0.5px] font-medium">Label Medium</p>
              <p className="text-[11px] leading-4 tracking-[0.5px] font-medium">Label Small</p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-base tracking-[0.5px]">Body Large</p>
              <p className="text-sm tracking-[0.25px]">Body Medium</p>
              <p className="text-xs tracking-[0.4px]">Body Small</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import type * as React from "react";
import { cn } from "@tailmater/react";

export function Section({
  id,
  title,
  className,
  children,
}: {
  id: string;
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-2 md:px-10 md:py-6">
      <h2 id={id} className="text-xl leading-tight">
        {title}
      </h2>
      <div
        className={cn(
          "flex flex-wrap items-start gap-8 rounded-2xl border border-border bg-background p-6 md:p-8",
          className,
        )}
      >
        {children}
      </div>
    </section>
  );
}

export function Demo({
  title,
  framed = false,
  className,
  children,
}: {
  title: string;
  framed?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex max-w-full flex-col gap-3">
      <h3 className="text-sm tracking-[0.1px]">{title}</h3>
      <div className={cn(framed && "overflow-hidden rounded-2xl border border-border", className)}>
        {children}
      </div>
    </div>
  );
}

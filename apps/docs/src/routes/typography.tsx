import { cn } from "@tailmater/react";
import { createFileRoute } from "@tanstack/react-router";

import { Section } from "../components/Showcase";

export const Route = createFileRoute("/typography")({
  component: Typography,
  staticData: {
    title: "Typography",
  },
});

const roles = [
  {
    name: "Display",
    styles: [
      { size: "Large", className: "type-display-large" },
      { size: "Medium", className: "type-display-medium" },
      { size: "Small", className: "type-display-small" },
    ],
  },
  {
    name: "Headline",
    styles: [
      { size: "Large", className: "type-headline-large" },
      { size: "Medium", className: "type-headline-medium" },
      { size: "Small", className: "type-headline-small" },
    ],
  },
  {
    name: "Title",
    styles: [
      { size: "Large", className: "type-title-large" },
      { size: "Medium", className: "type-title-medium" },
      { size: "Small", className: "type-title-small" },
    ],
  },
  {
    name: "Body",
    styles: [
      { size: "Large", className: "type-body-large" },
      { size: "Medium", className: "type-body-medium" },
      { size: "Small", className: "type-body-small" },
    ],
  },
  {
    name: "Label",
    styles: [
      { size: "Large", className: "type-label-large" },
      { size: "Medium", className: "type-label-medium" },
      { size: "Small", className: "type-label-small" },
    ],
  },
];

function TypeScale({ emphasized = false }: { emphasized?: boolean }) {
  return roles.map(({ name, styles }) => (
    <div key={name} className="flex flex-col gap-2">
      {styles.map(({ size, className }) => (
        <p key={size} className={cn(className, emphasized && "type-emphasized")}>
          {name} {size}
        </p>
      ))}
    </div>
  ));
}

function Typography() {
  return (
    <div className="grid w-full gap-8 xl:grid-cols-2 xl:gap-0">
      <Section id="baseline" title="Baseline" className="flex-col gap-6">
        <TypeScale />
      </Section>
      <Section id="emphasized" title="Emphasized" className="flex-col gap-6">
        <TypeScale emphasized />
      </Section>
    </div>
  );
}

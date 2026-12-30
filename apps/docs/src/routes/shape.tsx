import * as React from "react";
import { Button, cn, Shape, shapeNames } from "@tailmater/react";
import { createFileRoute } from "@tanstack/react-router";

import { Section } from "../components/Showcase";

export const Route = createFileRoute("/shape")({
  component: ShapeAndMotion,
  staticData: {
    title: "Shape and motion",
  },
});

const corners = [
  { name: "Extra small", size: "4px", className: "rounded-(--corner-extra-small)" },
  { name: "Small", size: "8px", className: "rounded-(--corner-small)" },
  { name: "Medium", size: "12px", className: "rounded-(--corner-medium)" },
  { name: "Large", size: "16px", className: "rounded-(--corner-large)" },
  { name: "Large increased", size: "20px", className: "rounded-(--corner-large-increased)" },
  { name: "Extra large", size: "28px", className: "rounded-(--corner-extra-large)" },
  {
    name: "Extra large increased",
    size: "32px",
    className: "rounded-(--corner-extra-large-increased)",
  },
  { name: "Extra extra large", size: "48px", className: "rounded-(--corner-extra-extra-large)" },
  { name: "Full", size: "Half the height", className: "rounded-full" },
];

const spatial = [
  { name: "Fast", use: "Components", className: "motion-spatial-fast" },
  { name: "Default", use: "Part of the screen", className: "motion-spatial-default" },
  { name: "Slow", use: "Full screen", className: "motion-spatial-slow" },
];

const effects = [
  { name: "Fast", use: "Components", className: "motion-effects-fast" },
  { name: "Default", use: "Part of the screen", className: "motion-effects-default" },
  { name: "Slow", use: "Full screen", className: "motion-effects-slow" },
];

function MotionName({ name, use }: { name: string; use: string }) {
  return (
    <div>
      <p className="type-title-small">{name}</p>
      <p className="type-body-small text-muted-foreground">{use}</p>
    </div>
  );
}

function SpatialDemo() {
  const [moved, setMoved] = React.useState(false);

  return (
    <Section id="spatial" title="Spatial motion" className="flex-col gap-6">
      <p className="type-body-medium">
        For position, size, rotation and corners. It goes slightly past its target and settles.
      </p>
      {spatial.map(({ name, use, className }) => (
        <div key={name} className="grid w-full items-center gap-2 sm:grid-cols-[9rem_1fr]">
          <MotionName name={name} use={use} />
          {/* This box is as wide as the way the square travels, less room for the overshoot. */}
          <div className="max-w-md rounded-(--corner-large) bg-muted p-4">
            <div
              className={cn(
                "mr-12 transition-transform",
                className,
                moved && "translate-x-[calc(100%-1.5rem)]",
              )}
            >
              <div className="size-12 rounded-(--corner-medium) bg-primary" />
            </div>
          </div>
        </div>
      ))}
      <Button onClick={() => setMoved(!moved)}>Move the squares</Button>
    </Section>
  );
}

function EffectsDemo() {
  const [tinted, setTinted] = React.useState(false);

  return (
    <Section id="effects" title="Effects motion" className="flex-col gap-6">
      <p className="type-body-medium">For color and opacity. It never goes past its target.</p>
      {effects.map(({ name, use, className }) => (
        <div key={name} className="grid w-full items-center gap-2 sm:grid-cols-[9rem_1fr]">
          <MotionName name={name} use={use} />
          <div
            className={cn(
              "h-20 max-w-md rounded-(--corner-large) transition-colors",
              className,
              tinted ? "bg-primary" : "bg-muted",
            )}
          />
        </div>
      ))}
      <Button onClick={() => setTinted(!tinted)}>Change the color</Button>
    </Section>
  );
}

/** "very-sunny" becomes "Very sunny". */
function toTitle(name: string) {
  const words = name.replace("-", " ");
  return words[0]!.toUpperCase() + words.slice(1);
}

function ShapesDemo() {
  const [offset, setOffset] = React.useState(0);

  return (
    <Section id="shapes" title="Shapes" className="flex-col gap-6">
      <p className="type-body-medium">
        For images and decoration. All of them can morph into each other.
      </p>
      <div className="flex flex-wrap gap-6">
        {shapeNames.map((name, index) => (
          <div key={name} className="flex w-24 flex-col items-center gap-2">
            <Shape
              shape={shapeNames[(index + offset) % shapeNames.length]!}
              className="size-24 bg-primary"
            />
            {/* The names stay with the shapes, which move on by one place. */}
            <p className="text-center type-body-small text-muted-foreground">
              {toTitle(shapeNames[(index + offset) % shapeNames.length]!)}
            </p>
          </div>
        ))}
      </div>
      <Button onClick={() => setOffset(offset + 1)}>Morph the shapes</Button>
    </Section>
  );
}

function ShapeAndMotion() {
  return (
    <div className="flex w-full flex-col gap-8 md:gap-0">
      <Section id="corners" title="Corners">
        {corners.map(({ name, size, className }) => (
          <div key={name} className="flex w-36 flex-col gap-2">
            <div className={cn("h-28 bg-primary", className)} />
            <p className="type-title-small">{name}</p>
            <p className="type-body-small text-muted-foreground">{size}</p>
          </div>
        ))}
      </Section>
      <ShapesDemo />
      <SpatialDemo />
      <EffectsDemo />
    </div>
  );
}

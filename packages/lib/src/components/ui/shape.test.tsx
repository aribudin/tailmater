import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { getShapePath, Shape, shapeNames } from "./shape";

function getPoints(path: string) {
  return [...path.matchAll(/([\d.]+)% ([\d.]+)%/g)].map(([, x, y]) => [Number(x), Number(y)]);
}

describe("Shape", () => {
  it("has the 35 shapes of Material, which CSS can morph into each other", () => {
    expect(shapeNames).toHaveLength(35);
    expect(new Set(shapeNames.map(getShapePath)).size).toBe(35);
    for (const name of shapeNames) {
      const points = getPoints(getShapePath(name));
      // Browsers only morph polygons with the same number of points.
      expect(points, name).toHaveLength(200);
      const xs = points.map(([x]) => x!);
      const ys = points.map(([, y]) => y!);
      expect(Math.min(...xs, ...ys), name).toBeCloseTo(0, 0);
      expect(Math.max(...xs, ...ys), name).toBeCloseTo(100, 0);
      // They all start straight above the center.
      expect(xs[0], name).toBeCloseTo(50, 1);
      expect(ys[0], name).toBeLessThan(50);
    }
  });

  it("draws the circle", () => {
    for (const [x, y] of getPoints(getShapePath("circle"))) {
      expect(Math.hypot(x! - 50, y! - 50)).toBeCloseTo(50, 0);
    }
  });

  it("crops an image and keeps its text", async () => {
    render(<Shape shape="heart" render={<img src="photo.jpg" alt="A harbor" />} />);
    const image = screen.getByRole("img", { name: "A harbor" });
    expect(image.dataset).toMatchObject({ slot: "shape", shape: "heart" });
    await expectAccessible();
  });
});

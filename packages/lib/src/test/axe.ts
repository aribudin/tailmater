import axe from "axe-core";
import { expect } from "vite-plus/test";

/** Fails with the rule ids and offending markup when axe finds a problem. */
export async function expectAccessible(element: Element = document.body) {
  const { violations } = await axe.run(element, {
    rules: {
      // jsdom has no layout, so contrast is checked in a real browser instead.
      "color-contrast": { enabled: false },
      // Components are tested outside a page, so there are no landmarks.
      region: { enabled: false },
    },
  });
  expect(violations.map(({ id, nodes }) => ({ id, html: nodes.map((n) => n.html) }))).toEqual([]);
}

import { cleanup } from "@testing-library/react";
import { afterEach } from "vite-plus/test";

afterEach(cleanup);

// jsdom does not implement these browser APIs that Base UI relies on.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
if (!("getAnimations" in Element.prototype)) {
  Object.assign(Element.prototype, { getAnimations: () => [] });
}
if (!("scrollIntoView" in Element.prototype)) {
  Object.assign(Element.prototype, { scrollIntoView: () => {} });
}

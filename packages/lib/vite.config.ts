import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, lazyPlugins } from "vite-plus";

export default defineConfig({
  plugins: lazyPlugins(() => [react()]),
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  pack: {
    entry: ["src/index.ts"],
    format: "esm",
    platform: "neutral",
    dts: true,
    // One output file per component keeps "use client" boundaries and tree-shaking intact.
    unbundle: true,
  },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.tsx"],
    setupFiles: ["./src/test/setup.ts"],
    // The accessibility checks go through the whole page, which is slow on a busy machine.
    testTimeout: 20_000,
  },
});

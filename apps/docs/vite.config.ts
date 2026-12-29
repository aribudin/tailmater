import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, lazyPlugins } from "vite-plus";

const lib = (path: string) =>
  fileURLToPath(new URL(`../../packages/lib/src/${path}`, import.meta.url));

export default defineConfig({
  plugins: lazyPlugins(() => [
    tanstackStart({
      srcDirectory: "src",
      router: {
        routesDirectory: "routes",
      },
    }),
    viteReact(),
    tailwindcss(),
    nitro(),
  ]),
  resolve: {
    // Use the library source, so docs update without rebuilding the package.
    alias: [
      { find: /^@tailmater\/react$/, replacement: lib("index.ts") },
      { find: /^@\//, replacement: lib("") },
    ],
  },
});

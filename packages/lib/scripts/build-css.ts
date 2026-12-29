/**
 * Writes dist/theme.css. shadcn's shared CSS is copied next to it, so that using the npm
 * package does not mean installing the shadcn CLI.
 */
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(import.meta.dirname, "..");
const sharedImport = '@import "shadcn/tailwind.css";';
const theme = readFileSync(join(root, "src/theme.css"), "utf8");
if (!theme.includes(sharedImport)) throw new Error(`theme.css: expected ${sharedImport}`);

copyFileSync(
  fileURLToPath(import.meta.resolve("shadcn/tailwind.css")),
  join(root, "dist/shadcn.css"),
);
writeFileSync(join(root, "dist/theme.css"), theme.replace(sharedImport, '@import "./shadcn.css";'));

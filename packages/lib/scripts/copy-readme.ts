/**
 * Puts the README next to package.json before packing, because npm shows the one from the
 * package itself. Its links to files in the repository would not work there.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const repository = "https://github.com/jhigger/tailmater-react/blob/main/";
const readme = readFileSync(join(root, "../../README.md"), "utf8");

writeFileSync(join(root, "README.md"), readme.replaceAll("](./", `](${repository}`));

/**
 * Generates registry.json, the input of `shadcn build`, from the source files.
 *
 * Dependencies are read from each component's imports and the theme from theme.css, so
 * adding a component or token needs no registry changes.
 */
import { readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import postcss, { type AtRule, type ChildNode, type Container } from "postcss";

type CssObject = { [selector: string]: string | CssObject };

const root = join(import.meta.dirname, "..");
const uiDir = "src/components/ui";

/** Consumers map this namespace to the registry URL in their components.json. */
const namespace = "@tailmater";

function toCssObject(container: Container): CssObject {
  const result: CssObject = {};
  container.each((node: ChildNode) => {
    if (node.type === "decl") result[node.prop] = node.value;
    if (node.type === "rule") result[node.selector] = toCssObject(node);
    if (node.type === "atrule") result[`@${node.name} ${node.params}`.trim()] = toCssObject(node);
  });
  return result;
}

function toVariables(container: Container): Record<string, string> {
  const variables: Record<string, string> = {};
  container.each((node) => {
    if (node.type === "decl") variables[node.prop.replace(/^--/, "")] = node.value;
  });
  return variables;
}

function buildTheme() {
  const theme: Record<string, string> = {};
  let light: Record<string, string> = {};
  let dark: Record<string, string> = {};
  const css: CssObject = {};

  postcss.parse(readFileSync(join(root, "src/theme.css"), "utf8")).each((node) => {
    if (node.type === "rule" && node.selector === ":root") light = toVariables(node);
    else if (node.type === "rule" && node.selector === ".dark") dark = toVariables(node);
    else if (node.type === "atrule") {
      const { name, params } = node as AtRule;
      if (name === "theme") Object.assign(theme, toVariables(node as Container));
      else if (["utility", "keyframes", "property"].includes(name)) {
        css[`@${name} ${params}`] = toCssObject(node as Container);
      } else if (name === "import") css[`@import ${params}`] = {};
      // `@source` and `@custom-variant` are already part of a shadcn project's setup.
    } else if (node.type !== "comment") {
      throw new Error(`theme.css: the registry does not know what to do with "${node.toString()}"`);
    }
  });

  return {
    name: "theme",
    type: "registry:style",
    title: "Tailmater theme",
    description: "Material 3 colors, elevation and state layers.",
    dependencies: ["class-variance-authority", "cn"],
    devDependencies: ["shadcn", "tw-animate-css"],
    cssVars: { theme, light, dark },
    css,
  };
}

function buildComponent(file: string) {
  const name = basename(file, ".tsx");
  const source = readFileSync(join(root, uiDir, file), "utf8");
  const imports = [...source.matchAll(/from "([^"]+)"/g)].map((match) => match[1] as string);

  const dependencies = new Set<string>();
  const registryDependencies = new Set([`${namespace}/theme`]);
  for (const specifier of imports) {
    if (specifier.startsWith("@/components/ui/")) {
      registryDependencies.add(`${namespace}/${basename(specifier)}`);
    } else if (specifier !== "react") {
      const parts = specifier.split("/");
      dependencies.add(specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0]!);
    }
  }

  return {
    name,
    type: "registry:ui",
    title: name.replace(
      /(^|-)(\w)/g,
      (_, dash, letter) => (dash ? " " : "") + letter.toUpperCase(),
    ),
    dependencies: [...dependencies],
    registryDependencies: [...registryDependencies],
    files: [{ path: `${uiDir}/${file}`, type: "registry:ui" }],
  };
}

const components = readdirSync(join(root, uiDir))
  .filter((file) => file.endsWith(".tsx") && !file.endsWith(".test.tsx"))
  .sort()
  .map(buildComponent);

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "tailmater",
  homepage: "https://github.com/jhigger/tailmater-react",
  items: [buildTheme(), ...components],
};

// `shadcn build` only adds files, so components that were removed would stay installable.
rmSync(join(root, "../../apps/docs/public/r"), { recursive: true, force: true });

writeFileSync(join(root, "registry.json"), `${JSON.stringify(registry, null, 2)}\n`);
console.log(`registry.json: ${registry.items.length} items`);

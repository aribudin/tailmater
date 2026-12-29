import { defineConfig } from "vite-plus";

const ignorePatterns = [
  "**/*.md",
  ".changeset/**",
  "**/routeTree.gen.ts",
  "apps/docs/public/r/**",
  "archive/**",
  "conductor/**",
  "packages/lib/registry.json",
];

export default defineConfig({
  fmt: {
    ignorePatterns,
    overrides: [
      {
        // shadcn/ui's own style, so `shadcn add <name> --diff` shows real changes only.
        files: ["packages/lib/src/components/ui/*.tsx"],
        excludeFiles: ["**/*.test.tsx"],
        options: { semi: false, trailingComma: "es5", printWidth: 80 },
      },
    ],
  },
  lint: {
    ignorePatterns,
    plugins: ["typescript", "react", "jsx-a11y"],
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
      "vite-plus/vitest-matcher-types": "error",
      // These cannot see through Base UI's `render` prop or our own controls. Roles and
      // accessible names are checked with axe in the component tests instead.
      "jsx-a11y/anchor-has-content": "off",
      "jsx-a11y/control-has-associated-label": "off",
      "jsx-a11y/label-has-associated-control": "off",
      "jsx-a11y/prefer-tag-over-role": "off",
    },
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    options: { typeAware: true, typeCheck: true },
  },
});

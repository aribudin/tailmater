# Tailmater React

Material Design 3 components for React 19: the shadcn/ui Base UI set in Material styling, plus Material components shadcn/ui does not have. Published as an npm package (`@tailmater/react`) and as a shadcn registry.

## Layout

- `packages/lib`: the library. Components are in `src/components/ui`, tokens in `src/theme.css`.
- `apps/docs`: TanStack Start showcase. It aliases `@tailmater/react` to the library source and serves the registry at `/r`.
- `archive/legacy-v1`: the original vanilla JavaScript kit, for reference only.

## Commands

Vite+ (`vp`) runs everything. It needs Node 22.18+, 24.11+ or 26+ (not 25) and pnpm 11. `.mise.toml` pins both for mise users.

- `pnpm dev`: docs with live library source
- `pnpm check`: formatting, lint and types. `pnpm fmt` fixes formatting.
- `pnpm test`: library tests. For one file, in `packages/lib`: `pnpm exec vp test run src/components/ui/button.test.tsx`
- `pnpm build`: library, registry and docs

## Components

- If shadcn/ui has the component, start from its Base UI version and keep its names, props, `data-slot`s and structure. Change class names; add props only when Material needs them, and list them in the README.
- Compare with upstream using `pnpm exec shadcn add <name> --diff` in `packages/lib`. Without `--diff` it can overwrite our version.
- Files in `src/components/ui` use shadcn/ui's code style (no semicolons). The formatter handles it.
- Import `cn` from `"cn"`, other components through `@/`, and icons from `@/components/ui/icon`, not `lucide-react`.
- Style with semantic tokens (`bg-primary`, `text-muted-foreground`), which cover dark mode without `dark:` classes. Use the `state-layer` utility for hover, focus and press. It uses `::after` and needs a positioned element.
- Do not add custom `text-*` or `shadow-*` class names: `cn` misreads them when merging.
- Compose with Base UI's `render` prop, not `asChild`.
- Keep `"use client"` where upstream has it, and add it to files that use hooks.
- Follow Material Design 3 for spacing, elevation and interaction states.
- Export new components from `src/index.ts`, show them in `apps/docs/src/routes/index.tsx`, and test them with `expectAccessible()`.

## Generated files

Do not edit `packages/lib/registry.json`, `apps/docs/public/r` or `routeTree.gen.ts`.

## Conventions

- Prefer readable code over clever one-liners.
- Comments explain why, not what. Write them in English.
- Add a changeset (`pnpm changeset`) for library changes.

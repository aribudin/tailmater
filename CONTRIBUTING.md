# Contributing to Tailmater React

Thank you for your interest in contributing to Tailmater React!

This project is a monorepo built using `pnpm` workspaces.

## Development Environment Setup

### 1. Set up Node and pnpm
You need Node.js 22.18+, 24.11+ or 26+ (Vite+ does not support 25) and pnpm 11. Install them any way you like. With [mise](https://mise.jdx.dev/), this installs the versions the project pins:
```bash
mise install
```

### 2. Install Dependencies
Install all workspace dependencies using `pnpm`:
```bash
pnpm install
```

## Workspace Workflow

The repository uses [Vite+](https://viteplus.dev/) for the dev server, builds, tests, linting and formatting. It is structured as follows:
- `packages/lib`: The core UI library (`@tailmater/react`) and the source of the shadcn registry.
- `apps/docs`: The documentation and interactive showcase (TanStack Start). It also serves the registry at `/r`.

| Command | What it does |
|---------|--------------|
| `pnpm dev` | Start the docs, using the library source directly |
| `pnpm run build` | Build the library, the registry and the docs |
| `pnpm run test` | Run the component tests, including axe checks |
| `pnpm run check` | Check formatting, lint rules and types |
| `pnpm run fmt` | Format the code |

### Adding a component

1. If shadcn/ui has the component, start from its version: run `pnpm exec shadcn add <name>` in `packages/lib`, answering no when asked to overwrite existing files. Otherwise create `src/components/ui/<name>.tsx`. Import other files through `@/`, so the shadcn CLI can rewrite the paths.
2. Change `lucide-react` imports to `@/components/ui/icon`, then style it with the semantic tokens from `src/theme.css` (`bg-primary`, `text-muted-foreground`), which handle dark mode.
3. Export it from `src/index.ts`.
4. Test it, including `expectAccessible()`.
5. Show it in `apps/docs/src/routes/index.tsx`.

The registry is generated from these files, so it needs no changes.

### Following shadcn/ui updates

In `packages/lib`, `pnpm exec shadcn add <name> --diff` compares a component with the current shadcn/ui version without writing anything. Expect the class names and the icon import to differ. The files in `src/components/ui` are formatted in shadcn/ui's style to keep these diffs small.

## Creating Changesets

We use Changesets for versioning and changelogs. When you make a change that warrants a new release (fix, feature, or breaking change), run:

```bash
pnpm run changeset
```

Follow the interactive prompts to describe your changes. Commit the generated markdown file in `.changeset` along with your code.

## Releasing

1. Run `pnpm run version`. It turns the changesets into a version and a changelog. Merge that into `main`.
2. On an up-to-date `main`, run `pnpm install` and `pnpm run build`.
3. In `packages/lib`, run `pnpm publish`. Do not use `npm publish`: only pnpm replaces the `catalog:` versions in `package.json`, and without that nobody can install the package.

## Submitting a Pull Request

1. Fork the repository and create your branch from `main`.
2. If you've added code that should be tested, add tests.
3. If you've changed APIs, update the documentation in `apps/docs`.
4. Ensure the test suite passes (`pnpm run test`).
5. Ensure your code passes `pnpm run check`.
6. Create a changeset if your change affects the compiled library (`pnpm run changeset`).
7. Push your branch and submit a PR!

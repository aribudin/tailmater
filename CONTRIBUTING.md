# Contributing to Tailmater React

Thank you for your interest in contributing to Tailmater React!

This project is a monorepo built using `pnpm` workspaces. It uses `mise` to manage language environments.

## Development Environment Setup

### 1. Install `mise`
If you haven't already, install [mise](https://mise.jdx.dev/). 

### 2. Setup Node and pnpm
Run the following command at the root of the project to install the correct Node.js and pnpm versions:
```bash
mise install
```

### 3. Install Dependencies
Install all workspace dependencies using `pnpm`:
```bash
pnpm install
```

## Workspace Workflow

The repository is structured as follows:
- `packages/lib`: The core UI library (`@tailmater/react`).
- `apps/docs`: The documentation and interactive showcase (TanStack Start + Storybook).

### Building Packages
To build the library package:
```bash
pnpm run build
```

### Running Tests
To run unit tests (Vitest):
```bash
pnpm run test
```

### Linting
To check code formatting and rules:
```bash
pnpm run lint
```

## Creating Changesets

We use Changesets for versioning and changelogs. When you make a change that warrants a new release (fix, feature, or breaking change), run:

```bash
pnpm run changeset
```

Follow the interactive prompts to describe your changes. Commit the generated markdown file in `.changeset` along with your code.

## Submitting a Pull Request

1. Fork the repository and create your branch from `main`.
2. If you've added code that should be tested, add tests.
3. If you've changed APIs, update the documentation in `apps/docs`.
4. Ensure the test suite passes (`pnpm run test`).
5. Ensure your code passes linting (`pnpm run lint`).
6. Create a changeset if your change affects the compiled library (`pnpm run changeset`).
7. Push your branch and submit a PR!

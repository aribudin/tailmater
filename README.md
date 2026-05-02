# tailmater-react

![Build Status](https://img.shields.io/github/actions/workflow/status/aribudin/tailmater-react/ci.yml?branch=main)
![NPM Version](https://img.shields.io/npm/v/@tailmater/react)
![License](https://img.shields.io/npm/l/@tailmater/react)

Tailmater React is a modern Web Material 3 UI Kit refactored into a React 19 library. Built with [Tailwind CSS](https://tailwindcss.com/) and [Material Design 3](https://m3.material.io/), utilizing [shadcn/ui](https://ui.shadcn.com/) (Radix) as the engine.

## Component Status

| Component | Status |
|-----------|--------|
| Accordion | ✅ |
| Badge | 🚧 |
| Bottom App Bar | 📅 |
| Button | ✅ |
| Card | 🚧 |
| Chart | 📅 |
| Checkbox | 🚧 |
| Chips | 🚧 |
| Dialog | ✅ |
| Divider | 🚧 |
| Dropdown | ✅ |
| FAB | 🚧 |
| Lists | 🚧 |
| Navigation Bar | 📅 |
| Navigation Drawer | 📅 |
| Navigation Rail | 📅 |
| Progress Indicator | 🚧 |
| Radio | 🚧 |
| Search | 📅 |
| Segmented Button | ✅ |
| Sheets | ✅ |
| Slider | 🚧 |
| Snackbar | ✅ |
| Switch | 🚧 |
| Table | 📅 |
| Tabs | ✅ |
| Text Field | 🚧 |
| Top App Bar | 📅 |

*Legend: ✅ Production Ready, 🚧 Work in Progress, 📅 Planned*

## Installation

```bash
npm install @tailmater/react
```

## Quick Start

In your `tailwind.config.js`:

```js
import { tailmaterPlugin } from '@tailmater/react/plugin';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@tailmater/react/dist/**/*.js"
  ],
  plugins: [tailmaterPlugin],
}
```

Then use the components in your React 19 app:

```tsx
import { Button } from '@tailmater/react';

export default function App() {
  return (
    <Button variant="filled">Click Me</Button>
  );
}
```

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for information on how to run this project locally, configure `mise`, and contribute.

## License

MIT

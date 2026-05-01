# Tailmater UI Kit - Project Context

Tailmater is an open-source Modern Web Material 3 UI Kit built with [Tailwind CSS](https://tailwindcss.com/) and based on [Material Design 3](https://m3.material.io/). It provides a collection of UI components implemented using vanilla JavaScript.

## Project Overview

- **Core Technologies:** Tailwind CSS, Vanilla JavaScript (ES6+), Material Design 3.
- **Architecture:** Static HTML/CSS/JS project. Components are driven by data attributes and vanilla JavaScript located in `src/js/tailmater.js`.
- **Purpose:** A lightweight, customizable UI kit for web developers who prefer Material Design 3 aesthetics with Tailwind CSS utility classes.

## Building and Running

### Build Tailwind CSS
To compile the Tailwind CSS source into the final stylesheet, run:
```bash
npx tailwindcss -i ./src/tailwindcss/tailwind.css -o ./src/css/style.css --watch
```

### Running the Project
The project consists of static HTML files. You can open `index.html` directly in any modern web browser or use a local development server (e.g., Live Server extension in VS Code).

## Development Conventions

### Styling
- **Utility Classes:** Use Tailwind CSS utility classes for styling.
- **Custom Configuration:** Refer to `tailwind.config.js` for custom colors (Material 3 palette), fonts, and theme extensions.
- **CSS Variables:** The project uses CSS variables defined in `:root` (via Tailwind) for global themes and dark mode.

### JavaScript Components
Interactions are managed by `src/js/tailmater.js`. Components are triggered using specific `data-*` attributes and ARIA roles:

| Component | Trigger Attribute | Target Attribute | Active Class |
|-----------|-------------------|------------------|--------------|
| Toggles | `data-type="toggle"` | `data-target="#id"` | `.show` |
| Accordion | `data-type="collapse"` | `data-target="#id"` | `.active` |
| Sheets | `data-type="sheets"` | `data-target="#id"` | `.show` |
| Dialogs | `data-type="dialogs"` | `data-target="#id"` | `.show` |
| Menus | `data-type="dropdown"` | `data-target="#id"` | `.show` |
| Snackbar | `data-type="snackbar"` | `data-target="#id"` | `.show` |
| Tabs | `data-type="tabs"` | `data-target="#id"` | `.active` |
| Dark Mode | `data-type="theme"` | - | `.dark` |

### File Structure
- `index.html`: Main documentation/component showcase page.
- `colors.html`, `elevation.html`, `typography.html`: Design system reference pages.
- `src/js/tailmater.js`: Core JavaScript logic for all interactive components.
- `src/tailwindcss/tailwind.css`: Source Tailwind file where directives and custom base/component styles reside.
- `src/css/style.css`: Final compiled CSS file used by the HTML pages.

## Guidelines for AI Interactions
- **Readability first:** Prefer clear, documented vanilla JS over complex one-liners.
- **Material 3 Alignment:** When adding new components, ensure they align with Material Design 3 guidelines (spacing, elevation, interaction states).
- **Tailwind Compliance:** Use Tailwind utilities whenever possible instead of custom CSS.
- **Comments:** Explain the *why* behind complex logic in comments (Spanish as per user preference in global context).

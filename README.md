# React Learning Repository

This repository is a personal React learning workspace with small, focused feature demos.

## Prerequisites

- Node.js 18+
- npm

## Quick Start

```pwsh
npm install
npm start
```

The app runs with Create React App on the default development server.

## Project Structure

- `src/common/components/` shared reusable UI components
- `src/features/components/` feature-based demo modules
  - `eat-split/`
  - `behind-the-scenes/`

## Current Entry Point

`src/index.js` is currently wired to:

`src/features/components/behind-the-scenes/App.js`

This demo includes a tabbed interface with:
- Active tab switching
- Stateful content (show/hide details)
- Like counter actions (`+` and `+++`)
- Reset actions (`Undo` and `Undo in 2s`)

## Useful Scripts

- `npm start` start development server
- `npm test` run tests
- `npm run build` build for production

## License

This repository is licensed under the MIT License. See `LICENSE` for details.

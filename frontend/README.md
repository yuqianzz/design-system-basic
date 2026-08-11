# Design System Basic Frontend

Frontend application for developing and documenting Design System Basic.

Design System Basic provides reusable components, design tokens, typography, colour guidance, and implementation patterns for digital products.

## Frontend Setup

### Stack

- React 19
- TypeScript
- Vite 7
- Tailwind CSS v4 via `@tailwindcss/vite`
- React Router
- Vitest + Testing Library

### Runtime

- Node: `22.x` through `.nvmrc`
- npm: `>=10`

### Install

```bash
cd frontend
npm install
```

### Run

```bash
npm run dev
```

### Core Scripts

- `npm run dev` - start local dev server
- `npm run build` - type-check and production build
- `npm run preview` - preview production build
- `npm run lint` - token validation + ESLint
- `npm run test` - run unit tests with coverage
- `npm run test:watch` - run tests in watch mode
- `npm run format` - check Prettier formatting
- `npm run format:write` - write Prettier formatting
- `npm run tokens:validate` - validate token source data and the public CSS token contract

## Project Structure

```text
src/
  app/              # app shell, routing, app-level tests
  pages/            # route pages and design-system documentation pages
  design-system/
    components/     # reusable design-system React components
    styles/         # public tokens, component CSS, typography utilities
    tokens/         # imported token source data and validation helpers
  mock/             # mock data used by UI
  features/         # feature modules as the product grows
  types/            # domain types
```

## Design System

Use [DESIGN_SYSTEM_GUIDE.md](./DESIGN_SYSTEM_GUIDE.md) as the reference for product design and implementation.

The short version:

- Use `--ds-*` CSS variables for runtime styling.
- Use `.ds-typography-*` classes for text styles.
- Use design-system components before adding page-local UI patterns.
- Treat `src/design-system/tokens/DesignTokens.json` as imported source reference data, not the app styling API.

## Quality Gates

Run before merging UI, token, or component changes:

```bash
npm run tokens:validate
npm run lint
npm test
npm run build
```

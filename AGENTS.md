# Repository Guidelines

## Project Structure & Module Organization
Add runtime logic under `src/` as you scaffold Elephant Shop features. Keep entry points in `src/app`, shared UI atoms/molecules in `src/components`, and domain bundles such as catalog, cart, and checkout flows inside `src/features/<domain>`. Use `src/lib` for helpers and `src/styles` (plus a `tokens.ts`) for shared spacing, color, and typography. Static imagery and favicons belong in `public/`. Keep colocated tests in `__tests__` folders and E2E suites in `tests/e2e`.

## Build, Test, and Development Commands
- `npm install` — install dependencies; target Node 20 LTS to match the deployment environment.
- `npm run dev` — start the local storefront with hot reload and mocked catalog data; requires `NEXT_PUBLIC_API_URL` in `.env.local`.
- `npm run build` — produce an optimized bundle ready for preview deployments or static exports.
- `npm run lint` — run ESLint and TypeScript checks to enforce formatting and catch common mistakes.
- `npm run test` — execute unit suites and report coverage.

## Coding Style & Naming Conventions
Write TypeScript-first React components with 2-space indentation and Prettier defaults. Components should be functional, exported as `ElephantXxx`, and stored in `PascalCase.tsx` files, while hooks/utilities stay in `camelCase.ts`. Keep directories kebab-cased (`catalog-grid`) and rely on CSS Modules or Tailwind tokens instead of hard-coded colors. Run `npm run lint -- --fix` before committing to ensure ESLint and Prettier remain in sync.

## Testing Guidelines
Use Jest (or Vitest) with React Testing Library for unit coverage, mirroring the folder of the code under test (`src/features/cart/__tests__/cartTotals.test.tsx`). For flows such as checkout and discount logic, add Playwright specs inside `tests/e2e` and launch them with `npm run test:e2e`. Maintain ≥80% statement coverage, prioritizing pricing math, inventory, and feature flags. Share fixtures (e.g., `tests/fixtures/products.ts`) to keep catalog data consistent.

## Commit & Pull Request Guidelines
Follow Conventional Commits (`feat: add catalog sort`, `fix: correct cart total`) to keep the history searchable. Keep commits scoped to one change-set and include context on user impact. Every pull request should reference an issue, summarize the customer scenario, list newly added environment variables, and attach screenshots or terminal output for UI-impacting work. Confirm `npm run lint`, `npm run test`, and `npm run build` all pass before requesting review and tag a maintainer for the affected area.

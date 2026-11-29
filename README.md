# Egastro — client

Frontend for the Egastro ML-based cross-selling system for a grocery web platform.

## Requirements

- Node.js 22+ (developed on 25)
- The Java REST API running locally (default `http://localhost:8080`)

## Getting started

```bash
cp .env.example .env
npm install
npm run dev
```

## Scripts

| Script                            | Description                                  |
| --------------------------------- | -------------------------------------------- |
| `npm run dev`                     | Start the dev server (http://localhost:5173) |
| `npm run build`                   | Typecheck and build for production           |
| `npm run preview`                 | Preview the production build                 |
| `npm run typecheck`               | Run the TypeScript compiler                  |
| `npm run lint` / `lint:fix`       | Lint with oxlint                             |
| `npm run format` / `format:check` | Format with Prettier                         |
| `npm run test` / `test:run`       | Run tests with Vitest                        |
| `npm run e2e` / `e2e:ui`          | Run Playwright e2e tests on the real API     |

## Automated checks

**Unit and component tests** (Vitest + Testing Library) sit next to the code in `src/`.

**End-to-end tests** (Playwright) live in `e2e/` and drive the real UI against the real backend, without mocks:

- catalog, category filter, search, product page, 404 (desktop and mobile viewports);
- login errors, redirect back after login, USER vs ADMIN access;
- the full order flow: register → add to cart → recommendations → checkout → confirmation → order history.

Run them locally with the backend up on `:8080` (first time: `npx playwright install chromium`):

```bash
npm run e2e
```

Playwright starts its own Vite server on `:5181` (`E2E_PORT`). Each run registers fresh `e2e-…@egastro.test` users and places orders, so use a local or test database. Admin credentials default to the backend's local defaults; override them with `E2E_ADMIN_EMAIL` / `E2E_ADMIN_PASSWORD`.

**CI** (`.github/workflows/ci.yml`) runs on every push to `master` and on every pull request:

1. `checks`: typecheck, oxlint, Prettier, Vitest, production build.
2. `e2e`: checks out `egastro-team/egastro-server`, starts PostgreSQL with the catalog seed and the Spring Boot API, then runs Playwright. If it fails, the Playwright report and the backend log are uploaded as artifacts.

## Stack

React 19, TypeScript, Vite, React Router, TanStack Query, axios, zod, react-hook-form, zustand, Tailwind CSS v4, shadcn/ui, Vitest, Testing Library, Playwright, oxlint, Prettier.

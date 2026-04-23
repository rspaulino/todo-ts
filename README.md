# Todo TS

A small TypeScript todo app built with Vite.

## Features

- Add todos
- Mark todos complete
- Filter by all, active, and completed
- Delete todos

## Scripts

- `npm run dev` - start the local dev server
- `npm run build` - typecheck and build for production
- `npm test` - run tests once
- `npm run test:watch` - run tests in watch mode

## CI

GitHub Actions runs on every push and pull request:

- installs dependencies with `npm ci`
- runs the production build
- runs the test suite

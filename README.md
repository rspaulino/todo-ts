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

## Codex lifecycle scripts

These scripts are intended to be used by Codex worktree lifecycle hooks.

- `./scripts/setup.sh` - install dependencies needed to run, build, and test the project
- `./scripts/cleanup.sh` - remove local install/build artifacts before a worktree is deleted

## Task actions

- Run app: `npm run dev`
- Build: `npm run build`
- Test: `npm test`
- Watch tests: `npm run test:watch`
- Preview production build: `npm run preview`

## CI

GitHub Actions runs on every push and pull request:

- installs dependencies with `npm ci`
- runs the production build
- runs the test suite

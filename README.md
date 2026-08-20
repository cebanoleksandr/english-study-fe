# English Study

A React + TypeScript SPA for studying English: generate lessons with vocabulary, a reading text and a quiz, then track your results. Built with Vite, MUI, Tailwind, React Router, TanStack Query and i18next.

Live demo: `https://cebanoleksandr.github.io/english-study-fe/`

## Features

- Auth (register/login) backed by a JWT token stored in `localStorage`
- Dashboard with lesson search and creation
- Lesson detail page: vocabulary table, reading text, and an interactive quiz with scoring
- Multi-language UI: Ukrainian, English, Russian, Polish, Spanish
- Light/dark theme, both switchable from the Settings page

## Getting started

```bash
npm install
npm run dev
```

Create a `.env` file with the API base URL:

```
VITE_BASE_URL=https://english-study-be.onrender.com
```

## Commands

- `npm run dev` — start the Vite dev server
- `npm run build` — type-check (`tsc -b`) and build for production
- `npm run lint` — run oxlint
- `npm run preview` — preview the production build locally
- `npm run deploy` — build and publish `dist/` to GitHub Pages (`gh-pages`)

## Architecture

- **Routing** (`src/router/index.ts`) — a hash router (`createHashRouter`) so the app works on GitHub Pages without server-side rewrites. Route `loader`s gate access by reading the auth token from `localStorage` and redirecting; there's no separate auth context/provider. `/app/*` requires a token, `/auth/*` redirects away if a token exists.
- **API/services layer** (`src/services/`) — a shared axios instance attaches the bearer token on each request and clears it / redirects to login on a 401. Each domain (`authServise.ts`, `lessonsService.ts`, `userService.ts`) exposes typed methods; shared DTOs live in `services/interfaces.ts`.
- **Data fetching** (`src/reactQuery/`) — mirrors the services layer with `queries/<domain>/useX.ts` and `mutations/<domain>/useX.ts` wrapping TanStack Query. Query keys are centralized in the `EQueries` enum.
- **i18n** (`src/i18n/`) — i18next configured with five bundled locales (`uk`, `en`, `ru`, `pl`, `es`), detected via `localStorage`/browser language and switchable on the Settings page.
- **Theming** (`src/theme.ts`, `src/theme/ThemeModeContext.tsx`) — a `ThemeModeProvider` builds the MUI theme for the current mode (light/dark), persists the choice to `localStorage`, and defaults to the OS color scheme.
- **Deployment** — `vite.config.ts` sets `base: '/english-study-fe/'` for GitHub Pages; runtime redirects use `import.meta.env.BASE_URL` so links resolve correctly under that subpath.

## Tech stack

React 19, TypeScript, Vite, MUI, Tailwind v4, React Router v7, TanStack Query, Redux Toolkit, react-hook-form + yup, i18next, axios.

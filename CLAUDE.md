# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start Vite dev server
- `npm run build` — type-check (`tsc -b`) and build with Vite
- `npm run lint` — run oxlint (config: `.oxlintrc.json`)
- `npm run preview` — preview the production build

There is no test runner configured in this project.

## Architecture

React 19 + TypeScript SPA built with Vite, MUI, Tailwind v4, React Router v7, TanStack Query, Redux Toolkit, react-hook-form + yup, and i18next.

**Routing** (`src/router/index.ts`): a single `routes` array of `RouteObject`s passed to `createBrowserRouter`. Auth gating is done via route `loader`s that read `AUTH_TOKEN_KEY` from `localStorage` (`src/constants/index.ts`) and `redirect()` — there is no auth context/provider. `App.tsx` is just an `<Outlet />` at the root. Two branches: `/app` (wrapped in `MainLayout`, requires token) and `/auth` (wrapped in `AuthLayout`, redirects away if a token exists). The root `/` route has no component, only a `rootLoader` that redirects based on auth state.

**API/services layer** (`src/services/`): `index.ts` creates a shared axios instance (`api`) with base URL from `VITE_BASE_URL`, a request interceptor that attaches the bearer token from `localStorage`, and a response interceptor that clears the token and hard-redirects to `/auth/login` on 401. Each domain (`authServise.ts`, `lessonsService.ts`, `userService.ts`) exports a plain object of methods that call `api` and return typed data. Shared DTOs/response types live in `services/interfaces.ts`. Auth token side effects (writing to `localStorage`) happen inside `authService`, not in components or hooks.

**Data fetching** (`src/reactQuery/`): mirrors the services layer — `queries/<domain>/useX.ts` wraps `useQuery`, `mutations/<domain>/useX.ts` wraps `useMutation` (invalidating the relevant query key on success). Query keys are centralized in the `EQueries` enum in `reactQuery/types/index.ts` — add new keys there rather than using inline strings. A single shared `queryClient` (`reactQuery/queryClient/queryClient.ts`) is provided at the root in `main.tsx`, alongside MUI's `ThemeProvider` (`src/theme.ts`) and the router.

**Components**: `components/layouts/` holds shell components (`MainLayout`, `AuthLayout`, `Header`, `Sidebar`) used by the router; `components/popups/` holds modal/dialog components built on a shared `BasePopup`.

**Pages** (`src/pages/`) map roughly 1:1 to routes; `pages/Auth/` contains `LoginPage`, `RegisterPage`, and shared yup `validation.ts` used with `@hookform/resolvers`.

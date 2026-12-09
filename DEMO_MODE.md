# Demo Mode Architecture & Maintenance Guide

## Overview

The `demo` branch implements a **safe, fully navigable demonstration build** of the `Legal` platform while keeping production behavior unchanged when demo mode is disabled.

## Core Architecture

All demo configuration, data isolation, and restriction rules are centralized under `src/core/demo/`:

- [demoConfig.js](src/core/demo/demoConfig.js) — Resolves `VITE_DEMO_MODE` / `DEMO_MODE`, `VITE_APP_ENV` / `APP_ENV`, and `VITE_DEMO_REQUIRED` / `DEMO_REQUIRED`. Fails closed (`failSafeBlocked: true`) if flags are malformed, missing when required, or inconsistently combined with `production`.
- [demoPolicy.js](src/core/demo/demoPolicy.js) — Centralizes `ACTION_CLASS` (`safe_navigation`, `read_only_preview`, `simulated_action`, `restricted_action`), `DEMO_ACTIONS`, `DEMO_POLICY_CATALOG`, `evaluateDemoAction()`, and `canAccessProtectedRoute()`. Unknown actions are **denied by default** in demo mode.
- [demoData.js](src/core/demo/demoData.js) — Holds purely fictional sample records (`@example.test` emails, masked phone labels, masked integration placeholders) and isolated `sessionStorage` helpers (`legal_demo_session`).
- [DemoContext.jsx](src/core/demo/DemoContext.jsx) — React context provider (`DemoProvider` / `useDemo`) rendering the `"DEMO VERSION"` banner, fail-safe configuration error screen, and in-app restricted/simulated notice dialog (`DemoChrome.jsx`).
- [vite.config.js](vite.config.js) — Maps only explicit non-secret mode flags (`VITE_DEMO_MODE` / `DEMO_MODE`, `VITE_APP_ENV` / `APP_ENV`, `VITE_DEMO_REQUIRED` / `DEMO_REQUIRED`) into the Vite client build.

## Configuration & Environment Variables

| Variable | Allowed Values | Purpose |
| :--- | :--- | :--- |
| `VITE_DEMO_MODE` (or `DEMO_MODE`) | `true` \| `false` | Enables demo mode when set to `true`. Leave unset or `false` for standard production builds. |
| `VITE_APP_ENV` (or `APP_ENV`) | `demo` \| `production` | Prevents accidental demo builds under a `production` app environment (triggers fail-safe lock if `VITE_DEMO_MODE=true` and `VITE_APP_ENV=production`). |
| `VITE_DEMO_REQUIRED` (or `DEMO_REQUIRED`) | `true` \| `false` | Optional fail-closed guard for dedicated demo deployments: blocks the app if `VITE_DEMO_MODE` is not `true`. |

Do **not** place secrets, real API keys, real database credentials, or real passwords in `.env`, `VITE_*` variables, or repository files.

## Safety & Isolation Rules

1. **Production unchanged:** `npm run build` and `npm run dev` run with `status: 'production'` when demo flags are unset.
2. **Data & session isolation:** Demo mode uses `sessionStorage` key `legal_demo_session` and in-memory fictional arrays (`demoData.js`), never reading or writing production `legal_*` or `advocate_consult_*` `localStorage` keys.
3. **Auth & route protection:** In demo mode, `AuthService.login()` and `AuthService.signup()` reject standard/production credentials. `ProtectedRoutes.jsx` validates `isValidDemoIdentity(user)` via `canAccessProtectedRoute()`.
4. **No live integrations:** Razorpay, Twilio, and AWS S3 settings show masked placeholders in `SettingsPage.jsx`; all payments, exports, file uploads, video calls, and messages are blocked with an explanatory dialog.
5. **Client-only SPA note:** Because this project has no backend server, all enforcement runs in the client application. If a backend API or database is added in the future, every mutation and auth check in `DEMO_POLICY_CATALOG` must also be enforced server-side.

## Adding Restrictions for New Features

1. Add a new action constant to `DEMO_ACTIONS` in [demoPolicy.js](src/core/demo/demoPolicy.js).
2. Classify it in `DEMO_POLICY_CATALOG` as `SAFE_NAVIGATION`, `READ_ONLY_PREVIEW`, `SIMULATED_ACTION`, or `RESTRICTED_ACTION` along with allowed `roles` and user-facing `title` / `message`.
3. Wrap the component handler using `guardDemoAction(DEMO_ACTIONS.YOUR_ACTION, { role: user?.role, onAllowed, onSimulate })`.
4. Add unit test coverage in [tests/demoPolicy.test.js](tests/demoPolicy.test.js).

## Local Commands & Verification

```bash
# Run unit tests for demo config, policy, and route guards
npm test

# Run local dev server in demo mode
npm run dev:demo

# Build production-mode bundle (demo disabled)
npm run build

# Build demo-mode bundle (demo enabled)
npm run build:demo
```

## Vercel Demo Deployment (Separate Project)

1. Push the `demo` branch (never `main`) to GitHub.
2. Create a **separate Vercel project** importing the repository and set its **Production Branch** (or Preview Branch) to `demo`.
3. Configure Environment Variables on the Vercel Demo project:
   - `VITE_DEMO_MODE` = `true`
   - `VITE_APP_ENV` = `demo`
   - `VITE_DEMO_REQUIRED` = `true`
4. Keep Build Command as `npm run build` (or `npm run build:demo`) and Output Directory as `dist`.

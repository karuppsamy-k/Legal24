# Demo Access Instructions

> **Notice:** The demo identities and access flows documented here are **for demonstration only** and must never be used in production.

## Demo URL

- **Demo Deployment URL (Placeholder):** `https://legal-demo.vercel.app`
- **Branch:** `demo`

## Available Demo Roles

Because this application is a pure client-side React + Vite single-page application (SPA) with no backend authentication server or database, demo access uses **isolated, read-only seeded demo identities** instead of bundling passwords into client-side JavaScript or committing credentials to Git history:

| Role | Demo Identity | Access Scope in Demo Mode |
| :--- | :--- | :--- |
| **Demo Client** | `demo-client@example.test` | Read-only client dashboard, case timeline preview, sample documents, sample invoices, and simulated consultation booking flow. |
| **Demo Advocate** | `demo-advocate@example.test` | Read-only advocate dashboard, cases, hearings calendar, sample documents, chat view, and billing preview. |
| **Demo Admin (Read-Only)** | `demo-admin@example.test` | Read-only analytics dashboard, reports, user/advocate directories, pending approvals preview, feedback viewer, and masked settings view. |

## How to Sign In to the Demo

1. Open the Demo URL (`https://legal-demo.vercel.app` or local `npm run dev:demo`).
2. Click **Login** in the navigation bar (or visit `/login`).
3. Choose either the **Client / Advocate** tab or **Admin Login** tab.
4. In the **Demo Access** panel below the sign-in form, select one of the isolated demo roles:
   - **Explore as Demo Client**
   - **Explore as Demo Advocate**
   - **Explore as Demo Admin (Read-Only)**
5. Standard credential login (`admin@legal.com`, `advocate@legal.com`, `client@legal.com`), public account signup, and password recovery are **disabled** in demo mode.

## Authentication Architecture & Limitations

- There is no backend server in this repository (`AuthService.js` in production mode is a client-side mock).
- Storing passwords in Vite client code or `VITE_*` variables would expose them inside the public browser bundle, and storing them in documentation committed to Git would place them in Git history.
- Therefore, when `VITE_DEMO_MODE=true` is active:
  - No passwords are stored in client source code, browser bundles, logs, error messages, or Git history.
  - All mutations, real user management, approvals, settings updates, payments, uploads, and messaging remain blocked across the UI and central demo policy.
  - Demo sessions are isolated to `sessionStorage` (`legal_demo_session`) and cannot use production `localStorage` keys (`legal_*`).

## Disabled / Restricted Operations in Demo Mode

- Creating real user or advocate accounts (`/signup`) or resetting passwords (`/forgot-password`)
- Approving, rejecting, blocking, adding, or deleting users or advocates
- Saving or resetting platform settings, payment keys, SMS SIDs, or storage bucket configs
- Uploading, downloading, or deleting documents
- Creating, editing, or deleting cases, or processing payments/invoices
- Starting live audio/video calls or sending real chat/SMS/email notifications

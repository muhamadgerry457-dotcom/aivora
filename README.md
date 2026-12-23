# AIVORA AI Workspace

**Intelligence. Collaboration. Creation.**

AIVORA is a private-first workspace for planning, building, reviewing, and testing websites and Android applications with a coordinated AI team.

## Current implementation status

Implemented on the `foundation/initial-app` branch:
- Responsive dashboard shell and navigation for desktop and mobile.
- Private owner login UI using Supabase Auth.
- Server-side owner allowlist gate for protected application routes.
- Logout action.
- Projects module: create and list the signed-in owner's projects in Supabase.
- Supabase browser/server client helpers and session-refresh middleware.
- Initial PostgreSQL schema with Row Level Security enabled on all 13 public tables.
- GitHub Actions validation workflow (lint and production build).

Not implemented yet:
- End-to-end automated authentication and project persistence tests.
- AI provider API integrations and AI Council orchestration.
- Project file storage and private Storage policies.
- Workspace editor, preview, isolated code execution, approvals, and QA automation.
- Android build/export pipeline and public multi-user onboarding.

A successful deployment or CI build confirms the app compiles; it does not by itself prove every user flow works. Test login and project creation in the deployed preview before merging this foundation into `main`.

## Tech stack

- Next.js 15
- React 19
- TypeScript
- Supabase Auth and PostgreSQL
- Vercel hosting

Supabase packages are pinned to exact versions in `package.json`.

## Run locally

Requirements: Node.js 20.9 or newer and npm.

1. Copy `.env.example` to `.env.local`.
2. Fill in the Supabase project URL, publishable key, and server-only owner email.
3. Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To check the production build:

```bash
npm run lint
npm run build
```

## Backend references

- [Backend security baseline](docs/architecture/backend-security.md)
- [Authentication setup](docs/architecture/authentication.md)
- [Initial data model](docs/architecture/data-model.md)
- [Supabase project setup](supabase/README.md)

## Security principles

- Never commit API keys, passwords, tokens, or private credentials.
- Supabase publishable keys may be used in the browser only with correctly configured Row Level Security.
- Secret/service-role keys and AI provider keys must stay server-side.
- Do not store raw AI provider keys in ordinary project tables.
- Untrusted project code must never execute on the main application server.
- Review role permissions and RLS policies before inviting users or making AIVORA public.

## Development workflow

The initial work is kept on the `foundation/initial-app` branch. Review and test changes before merging them into `main`.

# AIVORA AI Workspace

**Intelligence. Collaboration. Creation.**

AIVORA is a private-first workspace for planning, building, reviewing, and testing websites and Android applications with a coordinated AI team.

## Current status

The repository contains:
- Responsive dashboard shell for desktop and mobile.
- Main navigation for Dashboard, Projects, AI Team, AI Council, Workspace, Activity Center, Approval Center, Usage & Billing, and Settings.
- Supabase browser/server client helpers and session-refresh middleware.
- Backend security and data-model documentation.

**Important:** AIVORA is still an early foundation, not a functioning multi-agent product. The Supabase project and initial database schema exist, but the login UI, complete authentication flow, project persistence, AI provider APIs, code execution, approvals, private Storage policies, and deployment workflows are not implemented yet.

## Tech stack

- Next.js 15
- React 19
- TypeScript
- Supabase Auth and PostgreSQL
- Vercel planned for hosting

Supabase packages are pinned to exact versions in `package.json`. A package lockfile still needs to be generated and committed by the build environment.

## Run locally

Requirements: Node.js 20.9 or newer and npm.

1. Copy `.env.example` to `.env.local`.
2. Fill in the Supabase project URL and publishable key.
3. Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To check the production build:

```bash
npm run build
```

## Backend references

- [Backend security baseline](docs/architecture/backend-security.md)
- [Initial data model](docs/architecture/data-model.md)
- [Supabase project setup](supabase/README.md)

## Security principles

- Never commit API keys, passwords, tokens, or private credentials.
- Supabase publishable keys may be used in the browser only with correctly configured Row Level Security.
- Secret/service-role keys and AI provider keys must stay server-side.
- Untrusted project code must never execute on the main application server.
- Review role permissions and RLS policies before inviting users or making AIVORA public.

## Development workflow

The initial work is kept on the `foundation/initial-app` branch. Review and test changes before merging them into `main`.

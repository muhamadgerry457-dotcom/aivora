# AIVORA AI Workspace

**Intelligence. Collaboration. Creation.**

AIVORA is a private-first workspace concept for planning, building, reviewing, and testing websites and Android applications with a coordinated AI team.

## Current status

The repository contains an early frontend foundation:
- Responsive dashboard shell for desktop and mobile.
- Main navigation for Dashboard, Projects, AI Team, AI Council, Workspace, Activity Center, Approval Center, Usage & Billing, and Settings.
- Initial visual identity and project status placeholders.
- Backend security and data-model specifications.

**Important:** AIVORA is not yet a functioning multi-agent product. Authentication, database provisioning, provider APIs, project persistence, code execution, approvals, and deployment workflows are not implemented.

## Tech stack

- Next.js 15
- React 19
- TypeScript
- Supabase planned for Auth, PostgreSQL, and private Storage
- Vercel planned for hosting

## Run locally

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To check the production build:

```bash
npm run build
```

## Backend preparation

- [Backend security baseline](docs/architecture/backend-security.md)
- [Initial data model draft](docs/architecture/data-model.md)
- [Supabase setup notes](supabase/README.md)
- Copy `.env.example` to `.env.local` only after an AIVORA Supabase project is provisioned.

No Supabase project has been provisioned for AIVORA yet. The database design is a draft and has not been applied.

## Security principles

- Never commit API keys, passwords, tokens, or private credentials.
- Supabase publishable keys may be used in the browser only with correctly configured Row Level Security.
- Secret/service-role keys and AI provider keys must stay server-side.
- Untrusted project code must never execute on the main application server.
- Private project data must be isolated per user and protected by server-side authorization and database policies.

## Development workflow

The initial work is kept on the `foundation/initial-app` branch. Review and test changes before merging them into `main`.

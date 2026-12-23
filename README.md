# AIVORA AI Workspace

**Intelligence. Collaboration. Creation.**

AIVORA is a private-first workspace concept for planning, building, reviewing, and testing websites and Android applications with a coordinated AI team.

## Current status

This repository currently contains the first frontend foundation:
- Responsive dashboard shell for desktop and mobile.
- Main navigation for Dashboard, Projects, AI Team, AI Council, Workspace, Activity Center, Approval Center, Usage & Billing, and Settings.
- Initial visual identity and project status placeholders.

**Important:** This is an early UI foundation, not a functioning multi-agent product yet. Authentication, database, provider APIs, project persistence, code execution, approvals, and deployment workflows are not implemented.

## Tech stack

- Next.js 15
- React 19
- TypeScript
- CSS (initial design system)

Backend and AI providers will be integrated in later stages after architecture and security setup.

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

## Security principles

- Never commit API keys, passwords, tokens, or private credentials.
- Provider keys must be stored server-side in managed environment variables.
- Untrusted project code must never execute on the main application server.
- Private project data must be isolated per user and protected by server-side authorization and database policies.

## Development workflow

The initial UI work is kept on the `foundation/initial-app` branch. Review and test changes before merging them into `main`.

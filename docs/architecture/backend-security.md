# AIVORA backend and security baseline

**Status:** architecture specification only. No Supabase project has been provisioned for AIVORA and no database schema has been applied.

## Backend responsibilities

- Supabase Auth: identity and cookie-based sessions.
- PostgreSQL: application records with Row Level Security (RLS).
- Supabase Storage: private project assets and version snapshots, protected by per-user policies.
- Next.js server routes/actions: authorization checks, AI provider calls, approvals, and controlled integrations.
- Vercel: web hosting; server-only environment variables for secrets.

## Non-negotiable security rules

1. Every user-owned row carries an `owner_id` tied to `auth.users.id`.
2. RLS is enabled on every table in an exposed schema. Policies check ownership; authentication alone is not authorization.
3. Project child rows use a composite foreign key to `projects(id, owner_id)`, preventing a row from being attached to another user's project.
4. User identity is verified on the server with Supabase Auth claims. Never trust a user ID supplied by the browser.
5. Do not use editable user metadata as an authorization source.
6. Publishable Supabase keys may be used in the browser with RLS. Secret/service-role keys and all AI provider keys remain server-only.
7. Never commit real credentials, tokens, database passwords, or private environment files.
8. Project source code is untrusted input. Do not execute it inside the main Next.js application server.
9. Approval is required before destructive data changes, production deployment, permission changes, or paid operations.
10. Log security-relevant actions without logging credentials, access tokens, or private prompt contents unnecessarily.

## Authentication approach

Use Supabase Auth with cookie-based sessions through `@supabase/ssr` for Next.js. Create separate browser and request-scoped server clients. Validate claims server-side before returning private project data. The exact Proxy/session-refresh implementation must follow the current Supabase and Next.js documentation when the packages are installed.

## Initial private-first access model

- A user can read and change only their own profile and owned projects.
- Project collaborators are intentionally deferred until the owner-only RLS baseline is tested. Collaboration must be added with explicit membership roles and policies, not by weakening owner checks.
- Public registration should remain disabled or allowlisted during the private beta.
- A future public launch requires a separate authorization, abuse-prevention, and privacy review.

## Secrets and provider connections

- Browser: Supabase project URL and publishable key only.
- Server: AI provider keys and any Supabase secret key, stored in encrypted deployment environment settings.
- Never return provider credentials to the browser, logs, AI model outputs, or Git history.
- Store provider connection metadata separately from credentials. Credential storage/encryption and rotation require a dedicated implementation review.

## Verification required before launch

- Confirm unauthenticated requests cannot read private rows.
- Confirm User A cannot read, update, or delete User B's rows.
- Confirm a user cannot attach a child row to another user's project.
- Confirm server endpoints reject missing/invalid sessions.
- Confirm secrets are absent from browser bundles, source maps, Git history, and logs.
- Run Supabase security/performance issue checks after applying schema changes.
- Test backup and restore before storing important user data.

## Current limitation

This document does not create a Supabase project, enable Auth, create tables, configure Storage, or prove the application is secure. Those steps require an AIVORA-specific Supabase project and verified tests.

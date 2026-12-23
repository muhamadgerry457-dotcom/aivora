# Supabase setup for AIVORA

This folder documents the Supabase project and reviewed database setup for AIVORA.

## Current state

- Dedicated Supabase project: `aivora`
- Region: Singapore (`ap-southeast-1`)
- Project status: healthy
- Initial schema migration: applied successfully
- Public tables have Row Level Security enabled.
- The Next.js app has Supabase browser/server client helpers and session-refresh middleware on the foundation branch.
- The login UI and end-to-end authentication flow are not implemented yet.
- Storage buckets and private file policies are not configured yet.

## Local environment

Copy `.env.example` to `.env.local` and fill in:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

The publishable key is intended for browser use with correct RLS. Never place secret/service-role keys or AI provider keys in any `NEXT_PUBLIC_*` variable, commit them to Git, or paste them into chat.

## Database changes

- Review SQL and RLS policies before applying.
- Keep schema changes in reviewed migrations.
- Test access as unauthenticated and authenticated users.
- Run Supabase security and performance advisors before public release.
- Configure private Storage policies before enabling file uploads.

See [backend security](../docs/architecture/backend-security.md) and [data model](../docs/architecture/data-model.md).

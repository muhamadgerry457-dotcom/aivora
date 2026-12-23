# Supabase setup for AIVORA

This folder documents the Supabase project and reviewed database setup for AIVORA.

## Current state

- Dedicated Supabase project: `aivora`
- Region: Singapore (`ap-southeast-1`)
- Project status: healthy
- Applied database changes: `initial_aivora_schema`, `tighten_rls_and_function_access`, and `index_foreign_key_columns`
- All 13 public tables have Row Level Security enabled.
- Project read access is member-scoped; write access is restricted to project owners and editors by policy.
- Internal authorization helper functions are stored in the non-exposed `private` schema.
- Supabase security advisor returned no findings in the latest check on 2026-12-23.
- Performance advisor reports unused indexes while the database is empty; these are informational and should be reassessed after real query traffic exists.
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
- Re-run the advisors after schema or policy changes.

See [backend security](../docs/architecture/backend-security.md) and [data model](../docs/architecture/data-model.md).

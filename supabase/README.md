# Supabase setup for AIVORA

This folder is reserved for Supabase configuration and reviewed migrations.

## Current state

There is no AIVORA-specific Supabase project connected yet. Do not use an unrelated project. No database tables, Auth settings, or Storage buckets have been created for AIVORA.

## Before provisioning

- Select the organization that should own the AIVORA project.
- Review the quoted cost and plan limits before creating anything.
- Choose a region close to the initial users, subject to availability and the selected plan.
- Keep the project private and use a development environment first.

## When a project is ready

1. Create migrations with `supabase migration new <descriptive_name>`; do not invent migration timestamps.
2. Review SQL and RLS policies before applying.
3. Apply and test against the development project.
4. Run Supabase security/performance checks.
5. Configure private Storage policies.
6. Add the project URL and publishable key to local environment settings. Never commit real values.
7. Configure server-only provider credentials in the hosting provider's encrypted environment settings.

See [backend security](../docs/architecture/backend-security.md) and [data model](../docs/architecture/data-model.md).

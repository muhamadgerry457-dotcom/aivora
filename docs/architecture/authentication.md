# Private authentication setup

AIVORA uses Supabase Auth email/password sign-in. The application does not provide a public registration route.

## Required server environment

Configure these variables in the hosting provider's server environment:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `AIVORA_OWNER_EMAIL` (server-only; exact email of the single allowed owner)

The Supabase URL and publishable key are designed for browser use, with RLS protecting data. Never add a Supabase secret/service-role key or any AI provider key to a `NEXT_PUBLIC_` variable or commit it to Git.

## Provision the first owner

1. In the Supabase Dashboard, open the AIVORA project and go to Authentication > Users.
2. Create the owner account there; do not add a signup form to the app.
3. Use the same email in `AIVORA_OWNER_EMAIL`.
4. In Authentication settings, turn off new user signups / public signups.
5. Keep email/password as the enabled sign-in method and use a strong unique password.

The dashboard's user-management action is required for initial provisioning. Do not share the password in chat or store it in this repository.

## Access enforcement

- Middleware validates the current user with Supabase Auth on each matched request.
- Only the exact allowlisted owner email can enter the application.
- Unauthenticated visitors are sent to `/login`.
- Authenticated non-owner accounts are sent to `/access-denied`.
- Missing environment configuration locks the app behind `/setup-required`.
- Logout clears the Supabase session.

This is an initial private-owner gate, not the complete public multi-tenant authorization model. Before public release, add invitation/role management, MFA, rate limiting, and end-to-end authorization tests.

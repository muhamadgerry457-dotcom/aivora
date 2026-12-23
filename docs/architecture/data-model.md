# AIVORA initial data model

**Status:** design draft. This is not an executable migration and has not been applied to a database.

All user-owned tables include `owner_id` and must have RLS policies that enforce `owner_id = auth.uid()`. Child records also reference their parent project together with the same owner ID.

## Core entities

| Table | Purpose | Important fields |
|---|---|---|
| `profiles` | Public profile details for an Auth user | `id` (Auth user ID), `display_name`, `avatar_path`, timestamps |
| `projects` | Website/Android projects | `id`, `owner_id`, `name`, `project_type`, `status`, timestamps |
| `project_requirements` | Approved project requirements and acceptance criteria | `project_id`, `owner_id`, `title`, `is_mandatory`, `status` |
| `project_files` | Metadata for files stored in private Storage | `project_id`, `owner_id`, `storage_path`, `file_name`, `mime_type`, `size_bytes` |
| `project_versions` | Version history and restore metadata | `project_id`, `owner_id`, `version_number`, `storage_path`, `summary` |
| `ai_tasks` | Orchestrated work requested from the AI team | `project_id`, `owner_id`, `task_type`, `status`, input/output summaries |
| `ai_task_attempts` | Individual model attempts and review outcomes | `task_id`, `owner_id`, `provider`, `model`, `status`, safe error summary |
| `approvals` | User decisions for risky or consequential actions | `project_id`, `owner_id`, `action_type`, `risk_level`, `status`, review timestamps |
| `activity_logs` | User-visible project activity history | `project_id`, `owner_id`, `event_type`, safe metadata |
| `project_memory` | Project-scoped decisions and useful context | `project_id`, `owner_id`, `memory_type`, `content` |
| `project_integrations` | Non-secret metadata about connected services | `project_id`, `owner_id`, `provider`, `status`, safe metadata |
| `usage_records` | AI usage and estimated cost accounting | `owner_id`, `task_id`, `provider`, `model`, token counts, estimated cost |

## Data rules

- Use UUID primary keys and UTC timestamps.
- Add indexes for owner/project lookups and common status/date filters.
- Use check constraints for finite status/type values.
- Use composite unique keys on `projects(id, owner_id)` and composite foreign keys from child tables.
- Store file bytes in private Storage; keep only metadata and object paths in PostgreSQL.
- Do not store raw API keys in `project_integrations` or any ordinary table.
- Avoid storing full secrets, passwords, access tokens, or unnecessary sensitive prompt data in logs.
- Use nullable project references only for genuinely account-level events and usage.

## Deliberately deferred

- Team memberships and organization roles.
- Encrypted provider credential vault.
- Public sharing and public project pages.
- Billing/subscription records.
- Arbitrary code execution and build runners.

These require dedicated authorization and operational design. They must not be added as shortcuts that bypass the initial owner-based RLS rules.

## Implementation order

1. Provision a dedicated AIVORA Supabase project.
2. Create a migration using the Supabase CLI and review its SQL.
3. Apply the schema to a development environment first.
4. Enable RLS and write owner-isolation policies for every exposed table.
5. Test cross-user access denial and foreign-key ownership.
6. Configure private Storage policies.
7. Generate TypeScript database types and add the SSR client.
8. Only then connect the application UI to real user data.

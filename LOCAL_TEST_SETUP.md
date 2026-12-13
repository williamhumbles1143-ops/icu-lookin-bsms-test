# Local backend regression environment

No hosted branch or production database writes are authorized. Use Docker Desktop and the Supabase CLI on a development computer. Do not link the local CLI to the production project.

## Setup
1. Install Docker Desktop and the Supabase CLI using https://supabase.com/docs/guides/local-development/cli/getting-started.
2. Clone this repository and check out regression/playwright-baseline.
3. Check `supabase --version`, `supabase init --help`, `supabase start --help`, and `supabase db reset --help`.
4. Initialize a local Supabase workspace with `supabase init` and start it with `supabase start`.
5. Obtain a reviewed schema-only migration history from the project administrator. The current test repository does not contain the production migration SQL. Do not copy production rows, auth users, secrets, vault contents or notification destinations. Review migrations for external URLs, scheduled jobs, network calls and hard-coded credentials before applying locally.
6. Restore reviewed booking and authorization migrations in chronological order and install reviewed local copies of public-booking and owner-account-admin. Disable push dispatch and social publishing integrations. Never use production keys.
7. Use `supabase status` to identify local API and Studio endpoints. Configure disposable copies of all three applications to use the local API and local publishable/anon key. Block non-loopback API requests during tests.
8. Seed two synthetic clients, two synthetic barbers, an owner and a service catalog using local Auth and the actual schema. Reset only the local database between runs.

## Acceptance gate
Before executing any write test, verify the API URL is loopback (localhost, 127.0.0.1 or ::1), the database is the local instance, and no production credentials are present. Never use a linked or remote reset. Verify cross-role access and concurrent booking enforcement against the real local schema, not a fabricated schema.

## Current limitations
Production migration metadata lists 25 migrations and nine deployed functions. Migration SQL is not checked into this repository. Local Docker and Supabase CLI are not available in the current assistant runtime. This document is setup guidance, not a running or verified local stack. No hosted resources were created.

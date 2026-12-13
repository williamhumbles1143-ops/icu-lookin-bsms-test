# Regression baseline
This branch tests current application source, not the historical combined app. No production database access is required or permitted by these tests.

Clone the client, barbers and owner repositories into sources/client, sources/barbers and sources/owner (or set ICU_SOURCE_ROOT). Run npm install, npm test, npx playwright install chromium webkit, and npm run test:browser. CI logs each source commit SHA.

The booking tests execute actual conflict helpers in an isolated VM with synthetic data. The owner blocked-time test is intentionally strict and is expected to fail until the owner implementation is aligned. Browser tests exercise the actual opening script in an isolated DOM, not the full deployed UI.

## Remaining acceptance tests (not implemented or passed)
- B01: Create one booking and observe the same ID in client, barber and owner.
- B02: Submit overlapping bookings concurrently; only one succeeds at the backend.
- B03: Add/remove blocked time through barber UI; verify client and owner enforcement.
- B04: Verify service duration, breaks, time off and boundary slots.
- B05: Cancel through UI and verify availability across roles.
- B06: Verify deposit, after-hours fees and price snapshots.
- C01: New/returning client booking.
- C02: Confirmation and messaging without duplicates.
- C03: Cross-client and cross-barber authorization and privacy.
- C04: Client Tools links, search, history and upcoming appointments.
- C05: Monthly/day calendar and confirmation.
- C06: Full opening screen CSS, mobile booking and real Safari device checks.

These require a separate Supabase test project, synthetic accounts and fixtures, verified endpoint configuration and cleanup. Never point write tests at production. The baseline does not certify backend enforcement or release readiness.

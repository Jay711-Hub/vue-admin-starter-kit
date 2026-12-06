# SALES.md — Vue 3 Admin Starter Kit

**Price: $49** (one-time, single buyer license under MIT — see LICENSE).

## What's included

- Complete source code: Vue 3 + Vite + Element Plus admin app
  (login + 3-role RBAC, dashboard, assets CRUD with search/filter,
  records per asset, spare-parts CRUD, annual matrix, Excel export/import,
  user manager, operation log, PWA).
- Local demo mode — runs with no backend (browser IndexedDB).
- PocketBase migrations for an optional shared backend
  (PocketBase binary not included).
- Vitest test suite: 65/65 tests pass (re-run on the kit, 2026-12-06).
- README (English + Chinese), QUICKSTART, CHANGELOG.
- Generic fictional seed data — no real names, no customer data.

## What's NOT included

- Hosting, domain, or deployment account.
- PocketBase server/binary, or any backend service.
- Payment, invoicing, multi-tenant, or native mobile app features.
- English UI translation (UI labels are Chinese; README is bilingual).
- Custom development, branding work, or data migration for the buyer.

## Support scope

- **30 days of bug fixes** from purchase: if the kit as delivered fails to
  install, build (`npm run build`), or pass its included tests on a
  supported Node version (20+), report it and it will be fixed.
- **Not included:** feature requests, custom modules, adapting the kit to
  the buyer's data model, deployment help, or PocketBase server setup.

## Honest origin

Derived from the author's personal project (a device maintenance system)
built with AI-assisted tooling. Not claimed to be hand-written from scratch.
Features listed are the ones present in the source — nothing invented.

## Buyer checklist (after purchase)

1. `npm install` → `npm run dev` → log in as `viewer` (demo).
2. Change the demo passwords in `src/config.js` before sharing.
3. Replace seed data / branding for your own use (see README "Customizing").

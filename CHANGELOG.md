# Changelog

## v0.1.0 — 2026-12-06

First sellable release, generalized from the author's personal device
maintenance system (Vue 3 + Vite + Element Plus + Dexie, local IndexedDB
demo mode, PocketBase option).

### Changed (generalization)

- Branding: 设备维保管理系统 → generic "Admin Starter Kit / 通用管理后台"
  (app title, login page, sidebar, PWA manifest, document title).
- Sample data: hospital-specific names (示例医院A–E) → generic fictional
  clients (示例客户A–E）; device codes (CT-001, MRI-007, …) → generic asset
  codes (AST-001, …); medical categories/locations → generic asset
  categories and sites. No real names anywhere.
- Package renamed `maintenance-system` → `vue-admin-starter-kit`,
  version reset to 0.1.0; deploy base path reset to `'/'`.
- Seed next-maintenance dates spread across the future (near-due + 30/45/60/90
  days) so the dashboard does not open showing everything overdue.
- Seed maintenance records given explicit ids (`seed-rec-1`…`seed-rec-6`),
  so they actually seed (the IndexedDB records table keys by `id`).
- Login password rule: max 20 → 64 characters with a separate length message
  (the 22-character demo password previously always failed validation).

### Kept as-is (features that exist in the source)

- Login + 3-role RBAC (admin / engineer / viewer), route guards.
- Dashboard, assets CRUD + search/filter, asset detail + records,
  spare-parts CRUD, annual matrix, data manager (Excel export/import),
  user manager, operation log, PWA.
- Vitest suite: 65/65 tests pass, re-run on the kit itself on 2026-12-06.
- PocketBase migrations (`pb/pb_migrations/`).

### Removed / not included

- Internal work logs and plans (WORK_LOG, DEVELOPMENT_PLAN, REFACTOR_PLAN,
  TEACH_PLAN, UPGRADE, BACKUP) — not part of the product.
- Windows helper scripts (`startup.bat`, `backup.bat`) and the
  `package.json` `serve`/`backup` scripts that depend on a PocketBase binary
  that is not included.
- The source repo's GitHub Pages workflow (buyers deploy their own way).
- `node_modules/`, `dist/`, binaries, and any real customer data
  (none was ever in the source).
